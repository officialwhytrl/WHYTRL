import { beforeEach, describe, expect, it, vi } from "vitest";
import { hasRole, isAdmin, isSuperAdmin } from "@whytrl/shared";
import { enquirySchema } from "@whytrl/shared";
import { rateLimit, resetRateLimits } from "@/lib/security/rate-limit";
import {
  createLoginGateToken,
  verifyLoginGateToken,
} from "@/lib/security/login-gate";

describe("RBAC", () => {
  it("ranks roles correctly", () => {
    expect(hasRole("USER", "USER")).toBe(true);
    expect(hasRole("USER", "ADMIN")).toBe(false);
    expect(hasRole("ADMIN", "USER")).toBe(true);
    expect(hasRole("ADMIN", "SUPER_ADMIN")).toBe(false);
    expect(hasRole("SUPER_ADMIN", "ADMIN")).toBe(true);
    expect(hasRole(null, "USER")).toBe(false);
    expect(hasRole(undefined, "ADMIN")).toBe(false);
  });

  it("admin helpers", () => {
    expect(isAdmin("ADMIN")).toBe(true);
    expect(isAdmin("SUPER_ADMIN")).toBe(true);
    expect(isAdmin("USER")).toBe(false);
    expect(isSuperAdmin("SUPER_ADMIN")).toBe(true);
    expect(isSuperAdmin("ADMIN")).toBe(false);
  });
});

describe("enquiry validation", () => {
  const valid = {
    name: "Rahim Uddin",
    email: "rahim@example.com",
    type: "Website Development",
    timeline: "Within 2–4 weeks",
    message: "I need a website for my shop.",
    turnstileToken: "token",
  };

  it("accepts a valid enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("rejects honeypot-filled submissions (bots)", () => {
    const result = enquirySchema.safeParse({
      ...valid,
      website: "https://spam.example",
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing Turnstile token", () => {
    const { turnstileToken: _omit, ...withoutToken } = valid;
    expect(enquirySchema.safeParse(withoutToken).success).toBe(false);
  });

  it("rejects unknown enquiry types and bad emails", () => {
    expect(
      enquirySchema.safeParse({ ...valid, type: "Hacking" }).success,
    ).toBe(false);
    expect(
      enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success,
    ).toBe(false);
  });
});

describe("rate limiter", () => {
  beforeEach(() => resetRateLimits());

  it("allows up to the limit then blocks with retry-after", () => {
    const now = 1_000_000;
    for (let i = 0; i < 5; i++) {
      expect(rateLimit("k", 5, 60_000, now + i).ok).toBe(true);
    }
    const blocked = rateLimit("k", 5, 60_000, now + 10);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("recovers after the window passes", () => {
    const now = 2_000_000;
    for (let i = 0; i < 3; i++) rateLimit("k2", 3, 60_000, now);
    expect(rateLimit("k2", 3, 60_000, now + 61_000).ok).toBe(true);
  });

  it("keeps keys independent", () => {
    rateLimit("a", 1, 60_000, 1000);
    expect(rateLimit("a", 1, 60_000, 1001).ok).toBe(false);
    expect(rateLimit("b", 1, 60_000, 1001).ok).toBe(true);
  });
});

describe("login gate token", () => {
  it("accepts a fresh token", () => {
    const token = createLoginGateToken(1_000_000);
    expect(verifyLoginGateToken(token, 1_000_001)).toBe(true);
  });

  it("rejects expired, tampered and missing tokens", () => {
    const token = createLoginGateToken(1_000_000);
    expect(verifyLoginGateToken(token, 1_000_000 + 6 * 60 * 1000)).toBe(false);
    expect(verifyLoginGateToken(`${token}x`, 1_000_001)).toBe(false);
    expect(verifyLoginGateToken("garbage", 1_000_001)).toBe(false);
    expect(verifyLoginGateToken(null)).toBe(false);
    expect(verifyLoginGateToken(undefined)).toBe(false);
  });
});

describe("turnstile verification", () => {
  it("fails closed in production when not configured", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    const { verifyTurnstile } = await import("@/lib/security/turnstile");
    const result = await verifyTurnstile("any-token", "127.0.0.1");
    expect(result.ok).toBe(false);
    expect(result.reason).toBe("turnstile_not_configured");
    vi.unstubAllEnvs();
  });

  it("rejects when Cloudflare says no", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "site-key");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret-key");
    const { verifyTurnstile } = await import("@/lib/security/turnstile");
    const fakeFetch = vi.fn(async () =>
      Response.json({ success: false, "error-codes": ["invalid-input-response"] }),
    ) as unknown as typeof fetch;
    const result = await verifyTurnstile("bad-token", "127.0.0.1", fakeFetch);
    expect(result.ok).toBe(false);
    expect(result.errorCodes).toContain("invalid-input-response");
    vi.unstubAllEnvs();
  });

  it("accepts when Cloudflare says yes", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "site-key");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret-key");
    const { verifyTurnstile } = await import("@/lib/security/turnstile");
    const fakeFetch = vi.fn(async () =>
      Response.json({ success: true }),
    ) as unknown as typeof fetch;
    const result = await verifyTurnstile("good-token", "127.0.0.1", fakeFetch);
    expect(result.ok).toBe(true);
    vi.unstubAllEnvs();
  });
});

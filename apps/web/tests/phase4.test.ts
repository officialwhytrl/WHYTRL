import { describe, expect, it } from "vitest";
import {
  generateApiKey,
  hasScope,
  hashApiKey,
  parseBearer,
  sanitizeScopes,
} from "@/lib/api-keys";
import {
  signWebhookPayload,
  signatureHeader,
  validateWebhookUrl,
} from "@/lib/webhooks";
import {
  base32Decode,
  base32Encode,
  generateRecoveryCodes,
  hashRecoveryCode,
  hotp,
  makeStepUpToken,
  matchRecoveryCode,
  otpauthUrl,
  totp,
  verifyStepUpToken,
  verifyTotp,
} from "@/lib/totp";
import { encryptSecret, decryptSecret } from "@/lib/security/secret-box";
import { notificationFor } from "@/lib/notifications";
import { estimateQuote } from "@/lib/quote";
import { courseSlug, courses } from "@/data/courses";
import {
  careerApplicationSchema,
  partnerApplicationSchema,
} from "@whytrl/shared";

describe("developer API keys", () => {
  it("generates wtrl_ keys whose hash matches and raw key is not the hash", () => {
    const key = generateApiKey();
    expect(key.raw).toMatch(/^wtrl_[A-Za-z0-9_-]{40,}$/);
    expect(key.keyHash).toBe(hashApiKey(key.raw));
    expect(key.keyHash).not.toContain(key.raw);
    expect(key.prefix).toBe(key.raw.slice(0, 11));
    expect(key.last4).toBe(key.raw.slice(-4));
    expect(generateApiKey().raw).not.toBe(key.raw);
  });

  it("parses Bearer headers and enforces scopes", () => {
    expect(parseBearer(new Request("http://x.test"))).toBeNull();
    expect(
      parseBearer(new Request("http://x.test", { headers: { authorization: "Bearer wtrl_abc" } })),
    ).toBe("wtrl_abc");
    expect(
      parseBearer(new Request("http://x.test", { headers: { authorization: "Basic abc" } })),
    ).toBe("");
    expect(hasScope(["read:courses"], "read:courses")).toBe(true);
    expect(hasScope(["read:courses"], "read:products")).toBe(false);
    expect(sanitizeScopes(["read:courses", "admin:all", "read:courses", 42])).toEqual([
      "read:courses",
    ]);
    expect(sanitizeScopes("read:courses")).toEqual([]);
  });
});

describe("webhook signing", () => {
  it("produces the HMAC-SHA256 of '<timestamp>.<body>'", () => {
    // Known vector: HMAC_SHA256("secret", "1700000000.{\"a\":1}")
    expect(signWebhookPayload("secret", 1700000000, '{"a":1}')).toBe(
      "49f24e537407743fa4a0242bb63b94b9a47ee99cbbe071ccd8a22550ae411686",
    );
  });

  it("formats the signature header", () => {
    const header = signatureHeader("s", 42, "body");
    expect(header).toMatch(/^t=42,v1=[0-9a-f]{64}$/);
    expect(header).toContain(signWebhookPayload("s", 42, "body"));
  });
});

describe("webhook SSRF guard", () => {
  it("accepts public https URLs", () => {
    expect(validateWebhookUrl("https://example.com/hooks/whytrl").ok).toBe(true);
    expect(validateWebhookUrl("https://hooks.example.co.uk/x?y=1").ok).toBe(true);
    expect(validateWebhookUrl("https://8.8.8.8/hook").ok).toBe(true);
  });

  it("rejects non-https, credentials and local/private hosts", () => {
    const bad = [
      "http://example.com/hook",
      "https://user:pass@example.com/hook",
      "https://localhost/hook",
      "https://foo.localhost/hook",
      "https://intranet/hook",
      "https://service.local/hook",
      "https://service.internal/hook",
      "https://127.0.0.1/hook",
      "https://10.0.0.5/hook",
      "https://172.16.4.4/hook",
      "https://172.31.255.255/hook",
      "https://192.168.1.1/hook",
      "https://169.254.169.254/latest/meta-data",
      "https://0.0.0.0/hook",
      "https://100.64.1.1/hook",
      "https://[::1]/hook",
      "https://[fe80::1]/hook",
      "https://[fd00::1]/hook",
      "https://[::ffff:127.0.0.1]/hook",
      "not a url",
    ];
    for (const url of bad) {
      expect(validateWebhookUrl(url).ok, url).toBe(false);
    }
  });
});

describe("TOTP (RFC 4226 / 6238)", () => {
  // RFC test secret: ASCII "12345678901234567890"
  const secret = base32Encode(Buffer.from("12345678901234567890", "ascii"));

  it("base32 round-trips and matches the RFC secret encoding", () => {
    expect(secret).toBe("GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ");
    expect(base32Decode(secret).toString("ascii")).toBe("12345678901234567890");
  });

  it("matches RFC 4226 HOTP vectors", () => {
    const expected = [
      "755224", "287082", "359152", "969429", "338314",
      "254676", "287922", "162583", "399871", "520489",
    ];
    expected.forEach((code, counter) => {
      expect(hotp(secret, counter)).toBe(code);
    });
  });

  it("matches RFC 6238 TOTP vectors (8-digit, SHA-1)", () => {
    expect(totp(secret, 59_000, 8)).toBe("94287082");
    expect(totp(secret, 1111111109_000, 8)).toBe("07081804");
    expect(totp(secret, 1111111111_000, 8)).toBe("14050471");
    expect(totp(secret, 1234567890_000, 8)).toBe("89005924");
    expect(totp(secret, 2000000000_000, 8)).toBe("69279037");
  });

  it("verifies within ±1 step and rejects wrong codes", () => {
    const at = 1_700_000_000_000;
    const code = totp(secret, at);
    expect(verifyTotp(secret, code, at)).toBe(true);
    expect(verifyTotp(secret, code, at + 30_000)).toBe(true);
    expect(verifyTotp(secret, code, at + 90_000)).toBe(false);
    expect(verifyTotp(secret, "000000", at)).toBe(code === "000000");
    expect(verifyTotp(secret, "abcdef", at)).toBe(false);
  });

  it("builds otpauth URLs and recovery codes", () => {
    const url = otpauthUrl(secret, "user@example.com");
    expect(url.startsWith("otpauth://totp/WHYTRL%3Auser%40example.com?")).toBe(true);
    expect(url).toContain(`secret=${secret}`);
    expect(url).toContain("issuer=WHYTRL");
    const codes = generateRecoveryCodes(8);
    expect(codes).toHaveLength(8);
    expect(new Set(codes).size).toBe(8);
    const hashes = codes.map(hashRecoveryCode);
    expect(matchRecoveryCode(codes[0]!, hashes)).toBe(hashes[0]);
    expect(matchRecoveryCode(codes[0]!.toLowerCase().replace(/-/g, ""), hashes)).toBe(hashes[0]);
    expect(matchRecoveryCode("XXXX-XXXX-XXXX", hashes)).toBeNull();
  });

  it("step-up tokens are user-bound and expire", () => {
    const now = 1_700_000_000_000;
    const token = makeStepUpToken("user-1", now);
    expect(verifyStepUpToken(token, "user-1", now)).toBe(true);
    expect(verifyStepUpToken(token, "user-2", now)).toBe(false);
    expect(verifyStepUpToken(token, "user-1", now + 9 * 3600_000)).toBe(false);
    expect(verifyStepUpToken(`${token}x`, "user-1", now)).toBe(false);
    expect(verifyStepUpToken(undefined, "user-1", now)).toBe(false);
  });
});

describe("secret box", () => {
  it("encrypts and decrypts round-trip, ciphertext hides plaintext", () => {
    const stored = encryptSecret("whsec_example-secret-value");
    expect(stored).not.toContain("whsec_example");
    expect(decryptSecret(stored)).toBe("whsec_example-secret-value");
    expect(encryptSecret("x")).not.toBe(encryptSecret("x")); // random IV
    expect(() => decryptSecret("bogus")).toThrow();
  });
});

describe("admin notifications", () => {
  it("builds titles and deep links per kind", () => {
    expect(notificationFor("enquiry.created", { id: "1", label: "Website Development" })).toMatchObject({
      title: "New enquiry",
      href: "/admin/enquiries",
      entityId: "1",
    });
    expect(notificationFor("ticket.created", { label: "WTR-ABC123" }).body).toContain("WTR-ABC123");
    expect(notificationFor("booking.created").href).toBe("/admin/bookings");
    expect(notificationFor("subscriber.created").href).toBe("/admin/subscribers");
    expect(notificationFor("feedback.created", { label: "/courses" }).body).toContain("/courses");
  });
});

describe("quote estimator", () => {
  it("returns a sane, ordered effort range (never a price)", () => {
    const small = estimateQuote({ siteType: "landing", pages: 1, features: [] });
    const big = estimateQuote({
      siteType: "webapp",
      pages: 40,
      features: ["accounts", "admin", "payments", "api"],
    });
    expect(small.minDays).toBeGreaterThan(0);
    expect(small.maxDays).toBeGreaterThan(small.minDays);
    expect(big.minDays).toBeGreaterThan(small.maxDays);
    expect(big.labelEn).toContain("weeks");
    expect(small.summaryEn).toContain("not a price");
    expect(small.summaryEn).not.toMatch(/৳|\$|BDT|taka/i);
  });

  it("more pages/features never shrink the estimate", () => {
    const base = estimateQuote({ siteType: "business", pages: 5, features: [] });
    const morePages = estimateQuote({ siteType: "business", pages: 20, features: [] });
    const moreFeatures = estimateQuote({
      siteType: "business",
      pages: 5,
      features: ["cms", "multilingual"],
    });
    expect(morePages.maxDays).toBeGreaterThan(base.maxDays);
    expect(moreFeatures.minDays).toBeGreaterThan(base.minDays);
    // Unknown ids fall back safely instead of crashing.
    expect(estimateQuote({ siteType: "nope", pages: 0, features: ["nope"] }).maxDays).toBeGreaterThan(0);
  });
});

describe("course slugs", () => {
  it("all 186 slugs are unique and URL-safe", () => {
    expect(courses).toHaveLength(186);
    const slugs = courses.map((c) => courseSlug(c.name));
    expect(new Set(slugs).size).toBe(186);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it("spells out symbols so C, C++ and C# differ", () => {
    expect(courseSlug("C")).toBe("c");
    expect(courseSlug("C++")).toBe("c-plus-plus");
    expect(courseSlug("C#")).toBe("c-sharp");
    expect(courseSlug("Next.js")).toBe("next-js");
    expect(courseSlug("UI/UX Design")).toBe("ui-ux-design");
  });
});

describe("application schemas", () => {
  const base = {
    name: "Test Person",
    email: "person@example.com",
    message: "Hello WHYTRL, here is my introduction message.",
    turnstileToken: "token",
  };
  it("accepts valid career and partner applications", () => {
    expect(careerApplicationSchema.safeParse({ ...base, area: "Software development" }).success).toBe(true);
    expect(partnerApplicationSchema.safeParse({ ...base, area: "Technology partner" }).success).toBe(true);
  });
  it("rejects honeypot, bad area and bad portfolio URL", () => {
    expect(
      careerApplicationSchema.safeParse({ ...base, area: "Software development", website: "spam" }).success,
    ).toBe(false);
    expect(careerApplicationSchema.safeParse({ ...base, area: "CEO" }).success).toBe(false);
    expect(
      partnerApplicationSchema.safeParse({ ...base, area: "Technology partner", portfolioUrl: "not-a-url" }).success,
    ).toBe(false);
  });
});

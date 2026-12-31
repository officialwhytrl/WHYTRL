import { describe, expect, it } from "vitest";
import { feedbackSchema, newsletterSchema } from "@whytrl/shared";
import {
  generateUnsubscribeToken,
  hashUnsubscribeToken,
  isValidTokenFormat,
  tokenHashMatches,
} from "@/lib/newsletter-token";
import { answerQuestion } from "@/lib/assistant";

describe("newsletter validation", () => {
  it("accepts a valid signup", () => {
    const r = newsletterSchema.safeParse({
      email: "person@example.com",
      lang: "bn",
      source: "footer",
      website: "",
      turnstileToken: "token",
    });
    expect(r.success).toBe(true);
  });
  it("rejects bad email and honeypot", () => {
    expect(
      newsletterSchema.safeParse({ email: "nope", turnstileToken: "t" }).success,
    ).toBe(false);
    expect(
      newsletterSchema.safeParse({
        email: "a@b.com",
        website: "spam",
        turnstileToken: "t",
      }).success,
    ).toBe(false);
  });
});

describe("feedback validation", () => {
  it("accepts site-relative paths only", () => {
    expect(
      feedbackSchema.safeParse({ path: "/products", helpful: true }).success,
    ).toBe(true);
    expect(
      feedbackSchema.safeParse({ path: "https://evil.example", helpful: true })
        .success,
    ).toBe(false);
  });
});

describe("unsubscribe tokens", () => {
  it("generates valid-format tokens and stable hashes", () => {
    const token = generateUnsubscribeToken();
    expect(isValidTokenFormat(token)).toBe(true);
    expect(hashUnsubscribeToken(token)).toBe(hashUnsubscribeToken(token));
    expect(hashUnsubscribeToken(token)).not.toContain(token);
    expect(tokenHashMatches(hashUnsubscribeToken(token), hashUnsubscribeToken(token))).toBe(true);
    expect(tokenHashMatches(hashUnsubscribeToken(token), hashUnsubscribeToken("other"))).toBe(false);
    expect(isValidTokenFormat("short")).toBe(false);
  });
});

describe("site assistant (site knowledge only)", () => {
  it("answers product questions from real data", () => {
    const a = answerQuestion("What is Cyberlocked?", "en");
    expect(a.matched).toBe(true);
    expect(a.text).toContain("Cyberlocked");
    expect(a.links[0]?.href).toBe("/products/cyberlocked");
  });
  it("answers course questions", () => {
    const a = answerQuestion("Do you have a Python course?", "en");
    expect(a.matched).toBe(true);
    expect(a.text).toContain("Python");
  });
  it("routes unknown questions to humans instead of inventing", () => {
    const a = answerQuestion("What is the capital of Mars colony law?", "en");
    expect(a.matched).toBe(false);
    expect(a.links.some((l) => l.href.includes("mailto:officialwhytrl@gmail.com"))).toBe(true);
  });
  it("answers in Bangla", () => {
    const a = answerQuestion("যোগাযোগ কীভাবে করব?", "bn");
    expect(a.matched).toBe(true);
    expect(a.text).not.toContain("officialwhytrl@gmail.com");
    expect(a.text).toContain("যোগাযোগ পেজ");
  });
});

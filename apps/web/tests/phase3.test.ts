import { describe, expect, it } from "vitest";
import {
  csvCell,
  isPostPublic,
  isTicketReference,
  makeTicketReference,
  normalizeQuery,
  parsePagination,
  slugify,
  toCsv,
} from "@/lib/phase3";
import { ticketSchema, bookingSchema, contentPostSchema } from "@whytrl/shared";

describe("ticket reference", () => {
  it("has WTR-XXXXXX format and validates", () => {
    const ref = makeTicketReference(() => 0.5);
    expect(ref).toMatch(/^WTR-[A-Z2-9]{6}$/);
    expect(isTicketReference(ref)).toBe(true);
    expect(isTicketReference("WTR-123")).toBe(false);
    expect(isTicketReference("hello")).toBe(false);
  });
});

describe("CSV safety", () => {
  it("neutralizes spreadsheet formulas", () => {
    expect(csvCell("=SUM(A1:A9)")).toBe("'=SUM(A1:A9)");
    expect(csvCell("+cmd")).toBe("'+cmd");
    expect(csvCell("@mention")).toBe("'@mention");
    expect(csvCell("-2+3")).toBe("'-2+3");
  });
  it("quotes commas, quotes and newlines", () => {
    expect(csvCell('a,"b"\nc')).toBe('"a,""b""\nc"');
    expect(toCsv(["a", "b"], [[1, "=x"]])).toBe("a,b\r\n1,'=x");
  });
});

describe("search aggregate normalization", () => {
  it("lowercases, collapses space, caps length", () => {
    expect(normalizeQuery("  CyberLocked   AI ")).toBe("cyberlocked ai");
    expect(normalizeQuery("x".repeat(200))).toHaveLength(80);
  });
});

describe("API pagination", () => {
  it("clamps limit and offset", () => {
    expect(parsePagination(new URLSearchParams("limit=2"))).toEqual({ limit: 2, offset: 0 });
    expect(parsePagination(new URLSearchParams("limit=9999&offset=-5"))).toEqual({ limit: 100, offset: 0 });
    expect(parsePagination(new URLSearchParams("limit=abc"))).toEqual({ limit: 20, offset: 0 });
  });
});

describe("content slug + visibility", () => {
  it("slugifies titles", () => {
    expect(slugify("Hello WHYTRL World!")).toBe("hello-whytrl-world");
  });
  it("only published, due posts are public", () => {
    const now = new Date("2026-12-31T00:00:00Z");
    expect(isPostPublic({ status: "PUBLISHED", publishAt: null }, now)).toBe(true);
    expect(isPostPublic({ status: "DRAFT", publishAt: null }, now)).toBe(false);
    expect(isPostPublic({ status: "PUBLISHED", publishAt: new Date("2027-01-01T00:00:00Z") }, now)).toBe(false);
    expect(isPostPublic({ status: "PUBLISHED", publishAt: new Date("2026-12-01T00:00:00Z") }, now)).toBe(true);
  });
  it("validates post input and slug format", () => {
    expect(contentPostSchema.safeParse({ slug: "hello-world", titleEn: "Hello world" }).success).toBe(true);
    expect(contentPostSchema.safeParse({ slug: "Hello World", titleEn: "Hello world" }).success).toBe(false);
  });
});

describe("ticket/booking validation", () => {
  it("rejects honeypot-filled ticket", () => {
    const result = ticketSchema.safeParse({
      name: "Test User", email: "a@b.com", category: "General question",
      subject: "Help please", message: "I need some help please",
      website: "spam", turnstileToken: "x",
    });
    expect(result.success).toBe(false);
  });
  it("accepts a valid booking request", () => {
    const result = bookingSchema.safeParse({
      name: "Test User", email: "a@b.com", topic: "Course guidance",
      preferredAt: "Tomorrow evening", message: "I want course guidance",
      turnstileToken: "x",
    });
    expect(result.success).toBe(true);
  });
});

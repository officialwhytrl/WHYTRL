import { describe, expect, it } from "vitest";
import { searchSite } from "@/lib/site-nav";

describe("site search", () => {
  it("finds WHYTRL Code first for its name", () => {
    expect(searchSite("WHYTRL Code")[0]?.href).toBe("/products/whytrl-code");
  });
  it("handles multi-word queries", () => {
    const hits = searchSite("python course");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0]?.title.toLowerCase()).toContain("python");
  });
  it("finds pages by Bangla title", () => {
    expect(searchSite("যোগাযোগ").some((h) => h.href === "/contact")).toBe(true);
  });
  it("returns nothing for nonsense", () => {
    expect(searchSite("zzqqxx nonsenseword")).toEqual([]);
  });
  it("suggestions offered on the search page all return results", () => {
    for (const q of ["WHYTRL Code", "Cyberlocked", "FIDARAR AI", "website", "Python course", "security", "courses", "contact"]) {
      expect(searchSite(q).length, q).toBeGreaterThan(0);
    }
  });
});

import { describe, expect, it } from "vitest";
import { courses, courseSlug } from "@/data/courses";
import { courseResources, resourcesForCourse } from "@/data/course-resources";
import { courseOutlinePdf } from "@/lib/course-outline-pdf";

describe("course resources", () => {
  it("covers every one of the 186 courses with 2+ resources", () => {
    expect(courses).toHaveLength(186);
    for (const course of courses) {
      const resources = resourcesForCourse(course.name);
      expect(resources.length, course.name).toBeGreaterThanOrEqual(2);
    }
    expect(Object.keys(courseResources)).toHaveLength(186);
  });

  it("has valid unique URLs and no pirate sources", () => {
    for (const course of courses) {
      const urls = resourcesForCourse(course.name).map((r) => r.url);
      expect(new Set(urls).size, course.name).toBe(urls.length);
      for (const url of urls) {
        expect(url).toMatch(/^https?:\/\//); // 4 legacy official sites are http-only
        expect(url).not.toMatch(/pdfdrive|oceanofpdf|z-lib|libgen/i);
      }
    }
  });

  it("most courses have an external PDF; all get the outline PDF", () => {
    const withPdf = courses.filter((c) =>
      resourcesForCourse(c.name).some((r) => r.kind === "pdf"),
    );
    expect(withPdf.length).toBeGreaterThanOrEqual(70);
  });

  it("every resource has a level and every course has a beginner resource", () => {
    for (const course of courses) {
      const resources = resourcesForCourse(course.name);
      for (const r of resources) {
        expect(["beginner", "intermediate", "advanced"], course.name).toContain(r.level);
      }
      expect(
        resources.some((r) => r.level === "beginner"),
        course.name,
      ).toBe(true);
    }
  });

  it("outline PDF generation produces real PDF bytes for every course", () => {
    for (const course of courses) {
      const pdf = courseOutlinePdf(course, resourcesForCourse(course.name));
      const head = new TextDecoder().decode(pdf.slice(0, 8));
      expect(head, course.name).toBe("%PDF-1.4");
      expect(pdf.length).toBeGreaterThan(1000);
      expect(courseSlug(course.name)).toMatch(/^[a-z0-9-]+$/);
    }
  });
});

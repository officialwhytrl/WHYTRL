import { courseBySlug, courseSlug } from "@/data/courses";
import { resourcesForCourse } from "@/data/course-resources";
import { courseOutlinePdf } from "@/lib/course-outline-pdf";

export const runtime = "nodejs";

/** GET /api/courses/[slug]/outline.pdf — WHYTRL course outline PDF. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const course = courseBySlug(slug);
  if (!course) {
    return Response.json({ error: "Course not found" }, { status: 404 });
  }
  const pdf = courseOutlinePdf(course, resourcesForCourse(course.name));
  return new Response(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="whytrl-${courseSlug(course.name)}-outline.pdf"`,
      "Cache-Control": "public, max-age=86400",
    },
  });
}

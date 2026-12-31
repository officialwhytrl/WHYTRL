import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { courseBySlug, courseCategories, courseSlug, courses } from "@/data/courses";
import { CourseDetail } from "@/components/pages/Phase4Public";
import { env } from "@/lib/env";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: courseSlug(c.name) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = courseBySlug(slug);
  if (!course) return { title: "Course not found" };
  const category = courseCategories.find((c) => c.id === course.category);
  const description = `Ask WHYTRL about the ${course.name} course${category ? ` (${category.en})` : ""} — one of 186 subjects in the WHYTRL catalogue. Scope and pace are agreed with you directly.`;
  return {
    title: `${course.name} course`,
    description,
    alternates: { canonical: `/courses/${slug}` },
    openGraph: {
      title: `${course.name} course — WHYTRL`,
      description,
      ...(course.logo ? { images: [course.logo] } : {}),
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courseBySlug(slug);
  if (!course) notFound();
  const base = env.siteUrl.replace(/\/$/, "");
  const category = courseCategories.find((c) => c.id === course.category);
  // Honest Course structured data: no price, duration or rating claims —
  // those are agreed per learner and are not published.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${course.name} course`,
    description: `Learn ${course.name} with WHYTRL. Ask us about scope and pace for your goal.`,
    url: `${base}/courses/${slug}`,
    ...(course.logo ? { image: `${base}${course.logo}` } : {}),
    ...(category ? { about: category.en } : {}),
    provider: {
      "@type": "Organization",
      name: "WHYTRL — Why Technology And Research Labs",
      url: base,
    },
    inLanguage: ["en", "bn"],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CourseDetail course={course} />
    </>
  );
}

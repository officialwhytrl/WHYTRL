import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInsight, insights } from "@/data/insights";
import { InsightArticle } from "@/components/pages/Phase2";
import { env } from "@/lib/env";

export function generateStaticParams() {
  return insights.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) return { title: "Insight not found" };
  return {
    title: article.en.title,
    description: article.en.summary,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      title: `${article.en.title} — WHYTRL`,
      description: article.en.summary,
      type: "article",
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();
  const base = env.siteUrl.replace(/\/$/, "");
  const months: Record<string, string> = {
    January: "01", February: "02", March: "03", April: "04", May: "05",
    June: "06", July: "07", August: "08", September: "09", October: "10",
    November: "11", December: "12",
  };
  const [monthName, year] = article.dateLabel.split(" ");
  const datePublished =
    monthName && year && months[monthName] ? `${year}-${months[monthName]}` : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.en.title,
    description: article.en.summary,
    url: `${base}/insights/${article.slug}`,
    inLanguage: ["en", "bn"],
    ...(datePublished ? { datePublished } : {}),
    author: { "@type": "Organization", name: "WHYTRL", url: base },
    publisher: {
      "@type": "Organization",
      name: "WHYTRL — Why Technology And Research Labs",
      logo: { "@type": "ImageObject", url: `${base}/assets/brand/whytrl-logo.jpg` },
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <InsightArticle article={article} />
    </>
  );
}

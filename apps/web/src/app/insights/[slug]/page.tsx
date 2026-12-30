import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInsight, insights } from "@/data/insights";
import { InsightArticle } from "@/components/pages/Phase2";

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
  return <InsightArticle article={article} />;
}

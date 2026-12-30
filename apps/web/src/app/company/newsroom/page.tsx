import type { Metadata } from "next";
import { publishedPosts } from "@/lib/phase3";
import { NewsroomPage } from "@/components/pages/Company";

export const metadata: Metadata = {
  title: "Newsroom",
  description: "Announcements from WHYTRL — published when there is something real to announce.",
  alternates: { canonical: "/company/newsroom" },
  openGraph: { title: "Newsroom — WHYTRL", description: "Announcements from WHYTRL — published when there is something real to announce." },
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const dbPosts = await publishedPosts("NEWS");
  const posts = dbPosts.map((post) => ({
    slug: post.slug,
    titleEn: post.titleEn,
    titleBn: post.titleBn,
    summaryEn: post.summaryEn,
    summaryBn: post.summaryBn,
    bodyEn: post.bodyEn,
    bodyBn: post.bodyBn,
    dateLabel: (post.publishAt ?? post.createdAt).toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    }),
  }));
  return <NewsroomPage posts={posts} />;
}

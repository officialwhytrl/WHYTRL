import { pageMetadata } from "@/lib/seo";
import { publishedPosts } from "@/lib/phase3";
import { InsightsIndex } from "@/components/pages/Phase2";

export const metadata = pageMetadata({
  title: "Insights",
  description: "WHYTRL insights: method, product family, learning in public.",
  path: "/insights",
});

export const dynamic = "force-dynamic";

export default async function Page() {
  const dbPosts = await publishedPosts("INSIGHT");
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
  return <InsightsIndex posts={posts} />;
}

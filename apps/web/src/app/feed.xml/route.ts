import { insights } from "@/data/insights";
import { env } from "@/lib/env";
import { publishedPosts } from "@/lib/phase3";

export const dynamic = "force-dynamic";

function esc(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** RSS feed: static insights + published CMS posts. */
export async function GET() {
  const base = env.siteUrl.replace(/\/$/, "");
  const posts = await publishedPosts();
  const items = [
    ...posts.map((p) => ({
      title: p.titleEn,
      link: p.kind === "INSIGHT" ? `${base}/insights` : `${base}/company/newsroom`,
      description: p.summaryEn || p.bodyEn.slice(0, 300),
      date: (p.publishAt ?? p.createdAt).toUTCString(),
      guid: `whytrl-post-${p.slug}`, guidIsPermaLink: false,
    })),
    ...insights.map((a) => ({
      title: a.en.title,
      link: `${base}/insights/${a.slug}`,
      description: a.en.summary,
      date: new Date("2026-12-01T00:00:00Z").toUTCString(),
      guid: `${base}/insights/${a.slug}`, guidIsPermaLink: true,
    })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml"/>
<title>WHYTRL — Why Technology And Research Labs</title>
<link>${base}</link>
<description>Insights and announcements from WHYTRL. Ask why, build how.</description>
<language>en</language>
${items.map((i) => `<item><title>${esc(i.title)}</title><link>${i.link}</link><guid isPermaLink="${i.guidIsPermaLink}">${i.guid}</guid><pubDate>${i.date}</pubDate><description>${esc(i.description)}</description></item>`).join("\n")}
</channel></rss>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=900" },
  });
}

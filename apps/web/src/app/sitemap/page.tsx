import { pageMetadata } from "@/lib/seo";
import { SitemapPage } from "@/components/pages/Phase2";

export const metadata = pageMetadata({
  title: "Sitemap",
  description: "Every public WHYTRL page, grouped.",
  path: "/sitemap",
});

export default function Page() {
  return <SitemapPage />;
}

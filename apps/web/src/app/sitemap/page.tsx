import type { Metadata } from "next";
import { SitemapPage } from "@/components/pages/Phase2";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Every public WHYTRL page, grouped.",
  alternates: { canonical: "/sitemap" },
  openGraph: { title: "Sitemap — WHYTRL", description: "Every public WHYTRL page, grouped." },
};

export default function Page() {
  return <SitemapPage />;
}

import type { Metadata } from "next";
import { SearchPage } from "@/components/pages/Info";

export const metadata: Metadata = {
  title: "Search",
  description: "Search WHYTRL products, services, courses and pages.",
  alternates: { canonical: "/search" },
  openGraph: { title: "Search — WHYTRL", description: "Search WHYTRL products, services, courses and pages." },
};

export default function Page() {
  return <SearchPage />;
}

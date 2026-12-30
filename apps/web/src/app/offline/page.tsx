import type { Metadata } from "next";
import { OfflinePage } from "@/components/pages/Phase2";

export const metadata: Metadata = {
  title: "Offline",
  description: "WHYTRL offline page.",
  alternates: { canonical: "/offline" },
  robots: { index: false, follow: false },
  openGraph: { title: "Offline — WHYTRL", description: "WHYTRL offline page." },
};

export default function Page() {
  return <OfflinePage />;
}

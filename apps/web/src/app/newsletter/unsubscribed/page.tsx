import type { Metadata } from "next";
import { UnsubscribedPage } from "@/components/pages/Phase2";

export const metadata: Metadata = {
  title: "Unsubscribed",
  description: "You are unsubscribed from the WHYTRL newsletter.",
  alternates: { canonical: "/newsletter/unsubscribed" },
  robots: { index: false, follow: false },
  openGraph: { title: "Unsubscribed — WHYTRL", description: "You are unsubscribed from the WHYTRL newsletter." },
};

export default function Page() {
  return <UnsubscribedPage />;
}

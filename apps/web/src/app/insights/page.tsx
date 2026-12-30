import type { Metadata } from "next";
import { InsightsIndex } from "@/components/pages/Phase2";

export const metadata: Metadata = {
  title: "Insights",
  description: "WHYTRL insights: method, product family, learning in public.",
  alternates: { canonical: "/insights" },
  openGraph: { title: "Insights — WHYTRL", description: "WHYTRL insights: method, product family, learning in public." },
};

export default function Page() {
  return <InsightsIndex />;
}

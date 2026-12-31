import type { Metadata } from "next";
import { QuotePage } from "@/components/pages/Phase4Public";

export const metadata: Metadata = {
  title: "Quote estimator",
  description:
    "Estimate the build effort for your website or software project with WHYTRL. An honest effort range in days and weeks — not a price; the final quote is agreed after discussion.",
  alternates: { canonical: "/quote" },
  openGraph: {
    title: "Quote estimator — WHYTRL",
    description:
      "Choose your scope and see an honest effort range. Not a price — the final quote follows a discussion about your কেন.",
  },
};

export default function Page() {
  return <QuotePage />;
}

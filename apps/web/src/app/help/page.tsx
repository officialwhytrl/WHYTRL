import type { Metadata } from "next";
import { HelpPage } from "@/components/pages/Phase3Public";

export const metadata: Metadata = {
  title: "Help",
  description:
    "WHYTRL help centre and knowledge base: getting started, products, courses, account & login, and contact & support.",
  alternates: { canonical: "/help" },
  openGraph: {
    title: "Help — WHYTRL",
    description:
      "WHYTRL help centre and knowledge base: getting started, products, courses, account & login, and contact & support.",
  },
};

export default function Page() {
  return <HelpPage />;
}

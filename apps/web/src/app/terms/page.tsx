import type { Metadata } from "next";
import { TermsPage } from "@/components/pages/Info";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Plain-language terms for using the WHYTRL website and services.",
  alternates: { canonical: "/terms" },
  openGraph: { title: "Terms of Use — WHYTRL", description: "Plain-language terms for using the WHYTRL website and services." },
};

export default function Page() {
  return <TermsPage />;
}

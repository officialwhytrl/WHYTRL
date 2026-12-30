import type { Metadata } from "next";
import { PrivacyPage } from "@/components/pages/Info";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "WHYTRL privacy policy in plain language: enquiries, Google/Microsoft accounts, essential cookies, no tracking, no data selling.",
  alternates: { canonical: "/privacy" },
  openGraph: { title: "Privacy Policy — WHYTRL", description: "WHYTRL privacy policy in plain language: enquiries, Google/Microsoft accounts, essential cookies, no tracking, no data selling." },
};

export default function Page() {
  return <PrivacyPage />;
}

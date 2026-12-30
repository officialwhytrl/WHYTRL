import type { Metadata } from "next";
import { SecurityPage } from "@/components/pages/Info";

export const metadata: Metadata = {
  title: "Security",
  description: "How WHYTRL protects accounts and data: Google/Microsoft sign-in, Turnstile human verification, role-based access, rate limits and audit logs.",
  alternates: { canonical: "/security" },
  openGraph: { title: "Security — WHYTRL", description: "How WHYTRL protects accounts and data: Google/Microsoft sign-in, Turnstile human verification, role-based access, rate limits and audit logs." },
};

export default function Page() {
  return <SecurityPage />;
}

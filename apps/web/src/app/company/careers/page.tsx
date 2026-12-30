import type { Metadata } from "next";
import { CareersPage } from "@/components/pages/Company";

export const metadata: Metadata = {
  title: "Careers",
  description: "Work with WHYTRL. No open roles listed right now — introduce yourself anyway.",
  alternates: { canonical: "/company/careers" },
  openGraph: { title: "Careers — WHYTRL", description: "Work with WHYTRL. No open roles listed right now — introduce yourself anyway." },
};

export default function Page() {
  return <CareersPage />;
}

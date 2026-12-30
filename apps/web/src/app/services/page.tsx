import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/Info";

export const metadata: Metadata = {
  title: "Services",
  description: "WHYTRL services: website development, software, UI/UX design, social media marketing, research and prototyping.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services — WHYTRL", description: "WHYTRL services: website development, software, UI/UX design, social media marketing, research and prototyping." },
};

export default function Page() {
  return <ServicesPage />;
}

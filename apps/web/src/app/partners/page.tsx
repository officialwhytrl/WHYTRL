import type { Metadata } from "next";
import { PartnersPage } from "@/components/pages/Phase4Public";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Partner with WHYTRL — Why Technology And Research Labs. Like URDHO, our partner team. Introduce your organisation and start with কেন.",
  alternates: { canonical: "/partners" },
  openGraph: {
    title: "Partners — WHYTRL",
    description: "Build with WHYTRL. Introduce your organisation and start with কেন.",
  },
};

export default function Page() {
  return <PartnersPage />;
}

import type { Metadata } from "next";
import { SupportPage } from "@/components/pages/Info";

export const metadata: Metadata = {
  title: "Support",
  description: "WHYTRL support: FAQ, WhatsApp 01595-163116, email officialwhytrl@gmail.com and the project brief builder.",
  alternates: { canonical: "/support" },
  openGraph: { title: "Support — WHYTRL", description: "WHYTRL support: FAQ, WhatsApp 01595-163116, email officialwhytrl@gmail.com and the project brief builder." },
};

export default function Page() {
  return <SupportPage />;
}

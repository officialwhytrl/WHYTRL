import type { Metadata } from "next";
import { env } from "@/lib/env";
import { ContactPage } from "@/components/pages/Info";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact WHYTRL: email officialwhytrl@gmail.com, WhatsApp 01595-163116, or use the project brief builder.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — WHYTRL",
    description: "Start with your কেন. Email, WhatsApp or the project brief builder.",
  },
};

export default function Page() {
  return <ContactPage turnstileSiteKey={env.turnstileSiteKey} />;
}

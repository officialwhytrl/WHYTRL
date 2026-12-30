import type { Metadata } from "next";
import { PressPage } from "@/components/pages/Phase3Public";

export const metadata: Metadata = {
  title: "Press",
  description:
    "WHYTRL press and brand assets: downloadable logos, site colour palette, fact sheet, logo usage guidelines and media contact officialwhytrl@gmail.com.",
  alternates: { canonical: "/company/press" },
  openGraph: {
    title: "Press — WHYTRL",
    description:
      "WHYTRL press and brand assets: downloadable logos, site colour palette, fact sheet, logo usage guidelines and media contact.",
  },
};

export default function Page() {
  return <PressPage />;
}

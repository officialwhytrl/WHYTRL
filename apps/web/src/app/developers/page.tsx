import type { Metadata } from "next";
import { DevelopersPage } from "@/components/pages/Info";

export const metadata: Metadata = {
  title: "Developers",
  description: "Build with WHYTRL: platform architecture, GitHub and the security model. No vapourware APIs.",
  alternates: { canonical: "/developers" },
  openGraph: { title: "Developers — WHYTRL", description: "Build with WHYTRL: platform architecture, GitHub and the security model. No vapourware APIs." },
};

export default function Page() {
  return <DevelopersPage />;
}

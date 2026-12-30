import type { Metadata } from "next";
import { ChangelogPage } from "@/components/pages/Phase2";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Real milestones in the WHYTRL platform.",
  alternates: { canonical: "/changelog" },
  openGraph: { title: "Changelog — WHYTRL", description: "Real milestones in the WHYTRL platform." },
};

export default function Page() {
  return <ChangelogPage />;
}

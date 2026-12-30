import type { Metadata } from "next";
import { TeamPage } from "@/components/pages/Company";

export const metadata: Metadata = {
  title: "Team",
  description: "The people behind WHYTRL: founder MD. Bayojid Bostami and the WHYTRL × URDHO team.",
  alternates: { canonical: "/company/team" },
  openGraph: { title: "Team — WHYTRL", description: "The people behind WHYTRL: founder MD. Bayojid Bostami and the WHYTRL × URDHO team." },
};

export default function Page() {
  return <TeamPage />;
}

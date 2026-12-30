import type { Metadata } from "next";
import { StatusPage } from "@/components/pages/Phase2";

export const metadata: Metadata = {
  title: "Status",
  description: "Live WHYTRL platform status from the health endpoint.",
  alternates: { canonical: "/status" },
  openGraph: { title: "Status — WHYTRL", description: "Live WHYTRL platform status from the health endpoint." },
};

export default function Page() {
  return <StatusPage />;
}

import type { Metadata } from "next";
import { NewsroomPage } from "@/components/pages/Company";

export const metadata: Metadata = {
  title: "Newsroom",
  description: "Announcements from WHYTRL — published when there is something real to announce.",
  alternates: { canonical: "/company/newsroom" },
  openGraph: { title: "Newsroom — WHYTRL", description: "Announcements from WHYTRL — published when there is something real to announce." },
};

export default function Page() {
  return <NewsroomPage />;
}

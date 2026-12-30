import type { Metadata } from "next";
import { TicketsPage } from "@/components/pages/Phase3Public";

export const metadata: Metadata = {
  title: "Support tickets",
  description:
    "Open a WHYTRL support ticket, save your reference code, and check ticket status with your reference code and email address.",
  alternates: { canonical: "/support/tickets" },
  openGraph: {
    title: "Support tickets — WHYTRL",
    description:
      "Open a WHYTRL support ticket and check its status with your reference code and email address.",
  },
};

export default function Page() {
  return <TicketsPage />;
}

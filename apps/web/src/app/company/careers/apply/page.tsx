import type { Metadata } from "next";
import { CareersApplyPage } from "@/components/pages/Phase4Public";

export const metadata: Metadata = {
  title: "General application",
  description:
    "Introduce yourself to WHYTRL with a general application. No open roles are listed right now — this is an introduction, not an application for a specific vacancy.",
  alternates: { canonical: "/company/careers/apply" },
  openGraph: {
    title: "General application — WHYTRL Careers",
    description:
      "Introduce yourself to WHYTRL. No open roles listed right now; we read every introduction.",
  },
};

export default function Page() {
  return <CareersApplyPage />;
}

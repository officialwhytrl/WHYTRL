import { pageMetadata } from "@/lib/seo";
import { CareersApplyPage } from "@/components/pages/Phase4Public";

export const metadata = pageMetadata({
  title: "General application",
  description: "Introduce yourself to WHYTRL with a general application. No open roles are listed right now — this is an introduction, not an application for a specific vacancy.",
  path: "/company/careers/apply",
  ogTitle: "General application — WHYTRL Careers",
  ogDescription: "Introduce yourself to WHYTRL. No open roles listed right now; we read every introduction.",
});

export default function Page() {
  return <CareersApplyPage />;
}

import { pageMetadata } from "@/lib/seo";
import { CareersPage } from "@/components/pages/Company";

export const metadata = pageMetadata({
  title: "Careers",
  description: "Work with WHYTRL. No open roles listed right now — introduce yourself anyway.",
  path: "/company/careers",
});

export default function Page() {
  return <CareersPage />;
}

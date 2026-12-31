import { pageMetadata } from "@/lib/seo";
import { PrivacyPage } from "@/components/pages/Info";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "WHYTRL privacy policy in plain language: enquiries, Google/Microsoft accounts, essential cookies, no tracking, no data selling.",
  path: "/privacy",
});

export default function Page() {
  return <PrivacyPage />;
}

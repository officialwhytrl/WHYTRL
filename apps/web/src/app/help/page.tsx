import { pageMetadata } from "@/lib/seo";
import { HelpPage } from "@/components/pages/Phase3Public";

export const metadata = pageMetadata({
  title: "Help",
  description: "WHYTRL help centre and knowledge base: getting started, products, courses, account & login, and contact & support.",
  path: "/help",
});

export default function Page() {
  return <HelpPage />;
}

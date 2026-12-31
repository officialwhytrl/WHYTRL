import { pageMetadata } from "@/lib/seo";
import { SupportPage } from "@/components/pages/Info";

export const metadata = pageMetadata({
  title: "Support",
  description: "WHYTRL support: FAQ, email us and the project brief builder.",
  path: "/support",
});

export default function Page() {
  return <SupportPage />;
}

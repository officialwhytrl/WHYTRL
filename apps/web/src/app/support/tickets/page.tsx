import { pageMetadata } from "@/lib/seo";
import { TicketsPage } from "@/components/pages/Phase3Public";

export const metadata = pageMetadata({
  title: "Support tickets",
  description: "Open a WHYTRL support ticket, save your reference code, and check ticket status with your reference code and email address.",
  path: "/support/tickets",
  ogDescription: "Open a WHYTRL support ticket and check its status with your reference code and email address.",
});

export default function Page() {
  return <TicketsPage />;
}

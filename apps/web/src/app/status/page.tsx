import { pageMetadata } from "@/lib/seo";
import { StatusPage } from "@/components/pages/Phase2";

export const metadata = pageMetadata({
  title: "Status",
  description: "Live WHYTRL platform status from the health endpoint.",
  path: "/status",
});

export default function Page() {
  return <StatusPage />;
}

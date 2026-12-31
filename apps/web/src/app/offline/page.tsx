import { pageMetadata } from "@/lib/seo";
import { OfflinePage } from "@/components/pages/Phase2";

export const metadata = pageMetadata({
  title: "Offline",
  description: "WHYTRL offline page.",
  path: "/offline",
  robots: { index: false, follow: false },
});

export default function Page() {
  return <OfflinePage />;
}

import { pageMetadata } from "@/lib/seo";
import { UnsubscribedPage } from "@/components/pages/Phase2";

export const metadata = pageMetadata({
  title: "Unsubscribed",
  description: "You are unsubscribed from the WHYTRL newsletter.",
  path: "/newsletter/unsubscribed",
  robots: { index: false, follow: false },
});

export default function Page() {
  return <UnsubscribedPage />;
}

import { pageMetadata } from "@/lib/seo";
import { SavedPage } from "@/components/pages/Phase2";

export const metadata = pageMetadata({
  title: "Saved",
  description: "Your saved WHYTRL courses and products, stored on this device.",
  path: "/saved",
  robots: { index: false, follow: false },
});

export default function Page() {
  return <SavedPage />;
}

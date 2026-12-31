import { pageMetadata } from "@/lib/seo";
import { ChangelogPage } from "@/components/pages/Phase2";

export const metadata = pageMetadata({
  title: "Changelog",
  description: "Real milestones in the WHYTRL platform.",
  path: "/changelog",
});

export default function Page() {
  return <ChangelogPage />;
}

import { pageMetadata } from "@/lib/seo";
import { AccessibilityPage } from "@/components/pages/Phase2";

export const metadata = pageMetadata({
  title: "Accessibility",
  description: "Accessibility at WHYTRL: WCAG 2.2 AA target, reading settings, known limitations.",
  path: "/accessibility",
});

export default function Page() {
  return <AccessibilityPage />;
}

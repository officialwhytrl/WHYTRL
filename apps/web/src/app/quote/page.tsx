import { pageMetadata } from "@/lib/seo";
import { QuotePage } from "@/components/pages/Phase4Public";

export const metadata = pageMetadata({
  title: "Quote estimator",
  description: "Estimate the build effort for your website or software project with WHYTRL. An honest effort range in days and weeks — not a price; the final quote is agreed after discussion.",
  path: "/quote",
  ogDescription: "Choose your scope and see an honest effort range. Not a price — the final quote follows a discussion about your why.",
});

export default function Page() {
  return <QuotePage />;
}

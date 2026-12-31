import { pageMetadata } from "@/lib/seo";
import { TermsPage } from "@/components/pages/Info";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "Plain-language terms for using the WHYTRL website and services.",
  path: "/terms",
});

export default function Page() {
  return <TermsPage />;
}

import { pageMetadata } from "@/lib/seo";
import { PressPage } from "@/components/pages/Phase3Public";

export const metadata = pageMetadata({
  title: "Press",
  description: "WHYTRL press and brand assets: downloadable logos, site colour palette, fact sheet, logo usage guidelines and media contact through the contact page.",
  path: "/company/press",
  ogDescription: "WHYTRL press and brand assets: downloadable logos, site colour palette, fact sheet, logo usage guidelines and media contact.",
});

export default function Page() {
  return <PressPage />;
}

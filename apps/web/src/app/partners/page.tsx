import { pageMetadata } from "@/lib/seo";
import { PartnersPage } from "@/components/pages/Phase4Public";

export const metadata = pageMetadata({
  title: "Partners",
  description: "Partner with WHYTRL — Why Technology And Research Labs. Like URDHO, our partner team. Introduce your organisation and start with why.",
  path: "/partners",
  ogDescription: "Build with WHYTRL. Introduce your organisation and start with why.",
});

export default function Page() {
  return <PartnersPage />;
}

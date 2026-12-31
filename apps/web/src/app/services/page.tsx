import { pageMetadata } from "@/lib/seo";
import { ServicesPage } from "@/components/pages/Info";

export const metadata = pageMetadata({
  title: "Services",
  description: "WHYTRL services: website development, software, UI/UX design, social media marketing, research and prototyping.",
  path: "/services",
});

export default function Page() {
  return <ServicesPage />;
}

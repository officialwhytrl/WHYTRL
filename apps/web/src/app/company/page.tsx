import { pageMetadata } from "@/lib/seo";
import { CompanyIndex } from "@/components/pages/Company";

export const metadata = pageMetadata({
  title: "About",
  ogTitle: "About WHYTRL",
  description: "WHYTRL — Why Technology And Research Labs. Mission, vision and the কেন / কীভাবে philosophy, from Dhaka, Bangladesh to every country.",
  path: "/company",
});

export default function Page() {
  return <CompanyIndex />;
}

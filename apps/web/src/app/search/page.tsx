import { pageMetadata } from "@/lib/seo";
import { SearchPage } from "@/components/pages/Info";

export const metadata = pageMetadata({
  title: "Search",
  description: "Search WHYTRL products, services, courses and pages.",
  path: "/search",
});

export default function Page() {
  return <SearchPage />;
}

import { pageMetadata } from "@/lib/seo";
import { DevelopersPage } from "@/components/pages/Info";

export const metadata = pageMetadata({
  title: "Developers",
  description: "Build with WHYTRL: platform architecture, GitHub and the security model. No vapourware APIs.",
  path: "/developers",
});

export default function Page() {
  return <DevelopersPage />;
}

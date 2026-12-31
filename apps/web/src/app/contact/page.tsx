import { pageMetadata } from "@/lib/seo";
import { env } from "@/lib/env";
import { ContactPage } from "@/components/pages/Info";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact WHYTRL: email us, or use the project brief builder.",
  path: "/contact",
  ogDescription: "Start with your why. Email or the project brief builder.",
});

export default function Page() {
  return <ContactPage turnstileSiteKey={env.turnstileSiteKey} />;
}

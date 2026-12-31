import { env } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { SiteHome } from "@/components/site/SiteHome";

export const metadata = pageMetadata({
  title: "WHYTRL — Why Technology And Research Labs",
  absoluteTitle: true,
  description:
    "WHYTRL (Why Technology And Research Labs) is a technology and research company building websites, software and digital products — including Cyberlocked, FIDARAR AI, FIDARAR Business and WHYTRL Code. Ask কেন, build কীভাবে. Email officialwhytrl@gmail.com.",
  path: "/",
  ogDescription:
    "Ask কেন? Build কীভাবে। A technology and research company from Dhaka, Bangladesh, building for every country.",
});

export default function HomePage() {
  return <SiteHome turnstileSiteKey={env.turnstileSiteKey} />;
}

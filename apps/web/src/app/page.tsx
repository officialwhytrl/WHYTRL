import { env } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { SiteHome } from "@/components/site/SiteHome";

export const metadata = pageMetadata({
  title: "WHYTRL — Why Technology And Research Labs",
  absoluteTitle: true,
  description:
    "WHYTRL (Why Technology And Research Labs) builds websites, software and digital products — Cyberlocked, FIDARAR AI, FIDARAR Business and WHYTRL Code. Ask why, build how.",
  path: "/",
  ogDescription:
    "Ask why? Build how. A technology and research company from Dhaka, Bangladesh, building for every country.",
});

export default function HomePage() {
  return <SiteHome turnstileSiteKey={env.turnstileSiteKey} />;
}

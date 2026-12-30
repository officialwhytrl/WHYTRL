import { env } from "@/lib/env";
import { SiteHome } from "@/components/site/SiteHome";

export default function HomePage() {
  return <SiteHome turnstileSiteKey={env.turnstileSiteKey} />;
}

import { pageMetadata } from "@/lib/seo";
import { TeamPage } from "@/components/pages/Company";

export const metadata = pageMetadata({
  title: "Team",
  description: "The people behind WHYTRL: founder MD. Bayojid Bostami and the WHYTRL × URDHO team.",
  path: "/company/team",
});

export default function Page() {
  return <TeamPage />;
}

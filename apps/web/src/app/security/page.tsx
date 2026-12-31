import { pageMetadata } from "@/lib/seo";
import { SecurityPage } from "@/components/pages/Info";

export const metadata = pageMetadata({
  title: "Security",
  description: "How WHYTRL protects accounts and data: Google/Microsoft sign-in, Turnstile human verification, role-based access, rate limits and audit logs.",
  path: "/security",
});

export default function Page() {
  return <SecurityPage />;
}

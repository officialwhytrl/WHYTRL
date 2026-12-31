import { pageMetadata } from "@/lib/seo";
import { BookPage } from "@/components/pages/Phase3Public";

export const metadata = pageMetadata({
  title: "Book a consultation",
  description: "Request a WHYTRL consultation about a new website or project, Cyberlocked / FIDARAR products, course guidance or partnership. Request only — confirmed by email reply.",
  path: "/book",
  ogDescription: "Request a WHYTRL consultation. Request only — confirmed by email reply, not automatically.",
});

export default function Page() {
  return <BookPage />;
}

import type { Metadata } from "next";
import { BookPage } from "@/components/pages/Phase3Public";

export const metadata: Metadata = {
  title: "Book a consultation",
  description:
    "Request a WHYTRL consultation about a new website or project, Cyberlocked / FIDARAR products, course guidance or partnership. Request only — confirmed by email reply.",
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Book a consultation — WHYTRL",
    description:
      "Request a WHYTRL consultation. Request only — confirmed by email reply, not automatically.",
  },
};

export default function Page() {
  return <BookPage />;
}

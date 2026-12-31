import type { Metadata } from "next";
import { CoursesPage } from "@/components/pages/Info";

export const metadata: Metadata = {
  title: "Our Courses",
  description: "186 WHYTRL course subjects: programming languages, frameworks, tools, data, AI and design.",
  alternates: { canonical: "/courses" },
  openGraph: { title: "Our Courses — WHYTRL", description: "186 WHYTRL course subjects: programming languages, frameworks, tools, data, AI and design." },
};

export default function Page() {
  return <CoursesPage />;
}

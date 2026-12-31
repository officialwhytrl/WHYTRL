import { pageMetadata } from "@/lib/seo";
import { CoursesPage } from "@/components/pages/Info";

export const metadata = pageMetadata({
  title: "Our Courses",
  description: "186 WHYTRL course subjects: programming languages, frameworks, tools, data, AI and design.",
  path: "/courses",
});

export default function Page() {
  return <CoursesPage />;
}

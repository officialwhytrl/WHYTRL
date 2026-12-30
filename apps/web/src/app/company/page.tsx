import type { Metadata } from "next";
import { CompanyIndex } from "@/components/pages/Company";

export const metadata: Metadata = {
  title: "About WHYTRL",
  description: "WHYTRL — Why Technology And Research Labs. Mission, vision and the কেন / কীভাবে philosophy, from Dhaka, Bangladesh to every country.",
  alternates: { canonical: "/company" },
  openGraph: { title: "About WHYTRL — WHYTRL", description: "WHYTRL — Why Technology And Research Labs. Mission, vision and the কেন / কীভাবে philosophy, from Dhaka, Bangladesh to every country." },
};

export default function Page() {
  return <CompanyIndex />;
}

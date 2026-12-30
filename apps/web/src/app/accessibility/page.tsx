import type { Metadata } from "next";
import { AccessibilityPage } from "@/components/pages/Phase2";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Accessibility at WHYTRL: WCAG 2.2 AA target, reading settings, known limitations.",
  alternates: { canonical: "/accessibility" },
  openGraph: { title: "Accessibility — WHYTRL", description: "Accessibility at WHYTRL: WCAG 2.2 AA target, reading settings, known limitations." },
};

export default function Page() {
  return <AccessibilityPage />;
}

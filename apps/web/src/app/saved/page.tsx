import type { Metadata } from "next";
import { SavedPage } from "@/components/pages/Phase2";

export const metadata: Metadata = {
  title: "Saved",
  description: "Your saved WHYTRL courses and products, stored on this device.",
  alternates: { canonical: "/saved" },
  robots: { index: false, follow: false },
  openGraph: { title: "Saved — WHYTRL", description: "Your saved WHYTRL courses and products, stored on this device." },
};

export default function Page() {
  return <SavedPage />;
}

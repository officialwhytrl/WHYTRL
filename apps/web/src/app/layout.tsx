import type { Metadata } from "next";
import type { ReactNode } from "react";
import { env } from "@/lib/env";
import "./globals.css";
import "./platform.css";

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: "WHYTRL — Why Technology And Research Labs",
  description:
    "WHYTRL (Why Technology And Research Labs) is a technology and research company building websites, software and digital products — including Cyberlocked, FIDARAR AI and FIDARAR Business. Ask কেন, build কীভাবে. Email officialwhytrl@gmail.com, WhatsApp 01595-163116.",
  icons: { icon: "/assets/brand/whytrl-logo.jpg" },
  openGraph: {
    title: "WHYTRL — Why Technology And Research Labs",
    description:
      "Ask কেন? Build কীভাবে। A technology and research company from Dhaka, Bangladesh, building for every country.",
    type: "website",
    images: ["/assets/brand/whytrl-logo.jpg"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Manrope:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=Hind+Siliguri:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { env } from "@/lib/env";
import { LanguageProvider } from "@/lib/language";
import { GlobalWidgets } from "@/components/widgets/GlobalWidgets";
import "./globals.css";
import "./platform.css";
import "./pages.css";
import "./phase3.css";
import "./phase3-admin.css";
import "./phase4.css";
import "./polish.css";
import { ScrollReveal } from "@/components/widgets/ScrollReveal";
import { announcementBanner } from "@/lib/phase3";
import { AnnouncementBanner } from "@/components/pages/Phase3Public";

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: "WHYTRL — Why Technology And Research Labs",
    template: "%s — WHYTRL",
  },
  description:
    "WHYTRL (Why Technology And Research Labs) is a technology and research company building websites, software and digital products — including Cyberlocked, FIDARAR AI, FIDARAR Business and WHYTRL Code. Ask why, build how. Email officialwhytrl@gmail.com.",
  icons: { icon: "/assets/brand/whytrl-logo.jpg", apple: "/assets/brand/whytrl-icon-192.png" },
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    title: "WHYTRL — Why Technology And Research Labs",
    description:
      "Ask why? Build how. A technology and research company from Dhaka, Bangladesh, building for every country.",
    type: "website",
    siteName: "WHYTRL",
    url: "/",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    images: [
      {
        url: "/assets/brand/whytrl-logo.jpg",
        width: 601,
        height: 480,
        alt: "WHYTRL logo — interlocking blue and silver W",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WHYTRL — Why Technology And Research Labs",
    description:
      "Ask why? Build how. Websites, software and digital products from Dhaka, Bangladesh.",
    images: ["/assets/brand/whytrl-logo.jpg"],
  },
};

/** Runs before paint: saved theme wins, otherwise system preference. */
const THEME_INIT = `(function(){try{var t=localStorage.getItem("whytrl-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;var a=JSON.parse(localStorage.getItem("whytrl-a11y")||"{}");document.documentElement.dataset.textSize=a.textSize||"normal";document.documentElement.dataset.reduceMotion=a.reduceMotion?"true":"false";document.documentElement.dataset.contrast=a.highContrast?"high":"normal";}catch(e){document.documentElement.dataset.theme="light";}})();`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const banner = await announcementBanner();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "WHYTRL — Why Technology And Research Labs",
        url: env.siteUrl,
        logo: `${env.siteUrl}/assets/brand/whytrl-logo.jpg`,
        email: "officialwhytrl@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
      },
      {
        "@type": "WebSite",
        name: "WHYTRL",
        url: env.siteUrl,
        inLanguage: ["en", "bn"],
        potentialAction: {
          "@type": "SearchAction",
          target: `${env.siteUrl}/search?q={query}`,
          "query-input": "required name=query",
        },
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
      <body>
        <LanguageProvider>{banner && <AnnouncementBanner textEn={banner.textEn} textBn={banner.textBn} href={banner.href} />}{children}<ScrollReveal /><GlobalWidgets /></LanguageProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hind_Siliguri, IBM_Plex_Mono, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { env } from "@/lib/env";
import { LanguageProvider } from "@/lib/language";
import { GlobalWidgets } from "@/components/widgets/GlobalWidgets";
import "./globals.css";
import "./platform.css";
import "./pages.css";
import "./phase3.css";
import "./phase4.css";
import "./polish.css";
import { ScrollReveal } from "@/components/widgets/ScrollReveal";
import { announcementBanner } from "@/lib/phase3";
import { AnnouncementBanner } from "@/components/pages/Phase3Public";


// Self-hosted fonts (next/font): preloaded, no render-blocking Google
// stylesheet, no visitor IP sent to a font CDN, minimal layout shift.
const manrope = Manrope({ subsets: ["latin"], weight: ["400","500","600","700","800"], variable: "--font-sans", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500","700","800"], variable: "--font-display", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400","500","600"], variable: "--font-mono", display: "swap" });
const hindSiliguri = Hind_Siliguri({ subsets: ["bengali","latin"], weight: ["400","500","600","700"], variable: "--font-bn", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#edf2f8" },
    { media: "(prefers-color-scheme: dark)", color: "#07182f" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: "WHYTRL — Why Technology And Research Labs",
    template: "%s — WHYTRL",
  },
  description:
    "WHYTRL (Why Technology And Research Labs) builds websites, software and digital products — Cyberlocked, FIDARAR AI, FIDARAR Business and WHYTRL Code. Ask why, build how.",
  icons: { icon: [{ url: "/assets/brand/whytrl-icon-192.png", sizes: "192x192", type: "image/png" }], apple: [{ url: "/assets/brand/whytrl-icon-192.png", sizes: "180x180", type: "image/png" }] },
  appleWebApp: { capable: true, title: "WHYTRL", statusBarStyle: "default" },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } } : {}),
  manifest: "/manifest.webmanifest",
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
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
        "@id": `${env.siteUrl}/#organization`,
        sameAs: ["https://github.com/officialwhytrl/WHYTRL"],
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", url: `${env.siteUrl}/contact`, availableLanguage: ["en", "bn"] },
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
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${bricolage.variable} ${plexMono.variable} ${hindSiliguri.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <LanguageProvider>{banner && <AnnouncementBanner textEn={banner.textEn} textBn={banner.textBn} href={banner.href} />}{children}<ScrollReveal /><GlobalWidgets /></LanguageProvider>
      </body>
    </html>
  );
}

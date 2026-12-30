import type { Metadata } from "next";
import type { ReactNode } from "react";
import { env } from "@/lib/env";
import { LanguageProvider } from "@/lib/language";
import { GlobalWidgets } from "@/components/widgets/GlobalWidgets";
import "./globals.css";
import "./platform.css";
import "./pages.css";

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: "WHYTRL — Why Technology And Research Labs",
    template: "%s — WHYTRL",
  },
  description:
    "WHYTRL (Why Technology And Research Labs) is a technology and research company building websites, software and digital products — including Cyberlocked, FIDARAR AI and FIDARAR Business. Ask কেন, build কীভাবে. Email officialwhytrl@gmail.com, WhatsApp 01595-163116.",
  icons: { icon: "/assets/brand/whytrl-logo.jpg" },
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/" },
  openGraph: {
    title: "WHYTRL — Why Technology And Research Labs",
    description:
      "Ask কেন? Build কীভাবে। A technology and research company from Dhaka, Bangladesh, building for every country.",
    type: "website",
    siteName: "WHYTRL",
    images: ["/assets/brand/whytrl-logo.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "WHYTRL — Why Technology And Research Labs",
    description:
      "Ask কেন? Build কীভাবে। Websites, software and digital products from Dhaka, Bangladesh.",
    images: ["/assets/brand/whytrl-logo.jpg"],
  },
};

/** Runs before paint: saved theme wins, otherwise system preference. */
const THEME_INIT = `(function(){try{var t=localStorage.getItem("whytrl-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;var a=JSON.parse(localStorage.getItem("whytrl-a11y")||"{}");document.documentElement.dataset.textSize=a.textSize||"normal";document.documentElement.dataset.reduceMotion=a.reduceMotion?"true":"false";document.documentElement.dataset.contrast=a.highContrast?"high":"normal";}catch(e){document.documentElement.dataset.theme="light";}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "WHYTRL — Why Technology And Research Labs",
        url: env.siteUrl,
        logo: `${env.siteUrl}/assets/brand/whytrl-logo.jpg`,
        email: "officialwhytrl@gmail.com",
        telephone: "+8801595163116",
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
        <LanguageProvider>{children}<GlobalWidgets /></LanguageProvider>
      </body>
    </html>
  );
}

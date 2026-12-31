"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { PageFeedback } from "@/components/widgets/PageFeedback";

export interface Crumb {
  href?: string;
  en: string;
  bn: string;
}

/** Breadcrumbs for inner pages, with BreadcrumbList structured data. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const { lang } = useLang();
  const items = [{ href: "/", en: "Home", bn: "হোম" }, ...trail];
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.en,
      ...(item.href ? { item: `${base}${item.href}` } : {}),
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          {items.map((item, i) => (
            <li key={i}>
              {item.href && i < items.length - 1 ? (
                <Link href={item.href}>{t(lang, item.en, item.bn)}</Link>
              ) : (
                <span aria-current="page">{t(lang, item.en, item.bn)}</span>
              )}
              {i < items.length - 1 && <span aria-hidden="true"> › </span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/**
 * Shell for every inner page: global header, breadcrumbs, one dominant
 * message hero (Apple pattern), content, sitemap footer, WhatsApp float.
 */
export function PageShell({
  trail,
  kickerEn,
  kickerBn,
  titleEn,
  titleBn,
  leadEn,
  leadBn,
  children,
}: {
  trail: Crumb[];
  kickerEn: string;
  kickerBn: string;
  titleEn: string;
  titleBn: string;
  leadEn?: string;
  leadBn?: string;
  children: ReactNode;
}) {
  const { lang } = useLang();
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="page-main" tabIndex={-1}>
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <div className="page-hero">
            <p className="page-kicker">{t(lang, kickerEn, kickerBn)}</p>
            <h1 className="page-title">{t(lang, titleEn, titleBn)}</h1>
            {(leadEn || leadBn) && (
              <p className="page-lead">{t(lang, leadEn ?? "", leadBn ?? "")}</p>
            )}
          </div>
          {children}
          <PageFeedback />
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href="https://wa.me/8801595163116?text=Hello%20WHYTRL!%20I%20would%20like%20to%20start%20a%20project."
      target="_blank"
      rel="noopener"
      aria-label="Chat with WHYTRL on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.24-8.23 8.24Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
      </svg>
    </a>
  );
}

/** Call-to-action band reused at the foot of inner pages. */
export function CtaBand({
  titleEn,
  titleBn,
  bodyEn,
  bodyBn,
}: {
  titleEn: string;
  titleBn: string;
  bodyEn: string;
  bodyBn: string;
}) {
  const { lang } = useLang();
  return (
    <section className="cta-band" aria-label={t(lang, titleEn, titleBn)}>
      <div>
        <h2>{t(lang, titleEn, titleBn)}</h2>
        <p>{t(lang, bodyEn, bodyBn)}</p>
      </div>
      <div className="cta-band-actions">
        <Link className="btn primary" href="/contact">
          {t(lang, "Start a Project", "প্রজেক্ট শুরু করুন")} →
        </Link>
        <a
          className="btn wa"
          href="https://wa.me/8801595163116"
          target="_blank"
          rel="noopener"
        >
          WhatsApp · 01595-163116
        </a>
      </div>
    </section>
  );
}

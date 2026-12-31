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
      href="mailto:officialwhytrl@gmail.com?subject=Hello%20WHYTRL!"
      target="_blank"
      rel="noopener"
      aria-label="Email WHYTRL"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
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
    <section className="cta-band" data-reveal="soft" aria-label={t(lang, titleEn, titleBn)}>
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
          href="mailto:officialwhytrl@gmail.com"
          target="_blank"
          rel="noopener"
        >
          Email · officialwhytrl@gmail.com
        </a>
      </div>
    </section>
  );
}

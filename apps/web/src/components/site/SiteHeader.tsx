"use client";

import { useState } from "react";
import { t, type Lang } from "@/lib/i18n";

const NAV = [
  { href: "#about", en: "About", bn: "সম্পর্কে" },
  { href: "#lab", en: "How We Work", bn: "পদ্ধতি" },
  { href: "#team", en: "Team", bn: "টিম" },
  { href: "#work", en: "Work", bn: "কাজ" },
  { href: "#services", en: "Services", bn: "সেবা" },
  { href: "#courses", en: "Courses", bn: "কোর্স" },
  { href: "#contact", en: "Contact", bn: "যোগাযোগ" },
] as const;

/**
 * Sticky site header. The EN / বাংলা toggle segments are exactly equal
 * size (54x36px in globals.css) in both states — only the dark pill moves.
 */
export function SiteHeader({
  lang,
  onLangChange,
}: {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="wrap nav">
        <a className="brand" href="#home" aria-label="WHYTRL home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/brand/whytrl-logo.jpg"
            alt="WHYTRL logo — interlocking blue and silver W"
          />
          <span>
            <span className="bname">WHYTRL</span>
            <span className="bsub">Why Technology And Research Labs</span>
          </span>
        </a>

        <nav className="links" aria-label="Main">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {t(lang, item.en, item.bn)}
            </a>
          ))}
        </nav>

        <div className="lang" role="group" aria-label="Language">
          <button
            type="button"
            className={lang === "en" ? "on" : undefined}
            aria-pressed={lang === "en"}
            onClick={() => onLangChange("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={lang === "bn" ? "on" : undefined}
            aria-pressed={lang === "bn"}
            onClick={() => onLangChange("bn")}
          >
            বাংলা
          </button>
        </div>

        <a className="btn blue small nav-cta" href="#contact">
          {t(lang, "Start a Project", "প্রজেক্ট শুরু করুন")}
        </a>
        <a className="btn small nav-cta" href="/login">
          {t(lang, "Log in", "লগইন")}
        </a>

        <button
          type="button"
          className="burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>
      </div>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {NAV.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {t(lang, item.en, item.bn)}
          </a>
        ))}
        <a href="/login" onClick={() => setMenuOpen(false)}>
          {t(lang, "Log in", "লগইন")}
        </a>
      </div>
    </header>
  );
}

const MARQUEE_WORDS = [
  "কেন?", "WHY", "কীভাবে?", "HOW", "CYBERLOCKED", "FIDARAR AI",
  "FIDARAR BUSINESS", "RESEARCH", "বানাও", "BUILD", "শেখো", "LEARN", "WHYTRL",
];

export function Marquee() {
  const half = MARQUEE_WORDS.map((word, i) => (
    <span key={i}>
      {word}
      <i>✦</i>
    </span>
  ));
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {half}
        {half}
      </div>
    </div>
  );
}

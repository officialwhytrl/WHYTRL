"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { t, type Lang } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { NAV_GROUPS, searchSite, type SearchEntry } from "@/lib/site-nav";
import { InstallAppButton } from "@/components/widgets/InstallApp";
import { lockBodyScroll } from "@/components/widgets/ScrollReveal";

type Theme = "light" | "dark";


function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === "dark" || current === "light") setTheme(current);
  }, []);
  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem("whytrl-theme", next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);
  return { theme, toggle };
}

/**
 * Global header, big-company pattern: logo · primary nav with mega
 * menus (one-line descriptions) · search with suggestions · EN/বাংলা
 * toggle (segments exactly 54x36px, only the dark pill moves) · theme
 * toggle · sign in · CTA. Sticky, skip-to-content, Esc closes menus.
 */
export function SiteHeader({
  lang: langProp,
  onLangChange,
}: {
  lang?: Lang;
  onLangChange?: (lang: Lang) => void;
} = {}) {
  const ctx = useLang();
  const lang = langProp ?? ctx.lang;
  const setLang = onLangChange ?? ctx.setLang;
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggle: toggleTheme } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchEntry[]>([]);
  const [activeIdx, setActiveIdx] = useState(-1);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  // When a mega panel was opened by hover, an immediate click on its
  // top-level item must not slam it shut (it navigates instead, or,
  // for the group without a landing page, simply keeps it open).
  const hoverOpenedAt = useRef(0);

  // Mobile menu: lock page scroll behind it (the menu itself scrolls).
  useEffect(() => {
    if (!menuOpen) return;
    return lockBodyScroll();
  }, [menuOpen]);

  const closeAll = useCallback(() => {
    setOpenGroup(null);
    setSearchOpen(false);
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    setResults(searchSite(query, 8));
    setActiveIdx(-1);
  }, [query]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const onSearchKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = results[activeIdx];
      if (target) {
        router.push(target.href);
        closeAll();
      } else if (query.trim()) {
        router.push(`/search?q=${encodeURIComponent(query.trim())}`);
        closeAll();
      }
    }
  };

  const kindLabel = (kind: SearchEntry["kind"]) =>
    t(
      lang,
      { page: "Page", product: "Product", service: "Service", course: "Course" }[kind],
      { page: "পেজ", product: "প্রোডাক্ট", service: "সেবা", course: "কোর্স" }[kind],
    );

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t(lang, "Skip to content", "মূল বিষয়ে যান")}
      </a>
      <header
        ref={headerRef}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            const wasMenuOpen = menuOpen;
            closeAll();
            if (wasMenuOpen) burgerRef.current?.focus();
          }
        }}
      >
        <div className="wrap nav">
          <Link className="brand" href="/" aria-label="WHYTRL home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/brand/whytrl-logo.jpg"
              alt="WHYTRL logo — interlocking blue and silver W"
              width={601}
              height={480}
              decoding="async"
            />
            <span>
              <span className="bname">WHYTRL</span>
              <span className="bsub">Why Technology And Research Labs</span>
            </span>
          </Link>

          <nav className="links mega-nav" aria-label="Main">
            {NAV_GROUPS.map((group) => (
              <div
                key={group.id}
                className="mega-item"
                onMouseEnter={() => {
                  hoverOpenedAt.current = Date.now();
                  setOpenGroup(group.id);
                }}
                onMouseLeave={() => setOpenGroup(null)}
                onFocus={() => setOpenGroup(group.id)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    setOpenGroup(null);
                  }
                }}
              >
                {group.href ? (
                  <Link
                    href={group.href}
                    className="mega-btn"
                    aria-haspopup="true"
                    aria-expanded={openGroup === group.id}
                    aria-controls={`mega-panel-${group.id}`}
                    onClick={() => setOpenGroup(null)}
                  >
                    {t(lang, group.en, group.bn)}
                    <span aria-hidden="true" className="mega-caret">▾</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="mega-btn"
                    aria-haspopup="true"
                    aria-expanded={openGroup === group.id}
                    aria-controls={`mega-panel-${group.id}`}
                    onClick={() => {
                      // Hover just opened it: this click keeps it open
                      // instead of toggling it shut under the pointer.
                      if (
                        openGroup === group.id &&
                        Date.now() - hoverOpenedAt.current < 400
                      ) {
                        return;
                      }
                      setOpenGroup(openGroup === group.id ? null : group.id);
                    }}
                  >
                    {t(lang, group.en, group.bn)}
                    <span aria-hidden="true" className="mega-caret">▾</span>
                  </button>
                )}
                {openGroup === group.id && (
                  <div className="mega-panel" id={`mega-panel-${group.id}`} role="menu">
                    {group.links.map((link) => (
                      <Link
                        key={link.href + link.en}
                        href={link.href}
                        role="menuitem"
                        className="mega-link"
                        onClick={() => setOpenGroup(null)}
                      >
                        <strong>{t(lang, link.en, link.bn)}</strong>
                        {(link.descEn || link.descBn) && (
                          <small>{t(lang, link.descEn ?? "", link.descBn ?? "")}</small>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/courses" className="mega-plain">
              {t(lang, "Courses", "কোর্স")}
            </Link>
            <InstallAppButton variant="nav" />
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn palette-btn"
              aria-label={t(lang, "Open command palette (Ctrl+K)", "কমান্ড প্যালেট খুলুন (Ctrl+K)")}
              title="Ctrl/⌘ + K"
              onClick={() => window.dispatchEvent(new Event("whytrl-open-palette"))}
            >
              ⌘K
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={t(lang, "Search WHYTRL", "WHYTRL-এ খুঁজুন")}
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen((o) => !o);
                setOpenGroup(null);
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.8-3.8" />
              </svg>
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label={
                theme === "dark"
                  ? t(lang, "Switch to light mode", "লাইট মোডে যান")
                  : t(lang, "Switch to dark mode", "ডার্ক মোডে যান")
              }
              aria-pressed={theme === "dark"}
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                </svg>
              )}
            </button>

            <div className="lang" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === "en" ? "on" : undefined}
                aria-pressed={lang === "en"}
                onClick={() => setLang("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === "bn" ? "on" : undefined}
                aria-pressed={lang === "bn"}
                onClick={() => setLang("bn")}
              >
                বাংলা
              </button>
            </div>

            <Link className="btn small nav-cta nav-signin" href="/login">
              {t(lang, "Sign in", "সাইন ইন")}
            </Link>
            <Link className="btn blue small nav-cta" href="/contact">
              {t(lang, "Start a Project", "প্রজেক্ট শুরু করুন")}
            </Link>

            <button
              type="button"
              ref={burgerRef}
              className="burger"
              aria-label={
                menuOpen
                  ? t(lang, "Close menu", "মেনু বন্ধ করুন")
                  : t(lang, "Open menu", "মেনু খুলুন")
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="search-bar">
            <div className="wrap">
              <div className="search-box" role="search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.8-3.8" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onSearchKey}
                  placeholder={t(
                    lang,
                    "Search products, services, courses…",
                    "প্রোডাক্ট, সেবা, কোর্স খুঁজুন…",
                  )}
                  aria-label={t(lang, "Search WHYTRL", "WHYTRL-এ খুঁজুন")}
                  aria-expanded={results.length > 0}
                  role="combobox"
                  aria-controls="search-suggestions"
                  aria-activedescendant={
                    activeIdx >= 0 ? `search-opt-${activeIdx}` : undefined
                  }
                />
                <button
                  type="button"
                  className="search-close"
                  aria-label={t(lang, "Close search", "খোঁজা বন্ধ করুন")}
                  onClick={() => setSearchOpen(false)}
                >
                  ✕
                </button>
              </div>
              {query.trim() && (
                <ul className="search-results" id="search-suggestions" role="listbox">
                  {results.length === 0 && (
                    <li className="search-empty">
                      {t(lang, "No matches. Press Enter to search anyway.", "কিছু পাওয়া যায়নি। তবু খুঁজতে Enter চাপুন।")}
                    </li>
                  )}
                  {results.map((r, i) => (
                    <li key={r.href + r.title} role="option" id={`search-opt-${i}`} aria-selected={i === activeIdx}>
                      <Link
                        href={r.href}
                        className={i === activeIdx ? "active" : undefined}
                        onClick={closeAll}
                      >
                        <span className="search-kind">{kindLabel(r.kind)}</span>
                        <strong>{t(lang, r.title, r.titleBn)}</strong>
                        <small>{t(lang, r.desc, r.descBn)}</small>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        <div className={`mobile-menu${menuOpen ? " open" : ""}`} id="mobile-menu">
          {NAV_GROUPS.map((group) => (
            <div key={group.id} className="mobile-group">
              {group.href ? (
                <Link
                  className="mobile-group-title"
                  href={group.href}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{t(lang, group.en, group.bn)}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              ) : (
                <p className="mobile-group-title">{t(lang, group.en, group.bn)}</p>
              )}
              {group.links.map((link) => (
                <Link key={link.href + link.en} href={link.href} onClick={() => setMenuOpen(false)}>
                  {t(lang, link.en, link.bn)}
                </Link>
              ))}
            </div>
          ))}
          <div className="mobile-group">
            <p className="mobile-group-title">{t(lang, "More", "আরও")}</p>
            <InstallAppButton variant="mobile" onAction={() => setMenuOpen(false)} />
            <Link href="/courses" onClick={() => setMenuOpen(false)}>
              {t(lang, "Our Courses", "আমাদের কোর্সসমূহ")}
            </Link>
            <Link href="/search" onClick={() => setMenuOpen(false)}>
              {t(lang, "Search", "খুঁজুন")}
            </Link>
            <Link href="/login" onClick={() => setMenuOpen(false)}>
              {t(lang, "Sign in", "সাইন ইন")}
            </Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              {t(lang, "Start a Project", "প্রজেক্ট শুরু করুন")}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

const MARQUEE_WORDS_EN = [
  "WHY?", "HOW?", "CYBERLOCKED", "FIDARAR AI", "FIDARAR BUSINESS",
  "RESEARCH", "BUILD", "LEARN", "WHYTRL CODE", "WHYTRL",
];
const MARQUEE_WORDS_BN = [
  "কেন?", "কীভাবে?", "CYBERLOCKED", "FIDARAR AI", "FIDARAR BUSINESS",
  "গবেষণা", "বানাও", "শেখো", "WHYTRL CODE", "WHYTRL",
];

export function Marquee() {
  const { lang } = useLang();
  const half = (lang === "en" ? MARQUEE_WORDS_EN : MARQUEE_WORDS_BN).map((word, i) => (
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

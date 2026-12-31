"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { searchSite } from "@/lib/site-nav";
import { logSearch } from "@/lib/search-log-client";
import { lockBodyScroll } from "./ScrollReveal";

interface Command {
  id: string;
  title: string;
  hint: string;
  run: () => void;
}

const RECENT_KEY = "whytrl-palette-recent";

/**
 * Ctrl/Cmd+K command palette: fuzzy search over pages, products,
 * services and courses, plus quick actions (theme, language, contact,
 * login, admin, saved). Recent destinations are remembered locally.
 */
export function CommandPalette() {
  const { lang, setLang } = useLang();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  // Element that had focus before the palette opened; focus returns
  // there on dismiss (Esc / backdrop / toggle / action), not on
  // navigation, where the new page should take focus.
  const triggerRef = useRef<HTMLElement | null>(null);

  const openPalette = useCallback(() => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setOpen(true);
  }, []);

  const closePalette = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) {
      const trigger = triggerRef.current;
      if (trigger && document.contains(trigger)) {
        trigger.focus({ preventScroll: true });
      }
    }
    triggerRef.current = null;
  }, []);

  const openRef = useRef(false);
  useEffect(() => {
    openRef.current = open;
  }, [open ]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (openRef.current) closePalette();
        else openPalette();
      } else if (e.key === "Escape" && openRef.current) {
        closePalette();
      }
    };
    const onOpen = () => openPalette();
    document.addEventListener("keydown", onKey);
    window.addEventListener("whytrl-open-palette", onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("whytrl-open-palette", onOpen);
    };
  }, [openPalette, closePalette]);

  useEffect(() => {
    if (!open) return;
    return lockBodyScroll();
  }, [open ]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      try {
        setRecent(JSON.parse(window.localStorage.getItem(RECENT_KEY) ?? "[]") as string[]);
      } catch {
        setRecent([]);
      }
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open ]);

  const go = useCallback(
    (href: string) => {
      try {
        const prev = JSON.parse(window.localStorage.getItem(RECENT_KEY) ?? "[]") as string[];
        const next = [href, ...prev.filter((h) => h !== href)].slice(0, 5);
        window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      closePalette(false);
      router.push(href);
    },
    [router, closePalette],
  );

  const commands = useMemo<Command[]>(() => {
    const actions: Command[] = [
      {
        id: "theme",
        title: t(lang, "Toggle dark / light mode", "ডার্ক / লাইট মোড বদলান"),
        hint: t(lang, "Action", "অ্যাকশন"),
        run: () => {
          const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
          document.documentElement.dataset.theme = next;
          try { window.localStorage.setItem("whytrl-theme", next); } catch { /* ignore */ }
          closePalette();
        },
      },
      {
        id: "lang",
        title: lang === "bn" ? "Switch to English" : "বাংলায় বদলান",
        hint: t(lang, "Action", "অ্যাকশন"),
        run: () => { setLang(lang === "bn" ? "en" : "bn"); closePalette(); },
      },
      { id: "contact", title: t(lang, "Start a project / Contact", "প্রজেক্ট শুরু / যোগাযোগ"), hint: "/contact", run: () => go("/contact") },
      { id: "login", title: t(lang, "Sign in", "সাইন ইন"), hint: "/login", run: () => go("/login") },
      { id: "account", title: t(lang, "My account", "আমার অ্যাকাউন্ট"), hint: "/account", run: () => go("/account") },
      { id: "admin", title: t(lang, "Admin panel", "অ্যাডমিন প্যানেল"), hint: "/admin", run: () => go("/admin") },
      { id: "saved", title: t(lang, "Saved courses & products", "সেভ করা কোর্স ও প্রোডাক্ট"), hint: "/saved", run: () => go("/saved") },
      { id: "insights", title: t(lang, "Insights", "ইনসাইটস"), hint: "/insights", run: () => go("/insights") },
      { id: "a11y", title: t(lang, "Accessibility settings", "অ্যাক্সেসিবিলিটি সেটিংস"), hint: "/accessibility", run: () => go("/accessibility") },
    ];
    const q = query.trim().toLowerCase();
    if (!q) {
      const recentCmds = recent.map((href) => ({
        id: `recent-${href}`,
        title: href,
        hint: t(lang, "Recent", "সাম্প্রতিক"),
        run: () => go(href),
      }));
      return [...recentCmds, ...actions];
    }
    const matchedActions = actions.filter((a) => a.title.toLowerCase().includes(q));
    const results = searchSite(query, 8).map((r) => ({
      id: `search-${r.href}-${r.title}`,
      title: t(lang, r.title, r.titleBn),
      hint: t(lang, r.desc, r.descBn),
      run: () => go(r.href),
    }));
    return [...matchedActions, ...results];
  }, [query, lang, recent, go, setLang, closePalette]);

  useEffect(() => setActive(0), [query]);

  if (!open) return null;

  return (
    <div className="palette-backdrop" onClick={() => closePalette()}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label={t(lang, "Command palette", "কমান্ড প্যালেট")}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key !== "Tab") return;
          const focusables = e.currentTarget.querySelectorAll<HTMLElement>(
            "input, button:not([disabled])",
          );
          if (focusables.length === 0) return;
          const first = focusables[0]!;
          const last = focusables[focusables.length - 1]!;
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }}
      >
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(lang, "Search pages, products, courses… or type an action", "পেজ, প্রোডাক্ট, কোর্স খুঁজুন… বা অ্যাকশন লিখুন")}
          aria-label={t(lang, "Command palette search", "কমান্ড প্যালেট খোঁজা")}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((i) => Math.min(i + 1, commands.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((i) => Math.max(i - 1, 0));
            } else if (e.key === "Enter") {
              e.preventDefault();
              if (commands.length === 0) logSearch(query, true);
              else if (query.trim()) logSearch(query, false);
              commands[active]?.run();
            }
          }}
        />
        <ul className="palette-list" role="listbox">
          {commands.length === 0 && (
            <li className="palette-empty">{t(lang, "No matches.", "কিছু পাওয়া যায়নি।")}</li>
          )}
          {commands.map((cmd, i) => (
            <li key={cmd.id} role="option" aria-selected={i === active}>
              <button
                type="button"
                className={i === active ? "active" : undefined}
                onMouseEnter={() => setActive(i)}
                onClick={cmd.run}
              >
                <strong>{cmd.title}</strong>
                <small>{cmd.hint}</small>
              </button>
            </li>
          ))}
        </ul>
        <p className="palette-foot">↑↓ · Enter · Esc</p>
      </div>
    </div>
  );
}

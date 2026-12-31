"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";


/**
 * Reference-counted body scroll lock shared by every overlay
 * (mobile menu, command palette, assistant panel, install modal).
 * The counter lives on <html> so stacked overlays unlock only when
 * the last one closes, and the original body overflow is restored.
 * Returns the release function; releasing twice is a no-op.
 */
export function lockBodyScroll(): () => void {
  const root = document.documentElement;
  const count = Number(root.dataset.scrollLocks ?? 0);
  if (count === 0) {
    root.dataset.scrollLockOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  root.dataset.scrollLocks = String(count + 1);
  let released = false;
  return () => {
    if (released) return;
    released = true;
    const next = Math.max(0, Number(root.dataset.scrollLocks ?? 1) - 1);
    root.dataset.scrollLocks = String(next);
    if (next === 0) {
      document.body.style.overflow = root.dataset.scrollLockOverflow ?? "";
      delete root.dataset.scrollLockOverflow;
    }
  };
}

/** True when the visitor asked for reduced motion (OS or WHYTRL setting). */
export function prefersReducedMotion(): boolean {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.reduceMotion === "true"
  );
}

/**
 * Lightweight scroll reveal for [data-reveal] elements.
 *
 * No-JS safe: server-rendered content is fully visible. Only after this
 * effect runs do below-the-fold elements get data-reveal-state="pending"
 * (the hidden state in polish.css); elements already in view are marked
 * "in" immediately so nothing above the fold ever flashes or animates.
 * Disabled entirely under prefers-reduced-motion or WHYTRL's own
 * reduce-motion accessibility setting. Re-scans on route change.
 *
 * Optional stagger: data-reveal-delay="120" (ms, capped at 400).
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.reduceMotion === "true";
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-reveal]:not([data-reveal-state])",
      ),
    );
    // An anchor jump must never land on a still-hidden section.
    const revealHashTarget = () => {
      if (!window.location.hash) return;
      let target: Element | null = null;
      try {
        target = document.querySelector(window.location.hash);
      } catch {
        target = null;
      }
      const host = target?.closest<HTMLElement>("[data-reveal]");
      if (host) host.dataset.revealState = "in";
    };
    revealHashTarget();
    window.addEventListener("hashchange", revealHashTarget);
    const cleanupHash = () =>
      window.removeEventListener("hashchange", revealHashTarget);

    if (targets.length === 0) return cleanupHash;

    if (reduced || !("IntersectionObserver" in window)) {
      for (const el of targets) el.dataset.revealState = "in";
      return cleanupHash;
    }

    const reveal = (el: HTMLElement) => {
      const delay = Number(el.dataset.revealDelay ?? 0);
      if (delay > 0) {
        el.style.setProperty(
          "--reveal-delay",
          `${Math.min(delay, 400)}ms`,
        );
      }
      el.dataset.revealState = "in";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      // Start a touch before the element is fully on screen.
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    const fold = window.innerHeight * 0.92;
    for (const el of targets) {
      if (el.getBoundingClientRect().top < fold) {
        // Already visible (or above): show now, never hide first.
        el.dataset.revealState = "in";
      } else {
        el.dataset.revealState = "pending";
        observer.observe(el);
      }
    }

    // Keyboard users tabbing into a pending section see it immediately.
    const onFocusIn = (event: FocusEvent) => {
      const host = (event.target as HTMLElement).closest<HTMLElement>(
        '[data-reveal][data-reveal-state="pending"]',
      );
      if (host) {
        reveal(host);
        observer.unobserve(host);
      }
    };
    document.addEventListener("focusin", onFocusIn);

    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      cleanupHash();
    };
  }, [pathname]);

  return null;
}

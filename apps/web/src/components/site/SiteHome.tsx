"use client";

import { useCallback, useEffect, useState } from "react";
import { useLang } from "@/lib/language";
import { SiteHeader, Marquee } from "./SiteHeader";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { LabSection } from "./LabSection";
import { TeamSection } from "./TeamSection";
import { WorkSection } from "./WorkSection";
import { ServicesSection } from "./ServicesSection";
import { CoursesSection } from "./CoursesSection";
import { RoadmapSection } from "./RoadmapSection";
import { FaqSection } from "./FaqSection";
import { ContactSection, type EnquiryPrefill } from "./ContactSection";
import { SiteFooter } from "./SiteFooter";

/**
 * WHYTRL public homepage — EN / বাংলা, migrated section by section from
 * the original website. Language state lives here and is passed down;
 * enquiry prefill connects Services/Courses cards to the contact form.
 */
export function SiteHome({
  turnstileSiteKey,
}: {
  turnstileSiteKey: string | undefined;
}) {
  const { lang, setLang } = useLang();
  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);

  // Scroll progress bar + pause hero ambient animation when unseen
  // (also frozen by CSS under prefers-reduced-motion).
  useEffect(() => {
    const progress = document.getElementById("progress");
    const hero = document.getElementById("home");
    let heroVisible = true;

    const syncAmbient = () => {
      hero?.classList.toggle("ambient-paused", !heroVisible || document.hidden);
    };
    const onScroll = () => {
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width =
        max > 0 ? `${Math.min(100, (window.scrollY / max) * 100)}%` : "0";
    };

    let observer: IntersectionObserver | undefined;
    if (hero && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          heroVisible = entries[0]?.isIntersecting ?? true;
          syncAmbient();
        },
        { threshold: 0 },
      );
      observer.observe(hero);
    }
    document.addEventListener("visibilitychange", syncAmbient);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    syncAmbient();

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncAmbient);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const goToContact = useCallback((next: Omit<EnquiryPrefill, "nonce">) => {
    setPrefill({ ...next, nonce: Date.now() });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    window.setTimeout(
      () => document.getElementById("bfName")?.focus({ preventScroll: true }),
      reduced ? 0 : 650,
    );
  }, []);

  return (
    <>
      <div id="progress" aria-hidden="true" />
      <SiteHeader lang={lang} onLangChange={setLang} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection lang={lang} />
        <Marquee />
        <AboutSection lang={lang} />
        <LabSection lang={lang} />
        <TeamSection lang={lang} />
        <WorkSection lang={lang} onAsk={(brief) => goToContact({ type: brief, message: "" })} />
        <ServicesSection
          lang={lang}
          onStart={(briefType) =>
            goToContact({ type: briefType, message: "" })
          }
        />
        <CoursesSection
          lang={lang}
          onAsk={(courseName) =>
            goToContact({
              type: "Course enquiry",
              courseName,
              message:
                lang === "bn"
                  ? `আমি ${courseName} কোর্সটি সম্পর্কে জানতে চাই।`
                  : `I would like to know about the ${courseName} course.`,
            })
          }
        />
        <RoadmapSection lang={lang} />
        <FaqSection lang={lang} />
        <ContactSection
          lang={lang}
          prefill={prefill}
          turnstileSiteKey={turnstileSiteKey}
        />
      </main>
      <SiteFooter lang={lang} />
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
    </>
  );
}

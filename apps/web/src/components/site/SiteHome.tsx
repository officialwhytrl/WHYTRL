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
        href="mailto:officialwhytrl@gmail.com?subject=Hello%20WHYTRL!"
        target="_blank"
        rel="noopener"
        aria-label="Email WHYTRL"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
      </a>
    </>
  );
}

"use client";

import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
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
 * Ask/Start buttons carry an enquiry prefill to the /contact page
 * (sessionStorage, same pattern as course detail pages) instead of
 * scrolling the visitor to the bottom of this long page.
 */
export function SiteHome({
  turnstileSiteKey,
}: {
  turnstileSiteKey: string | undefined;
}) {
  const { lang, setLang } = useLang();
  const router = useRouter();
  // A message typed into the homepage form must survive Ask/Start
  // navigation — the generated prefill never overwrites the user's words.
  const draftMessage = useRef("");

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

  const goToContact = useCallback(
    (next: Omit<EnquiryPrefill, "nonce">) => {
      const message = draftMessage.current.trim()
        ? draftMessage.current
        : next.message;
      try {
        window.sessionStorage.setItem(
          "whytrl-enquiry-prefill",
          JSON.stringify({ ...next, message, nonce: Date.now() } satisfies EnquiryPrefill),
        );
      } catch {
        // storage unavailable — contact page still works without prefill
      }
      router.push("/contact");
    },
    [router],
  );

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
        <WorkSection lang={lang} onAsk={(type, message) => goToContact({ type, message })} />
        <ServicesSection
          lang={lang}
          onStart={(type, message) => goToContact({ type, message })}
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
          prefill={null}
          turnstileSiteKey={turnstileSiteKey}
          onMessageChange={(message) => {
            draftMessage.current = message;
          }}
        />
      </main>
      <SiteFooter lang={lang} />
      <a
        className="wa-float"
        href="mailto:officialwhytrl@gmail.com?subject=Hello%20WHYTRL!"
        aria-label="Email WHYTRL"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
      </a>
    </>
  );
}

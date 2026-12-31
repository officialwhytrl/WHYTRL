"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { services } from "@/data/services";
import { faqs } from "@/data/faqs";
import { searchSite, serviceSlug } from "@/lib/site-nav";
import { logSearch } from "@/lib/search-log-client";
import { DevelopersExplorer } from "./Phase3Public";
import { CtaBand, PageShell } from "@/components/site/PageShell";
import { CoursesSection } from "@/components/site/CoursesSection";
import {
  ContactSection,
  type EnquiryPrefill,
} from "@/components/site/ContactSection";

export function ServicesPage() {
  const { lang } = useLang();
  const router = useRouter();
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  // Arriving from search (/services#slug) opens that card, not just the page.
  useEffect(() => {
    const slug = window.location.hash.replace(/^#/, "");
    if (slug && services.some((s) => serviceSlug(s.en.t) === slug)) {
      setOpenSlug(slug);
      document.getElementById(slug)?.scrollIntoView({ block: "start" });
    }
  }, []);

  const start = (brief: string, title: string) => {
    try {
      window.sessionStorage.setItem(
        "whytrl-enquiry-prefill",
        JSON.stringify({
          type: brief,
          message:
            lang === "bn"
              ? `আমি ${title} দিয়ে শুরু করতে চাই।`
              : `I would like to start with ${title}.`,
          nonce: Date.now(),
        } satisfies EnquiryPrefill),
      );
    } catch {
      // storage unavailable — contact page still works without prefill
    }
    router.push("/contact");
  };

  return (
    <PageShell
      trail={[{ en: "Services", bn: "সেবা" }]}
      kickerEn="Services"
      kickerBn="সেবা"
      titleEn="What we can build for you"
      titleBn="আপনার জন্য যা বানাতে পারি"
      leadEn="Websites, software, design, marketing and research — every engagement starts with why and a prototype you can click."
      leadBn="ওয়েবসাইট, সফটওয়্যার, ডিজাইন, মার্কেটিং ও গবেষণা — প্রতিটি কাজ শুরু হয় কেন দিয়ে এবং ক্লিক করা যায় এমন প্রোটোটাইপ দিয়ে।"
    >
      <div className="card-grid">
        {services.map((s) => {
          const copy = lang === "bn" ? s.bn : s.en;
          const slug = serviceSlug(s.en.t);
          const isOpen = openSlug === slug;
          return (
            <article
              key={s.brief}
              id={slug}
              className="info-card"
              style={{ cursor: "pointer", scrollMarginTop: 96 }}
              onClick={() => setOpenSlug(isOpen ? null : slug)}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${slug}-details`}
                style={{
                  display: "block",
                  width: "100%",
                  padding: 0,
                  border: 0,
                  background: "none",
                  color: "inherit",
                  font: "inherit",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <h2 style={{ margin: "0 0 10px", fontSize: "1.18rem" }}>
                  {copy.t}{" "}
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </h2>
                <p>{copy.x}</p>
                <span className="card-link">
                  {t(
                    lang,
                    isOpen ? "Hide details" : "See details",
                    isOpen ? "বিবরণ লুকান" : "বিবরণ দেখুন",
                  )}
                </span>
              </button>
              {isOpen && (
                <div id={`${slug}-details`}>
                  <p style={{ marginTop: 10 }}>{copy.m}</p>
                  <button
                    type="button"
                    className="btn blue small"
                    style={{ marginTop: 14 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      start(s.brief, copy.t);
                    }}
                  >
                    {t(lang, "Start with this", "এটা দিয়ে শুরু করুন")} →
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
      <CtaBand
        titleEn="Tell us your why"
        titleBn="আপনার কেন জানান"
        bodyEn="Scope and price are agreed before we start — no surprise bills. Message us and we reply with a clear plan."
        bodyBn="শুরু করার আগেই কাজের পরিধি ও দাম ঠিক করা হয় — হঠাৎ বাড়তি বিল নয়। মেসেজ করুন, স্পষ্ট পরিকল্পনা নিয়ে উত্তর দেব।"
      />
    </PageShell>
  );
}

export function CoursesPage() {
  const { lang } = useLang();
  const router = useRouter();
  return (
    <PageShell
      trail={[{ en: "Our Courses", bn: "আমাদের কোর্সসমূহ" }]}
      kickerEn="Learn with WHYTRL"
      kickerBn="WHYTRL-এর সাথে শিখুন"
      titleEn="Our Courses"
      titleBn="আমাদের কোর্সসমূহ"
      leadEn="220 subjects — programming languages, frameworks, tools, data, AI and design. Search, filter, and tap any course to see its details."
      leadBn="২২০টি বিষয় — প্রোগ্রামিং ভাষা, ফ্রেমওয়ার্ক, টুল, ডেটা, AI ও ডিজাইন। খুঁজুন, বাছুন, আর যেকোনো কোর্সে ট্যাপ করে তার বিবরণ দেখুন।"
    >
      <CoursesSection
        standalone
        lang={lang}
        onAsk={(courseName) => {
          try {
            window.sessionStorage.setItem(
              "whytrl-enquiry-prefill",
              JSON.stringify({
                type: "Course enquiry",
                courseName,
                message:
                  lang === "bn"
                    ? `আমি ${courseName} কোর্সটি সম্পর্কে জানতে চাই।`
                    : `I would like to know about the ${courseName} course.`,
                nonce: Date.now(),
              } satisfies EnquiryPrefill),
            );
          } catch {
            // ignore
          }
          router.push("/contact");
        }}
      />
    </PageShell>
  );
}

export function SupportPage() {
  const { lang } = useLang();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.en.q,
      acceptedAnswer: { "@type": "Answer", text: f.en.a },
    })),
  };
  return (
    <PageShell
      trail={[{ en: "Support", bn: "সাপোর্ট" }]}
      kickerEn="Support"
      kickerBn="সাপোর্ট"
      titleEn="How can we help?"
      titleBn="কীভাবে সাহায্য করতে পারি?"
      leadEn="Answers to the questions people ask most — and direct routes to a human when you need one."
      leadBn="সবচেয়ে বেশি জিজ্ঞেস করা প্রশ্নের উত্তর — আর দরকার হলে সরাসরি মানুষের কাছে পৌঁছানোর উপায়।"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="card-grid" style={{ marginBottom: 48 }}>
        <article className="info-card">
          <h2>{t(lang, "Email", "ইমেইল")}</h2>
          <p>{t(lang, "Fastest route — for project briefs, partnerships and press. Message us any time; we reply as soon as we can.", "সবচেয়ে দ্রুত উপায় — প্রজেক্ট ব্রিফ, পার্টনারশিপ ও প্রেসের জন্য। যেকোনো সময় মেসেজ করুন; যত দ্রুত পারি উত্তর দেব।")}</p>
          <a className="card-link" href="mailto:officialwhytrl@gmail.com">
            {t(lang, "Email us", "ইমেইল করুন")}
          </a>
        </article>
        <article className="info-card">
          <h3>{t(lang, "Project brief", "প্রজেক্ট ব্রিফ")}</h3>
          <p>{t(lang, "Prefer a form? The brief builder writes the message for you.", "ফর্ম পছন্দ? ব্রিফ বিল্ডার আপনার জন্য মেসেজ লিখে দেয়।")}</p>
          <Link className="card-link" href="/contact">
            {t(lang, "Open the brief builder →", "ব্রিফ বিল্ডার খুলুন →")}
          </Link>
        </article>
      </div>
      <section className="page-section" style={{ marginTop: 0 }}>
        <h2>{t(lang, "Frequently asked questions", "সাধারণ প্রশ্ন")}</h2>
        <div className="faq-list">
          {faqs.map((f) => {
            const copy = lang === "bn" ? f.bn : f.en;
            return (
              <details key={f.en.q} className="faq-item">
                <summary>{copy.q}</summary>
                <p>{copy.a}</p>
              </details>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}

export function ContactPage({
  turnstileSiteKey,
}: {
  turnstileSiteKey: string | undefined;
}) {
  const { lang } = useLang();
  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("whytrl-enquiry-prefill");
      if (raw) {
        setPrefill(JSON.parse(raw) as EnquiryPrefill);
        window.sessionStorage.removeItem("whytrl-enquiry-prefill");
      }
    } catch {
      // ignore
    }
  }, []);

  return (
    <PageShell
      trail={[{ en: "Contact", bn: "যোগাযোগ" }]}
      kickerEn="Contact"
      kickerBn="যোগাযোগ"
      titleEn="Start with your why"
      titleBn="আপনার কেন দিয়ে শুরু করুন"
      leadEn="Email us, or use the project brief builder below — it writes the message for you."
      leadBn="আমাদের ইমেইল করুন, অথবা নিচের প্রজেক্ট ব্রিফ বিল্ডার ব্যবহার করুন — এটি আপনার জন্য মেসেজ লিখে দেয়।"
    >
      <ContactSection
        lang={lang}
        prefill={prefill}
        turnstileSiteKey={turnstileSiteKey}
      />
    </PageShell>
  );
}

export function SecurityPage() {
  const { lang } = useLang();
  const items = [
    {
      en: { h: "Sign-in without passwords", p: "Accounts use Google or Microsoft sign-in (OAuth). WHYTRL never sees or stores your password — authentication happens with the provider you already trust." },
      bn: { h: "পাসওয়ার্ড ছাড়া সাইন-ইন", p: "অ্যাকাউন্টে Google বা Microsoft সাইন-ইন (OAuth) ব্যবহার হয়। WHYTRL কখনো আপনার পাসওয়ার্ড দেখে না বা সংরক্ষণ করে না — যাচাই হয় আপনার বিশ্বস্ত প্রোভাইডারের কাছেই।" },
    },
    {
      en: { h: "Human verification", p: "Cloudflare Turnstile checks that sign-in and enquiry submissions come from a person, not a bot — verified on our server, not just in the browser." },
      bn: { h: "মানব যাচাই", p: "Cloudflare Turnstile যাচাই করে সাইন-ইন ও জিজ্ঞাসা জমা মানুষের কাছ থেকে আসছে, বটের কাছ থেকে নয় — যাচাই হয় আমাদের সার্ভারে, শুধু ব্রাউজারে নয়।" },
    },
    {
      en: { h: "Role-based access", p: "The admin panel is protected by roles (user, admin, super-admin) checked on the server for every page and API — not merely hidden in the interface." },
      bn: { h: "ভূমিকা-ভিত্তিক অ্যাক্সেস", p: "অ্যাডমিন প্যানেল ভূমিকা (ব্যবহারকারী, অ্যাডমিন, সুপার-অ্যাডমিন) দিয়ে সুরক্ষিত, যা প্রতিটি পেজ ও API-তে সার্ভারে যাচাই হয় — শুধু ইন্টারফেসে লুকানো নয়।" },
    },
    {
      en: { h: "Rate limits & audit logs", p: "Sign-in and enquiry endpoints are rate-limited, and security-relevant events are logged so abuse can be seen and stopped. IP addresses in logs are hashed." },
      bn: { h: "রেট লিমিট ও অডিট লগ", p: "সাইন-ইন ও জিজ্ঞাসার এন্ডপয়েন্টে রেট লিমিট আছে, এবং নিরাপত্তা-সংক্রান্ত ঘটনা লগ করা হয় যাতে অপব্যবহার দেখা ও থামানো যায়। লগে IP ঠিকানা হ্যাশ করা থাকে।" },
    },
    {
      en: { h: "Secure sessions & headers", p: "Sessions use secure, HttpOnly cookies. Pages ship with a content security policy and modern security headers that limit what browsers will load and embed." },
      bn: { h: "নিরাপদ সেশন ও হেডার", p: "সেশনে নিরাপদ HttpOnly কুকি ব্যবহার হয়। পেজে কনটেন্ট সিকিউরিটি পলিসি ও আধুনিক সিকিউরিটি হেডার থাকে, যা ব্রাউজার কী লোড ও এমবেড করতে পারবে তা সীমিত করে।" },
    },
    {
      en: { h: "Cyberlocked", p: "Security is also a product at WHYTRL: Cyberlocked, our advanced security system platform, applies the same why-first research to protecting accounts, data and systems." },
      bn: { h: "Cyberlocked", p: "WHYTRL-এ নিরাপত্তা একটি প্রোডাক্টও: Cyberlocked, আমাদের অ্যাডভান্সড সিকিউরিটি সিস্টেম প্ল্যাটফর্ম, অ্যাকাউন্ট, ডেটা ও সিস্টেম রক্ষায় একই কেন-প্রথম গবেষণা প্রয়োগ করে।" },
    },
  ];
  return (
    <PageShell
      trail={[{ en: "Security", bn: "নিরাপত্তা" }]}
      kickerEn="Security"
      kickerBn="নিরাপত্তা"
      titleEn="How WHYTRL protects you"
      titleBn="WHYTRL কীভাবে আপনাকে রক্ষা করে"
      leadEn="The protections below are implemented in this platform's code — not aspirations, and not a certification claim. Ask why an attack works, then engineer how to stop it."
      leadBn="নিচের সুরক্ষাগুলো এই প্ল্যাটফর্মের কোডেই বাস্তবায়িত — শুধু আশা নয়, কোনো সার্টিফিকেশনের দাবিও নয়। আক্রমণ কেন কাজ করে জিজ্ঞেস করুন, তারপর কীভাবে থামাতে হয় তা তৈরি করুন।"
    >
      <section className="page-section" style={{ marginTop: 0 }}>
        <h2>{t(lang, "Protections in this platform", "এই প্ল্যাটফর্মের সুরক্ষা")}</h2>
        <div className="card-grid">
          {items.map((item) => {
            const copy = lang === "bn" ? item.bn : item.en;
            return (
              <article key={item.en.h} className="info-card">
                <h3>{copy.h}</h3>
                <p>{copy.p}</p>
                {item.en.h === "Cyberlocked" && (
                  <Link className="card-link" href="/products/cyberlocked">
                    {t(lang, "Learn more about Cyberlocked →", "Cyberlocked সম্পর্কে আরও জানুন →")}
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </section>
      <section className="page-section">
        <h2>{t(lang, "Report a security concern", "নিরাপত্তা উদ্বেগ জানান")}</h2>
        <p>
          {t(
            lang,
            "Found something that looks wrong? Email us — our only public contact — with the page, what you observed, and the steps to reproduce it, in English or Bangla. Please do not access other people's data while investigating — tell us, and we will fix it.",
            "কিছু ভুল মনে হচ্ছে? পেজ, যা দেখেছেন এবং আবার ঘটানোর ধাপসহ আমাদের ইমেইল করুন — এটাই আমাদের একমাত্র সবার জন্য যোগাযোগ — ইংরেজি বা বাংলায়। অনুসন্ধানের সময় অন্যের ডেটায় প্রবেশ করবেন না — আমাদের জানান, আমরা ঠিক করব।",
          )}
        </p>
        <p>
          {t(
            lang,
            "Security researchers can also use our machine-readable contact file, published at /.well-known/security.txt (RFC 9116), which points back to this page as the disclosure policy.",
            "নিরাপত্তা গবেষকেরা আমাদের machine-readable যোগাযোগ ফাইলও ব্যবহার করতে পারেন, যা /.well-known/security.txt-এ প্রকাশিত (RFC 9116) এবং প্রকাশ নীতি হিসেবে এই পেজের দিকেই নির্দেশ করে।",
          )}
        </p>
        <div className="product-actions">
          <a className="btn primary" href="mailto:officialwhytrl@gmail.com?subject=Security%20report">
            {t(lang, "Email us", "ইমেইল করুন")}
          </a>
          <a className="btn" href="/.well-known/security.txt">
            security.txt
          </a>
          <Link className="btn" href="/status">
            {t(lang, "Live status", "লাইভ স্ট্যাটাস")}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

export function DevelopersPage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[{ en: "Developers", bn: "ডেভেলপার" }]}
      kickerEn="Developers"
      kickerBn="ডেভেলপার"
      titleEn="Build with WHYTRL"
      titleBn="WHYTRL-এর সাথে বানান"
      leadEn="How this platform is engineered, where the code lives, and how to work with the lab. No vapourware APIs — what is here is real."
      leadBn="এই প্ল্যাটফর্ম কীভাবে তৈরি, কোড কোথায় থাকে, আর ল্যাবের সাথে কীভাবে কাজ করবেন। ভুয়া API নয় — যা আছে তা বাস্তব।"
    >
      <div className="card-grid">
        <article className="info-card">
          <h3>GitHub</h3>
          <p>
            {t(
              lang,
              "The WHYTRL platform codebase lives in the open at github.com/officialwhytrl/WHYTRL — the same code that powers this site.",
              "WHYTRL প্ল্যাটফর্মের কোডবেস খোলা আছে github.com/officialwhytrl/WHYTRL-এ — এই সাইট চালানো একই কোড।",
            )}
          </p>
          <a className="card-link" href="https://github.com/officialwhytrl/WHYTRL" target="_blank" rel="noopener">
            github.com/officialwhytrl/WHYTRL ↗
          </a>
        </article>
        <article className="info-card">
          <h3>{t(lang, "Architecture", "আর্কিটেকচার")}</h3>
          <p>
            {t(
              lang,
              "A TypeScript monorepo: Next.js (App Router) for the site, admin panel and APIs; Auth.js with Google and Microsoft providers; Prisma over PostgreSQL; Cloudflare Turnstile verified server-side. Deployable on Vercel or Render.",
              "একটি TypeScript মনোরেপো: সাইট, অ্যাডমিন প্যানেল ও API-র জন্য Next.js (App Router); Google ও Microsoft প্রোভাইডারসহ Auth.js; PostgreSQL-এর ওপর Prisma; সার্ভারে যাচাই করা Cloudflare Turnstile। Vercel বা Render-এ deploy করা যায়।",
            )}
          </p>
        </article>
        <article className="info-card">
          <h3>{t(lang, "Security model", "নিরাপত্তা মডেল")}</h3>
          <p>
            {t(
              lang,
              "Role-based access checked server-side, rate limiting, audit logging, secure session cookies and a strict content security policy.",
              "সার্ভারে যাচাই করা ভূমিকা-ভিত্তিক অ্যাক্সেস, রেট লিমিট, অডিট লগ, নিরাপদ সেশন কুকি ও কঠোর কনটেন্ট সিকিউরিটি পলিসি।",
            )}
          </p>
          <Link className="card-link" href="/security">
            {t(lang, "Read about security →", "নিরাপত্তা সম্পর্কে পড়ুন →")}
          </Link>
        </article>
      </div>
      <section className="page-section">
        <h2>{t(lang, "Public API v1", "পাবলিক API v1")}</h2>
        <p>
          {t(
            lang,
            "A free, read-only public API for WHYTRL products and courses — no API key needed, rate-limited to 120 requests per minute per IP. Signed-in developers can create a scoped API key (read:courses / read:products) at /account/api-keys for 600 requests per minute. Try it live below; the full OpenAPI description is at /api/openapi.json. Product APIs for Cyberlocked, FIDARAR AI and FIDARAR Business will be announced here when they exist.",
            "WHYTRL প্রোডাক্ট ও কোর্সের জন্য ফ্রি, read-only পাবলিক API — API key লাগবে না, প্রতি IP-তে মিনিটে ১২০ request সীমা। সাইন-ইন করা ডেভেলপাররা /account/api-keys-এ scoped API key (read:courses / read:products) তৈরি করে মিনিটে ৬০০ request পেতে পারেন। নিচে সরাসরি চেষ্টা করুন; সম্পূর্ণ OpenAPI বিবরণ /api/openapi.json-এ। Cyberlocked, FIDARAR AI ও FIDARAR Business-এর প্রোডাক্ট API এলে এখানে ঘোষণা হবে।",
          )}
        </p>
        <DevelopersExplorer />
      </section>
      <CtaBand
        titleEn="Want to build together?"
        titleBn="একসাথে বানাতে চান?"
        bodyEn="Partnerships, prototypes and research collaborations start with a conversation."
        bodyBn="পার্টনারশিপ, প্রোটোটাইপ ও গবেষণা সহযোগিতা শুরু হয় একটি কথোপকথন দিয়ে।"
      />
    </PageShell>
  );
}

export function PrivacyPage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[{ en: "Privacy Policy", bn: "গোপনীয়তা নীতি" }]}
      kickerEn="Legal"
      kickerBn="আইনি"
      titleEn="Privacy Policy"
      titleBn="গোপনীয়তা নীতি"
      leadEn="Plain language, matching what this platform actually does. Last updated December 2026."
      leadBn="সহজ ভাষায়, এই প্ল্যাটফর্ম আসলে যা করে তার সাথে মিলিয়ে। সর্বশেষ হালনাগাদ ডিসেম্বর ২০২৬।"
    >
      <div className="prose">
        {lang === "bn" ? (
          <>
            <h2>আমরা কী সংগ্রহ করি</h2>
            <ul>
              <li><strong>জিজ্ঞাসা (enquiry):</strong> প্রজেক্ট ব্রিফ ফর্মে আপনি যা দেন — নাম, ইমেইল, ফোন, প্রজেক্টের ধরন, সময় ও বার্তা — যাতে আমরা উত্তর দিতে পারি।</li>
              <li><strong>অ্যাকাউন্ট:</strong> Google বা Microsoft দিয়ে সাইন ইন করলে, সেই প্রোভাইডার থেকে আপনার নাম, ইমেইল ও প্রোফাইল ছবি (থাকলে) পাই। আপনার পাসওয়ার্ড আমরা কখনো দেখি না।</li>
              <li><strong>নিরাপত্তা লগ:</strong> সাইন-ইন ও জমার ঘটনা, হ্যাশ করা IP ঠিকানাসহ, অপব্যবহার শনাক্ত করতে।</li>
              <li><strong>আপনার ডিভাইসে:</strong> ভাষা (EN/বাংলা) ও থিম (লাইট/ডার্ক) পছন্দ আপনার ব্রাউজারেই সংরক্ষিত থাকে।</li>
              <li><strong>সাপোর্ট টিকিট ও পরামর্শের অনুরোধ:</strong> আপনি যা জমা দেন, যাতে উত্তর দিতে পারি এবং রেফারেন্স কোড দিয়ে অবস্থা দেখতে পারেন।</li>
              <li><strong>সার্চ অ্যানালিটিক্স:</strong> শুধু খোঁজা শব্দের মোট সংখ্যা — IP, অ্যাকাউন্ট বা সেশন সংরক্ষণ করা হয় না, তাই এতে আপনাকে শনাক্ত করা যায় না।</li>
              <li><strong>নিউজলেটার:</strong> আপনার ইমেইল ও ভাষা, unsubscribe না করা পর্যন্ত।</li>
              <li><strong>আবেদন:</strong> সাধারণ ক্যারিয়ার আবেদন ও পার্টনার আবেদনে আপনি যা দেন — নাম, ইমেইল, ক্ষেত্র, বার্তা ও পোর্টফোলিও URL (দিলে) — যাতে আমরা পড়ে উত্তর দিতে পারি।</li>
              <li><strong>API key ও টু-ফ্যাক্টর:</strong> API key শুধু হ্যাশ আকারে সংরক্ষিত থাকে, আসল key কখনো নয়। টু-ফ্যাক্টর (TOTP) secret এনক্রিপ্ট করে রাখা হয় এবং recovery code শুধু হ্যাশ আকারে থাকে।</li>
              <li><strong>Webhook:</strong> অ্যাডমিনরা নিজেদের সিস্টেমে ঘটনার (নতুন জিজ্ঞাসা, টিকিট, বুকিং, সাবস্ক্রাইবার) সীমিত তথ্য পাঠাতে webhook সেট করতে পারেন; বার্তার বিষয়বস্তু পাঠানো হয় না।</li>
            </ul>
            <h2>কুকি</h2>
            <p>আমরা শুধু প্রয়োজনীয় কুকি ব্যবহার করি: সাইন-ইন সেশন ও মানব যাচাইয়ের (Turnstile) জন্য। বিজ্ঞাপন বা ট্র্যাকিং কুকি ব্যবহার করি না, আর আপনার ডেটা বিক্রি করি না।</p>
            <h2>তৃতীয় পক্ষ</h2>
            <p>সাইন-ইনের জন্য Google ও Microsoft, মানব যাচাইয়ের জন্য Cloudflare Turnstile, এবং হোস্টিং/ডেটাবেস প্রোভাইডার আপনার ডেটা প্রক্রিয়া করতে পারে তাদের নিজস্ব নীতিমালা অনুযায়ী। ইমেইল বাটনে ক্লিক করলে সেই সেবার নিয়ম প্রযোজ্য হয়।</p>
            <h2>আপনার অধিকার</h2>
            <p>সাইন-ইন করা ব্যবহারকারীরা যেকোনো সময় <Link href="/account/privacy">প্রাইভেসি সেন্টার</Link> থেকে ডেটা export বা মুছতে পারেন। ইমেইলেও লিখতে পারেন।</p>
            <h2>যোগাযোগ</h2>
            <p>WHYTRL — Why Technology And Research Labs, ঢাকা, বাংলাদেশ। যোগাযোগ: যোগাযোগ পেজ থেকে ইমেইল করুন।</p>
          </>
        ) : (
          <>
            <h2>What we collect</h2>
            <ul>
              <li><strong>Enquiries:</strong> what you submit in the project brief form — name, email, phone, project type, timeline and message — so we can reply.</li>
              <li><strong>Accounts:</strong> when you sign in with Google or Microsoft, we receive your name, email and profile image (if any) from that provider. We never see your password.</li>
              <li><strong>Security logs:</strong> sign-in and submission events, with hashed IP addresses, to detect abuse.</li>
              <li><strong>On your device:</strong> your language (EN/বাংলা) and theme (light/dark) preferences are stored in your own browser.</li>
              <li><strong>Support tickets & consultation requests:</strong> what you submit, so we can respond and you can track status with your reference code.</li>
              <li><strong>Search analytics:</strong> aggregate counts of search terms only — no IP, account or session is stored with them, so they cannot identify you. We keep aggregates to improve navigation and delete them when no longer useful.</li>
              <li><strong>Newsletter:</strong> your email and language, until you unsubscribe.</li>
              <li><strong>Applications:</strong> what you submit in a general career or partner application — name, email, area, message and portfolio URL (if given) — so we can read and reply.</li>
              <li><strong>API keys & two-factor:</strong> API keys are stored only as hashes, never in raw form. Two-factor (TOTP) secrets are stored encrypted and recovery codes only as hashes.</li>
              <li><strong>Webhooks:</strong> admins may configure webhooks that send limited event data (new enquiry, ticket, booking or subscriber) to their own systems; message contents are never included.</li>
            </ul>
            <h2>Cookies</h2>
            <p>We use only essential cookies: for your sign-in session and human verification (Turnstile). We do not use advertising or tracking cookies, and we do not sell your data.</p>
            <h2>Third parties</h2>
            <p>Google and Microsoft (sign-in), Cloudflare Turnstile (human verification), and our hosting/database providers may process your data under their own policies. If you use the email button, those services&apos; terms apply.</p>
            <h2>Your rights</h2>
            <p>Signed-in users can export or delete their data anytime in the <Link href="/account/privacy">privacy center</Link>. You can also write to us by email; we respond within a reasonable time.</p>
            <h2>Contact</h2>
            <p>WHYTRL — Why Technology And Research Labs, Dhaka, Bangladesh. Contact: email us via the contact page.</p>
          </>
        )}
      </div>
    </PageShell>
  );
}

export function TermsPage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[{ en: "Terms of Use", bn: "ব্যবহারের শর্ত" }]}
      kickerEn="Legal"
      kickerBn="আইনি"
      titleEn="Terms of Use"
      titleBn="ব্যবহারের শর্ত"
      leadEn="The plain-language terms for using the WHYTRL website and services. Last updated December 2026."
      leadBn="WHYTRL ওয়েবসাইট ও সেবা ব্যবহারের সহজ ভাষার শর্ত। সর্বশেষ হালনাগাদ ডিসেম্বর ২০২৬।"
    >
      <div className="prose">
        {lang === "bn" ? (
          <>
            <h2>এই সাইট ব্যবহার</h2>
            <p>এই ওয়েবসাইট ব্যবহার করে আপনি এই শর্তে সম্মত হচ্ছেন। সাইটের বিষয়বস্তু WHYTRL সম্পর্কে তথ্যের জন্য; প্রোডাক্টের অবস্থা, সেবা ও কোর্সের বিবরণ পরিবর্তন হতে পারে এবং চূড়ান্ত বিবরণ সবসময় লিখিত চুক্তিতেই থাকবে।</p>
            <h2>সেবা ও প্রজেক্ট</h2>
            <p>প্রতিটি প্রজেক্টের কাজের পরিধি, দাম ও সময় শুরু করার আগে লিখিতভাবে ঠিক করা হয়। এই সাইটে উল্লেখ করা কোনো কিছুই নিজে থেকে চুক্তি নয়।</p>
            <h2>অ্যাকাউন্ট</h2>
            <p>আপনার অ্যাকাউন্টের নিরাপত্তা আপনার দায়িত্ব। অপব্যবহার, স্প্যাম বা অন্যের ক্ষতি করার চেষ্টা হলে আমরা অ্যাক্সেস বন্ধ করতে পারি।</p>
            <h2>মেধাস্বত্ব</h2>
            <p>WHYTRL, Cyberlocked, FIDARAR AI, FIDARAR Business ও WHYTRL Code-এর নাম ও লোগো WHYTRL-এর। কোর্স ক্যাটালগে দেখানো তৃতীয় পক্ষের লোগো তাদের নিজ নিজ মালিকের; তালিকাভুক্ত করা মানে সমর্থন বা পার্টনারশিপ নয়।</p>
            <h2>দায় সীমাবদ্ধতা</h2>
            <p>সাইটটি “যেমন আছে” ভিত্তিতে দেওয়া হয়। আইন যতটা অনুমতি দেয়, সাইট ব্যবহার থেকে উদ্ভূত পরোক্ষ ক্ষতির জন্য WHYTRL দায়ী নয়।</p>
            <h2>যোগাযোগ</h2>
            <p>প্রশ্ন থাকলে আমাদের ইমেইল করুন।</p>
          </>
        ) : (
          <>
            <h2>Using this site</h2>
            <p>By using this website you agree to these terms. Site content is information about WHYTRL; product status, services and course details may change, and final details always live in a written agreement.</p>
            <h2>Services and projects</h2>
            <p>Every project&apos;s scope, price and timeline are agreed in writing before work starts. Nothing on this site is, by itself, a contract.</p>
            <h2>Accounts</h2>
            <p>You are responsible for your account&apos;s security. We may suspend access for abuse, spam or attempts to harm others.</p>
            <h2>Intellectual property</h2>
            <p>The WHYTRL, Cyberlocked, FIDARAR AI, FIDARAR Business and WHYTRL Code names and logos belong to WHYTRL. Third-party logos in the course catalogue belong to their respective owners; listing does not imply endorsement or partnership.</p>
            <h2>Limitation of liability</h2>
            <p>The site is provided “as is”. To the extent the law allows, WHYTRL is not liable for indirect losses arising from use of the site.</p>
            <h2>Contact</h2>
            <p>Questions? Email us.</p>
          </>
        )}
      </div>
    </PageShell>
  );
}

const SEARCH_SUGGESTIONS = [
  { q: "WHYTRL Code", en: "WHYTRL Code", bn: "WHYTRL Code" },
  { q: "Cyberlocked", en: "Cyberlocked", bn: "Cyberlocked" },
  { q: "FIDARAR AI", en: "FIDARAR AI", bn: "FIDARAR AI" },
  { q: "website", en: "Website services", bn: "ওয়েবসাইট সেবা" },
  { q: "Python course", en: "Python course", bn: "Python কোর্স" },
  { q: "security", en: "Security", bn: "নিরাপত্তা" },
  { q: "courses", en: "All courses", bn: "সব কোর্স" },
  { q: "contact", en: "Contact", bn: "যোগাযোগ" },
];

function SearchInner() {
  const { lang } = useLang();
  const params = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [active, setActive] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchSite(query, 30), [query]);
  useEffect(() => {
    const initial = params.get("q");
    if (initial) logSearch(initial, searchSite(initial, 1).length === 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!query.trim() || results.length > 0) return;
    const timer = setTimeout(() => logSearch(query, true), 1200);
    return () => clearTimeout(timer);
  }, [query, results.length]);
  // Keep the query shareable / back-button friendly without a navigation.
  useEffect(() => {
    const url = query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search";
    window.history.replaceState(null, "", url);
  }, [query]);

  const kindLabel = (kind: string) =>
    t(
      lang,
      { page: "Page", product: "Product", service: "Service", course: "Course" }[kind] ?? kind,
      { page: "পেজ", product: "প্রোডাক্ট", service: "সেবা", course: "কোর্স" }[kind] ?? kind,
    );

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" && results.length) {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp" && results.length) {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Enter" && active >= 0 && results[active]) {
      e.preventDefault();
      router.push(results[active].href);
    } else if (e.key === "Escape") {
      if (query) { setQuery(""); setActive(-1); }
      else inputRef.current?.blur();
    }
  }

  const suggestions = (
    <div className="search-suggestions" aria-label={t(lang, "Popular searches", "জনপ্রিয় খোঁজা")}>
      <p>{t(lang, "Popular right now", "এখন জনপ্রিয়")}</p>
      <div>
        {SEARCH_SUGGESTIONS.map((sug) => (
          <button key={sug.q} type="button" onClick={() => { setQuery(sug.q); setActive(-1); inputRef.current?.focus(); }}>
            {t(lang, sug.en, sug.bn)}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <PageShell
      trail={[{ en: "Search", bn: "খুঁজুন" }]}
      kickerEn="Search"
      kickerBn="খুঁজুন"
      titleEn="Search WHYTRL"
      titleBn="WHYTRL-এ খুঁজুন"
      leadEn="Products, services, courses and pages — one search across the whole site."
      leadBn="প্রোডাক্ট, সেবা, কোর্স ও পেজ — পুরো সাইট জুড়ে এক খোঁজা।"
    >
      <div className="search-page-box" role="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.8-3.8" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setActive(-1); }}
          onKeyDown={onKeyDown}
          placeholder={t(lang, "Try “Cyberlocked”, “website”, “Python”…", "চেষ্টা করুন “Cyberlocked”, “ওয়েবসাইট”, “Python”…")}
          aria-label={t(lang, "Search WHYTRL", "WHYTRL-এ খুঁজুন")}
          aria-describedby="search-hint"
          aria-controls="search-results"
          aria-activedescendant={active >= 0 ? `search-result-${active}` : undefined}
          autoComplete="off"
          enterKeyHint="search"
         
        />
        {query && (
          <button type="button" className="search-clear" aria-label={t(lang, "Clear search", "খোঁজা মুছুন")}
            onClick={() => { setQuery(""); setActive(-1); inputRef.current?.focus(); }}>×</button>
        )}
      </div>
      <p id="search-hint" className="search-hint">
        {t(lang, "Use ↑ ↓ to move through results, Enter to open, Esc to clear.",
                "ফলাফলে যেতে ↑ ↓, খুলতে Enter, মুছতে Esc ব্যবহার করুন।")}
      </p>
      {!query.trim() && suggestions}
      <p className="search-count" role="status" aria-live="polite">
        {query.trim()
          ? `${results.length} ${t(lang, results.length === 1 ? "result" : "results", "টি ফলাফল")} — “${query.trim()}”`
          : ""}
      </p>
      <ul className="search-page-results" id="search-results">
        {results.map((r, i) => (
          <li key={r.href + r.title}>
            <Link id={`search-result-${i}`} href={r.href} className={i === active ? "active" : undefined}
              aria-current={i === active ? "true" : undefined} onMouseEnter={() => setActive(i)}>
              <span className="search-kind" style={{ justifySelf: "start" }}>
                {kindLabel(r.kind)}
              </span>
              <strong>{t(lang, r.title, r.titleBn)}</strong>
              <small>{t(lang, r.desc, r.descBn)}</small>
            </Link>
          </li>
        ))}
      </ul>
      {query.trim() && results.length === 0 && (
        <div className="empty-state" role="status">
          <p className="empty-state-code" aria-hidden="true">?</p>
          <h2>{t(lang, `Nothing matched “${query.trim()}”`, `“${query.trim()}” — কিছু মেলেনি`)}</h2>
          <p>{t(lang,
            "Check the spelling, try a shorter word, or start from a product, service or course below. Still stuck? Email us — a human will point you right.",
            "বানান দেখুন, ছোট শব্দ চেষ্টা করুন, অথবা নিচের প্রোডাক্ট, সেবা বা কোর্স থেকে শুরু করুন। তবু আটকে গেলে ইমেইল করুন — মানুষই সঠিক পথ দেখিয়ে দেবে।")}</p>
          {suggestions}
          <div className="product-actions" style={{ justifyContent: "center" }}>
            <button type="button" className="btn primary" onClick={() => { setQuery(""); inputRef.current?.focus(); }}>
              {t(lang, "Clear search", "খোঁজা মুছুন")}
            </button>
            <a className="btn" href="mailto:officialwhytrl@gmail.com">{t(lang, "Email us", "ইমেইল করুন")}</a>
          </div>
        </div>
      )}
    </PageShell>
  );
}

export function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchInner />
    </Suspense>
  );
}

export function NotFoundContent() {
  const { lang } = useLang();
  const popular = [
    { href: "/products/whytrl-code", en: "WHYTRL Code — live editor", bn: "WHYTRL Code — live এডিটর", descEn: "Write and run code in your browser, v3.3.0.", descBn: "ব্রাউজারেই কোড লিখুন ও চালান, v3.3.0।" },
    { href: "/products", en: "All products", bn: "সব প্রোডাক্ট", descEn: "Cyberlocked, FIDARAR AI, FIDARAR Business and more.", descBn: "Cyberlocked, FIDARAR AI, FIDARAR Business ও আরও।" },
    { href: "/courses", en: "Our Courses", bn: "আমাদের কোর্সসমূহ", descEn: "220 subjects to learn with WHYTRL.", descBn: "WHYTRL-এর সাথে শেখার ২২০টি বিষয়।" },
    { href: "/contact", en: "Contact", bn: "যোগাযোগ", descEn: "Start with your why — email or brief builder.", descBn: "আপনার কেন দিয়ে শুরু করুন — ইমেইল বা ব্রিফ বিল্ডার।" },
  ];
  return (
    <PageShell
      trail={[{ en: "Page not found", bn: "পেজ পাওয়া যায়নি" }]}
      kickerEn="404"
      kickerBn="৪০৪"
      titleEn="This page asked why — and left."
      titleBn="এই পেজটি কেন জিজ্ঞেস করে চলে গেছে।"
      leadEn="The link may be mistyped, or the page may have moved as WHYTRL grows. Search for what you need, or start from a known place below."
      leadBn="লিংকে ভুল থাকতে পারে, অথবা WHYTRL বাড়ার সাথে সাথে পেজটি সরে গেছে। যা দরকার খুঁজুন, অথবা নিচের পরিচিত জায়গা থেকে শুরু করুন।"
    >
      <form className="search-page-box" role="search" action="/search" method="get">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" />
        </svg>
        <input type="search" name="q" enterKeyHint="search"
          placeholder={t(lang, "Search WHYTRL…", "WHYTRL-এ খুঁজুন…")}
          aria-label={t(lang, "Search WHYTRL", "WHYTRL-এ খুঁজুন")} />
        <button type="submit" className="btn primary small">{t(lang, "Search", "খুঁজুন")}</button>
      </form>
      <div className="product-actions">
        <Link className="btn primary" href="/">{t(lang, "Back to home", "হোমে ফিরুন")} →</Link>
        <a className="btn" href="mailto:officialwhytrl@gmail.com">{t(lang, "Email us", "ইমেইল করুন")}</a>
      </div>
      <section className="page-section" aria-label={t(lang, "Popular pages", "জনপ্রিয় পেজ")}>
        <h2>{t(lang, "Popular places to land", "যেখানে সবাই যায়")}</h2>
        <div className="card-grid">
          {popular.map((item) => (
            <article key={item.href} className="info-card">
              <h3>{t(lang, item.en, item.bn)}</h3>
              <p>{t(lang, item.descEn, item.descBn)}</p>
              <Link className="card-link" href={item.href}>{t(lang, "Go there →", "সেখানে যান →")}</Link>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

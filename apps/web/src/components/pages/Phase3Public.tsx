"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { PageShell } from "@/components/site/PageShell";
import { TurnstileWidget } from "@/components/auth/TurnstileWidget";

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

const EMAIL = "officialwhytrl@gmail.com";
const EMAIL_LINK = "mailto:officialwhytrl@gmail.com";

/**
 * Bring a just-appeared block (form success, result) into view and move
 * keyboard/screen-reader focus to it, so submitting on mobile visibly
 * does something instead of silently swapping content off-screen.
 */
function focusAndScroll(el: HTMLElement | null) {
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  el.focus({ preventScroll: true });
}

function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      type="text"
      name="website"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="honeypot"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Help / knowledge base                                               */
/* ------------------------------------------------------------------ */

interface HelpArticle {
  id: string;
  categoryEn: string;
  categoryBn: string;
  titleEn: string;
  titleBn: string;
  bodyEn: string;
  bodyBn: string;
  href?: string;
  linkEn?: string;
  linkBn?: string;
}

const HELP_CATEGORIES: { en: string; bn: string }[] = [
  { en: "Getting started", bn: "শুরু করা" },
  { en: "Products", bn: "প্রোডাক্ট" },
  { en: "Courses", bn: "কোর্স" },
  { en: "Account & login", bn: "অ্যাকাউন্ট ও লগইন" },
  { en: "Contact & support", bn: "যোগাযোগ ও সাপোর্ট" },
];

const HELP_ARTICLES: HelpArticle[] = [
  {
    id: "what-is-whytrl",
    categoryEn: "Getting started",
    categoryBn: "শুরু করা",
    titleEn: "What is WHYTRL?",
    titleBn: "WHYTRL কী?",
    bodyEn:
      "WHYTRL is Why Technology And Research Labs, based in Dhaka, Bangladesh. The name comes from asking why and how before building. We build products, offer web and software services, and list courses — explore Products, Services and Courses from the main navigation.",
    bodyBn:
      "WHYTRL হলো Why Technology And Research Labs, ঢাকা, বাংলাদেশভিত্তিক। নামটি এসেছে তৈরি করার আগে কেন এবং কীভাবে জিজ্ঞেস করা থেকে। আমরা প্রোডাক্ট বানাই, ওয়েব ও সফটওয়্যার সার্ভিস দিই এবং কোর্সের তালিকা রাখি — মূল নেভিগেশন থেকে Products, Services ও Courses দেখুন।",
    href: "/company",
    linkEn: "About WHYTRL →",
    linkBn: "WHYTRL সম্পর্কে →",
  },
  {
    id: "start-project",
    categoryEn: "Getting started",
    categoryBn: "শুরু করা",
    titleEn: "How do I start a website or project with WHYTRL?",
    titleBn: "WHYTRL-এর সাথে ওয়েবসাইট বা প্রজেক্ট কীভাবে শুরু করব?",
    bodyEn:
      "Tell us what you want to build and why. You can request a consultation, open a support ticket, or email us. We reply and discuss scope before anything is agreed — there is no automatic confirmation or payment on this website.",
    bodyBn:
      "কী বানাতে চান এবং কেন, তা জানান। পরামর্শের অনুরোধ করতে পারেন, সাপোর্ট টিকিট খুলতে পারেন, অথবা ইমেইল করতে পারেন। কিছু চূড়ান্ত হওয়ার আগে আমরা উত্তর দিয়ে কাজের পরিধি নিয়ে আলোচনা করি — এই ওয়েবসাইটে স্বয়ংক্রিয় নিশ্চিতকরণ বা পেমেন্ট নেই।",
    href: "/book",
    linkEn: "Request a consultation →",
    linkBn: "পরামর্শের অনুরোধ করুন →",
  },
  {
    id: "site-assistant",
    categoryEn: "Getting started",
    categoryBn: "শুরু করা",
    titleEn: "Using the site assistant and search",
    titleBn: "সাইট অ্যাসিস্ট্যান্ট ও সার্চ ব্যবহার",
    bodyEn:
      "This website has a site assistant and search (including the Ctrl+K command palette) that answer from real WHYTRL site information — products, courses, services and contact routes. If the assistant cannot answer, contact us directly and a person will reply.",
    bodyBn:
      "এই ওয়েবসাইটে একটি সাইট অ্যাসিস্ট্যান্ট ও সার্চ আছে (Ctrl+K কমান্ড প্যালেটসহ), যা WHYTRL-এর প্রকৃত সাইট তথ্য থেকে উত্তর দেয় — প্রোডাক্ট, কোর্স, সার্ভিস ও যোগাযোগের মাধ্যম। অ্যাসিস্ট্যান্ট উত্তর দিতে না পারলে সরাসরি যোগাযোগ করুন, একজন মানুষ উত্তর দেবেন।",
    href: "/search",
    linkEn: "Search the site →",
    linkBn: "সাইটে খুঁজুন →",
  },
  {
    id: "saved-pages",
    categoryEn: "Getting started",
    categoryBn: "শুরু করা",
    titleEn: "Saving pages and courses for later",
    titleBn: "পরে দেখার জন্য পেজ ও কোর্স সেভ করা",
    bodyEn:
      "Use the save option on pages and courses to keep them in your Saved list on this device, so you can come back to them easily. Saved items are stored in your browser, so they stay on the device and browser where you saved them.",
    bodyBn:
      "পেজ ও কোর্সে সেভ অপশন ব্যবহার করে সেগুলো এই ডিভাইসের Saved তালিকায় রাখুন, যাতে পরে সহজে ফিরে আসতে পারেন। সেভ করা আইটেম আপনার ব্রাউজারে থাকে, তাই যে ডিভাইস ও ব্রাউজারে সেভ করেছেন সেখানেই থাকবে।",
    href: "/saved",
    linkEn: "View saved items →",
    linkBn: "সেভ করা আইটেম দেখুন →",
  },
  {
    id: "accessibility",
    categoryEn: "Getting started",
    categoryBn: "শুরু করা",
    titleEn: "Accessibility settings and language",
    titleBn: "অ্যাক্সেসিবিলিটি সেটিংস ও ভাষা",
    bodyEn:
      "You can switch the whole site between English and Bangla with the language toggle, and adjust accessibility settings such as contrast and text size. Our accessibility statement explains what we aim for and how to tell us if something is hard to use.",
    bodyBn:
      "ভাষা টগল দিয়ে পুরো সাইট English ও বাংলার মধ্যে বদলাতে পারবেন, আর কনট্রাস্ট ও লেখার আকারের মতো অ্যাক্সেসিবিলিটি সেটিংসও বদলাতে পারবেন। আমাদের অ্যাক্সেসিবিলিটি বিবৃতিতে আমাদের লক্ষ্য এবং কোনো কিছু ব্যবহারে কষ্ট হলে কীভাবে জানাবেন, তা বলা আছে।",
    href: "/accessibility",
    linkEn: "Accessibility statement →",
    linkBn: "অ্যাক্সেসিবিলিটি বিবৃতি →",
  },
  {
    id: "products-overview",
    categoryEn: "Products",
    categoryBn: "প্রোডাক্ট",
    titleEn: "WHYTRL products and their honest status",
    titleBn: "WHYTRL প্রোডাক্ট ও তাদের প্রকৃত অবস্থা",
    bodyEn:
      "The WHYTRL product family includes Cyberlocked (an advanced security system platform), FIDARAR AI (an artificial intelligence project), FIDARAR Business (a chat-first business communication platform), WHYTRL Code (a code editor for the web), and URDHO as a partner. We do not publish feature lists, prices or launch dates until a product is ready to be judged on what it actually does — each product page states its current status honestly.",
    bodyBn:
      "WHYTRL প্রোডাক্ট পরিবারে আছে Cyberlocked (অ্যাডভান্সড সিকিউরিটি সিস্টেম প্ল্যাটফর্ম), FIDARAR AI (কৃত্রিম বুদ্ধিমত্তা প্রজেক্ট), FIDARAR Business (চ্যাট-ফার্স্ট বিজনেস কমিউনিকেশন প্ল্যাটফর্ম), WHYTRL Code (ওয়েবের জন্য কোড এডিটর) এবং পার্টনার হিসেবে URDHO। কোনো প্রোডাক্ট আসলে কী করতে পারে তার ভিত্তিতে বিচার করার মতো প্রস্তুত না হওয়া পর্যন্ত আমরা ফিচারের তালিকা, দাম বা লঞ্চের তারিখ প্রকাশ করি না — প্রতিটি প্রোডাক্ট পেজে তার বর্তমান অবস্থা সৎভাবে বলা আছে।",
    href: "/products",
    linkEn: "See all products →",
    linkBn: "সব প্রোডাক্ট দেখুন →",
  },
  {
    id: "product-enquiry",
    categoryEn: "Products",
    categoryBn: "প্রোডাক্ট",
    titleEn: "Asking about Cyberlocked, FIDARAR AI, FIDARAR Business or WHYTRL Code",
    titleBn: "Cyberlocked, FIDARAR AI, FIDARAR Business বা WHYTRL Code সম্পর্কে জিজ্ঞাসা",
    bodyEn:
      "If a product fits a problem you have, tell us about that problem. Request a consultation with the product enquiry topic, open a ticket under Product support, or email us — we will share where the product currently stands and how it could fit.",
    bodyBn:
      "কোনো প্রোডাক্ট আপনার সমস্যার সাথে মিললে সেই সমস্যার কথা জানান। প্রোডাক্ট জিজ্ঞাসার বিষয়ে পরামর্শের অনুরোধ করুন, Product support-এ টিকিট খুলুন, অথবা ইমেইল করুন — প্রোডাক্টটি এখন কোথায় আছে এবং কীভাবে কাজে লাগতে পারে তা জানিয়ে দেব।",
    href: "/book",
    linkEn: "Request a consultation →",
    linkBn: "পরামর্শের অনুরোধ করুন →",
  },
  {
    id: "courses-overview",
    categoryEn: "Courses",
    categoryBn: "কোর্স",
    titleEn: "Browsing the 220 courses",
    titleBn: "২২০টি কোর্স দেখা",
    bodyEn:
      "The Courses section lists 220 subjects. Browse or search the catalogue, open a subject to see what it covers, and save courses you want to come back to. Course pages describe the subject; for current availability, timing and fees, send an enquiry and we will confirm directly.",
    bodyBn:
      "Courses বিভাগে ২২০টি বিষয়ের তালিকা আছে। ক্যাটালগ দেখুন বা খুঁজুন, কোনো বিষয় খুলে দেখুন তাতে কী আছে, আর যেসব কোর্সে ফিরে আসতে চান সেগুলো সেভ করুন। কোর্স পেজে বিষয়টির বর্ণনা থাকে; বর্তমান প্রাপ্যতা, সময় ও ফি জানতে জিজ্ঞাসা পাঠান, আমরা সরাসরি নিশ্চিত করব।",
    href: "/courses",
    linkEn: "Browse courses →",
    linkBn: "কোর্স দেখুন →",
  },
  {
    id: "course-enquiry",
    categoryEn: "Courses",
    categoryBn: "কোর্স",
    titleEn: "How do I enquire about a course?",
    titleBn: "কোর্স সম্পর্কে কীভাবে জিজ্ঞাসা করব?",
    bodyEn:
      "Send a course enquiry from the course page, request a consultation with the Course guidance topic, or email us the course name. Tell us what you want to learn and why — that helps us guide you to the right subject instead of just selling a course.",
    bodyBn:
      "কোর্স পেজ থেকে জিজ্ঞাসা পাঠান, Course guidance বিষয়ে পরামর্শের অনুরোধ করুন, অথবা কোর্সের নামসহ ইমেইল করুন। কী শিখতে চান এবং কেন, তা জানান — তাহলে শুধু কোর্স বিক্রির বদলে সঠিক বিষয়ে পথ দেখাতে পারব।",
    href: "/courses",
    linkEn: "Find a course →",
    linkBn: "কোর্স খুঁজুন →",
  },
  {
    id: "login-google-microsoft",
    categoryEn: "Account & login",
    categoryBn: "অ্যাকাউন্ট ও লগইন",
    titleEn: "Logging in with Google or Microsoft",
    titleBn: "Google বা Microsoft দিয়ে লগইন",
    bodyEn:
      "WHYTRL accounts sign in with Google or Microsoft — there is no separate WHYTRL password to create or remember. Go to the login page, choose your provider, and complete that provider's own sign-in. We never ask for your Google or Microsoft password on this website.",
    bodyBn:
      "WHYTRL অ্যাকাউন্টে Google বা Microsoft দিয়ে সাইন ইন করা যায় — আলাদা WHYTRL পাসওয়ার্ড তৈরি বা মনে রাখার দরকার নেই। লগইন পেজে গিয়ে আপনার প্রোভাইডার বেছে নিন এবং সেই প্রোভাইডারের নিজের সাইন-ইন সম্পন্ন করুন। এই ওয়েবসাইটে আমরা কখনো আপনার Google বা Microsoft পাসওয়ার্ড চাই না।",
    href: "/login",
    linkEn: "Go to login →",
    linkBn: "লগইনে যান →",
  },
  {
    id: "login-trouble",
    categoryEn: "Account & login",
    categoryBn: "অ্যাকাউন্ট ও লগইন",
    titleEn: "Login is not working — what should I check?",
    titleBn: "লগইন কাজ করছে না — কী দেখব?",
    bodyEn:
      "Check that you chose the provider (Google or Microsoft) that holds your account, that pop-ups and cookies are allowed for this site, and try again in a fresh browser tab. If sign-in is not yet configured on our side, the login page says so honestly. Still stuck? Open a ticket under Account & login and tell us what you see.",
    bodyBn:
      "আপনার অ্যাকাউন্ট যে প্রোভাইডারে (Google বা Microsoft) আছে সেটি বেছে নিয়েছেন কিনা, এই সাইটের জন্য পপ-আপ ও কুকি অনুমোদিত কিনা দেখুন, এবং নতুন ব্রাউজার ট্যাবে আবার চেষ্টা করুন। আমাদের দিকে সাইন-ইন এখনো কনফিগার করা না থাকলে লগইন পেজে তা সৎভাবে বলা থাকে। তবু আটকে থাকলে Account & login-এ টিকিট খুলে যা দেখছেন তা জানান।",
    href: "/support/tickets",
    linkEn: "Open a support ticket →",
    linkBn: "সাপোর্ট টিকিট খুলুন →",
  },
  {
    id: "turnstile",
    categoryEn: "Account & login",
    categoryBn: "অ্যাকাউন্ট ও লগইন",
    titleEn: "What is the human verification (Turnstile) check?",
    titleBn: "মানব যাচাই (Turnstile) চেক কী?",
    bodyEn:
      "Some forms use Cloudflare Turnstile to confirm a human, not a bot, is submitting. It usually completes automatically; if a checkbox appears, tick it and wait a moment before submitting. If verification keeps failing, reload the page and try once more, or contact us by email instead.",
    bodyBn:
      "কিছু ফর্মে Cloudflare Turnstile ব্যবহার করা হয় যাতে নিশ্চিত হওয়া যায় মানুষ জমা দিচ্ছেন, বট নয়। এটি সাধারণত নিজে নিজেই সম্পন্ন হয়; চেকবক্স এলে তাতে টিক দিয়ে জমা দেওয়ার আগে একটু অপেক্ষা করুন। যাচাই বারবার ব্যর্থ হলে পেজ রিলোড করে আরেকবার চেষ্টা করুন, অথবা ইমেইলে যোগাযোগ করুন।",
    href: "/security",
    linkEn: "How human verification protects WHYTRL →",
    linkBn: "মানব যাচাই কীভাবে WHYTRL-কে রক্ষা করে →",
  },
  {
    id: "privacy-data",
    categoryEn: "Account & login",
    categoryBn: "অ্যাকাউন্ট ও লগইন",
    titleEn: "Privacy: what happens to information I send?",
    titleBn: "গোপনীয়তা: আমি যে তথ্য পাঠাই তার কী হয়?",
    bodyEn:
      "Information you send through our forms is used to reply to you and handle your request — for example a ticket, a consultation request or a course enquiry. Our privacy policy explains what we collect and why. Never send passwords or secret keys through any form.",
    bodyBn:
      "আমাদের ফর্মের মাধ্যমে পাঠানো তথ্য আপনাকে উত্তর দিতে এবং আপনার অনুরোধ সামলাতে ব্যবহার করা হয় — যেমন টিকিট, পরামর্শের অনুরোধ বা কোর্স জিজ্ঞাসা। আমরা কী সংগ্রহ করি ও কেন, তা গোপনীয়তা নীতিতে বলা আছে। কোনো ফর্মে কখনো পাসওয়ার্ড বা গোপন কী পাঠাবেন না।",
    href: "/privacy",
    linkEn: "Privacy policy →",
    linkBn: "গোপনীয়তা নীতি →",
  },
  {
    id: "contact-routes",
    categoryEn: "Contact & support",
    categoryBn: "যোগাযোগ ও সাপোর্ট",
    titleEn: "Ways to contact WHYTRL",
    titleBn: "WHYTRL-এর সাথে যোগাযোগের মাধ্যম",
    bodyEn: `Email us, open a support ticket on this site, or request a consultation. For anything you want tracked with a reference code, a ticket is best. For a quick question, email is best.`,
    bodyBn: `ইমেইল করুন, এই সাইটে সাপোর্ট টিকিট খুলুন, অথবা পরামর্শের অনুরোধ করুন। রেফারেন্স কোডসহ ট্র্যাক করতে চাইলে টিকিট সবচেয়ে ভালো। দ্রুত প্রশ্নের জন্য ইমেইলই সবচেয়ে ভালো।`,
    href: "/contact",
    linkEn: "Contact page →",
    linkBn: "যোগাযোগ পেজ →",
  },
  {
    id: "ticket-status",
    categoryEn: "Contact & support",
    categoryBn: "যোগাযোগ ও সাপোর্ট",
    titleEn: "Checking the status of my support ticket",
    titleBn: "আমার সাপোর্ট টিকিটের অবস্থা দেখা",
    bodyEn:
      "When you open a ticket you receive a reference code — save it. On the tickets page, enter that reference code together with the email address you used, and you will see the ticket status and any reply note from us.",
    bodyBn:
      "টিকিট খুললে একটি রেফারেন্স কোড পাবেন — সেটি সংরক্ষণ করুন। টিকিট পেজে সেই রেফারেন্স কোড ও আপনার ব্যবহৃত ইমেইল ঠিকানা দিলে টিকিটের অবস্থা এবং আমাদের উত্তর নোট দেখতে পাবেন।",
    href: "/support/tickets",
    linkEn: "Tickets & status lookup →",
    linkBn: "টিকিট ও অবস্থা দেখা →",
  },
  {
    id: "book-consultation",
    categoryEn: "Contact & support",
    categoryBn: "যোগাযোগ ও সাপোর্ট",
    titleEn: "Requesting a consultation — is it confirmed immediately?",
    titleBn: "পরামর্শের অনুরোধ — কি সঙ্গে সঙ্গে নিশ্চিত হয়?",
    bodyEn:
      "No. The booking form sends a request with your preferred time and topic. It is not a confirmed appointment until we reply by email and agree a time with you. Please use an email address you check regularly.",
    bodyBn:
      "না। বুকিং ফর্মে আপনার পছন্দের সময় ও বিষয়সহ একটি অনুরোধ পাঠানো হয়। আমরা ইমেইলে উত্তর দিয়ে আপনার সাথে সময় ঠিক না করা পর্যন্ত এটি নিশ্চিত অ্যাপয়েন্টমেন্ট নয়। অনুগ্রহ করে নিয়মিত দেখেন এমন ইমেইল ঠিকানা ব্যবহার করুন।",
    href: "/book",
    linkEn: "Request a consultation →",
    linkBn: "পরামর্শের অনুরোধ করুন →",
  },
];

export function HelpPage() {
  const { lang } = useLang();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HELP_ARTICLES;
    return HELP_ARTICLES.filter((a) =>
      [a.categoryEn, a.categoryBn, a.titleEn, a.titleBn, a.bodyEn, a.bodyBn]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  return (
    <PageShell
      trail={[{ en: "Help", bn: "সাহায্য" }]}
      kickerEn="WHYTRL Help Centre"
      kickerBn="WHYTRL হেল্প সেন্টার"
      titleEn="Help & knowledge base"
      titleBn="সাহায্য ও জ্ঞানভাণ্ডার"
      leadEn="Answers from real WHYTRL site information — getting started, products, courses, account & login, and how to reach us."
      leadBn="WHYTRL-এর প্রকৃত সাইট তথ্য থেকে উত্তর — শুরু করা, প্রোডাক্ট, কোর্স, অ্যাকাউন্ট ও লগইন, এবং আমাদের কাছে পৌঁছানোর উপায়।"
    >
      <section className="page-section">
        <label className="p3-search">
          <span>{t(lang, "Search help articles", "সাহায্য নিবন্ধ খুঁজুন")}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(
              lang,
              "e.g. login, courses, ticket, Cyberlocked…",
              "যেমন লগইন, কোর্স, টিকিট, Cyberlocked…",
            )}
            aria-label={t(lang, "Search help articles", "সাহায্য নিবন্ধ খুঁজুন")}
          />
        </label>
        <p className="p3-muted" role="status">
          {t(
            lang,
            `${filtered.length} article${filtered.length === 1 ? "" : "s"} found. Tip: the site assistant on this website also answers from the same real WHYTRL information.`,
            `${filtered.length}টি নিবন্ধ পাওয়া গেছে। পরামর্শ: এই ওয়েবসাইটের সাইট অ্যাসিস্ট্যান্টও একই প্রকৃত WHYTRL তথ্য থেকে উত্তর দেয়।`,
          )}
        </p>
      </section>

      {filtered.length === 0 ? (
        <section className="page-section prose">
          <h2>{t(lang, "No matching articles", "মিলে যাওয়া নিবন্ধ নেই")}</h2>
          <p>
            {t(
              lang,
              "Try a shorter search, or ask us directly — open a ticket, request a consultation, or use the contact page.",
              "ছোট করে খুঁজে দেখুন, অথবা সরাসরি আমাদের জিজ্ঞেস করুন — টিকিট খুলুন, পরামর্শের অনুরোধ করুন, অথবা যোগাযোগ পেজ ব্যবহার করুন।",
            )}
          </p>
        </section>
      ) : (
        HELP_CATEGORIES.map((cat) => {
          const articles = filtered.filter((a) => a.categoryEn === cat.en);
          if (articles.length === 0) return null;
          return (
            <section className="page-section" key={cat.en}>
              <h2>{t(lang, cat.en, cat.bn)}</h2>
              <div className="card-grid">
                {articles.map((a) => (
                  <article className="info-card" key={a.id}>
                    <p className="launcher-status">
                      {t(lang, a.categoryEn, a.categoryBn)}
                    </p>
                    <h3>{t(lang, a.titleEn, a.titleBn)}</h3>
                    <p>{t(lang, a.bodyEn, a.bodyBn)}</p>
                    {a.href && (
                      <Link className="card-link" href={a.href}>
                        {t(lang, a.linkEn ?? "Open →", a.linkBn ?? "খুলুন →")}
                      </Link>
                    )}
                  </article>
                ))}
              </div>
            </section>
          );
        })
      )}

      <section className="page-section">
        <h2>{t(lang, "Still need help?", "এখনো সাহায্য দরকার?")}</h2>
        <div className="card-grid">
          <article className="info-card">
            <h3>{t(lang, "Support tickets", "সাপোর্ট টিকিট")}</h3>
            <p>
              {t(
                lang,
                "Open a ticket and keep the reference code to check its status later.",
                "টিকিট খুলুন এবং পরে অবস্থা দেখার জন্য রেফারেন্স কোডটি রাখুন।",
              )}
            </p>
            <Link className="card-link" href="/support/tickets">
              {t(lang, "Open a ticket →", "টিকিট খুলুন →")}
            </Link>
          </article>
          <article className="info-card">
            <h3>{t(lang, "Request a consultation", "পরামর্শের অনুরোধ")}</h3>
            <p>
              {t(
                lang,
                "A project, product, course or partnership conversation — request a time and we reply by email.",
                "প্রজেক্ট, প্রোডাক্ট, কোর্স বা পার্টনারশিপ নিয়ে কথা — সময়ের অনুরোধ করুন, আমরা ইমেইলে উত্তর দেব।",
              )}
            </p>
            <Link className="card-link" href="/book">
              {t(lang, "Book a request →", "অনুরোধ পাঠান →")}
            </Link>
          </article>
          <article className="info-card">
            <h3>{t(lang, "Contact WHYTRL", "WHYTRL-এর সাথে যোগাযোগ")}</h3>
            <p>
              {t(
                lang,
                `Email us.`,
                `ইমেইল করুন।`,
              )}
            </p>
            <Link className="card-link" href="/contact">
              {t(lang, "Contact page →", "যোগাযোগ পেজ →")}
            </Link>
          </article>
        </div>
      </section>
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */
/* Press / brand assets                                                */
/* ------------------------------------------------------------------ */

const PRESS_LOGOS: {
  name: string;
  src: string;
  file: string;
  noteEn: string;
  noteBn: string;
  width: number;
  height: number;
}[] = [
  {
    name: "WHYTRL",
    src: "/assets/brand/whytrl-logo.jpg",
    file: "whytrl-logo.jpg",
    noteEn: "Official WHYTRL logo, exactly as used on this website.",
    noteBn: "অফিসিয়াল WHYTRL লোগো, এই ওয়েবসাইটে যেমন ব্যবহৃত হয় ঠিক তেমনই।",
    width: 601,
    height: 480,
  },
  {
    name: "URDHO",
    src: "/assets/brand/urdho-icon.jpg",
    file: "urdho-icon.jpg",
    noteEn: "URDHO partner icon, exactly as provided — do not alter it.",
    noteBn: "URDHO পার্টনার আইকন, যেমন দেওয়া হয়েছে ঠিক তেমনই — বদলাবেন না।",
    width: 470,
    height: 478,
  },
  {
    name: "Cyberlocked",
    src: "/assets/brand/cyberlocked-logo.jpg",
    file: "cyberlocked-logo.jpg",
    noteEn: "Cyberlocked product logo, exactly as used on this website.",
    noteBn: "Cyberlocked প্রোডাক্ট লোগো, এই ওয়েবসাইটে যেমন ব্যবহৃত হয় ঠিক তেমনই।",
    width: 2048,
    height: 2048,
  },
];

const BRAND_COLORS: { nameEn: string; nameBn: string; hex: string }[] = [
  { nameEn: "Deep navy", nameBn: "গাঢ় নেভি", hex: "#0f1a2c" },
  { nameEn: "WHYTRL blue", nameBn: "WHYTRL নীল", hex: "#0b6fc4" },
  { nameEn: "Sky blue", nameBn: "আকাশি নীল", hex: "#2ea3f2" },
  { nameEn: "Silver", nameBn: "সিলভার", hex: "#b9c9da" },
];

export function PressPage() {
  const { lang } = useLang();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copyFailedHex, setCopyFailedHex] = useState<string | null>(null);

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setCopyFailedHex(null);
      window.setTimeout(
        () => setCopiedHex((current) => (current === hex ? null : current)),
        2000,
      );
    } catch {
      setCopiedHex(null);
      setCopyFailedHex(hex);
    }
  };
  return (
    <PageShell
      trail={[
        { href: "/company", en: "Company", bn: "কোম্পানি" },
        { en: "Press", bn: "প্রেস" },
      ]}
      kickerEn="WHYTRL Press"
      kickerBn="WHYTRL প্রেস"
      titleEn="Press & brand assets"
      titleBn="প্রেস ও ব্র্যান্ড অ্যাসেট"
      leadEn="Official logos, the site colour palette, a true fact sheet, and how to use the WHYTRL identity correctly."
      leadBn="অফিসিয়াল লোগো, সাইটের রঙের প্যালেট, একটি সত্য ফ্যাক্ট শিট, এবং WHYTRL পরিচয় সঠিকভাবে ব্যবহারের নিয়ম।"
    >
      <section className="page-section">
        <h2>{t(lang, "Downloadable logos", "ডাউনলোডযোগ্য লোগো")}</h2>
        <p>
          {t(
            lang,
            "Download each logo exactly as-is. Please do not redesign, recolour, crop, stretch or otherwise alter them.",
            "প্রতিটি লোগো ঠিক যেমন আছে তেমনই ডাউনলোড করুন। অনুগ্রহ করে নতুন করে আঁকবেন না, রঙ বদলাবেন না, কাটবেন না, টানবেন না বা অন্যভাবে বদলাবেন না।",
          )}
        </p>
        <div className="card-grid">
          {PRESS_LOGOS.map((logo) => (
            <article className="info-card p3-logo-card" key={logo.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo.src} alt={`${logo.name} logo`} width={logo.width} height={logo.height} loading="lazy" decoding="async" />
              <h3>{logo.name}</h3>
              <p>{t(lang, logo.noteEn, logo.noteBn)}</p>
              <a className="btn small primary p3-download" href={logo.src} download={logo.file}>
                {t(lang, "Download logo", "লোগো ডাউনলোড করুন")}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2>{t(lang, "Brand colours (site palette)", "ব্র্যান্ড রঙ (সাইট প্যালেট)")}</h2>
        <p>
          {t(
            lang,
            "These are the colours of the WHYTRL website palette — deep navy, WHYTRL blue and silver tones. Tap a colour to copy its hex code.",
            "এগুলো WHYTRL ওয়েবসাইট প্যালেটের রঙ — গাঢ় নেভি, WHYTRL নীল ও সিলভার টোন। hex কোড কপি করতে রঙটিতে চাপ দিন।",
          )}
        </p>
        <div className="card-grid">
          {BRAND_COLORS.map((c) => (
            <article className="info-card p3-swatch-card" key={c.hex}>
              <button
                type="button"
                className="p3-swatch"
                style={{
                  background: c.hex,
                  width: "100%",
                  padding: 0,
                  cursor: "pointer",
                  font: "inherit",
                }}
                aria-label={t(
                  lang,
                  `Copy hex code ${c.hex} (${c.nameEn})`,
                  `hex কোড ${c.hex} কপি করুন (${c.nameBn})`,
                )}
                onClick={() => copyHex(c.hex)}
              />
              <h3>{t(lang, c.nameEn, c.nameBn)}</h3>
              <p className="mono">{c.hex}</p>
              <p className="p3-muted" role="status" aria-live="polite">
                {copiedHex === c.hex
                  ? t(lang, "✓ Copied", "✓ কপি হয়েছে")
                  : copyFailedHex === c.hex
                    ? t(
                        lang,
                        "Copy failed — select the hex code above.",
                        "কপি হয়নি — উপরের hex কোডটি সিলেক্ট করুন।",
                      )
                    : t(lang, "Tap the colour to copy", "কপি করতে রঙটিতে চাপ দিন")}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section prose">
        <h2>{t(lang, "Fact sheet", "ফ্যাক্ট শিট")}</h2>
        <ul>
          <li>
            <strong>{t(lang, "Name:", "নাম:")}</strong> WHYTRL — Why Technology
            And Research Labs
          </li>
          <li>
            <strong>{t(lang, "Based in:", "অবস্থান:")}</strong>{" "}
            {t(lang, "Dhaka, Bangladesh", "ঢাকা, বাংলাদেশ")}
          </li>
          <li>
            <strong>{t(lang, "Idea:", "ধারণা:")}</strong>{" "}
            {t(
              lang,
              "The “Why” stands for asking why and how before building technology.",
              "“Why” মানে প্রযুক্তি তৈরির আগে কেন এবং কীভাবে জিজ্ঞেস করা।",
            )}
          </li>
          <li>
            <strong>{t(lang, "Products:", "প্রোডাক্ট:")}</strong> Cyberlocked,{" "}
            FIDARAR AI, FIDARAR Business, WHYTRL Code; URDHO{" "}
            {t(lang, "as a partner", "পার্টনার হিসেবে")}
          </li>
          <li>
            <strong>{t(lang, "Courses:", "কোর্স:")}</strong>{" "}
            {t(lang, "220 subjects listed on this website", "এই ওয়েবসাইটে ২২০টি বিষয়ের তালিকা আছে")}
          </li>
          <li>
            <strong>{t(lang, "Languages:", "ভাষা:")}</strong> English / বাংলা
          </li>
          <li>
            <strong>{t(lang, "Contact:", "যোগাযোগ:")}</strong>{" "}
            {t(lang, "Email only", "শুধু ইমেইল")}
          </li>
        </ul>
        <p>
          {t(
            lang,
            "We only publish facts we can stand behind. If a detail about WHYTRL is not on this website, please ask us rather than assuming it.",
            "যে তথ্যের পক্ষে দাঁড়াতে পারি শুধু সেটাই প্রকাশ করি। WHYTRL সম্পর্কে কোনো তথ্য এই ওয়েবসাইটে না থাকলে অনুমান না করে আমাদের জিজ্ঞেস করুন।",
          )}
        </p>
      </section>

      <section className="page-section prose">
        <h2>{t(lang, "Logo usage guidelines", "লোগো ব্যবহারের নির্দেশিকা")}</h2>
        <ul>
          <li>
            {t(
              lang,
              "Use the logos exactly as downloaded — do not alter, recolour, crop, stretch, rotate or add effects.",
              "লোগোগুলো ঠিক যেমন ডাউনলোড করেছেন তেমনই ব্যবহার করুন — বদলাবেন না, রঙ পাল্টাবেন না, কাটবেন না, টানবেন না, ঘোরাবেন না বা ইফেক্ট যোগ করবেন না।",
            )}
          </li>
          <li>
            {t(
              lang,
              "Keep clear space around the logo and place it on a background where it stays clearly readable.",
              "লোগোর চারপাশে ফাঁকা জায়গা রাখুন এবং এমন পটভূমিতে রাখুন যেখানে এটি স্পষ্ট পড়া যায়।",
            )}
          </li>
          <li>
            {t(
              lang,
              "Do not use WHYTRL, URDHO or Cyberlocked logos in a way that suggests endorsement of a product, service or opinion that WHYTRL has not given.",
              "WHYTRL, URDHO বা Cyberlocked লোগো এমনভাবে ব্যবহার করবেন না যাতে মনে হয় WHYTRL কোনো প্রোডাক্ট, সার্ভিস বা মতামতের সমর্থন দিয়েছে, যা আসলে দেয়নি।",
            )}
          </li>
          <li>
            {t(
              lang,
              "Write the name as WHYTRL (all capitals). The full name is Why Technology And Research Labs.",
              "নামটি WHYTRL (সব বড় হাতের অক্ষরে) লিখুন। পুরো নাম Why Technology And Research Labs।",
            )}
          </li>
          <li>
            {t(
              lang,
              "Our AI product is FIDARAR AI. Please do not rename it — WHYTRL is the company, FIDARAR AI is the product.",
              "আমাদের AI প্রোডাক্টের নাম FIDARAR AI। অনুগ্রহ করে নাম বদলাবেন না — WHYTRL কোম্পানি, FIDARAR AI প্রোডাক্ট।",
            )}
          </li>
          <li>
            {t(
              lang,
              "Product status badges on this website state where each product stands today. Please check the product page — or ask us — before publishing a price, launch date or statistic about WHYTRL.",
              "এই ওয়েবসাইটের প্রোডাক্ট স্ট্যাটাস ব্যাজে লেখা থাকে প্রতিটি প্রোডাক্ট আজ কোথায় আছে। WHYTRL সম্পর্কে দাম, লঞ্চের তারিখ বা পরিসংখ্যান প্রকাশের আগে প্রোডাক্ট পেজ দেখুন — অথবা আমাদের জিজ্ঞেস করুন।",
            )}
          </li>
        </ul>
      </section>

      <section className="page-section">
        <h2>{t(lang, "Media contact", "মিডিয়া যোগাযোগ")}</h2>
        <div className="card-grid">
          <article className="info-card">
            <h3>{t(lang, "Press enquiries", "প্রেস জিজ্ঞাসা")}</h3>
            <p>
              {t(
                lang,
                `For interviews, quotes or asset requests, email us with “Press” in the subject. Email is our only public contact.`,
                `সাক্ষাৎকার, উদ্ধৃতি বা অ্যাসেটের অনুরোধের জন্য বিষয়ে “Press” লিখে ইমেইল করুন। ইমেইলই আমাদের একমাত্র সবার জন্য যোগাযোগ।`,
              )}
            </p>
            <a className="card-link" href={`mailto:${EMAIL}?subject=Press`}>
              {t(lang, "Email us", "ইমেইল করুন")} →
            </a>
          </article>
        </div>
      </section>
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */
/* Book a consultation (request only)                                  */
/* ------------------------------------------------------------------ */

const BOOK_TOPICS: { value: string; en: string; bn: string }[] = [
  { value: "New website / project", en: "New website / project", bn: "নতুন ওয়েবসাইট / প্রজেক্ট" },
  {
    value: "Product enquiry (Cyberlocked / FIDARAR)",
    en: "Product enquiry (Cyberlocked / FIDARAR)",
    bn: "প্রোডাক্ট জিজ্ঞাসা (Cyberlocked / FIDARAR)",
  },
  { value: "Course guidance", en: "Course guidance", bn: "কোর্স নির্দেশনা" },
  { value: "Partnership", en: "Partnership", bn: "পার্টনারশিপ" },
  { value: "Something else", en: "Something else", bn: "অন্য কিছু" },
];

export function BookPage() {
  const { lang } = useLang();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("New website / project");
  const [preferredAt, setPreferredAt] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const successRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (state === "done") focusAndScroll(successRef.current);
  }, [state]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          preferredAt,
          message,
          lang,
          website,
          turnstileToken: token ?? "not-configured",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Request failed");
      setState("done");
    } catch (err) {
      setState("error");
      setError(
        err instanceof Error
          ? err.message
          : t(lang, "Request failed. Please try again.", "অনুরোধ ব্যর্থ হয়েছে। আবার চেষ্টা করুন।"),
      );
    } finally {
      setToken(null);
      setResetKey((k) => k + 1);
    }
  };

  return (
    <PageShell
      trail={[{ en: "Book a consultation", bn: "পরামর্শ বুক করুন" }]}
      kickerEn="WHYTRL Consultation"
      kickerBn="WHYTRL পরামর্শ"
      titleEn="Request a consultation"
      titleBn="পরামর্শের অনুরোধ করুন"
      leadEn="Tell us the topic and a time that suits you. This sends a request only — it is not a confirmed appointment until we reply by email and agree a time with you."
      leadBn="বিষয় এবং আপনার সুবিধামতো একটি সময় জানান। এটি শুধু একটি অনুরোধ পাঠায় — আমরা ইমেইলে উত্তর দিয়ে আপনার সাথে সময় ঠিক না করা পর্যন্ত এটি নিশ্চিত অ্যাপয়েন্টমেন্ট নয়।"
    >
      <section className="page-section">
        {state === "done" ? (
          <div
            className="p3-success"
            role="status"
            ref={successRef}
            tabIndex={-1}
            style={{ scrollMarginTop: 96 }}
          >
            <h2>{t(lang, "✓ Request received", "✓ অনুরোধ পৌঁছেছে")}</h2>
            <p>
              {t(
                lang,
                "Thank you. This is a request, not a confirmed booking. We will reply to your email address to confirm or suggest another time. Please check your inbox (and spam folder) for our reply.",
                "ধন্যবাদ। এটি একটি অনুরোধ, নিশ্চিত বুকিং নয়। নিশ্চিত করতে বা অন্য সময় প্রস্তাব করতে আমরা আপনার ইমেইল ঠিকানায় উত্তর দেব। অনুগ্রহ করে ইনবক্স (এবং স্প্যাম ফোল্ডার) দেখুন।",
              )}
            </p>
            <p>
              <Link className="card-link" href="/help">
                {t(lang, "Browse the help centre →", "হেল্প সেন্টার দেখুন →")}
              </Link>
            </p>
          </div>
        ) : (
          <form className="p3-form" onSubmit={submit}>
            <div className="p3-form-grid">
              <label className="p3-field">
                <span>{t(lang, "Your name", "আপনার নাম")}</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder={t(lang, "Full name", "পুরো নাম")}
                />
              </label>
              <label className="p3-field">
                <span>{t(lang, "Email address", "ইমেইল ঠিকানা")}</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder={t(lang, "you@example.com", "you@example.com")}
                />
              </label>
              <label className="p3-field">
                <span>{t(lang, "Topic", "বিষয়")}</span>
                <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                  {BOOK_TOPICS.map((tp) => (
                    <option key={tp.value} value={tp.value}>
                      {t(lang, tp.en, tp.bn)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="p3-field">
                <span>{t(lang, "Preferred date & time", "পছন্দের তারিখ ও সময়")}</span>
                <input
                  type="datetime-local"
                  required
                  value={preferredAt}
                  onChange={(e) => setPreferredAt(e.target.value)}
                />
              </label>
            </div>
            <label className="p3-field">
              <span>{t(lang, "Message", "বার্তা")}</span>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t(
                  lang,
                  "What would you like to discuss? The why helps us prepare.",
                  "কী নিয়ে কথা বলতে চান? কেন-টা জানালে প্রস্তুতি নিতে সুবিধা হয়।",
                )}
              />
            </label>
            <Honeypot value={website} onChange={setWebsite} />
            <TurnstileWidget siteKey={siteKey} onToken={setToken} resetKey={resetKey} />
            {state === "error" && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <p className="p3-muted">
              {t(
                lang,
                "Submitting sends a request only. Nothing is confirmed — and no payment is taken — until we reply by email.",
                "জমা দিলে শুধু একটি অনুরোধ পাঠানো হয়। আমরা ইমেইলে উত্তর না দেওয়া পর্যন্ত কিছুই নিশ্চিত নয় — এবং কোনো পেমেন্টও নেওয়া হয় না।",
              )}
            </p>
            <button type="submit" className="btn primary" disabled={state === "sending"}>
              {state === "sending"
                ? t(lang, "Sending…", "পাঠানো হচ্ছে…")
                : t(lang, "Send consultation request", "পরামর্শের অনুরোধ পাঠান")}
            </button>
          </form>
        )}
      </section>

      <section className="page-section">
        <h2>{t(lang, "Prefer another route?", "অন্য মাধ্যম পছন্দ?")}</h2>
        <div className="card-grid">
          <article className="info-card">
            <h3>{t(lang, "Email", "ইমেইল")}</h3>
            <p>{t(lang, "Message us by email.", "ইমেইলে মেসেজ দিন।")}</p>
            <a className="card-link" href={EMAIL_LINK}>
              {t(lang, "Email us", "ইমেইল করুন")} →
            </a>
          </article>
          <article className="info-card">
            <h3>{t(lang, "Email", "ইমেইল")}</h3>
            <p>{t(lang, "Write to us any time.", "যেকোনো সময় লিখুন।")}</p>
            <a className="card-link" href={`mailto:${EMAIL}`}>
              {t(lang, "Email us", "ইমেইল করুন")} →
            </a>
          </article>
          <article className="info-card">
            <h3>{t(lang, "Support ticket", "সাপোর্ট টিকিট")}</h3>
            <p>
              {t(
                lang,
                "Best when you want a reference code to track the reply.",
                "উত্তর ট্র্যাক করার জন্য রেফারেন্স কোড চাইলে সবচেয়ে ভালো।",
              )}
            </p>
            <Link className="card-link" href="/support/tickets">
              {t(lang, "Open a ticket →", "টিকিট খুলুন →")}
            </Link>
          </article>
        </div>
      </section>
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */
/* Support tickets                                                     */
/* ------------------------------------------------------------------ */

const TICKET_CATEGORIES: { value: string; en: string; bn: string }[] = [
  { value: "General question", en: "General question", bn: "সাধারণ প্রশ্ন" },
  { value: "Product support", en: "Product support", bn: "প্রোডাক্ট সাপোর্ট" },
  { value: "Course question", en: "Course question", bn: "কোর্স প্রশ্ন" },
  { value: "Account & login", en: "Account & login", bn: "অ্যাকাউন্ট ও লগইন" },
  { value: "Website / project", en: "Website / project", bn: "ওয়েবসাইট / প্রজেক্ট" },
  { value: "Something else", en: "Something else", bn: "অন্য কিছু" },
];

interface TicketLookupResult {
  status?: string;
  subject?: string;
  updatedAt?: string;
  replyNote?: string;
}

export function TicketsPage() {
  const { lang } = useLang();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("General question");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const [lookupReference, setLookupReference] = useState("");
  const [lookupEmail, setLookupEmail] = useState("");
  const [lookupState, setLookupState] = useState<
    "idle" | "checking" | "found" | "notfound" | "error"
  >("idle");
  const [lookupResult, setLookupResult] = useState<TicketLookupResult | null>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const lookupResultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state === "done") focusAndScroll(successRef.current);
  }, [state]);

  useEffect(() => {
    if (lookupState === "found") focusAndScroll(lookupResultRef.current);
  }, [lookupState]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          category,
          subject,
          message,
          lang,
          website,
          turnstileToken: token ?? "not-configured",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        reference?: string;
      };
      if (!res.ok) throw new Error(data.error ?? "Ticket could not be created");
      setReference(data.reference ?? "");
      setState("done");
    } catch (err) {
      setState("error");
      setError(
        err instanceof Error
          ? err.message
          : t(lang, "Ticket could not be created. Please try again.", "টিকিট তৈরি করা যায়নি। আবার চেষ্টা করুন।"),
      );
    } finally {
      setToken(null);
      setResetKey((k) => k + 1);
    }
  };

  const lookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupState("checking");
    setLookupResult(null);
    try {
      const res = await fetch("/api/tickets/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reference: lookupReference.trim(),
          email: lookupEmail.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as TicketLookupResult;
      if (!res.ok || !data.status) {
        setLookupState("notfound");
        return;
      }
      setLookupResult(data);
      setLookupState("found");
    } catch {
      setLookupState("error");
    }
  };

  const formatDate = (value?: string) => {
    if (!value) return "";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleString(lang === "bn" ? "bn-BD" : "en-GB");
  };

  return (
    <PageShell
      trail={[
        { href: "/support", en: "Support", bn: "সাপোর্ট" },
        { en: "Tickets", bn: "টিকিট" },
      ]}
      kickerEn="WHYTRL Support"
      kickerBn="WHYTRL সাপোর্ট"
      titleEn="Support tickets"
      titleBn="সাপোর্ট টিকিট"
      leadEn="Open a ticket and keep its reference code, or check the status of a ticket you already opened."
      leadBn="টিকিট খুলে তার রেফারেন্স কোডটি রাখুন, অথবা আগের খোলা টিকিটের অবস্থা দেখুন।"
    >
      <section className="page-section">
        <h2>{t(lang, "Open a new ticket", "নতুন টিকিট খুলুন")}</h2>
        {state === "done" ? (
          <div
            className="p3-success"
            role="status"
            ref={successRef}
            tabIndex={-1}
            style={{ scrollMarginTop: 96 }}
          >
            <h3>{t(lang, "✓ Ticket created", "✓ টিকিট তৈরি হয়েছে")}</h3>
            {reference ? (
              <>
                <p>
                  {t(
                    lang,
                    "Save this reference code — you will need it, together with your email address, to check the status of your ticket:",
                    "এই রেফারেন্স কোডটি সংরক্ষণ করুন — টিকিটের অবস্থা দেখতে আপনার ইমেইল ঠিকানার সাথে এটি লাগবে:",
                  )}
                </p>
                <p className="p3-reference mono">{reference}</p>
              </>
            ) : (
              <p>
                {t(
                  lang,
                  "Your ticket was received. We will reply to your email address.",
                  "আপনার টিকিট পৌঁছেছে। আমরা আপনার ইমেইল ঠিকানায় উত্তর দেব।",
                )}
              </p>
            )}
            <p>
              {t(
                lang,
                "We reply by email. You can also check the status below with your reference code and email address.",
                "আমরা ইমেইলে উত্তর দিই। রেফারেন্স কোড ও ইমেইল ঠিকানা দিয়ে নিচে অবস্থাও দেখতে পারবেন।",
              )}
            </p>
          </div>
        ) : (
          <form className="p3-form" onSubmit={submit}>
            <div className="p3-form-grid">
              <label className="p3-field">
                <span>{t(lang, "Your name", "আপনার নাম")}</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder={t(lang, "Full name", "পুরো নাম")}
                />
              </label>
              <label className="p3-field">
                <span>{t(lang, "Email address", "ইমেইল ঠিকানা")}</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
              <label className="p3-field">
                <span>{t(lang, "Category", "বিভাগ")}</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {TICKET_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {t(lang, c.en, c.bn)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="p3-field">
                <span>{t(lang, "Subject", "বিষয়")}</span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t(lang, "Short summary", "সংক্ষিপ্ত সারসংক্ষেপ")}
                />
              </label>
            </div>
            <label className="p3-field">
              <span>{t(lang, "Message", "বার্তা")}</span>
              <textarea
                required
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t(
                  lang,
                  "Describe your question or problem. Please do not include passwords or secret keys.",
                  "আপনার প্রশ্ন বা সমস্যার বর্ণনা দিন। অনুগ্রহ করে পাসওয়ার্ড বা গোপন কী দেবেন না।",
                )}
              />
            </label>
            <Honeypot value={website} onChange={setWebsite} />
            <TurnstileWidget siteKey={siteKey} onToken={setToken} resetKey={resetKey} />
            {state === "error" && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn primary" disabled={state === "sending"}>
              {state === "sending"
                ? t(lang, "Sending…", "পাঠানো হচ্ছে…")
                : t(lang, "Create ticket", "টিকিট তৈরি করুন")}
            </button>
          </form>
        )}
      </section>

      <section className="page-section">
        <h2>{t(lang, "Check ticket status", "টিকিটের অবস্থা দেখুন")}</h2>
        <p>
          {t(
            lang,
            "Enter the reference code you saved and the email address you used when opening the ticket.",
            "সংরক্ষণ করা রেফারেন্স কোড এবং টিকিট খোলার সময় ব্যবহৃত ইমেইল ঠিকানা দিন।",
          )}
        </p>
        <form className="p3-form" onSubmit={lookup}>
          <div className="p3-form-grid">
            <label className="p3-field">
              <span>{t(lang, "Reference code", "রেফারেন্স কোড")}</span>
              <input
                type="text"
                required
                value={lookupReference}
                onChange={(e) => setLookupReference(e.target.value)}
                autoComplete="off"
                placeholder={t(lang, "e.g. the code shown after creating your ticket", "যেমন টিকিট তৈরির পর দেখানো কোড")}
              />
            </label>
            <label className="p3-field">
              <span>{t(lang, "Email address", "ইমেইল ঠিকানা")}</span>
              <input
                type="email"
                required
                value={lookupEmail}
                onChange={(e) => setLookupEmail(e.target.value)}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <button
            type="submit"
            className="btn small primary"
            disabled={lookupState === "checking"}
          >
            {lookupState === "checking"
              ? t(lang, "Checking…", "দেখা হচ্ছে…")
              : t(lang, "Check status", "অবস্থা দেখুন")}
          </button>
        </form>

        {lookupState === "found" && lookupResult && (
          <div
            className="p3-ticket-result"
            role="status"
            ref={lookupResultRef}
            tabIndex={-1}
            style={{ scrollMarginTop: 96 }}
          >
            <p className="launcher-status">{lookupResult.status}</p>
            {lookupResult.subject && <h3>{lookupResult.subject}</h3>}
            {lookupResult.updatedAt && (
              <p className="p3-muted">
                {t(lang, "Last updated:", "সর্বশেষ হালনাগাদ:")}{" "}
                {formatDate(lookupResult.updatedAt)}
              </p>
            )}
            {lookupResult.replyNote ? (
              <p>{lookupResult.replyNote}</p>
            ) : (
              <p>
                {t(
                  lang,
                  "No reply note yet. We will also reply to your email address.",
                  "এখনো উত্তর নোট নেই। আমরা আপনার ইমেইল ঠিকানায়ও উত্তর দেব।",
                )}
              </p>
            )}
          </div>
        )}
        {lookupState === "notfound" && (
          <p className="form-error" role="alert">
            {t(
              lang,
              "We could not find a ticket matching that reference code and email address. Please check both and try again.",
              "সেই রেফারেন্স কোড ও ইমেইল ঠিকানার সাথে মিলে এমন টিকিট পাওয়া যায়নি। দুটোই যাচাই করে আবার চেষ্টা করুন।",
            )}
          </p>
        )}
        {lookupState === "error" && (
          <p className="form-error" role="alert">
            {t(
              lang,
              "Status check failed. Please try again, or contact us by email.",
              "অবস্থা দেখা ব্যর্থ হয়েছে। আবার চেষ্টা করুন, অথবা ইমেইলে যোগাযোগ করুন।",
            )}
          </p>
        )}
      </section>

      <section className="page-section">
        <div className="card-grid">
          <article className="info-card">
            <h3>{t(lang, "Help centre", "হেল্প সেন্টার")}</h3>
            <p>
              {t(
                lang,
                "Many questions are already answered in the knowledge base.",
                "অনেক প্রশ্নের উত্তর জ্ঞানভাণ্ডারেই আছে।",
              )}
            </p>
            <Link className="card-link" href="/help">
              {t(lang, "Browse help →", "সাহায্য দেখুন →")}
            </Link>
          </article>
          <article className="info-card">
            <h3>{t(lang, "Email", "ইমেইল")}</h3>
            <p>{t(lang, "Quick questions? Email us.", "দ্রুত প্রশ্ন? ইমেইল করুন।")}</p>
            <a className="card-link" href={EMAIL_LINK}>
              {t(lang, "Email us", "ইমেইল করুন")} →
            </a>
          </article>
          <article className="info-card">
            <h3>{t(lang, "Email", "ইমেইল")}</h3>
            <p>{t(lang, "Prefer email? Write to us.", "ইমেইল পছন্দ? আমাদের লিখুন।")}</p>
            <a className="card-link" href={`mailto:${EMAIL}`}>
              {t(lang, "Email us", "ইমেইল করুন")} →
            </a>
          </article>
        </div>
      </section>
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */
/* Developers API explorer (embedded in /developers by parent)         */
/* ------------------------------------------------------------------ */

const API_ENDPOINTS: {
  id: string;
  label: string;
  path: string;
  descEn: string;
  descBn: string;
}[] = [
  {
    id: "health",
    label: "GET /api/v1/health",
    path: "/api/v1/health",
    descEn: "Service health check.",
    descBn: "সার্ভিসের স্বাস্থ্য পরীক্ষা।",
  },
  {
    id: "products",
    label: "GET /api/v1/products",
    path: "/api/v1/products",
    descEn: "The WHYTRL product family with honest status.",
    descBn: "প্রকৃত অবস্থাসহ WHYTRL প্রোডাক্ট পরিবার।",
  },
  {
    id: "courses",
    label: "GET /api/v1/courses?q=&category=&limit=&offset=",
    path: "/api/v1/courses",
    descEn: "Search the 220-course catalogue. All parameters are optional.",
    descBn: "২২০টি কোর্সের ক্যাটালগ খুঁজুন। সব প্যারামিটার ঐচ্ছিক।",
  },
  {
    id: "openapi",
    label: "GET /api/openapi.json",
    path: "/api/openapi.json",
    descEn: "OpenAPI description of the public API.",
    descBn: "পাবলিক API-এর OpenAPI বিবরণ।",
  },
];

export function DevelopersExplorer() {
  const { lang } = useLang();
  const [endpointId, setEndpointId] = useState("health");
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState("10");
  const [offset, setOffset] = useState("0");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [statusLine, setStatusLine] = useState("");
  const [result, setResult] = useState("");

  const endpoint = API_ENDPOINTS.find((e) => e.id === endpointId) ?? {
    id: "health",
    label: "GET /api/v1/health",
    path: "/api/v1/health",
    descEn: "Service health check.",
    descBn: "সার্ভিসের স্বাস্থ্য পরীক্ষা।",
  };

  const buildUrl = () => {
    if (endpoint.id !== "courses") return endpoint.path;
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (category.trim()) params.set("category", category.trim());
    if (limit.trim()) params.set("limit", limit.trim());
    if (offset.trim()) params.set("offset", offset.trim());
    const qs = params.toString();
    return qs ? `${endpoint.path}?${qs}` : endpoint.path;
  };

  const run = async () => {
    const url = buildUrl();
    setState("loading");
    setStatusLine("");
    setResult("");
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      const text = await res.text();
      let pretty = text;
      try {
        pretty = JSON.stringify(JSON.parse(text), null, 2);
      } catch {
        /* keep raw text */
      }
      setStatusLine(`GET ${url} → ${res.status} ${res.statusText}`);
      setResult(pretty);
      setState(res.ok ? "done" : "error");
    } catch (err) {
      setStatusLine(`GET ${url}`);
      setResult(
        err instanceof Error
          ? err.message
          : t(lang, "Request failed.", "অনুরোধ ব্যর্থ হয়েছে।"),
      );
      setState("error");
    }
  };

  return (
    <section className="page-section p3-explorer">
      <h2>{t(lang, "Public API explorer", "পাবলিক API এক্সপ্লোরার")}</h2>
      <div className="prose">
        <p>
          {t(
            lang,
            "Getting started: the WHYTRL public API is read-only and needs no API key. Pick an endpoint below, add parameters if it has any, and press “Try it” — the request runs against this website's own API and the JSON response is shown exactly as returned. You can call the same URLs from your own code with a plain GET request.",
            "শুরু করা: WHYTRL পাবলিক API শুধু পড়ার জন্য এবং কোনো API কী লাগে না। নিচে একটি এন্ডপয়েন্ট বেছে নিন, থাকলে প্যারামিটার দিন, এবং “চেষ্টা করুন” চাপুন — অনুরোধটি এই ওয়েবসাইটের নিজের API-তে চলবে এবং JSON উত্তর ঠিক যেমন ফিরেছে তেমনই দেখানো হবে। নিজের কোড থেকেও সাধারণ GET অনুরোধে একই URL ডাকতে পারবেন।",
          )}
        </p>
        <p>
          {t(
            lang,
            "Please be considerate: the API is rate-limited to keep it fair and available for everyone. Cache responses where you can, and do not poll in a tight loop — if you are rate-limited, wait and try again later.",
            "অনুগ্রহ করে বিবেচনা করুন: সবার জন্য ন্যায্য ও উপলব্ধ রাখতে API-তে রেট লিমিট আছে। যেখানে সম্ভব উত্তর ক্যাশ করুন, এবং ঘন লুপে বারবার ডাকবেন না — রেট-লিমিট হলে অপেক্ষা করে পরে আবার চেষ্টা করুন।",
          )}
        </p>
      </div>

      <div className="card-grid">
        {API_ENDPOINTS.map((e) => (
          <article className="info-card" key={e.id}>
            <p className="launcher-status mono">{e.label}</p>
            <p>{t(lang, e.descEn, e.descBn)}</p>
          </article>
        ))}
      </div>

      <div className="p3-form p3-explorer-form">
        <label className="p3-field">
          <span>{t(lang, "Endpoint", "এন্ডপয়েন্ট")}</span>
          <select value={endpointId} onChange={(e) => setEndpointId(e.target.value)}>
            {API_ENDPOINTS.map((e) => (
              <option key={e.id} value={e.id}>
                {e.label}
              </option>
            ))}
          </select>
        </label>

        {endpoint.id === "courses" && (
          <div className="p3-form-grid">
            <label className="p3-field">
              <span>q</span>
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t(lang, "Search text (optional)", "খোঁজার লেখা (ঐচ্ছিক)")}
              />
            </label>
            <label className="p3-field">
              <span>category</span>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder={t(lang, "Category (optional)", "বিভাগ (ঐচ্ছিক)")}
              />
            </label>
            <label className="p3-field">
              <span>limit</span>
              <input
                type="number"
                min="1"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
              />
            </label>
            <label className="p3-field">
              <span>offset</span>
              <input
                type="number"
                min="0"
                value={offset}
                onChange={(e) => setOffset(e.target.value)}
              />
            </label>
          </div>
        )}

        <p className="p3-muted mono">{buildUrl()}</p>
        <button
          type="button"
          className="btn small primary"
          onClick={run}
          disabled={state === "loading"}
        >
          {state === "loading"
            ? t(lang, "Running…", "চলছে…")
            : t(lang, "Try it", "চেষ্টা করুন")}
        </button>

        {statusLine && (
          <p className="p3-muted mono" role="status">
            {statusLine}
          </p>
        )}
        {result && (
          <pre className="p3-explorer-pre" aria-label={t(lang, "API response", "API উত্তর")}>
            {result}
          </pre>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Announcement banner                                                 */
/* ------------------------------------------------------------------ */

export function AnnouncementBanner({
  textEn,
  textBn,
  href,
}: {
  textEn: string;
  textBn: string;
  href?: string;
}) {
  const { lang } = useLang();
  const [visible, setVisible] = useState(false);
  const storageKey = `whytrl-announcement-dismissed:${textEn}`;

  useEffect(() => {
    try {
      setVisible(window.sessionStorage.getItem(storageKey) !== "1");
    } catch {
      setVisible(true);
    }
  }, [storageKey]);

  if (!visible || (!textEn && !textBn)) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      /* session storage unavailable; banner stays dismissed for this render */
    }
  };

  const text = t(lang, textEn, textBn);

  return (
    <div className="p3-banner" role="region" aria-label={t(lang, "Announcement", "ঘোষণা")}>
      <p className="p3-banner-text">
        {href ? (
          <Link href={href} className="p3-banner-link">
            {text}
          </Link>
        ) : (
          text
        )}
      </p>
      <button
        type="button"
        className="p3-banner-close"
        onClick={dismiss}
        aria-label={t(lang, "Dismiss announcement", "ঘোষণা বন্ধ করুন")}
      >
        ×
      </button>
    </div>
  );
}

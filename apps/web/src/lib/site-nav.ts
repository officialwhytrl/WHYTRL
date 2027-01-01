import type { Lang } from "./i18n";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { courseSlug, courses } from "@/data/courses";

export interface NavLink {
  href: string;
  en: string;
  bn: string;
  descEn?: string;
  descBn?: string;
}

export interface NavGroup {
  id: string;
  en: string;
  bn: string;
  href?: string;
  links: NavLink[];
}

/**
 * Primary navigation, big-company style: about five top items, with
 * mega-menu groups whose links each carry a one-line description
 * (Microsoft pattern), keeping every product/support page within
 * two clicks (Apple pattern).
 */
export const NAV_GROUPS: NavGroup[] = [
  {
    id: "products",
    en: "Products",
    bn: "প্রোডাক্ট",
    href: "/products",
    links: [
      ...products.map((p) => ({
        href: `/products/${p.slug}`,
        en: p.name,
        bn: p.name,
        descEn: p.en.tagline,
        descBn: p.bn.tagline,
      })),
      {
        href: "/products",
        en: "All products",
        bn: "সব প্রোডাক্ট",
        descEn: "The WHYTRL product family at a glance",
        descBn: "এক নজরে WHYTRL প্রোডাক্ট পরিবার",
      },
    ],
  },
  {
    id: "services",
    en: "Services",
    bn: "সেবা",
    href: "/services",
    links: [
      {
        href: "/services",
        en: "All services",
        bn: "সব সেবা",
        descEn: "Websites, software, design and research",
        descBn: "ওয়েবসাইট, সফটওয়্যার, ডিজাইন ও গবেষণা",
      },
      {
        href: "/courses",
        en: "Our Courses",
        bn: "আমাদের কোর্সসমূহ",
        descEn: "220 subjects, from languages to design",
        descBn: "২২০টি বিষয়, ভাষা থেকে ডিজাইন পর্যন্ত",
      },
      {
        href: "/quote",
        en: "Quote estimator",
        bn: "কোট এস্টিমেটর",
        descEn: "An honest effort range for your project — not a price",
        descBn: "আপনার প্রজেক্টের সৎ পরিশ্রমের ধারণা — দাম নয়",
      },
      {
        href: "/contact",
        en: "Start a project",
        bn: "প্রজেক্ট শুরু করুন",
        descEn: "Tell us your why — we reply with a plan",
        descBn: "আপনার কেন জানান — পরিকল্পনা নিয়ে উত্তর দেব",
      },
    ],
  },
  {
    id: "company",
    en: "Company",
    bn: "কোম্পানি",
    href: "/company",
    links: [
      {
        href: "/company",
        en: "About WHYTRL",
        bn: "WHYTRL সম্পর্কে",
        descEn: "Mission, vision and the why / how philosophy",
        descBn: "মিশন, ভিশন ও কেন / কীভাবে দর্শন",
      },
      {
        href: "/company/team",
        en: "Team",
        bn: "টিম",
        descEn: "The people behind WHYTRL",
        descBn: "WHYTRL-এর পেছনের মানুষেরা",
      },
      {
        href: "/company/careers",
        en: "Careers",
        bn: "ক্যারিয়ার",
        descEn: "Work with the lab",
        descBn: "ল্যাবের সাথে কাজ করুন",
      },
      {
        href: "/partners",
        en: "Partners",
        bn: "পার্টনার",
        descEn: "Build with WHYTRL, like URDHO",
        descBn: "WHYTRL-এর সাথে বানান, URDHO-এর মতো",
      },
      {
        href: "/company/press",
        en: "Press & brand kit",
        bn: "প্রেস ও ব্র্যান্ড কিট",
        descEn: "Logos, facts and media contact",
        descBn: "লোগো, তথ্য ও মিডিয়া যোগাযোগ",
      },
      {
        href: "/company/newsroom",
        en: "Newsroom",
        bn: "নিউজরুম",
        descEn: "Announcements from WHYTRL",
        descBn: "WHYTRL-এর ঘোষণা",
      },
    ],
  },
  {
    id: "resources",
    en: "Resources",
    bn: "রিসোর্স",
    links: [
      {
        href: "/support",
        en: "Support",
        bn: "সাপোর্ট",
        descEn: "Answers and ways to reach us",
        descBn: "উত্তর ও যোগাযোগের উপায়",
      },
      {
        href: "/help",
        en: "Help center",
        bn: "হেল্প সেন্টার",
        descEn: "Guides and answers by topic",
        descBn: "বিষয় অনুযায়ী গাইড ও উত্তর",
      },
      {
        href: "/support/tickets",
        en: "Support tickets",
        bn: "সাপোর্ট টিকিট",
        descEn: "Open a ticket and track it with a reference code",
        descBn: "টিকিট খুলুন, রেফারেন্স কোড দিয়ে খোঁজ রাখুন",
      },
      {
        href: "/book",
        en: "Book a consultation",
        bn: "পরামর্শের অনুরোধ",
        descEn: "Request a call with the lab",
        descBn: "ল্যাবের সাথে কলের অনুরোধ করুন",
      },
      {
        href: "/security",
        en: "Security",
        bn: "নিরাপত্তা",
        descEn: "How we protect accounts and data",
        descBn: "অ্যাকাউন্ট ও ডেটা কীভাবে রক্ষা করি",
      },
      {
        href: "/developers",
        en: "Developers",
        bn: "ডেভেলপার",
        descEn: "Platform, architecture and GitHub",
        descBn: "প্ল্যাটফর্ম, আর্কিটেকচার ও GitHub",
      },
      {
        href: "/insights",
        en: "Insights",
        bn: "ইনসাইটস",
        descEn: "How WHYTRL thinks and builds",
        descBn: "WHYTRL কীভাবে ভাবে ও বানায়",
      },
      {
        href: "/saved",
        en: "Saved",
        bn: "সেভ করা",
        descEn: "Your bookmarked courses and products",
        descBn: "আপনার বুকমার্ক করা কোর্স ও প্রোডাক্ট",
      },
      {
        href: "/contact",
        en: "Contact",
        bn: "যোগাযোগ",
        descEn: "Email and the project brief",
        descBn: "ইমেইল ও প্রজেক্ট ব্রিফ",
      },
    ],
  },
];

export interface SearchEntry {
  title: string;
  titleBn: string;
  href: string;
  kind: "page" | "product" | "service" | "course";
  desc: string;
  descBn: string;
  keywords: string;
}

const PAGE_ENTRIES: SearchEntry[] = [
  { title: "Home", titleBn: "হোম", href: "/", kind: "page", desc: "WHYTRL — Ask why, build how", descBn: "WHYTRL — আগে কেন, তারপর কীভাবে", keywords: "whytrl home main" },
  { title: "Products", titleBn: "প্রোডাক্ট", href: "/products", kind: "page", desc: "The WHYTRL product family", descBn: "WHYTRL প্রোডাক্ট পরিবার", keywords: "products ecosystem family" },
  { title: "Services", titleBn: "সেবা", href: "/services", kind: "page", desc: "Websites, software, design, research", descBn: "ওয়েবসাইট, সফটওয়্যার, ডিজাইন, গবেষণা", keywords: "services website software design marketing" },
  { title: "Our Courses", titleBn: "আমাদের কোর্সসমূহ", href: "/courses", kind: "page", desc: "220 course subjects", descBn: "২২০টি কোর্স বিষয়", keywords: "courses learn programming languages" },
  { title: "About WHYTRL", titleBn: "WHYTRL সম্পর্কে", href: "/company", kind: "page", desc: "Mission, vision, philosophy", descBn: "মিশন, ভিশন, দর্শন", keywords: "about company mission vision philosophy" },
  { title: "Team", titleBn: "টিম", href: "/company/team", kind: "page", desc: "The people behind WHYTRL", descBn: "WHYTRL-এর পেছনের মানুষেরা", keywords: "team people leadership founder" },
  { title: "Careers", titleBn: "ক্যারিয়ার", href: "/company/careers", kind: "page", desc: "Work with WHYTRL", descBn: "WHYTRL-এর সাথে কাজ করুন", keywords: "careers jobs work join" },
  { title: "Newsroom", titleBn: "নিউজরুম", href: "/company/newsroom", kind: "page", desc: "WHYTRL announcements", descBn: "WHYTRL-এর ঘোষণা", keywords: "news newsroom announcements blog" },
  { title: "Support", titleBn: "সাপোর্ট", href: "/support", kind: "page", desc: "FAQ and help routes", descBn: "সাধারণ প্রশ্ন ও সাহায্য", keywords: "support help faq questions" },
  { title: "Contact", titleBn: "যোগাযোগ", href: "/contact", kind: "page", desc: "Email and project brief", descBn: "ইমেইল ও প্রজেক্ট ব্রিফ", keywords: "contact email project" },
  { title: "Security", titleBn: "নিরাপত্তা", href: "/security", kind: "page", desc: "How WHYTRL protects accounts and data", descBn: "WHYTRL কীভাবে অ্যাকাউন্ট ও ডেটা রক্ষা করে", keywords: "security privacy login turnstile bot protection" },
  { title: "Developers", titleBn: "ডেভেলপার", href: "/developers", kind: "page", desc: "Platform architecture and GitHub", descBn: "প্ল্যাটফর্ম আর্কিটেকচার ও GitHub", keywords: "developers github platform architecture api" },
  { title: "Privacy Policy", titleBn: "গোপনীয়তা নীতি", href: "/privacy", kind: "page", desc: "What data we collect and why", descBn: "কী ডেটা সংগ্রহ করি ও কেন", keywords: "privacy policy data cookies" },
  { title: "Terms of Use", titleBn: "ব্যবহারের শর্ত", href: "/terms", kind: "page", desc: "Terms for using WHYTRL services", descBn: "WHYTRL সেবা ব্যবহারের শর্ত", keywords: "terms legal conditions" },
  { title: "Insights", titleBn: "ইনসাইটস", href: "/insights", kind: "page", desc: "How WHYTRL thinks and builds", descBn: "WHYTRL কীভাবে ভাবে ও বানায়", keywords: "insights blog articles method research" },
  { title: "Accessibility", titleBn: "অ্যাক্সেসিবিলিটি", href: "/accessibility", kind: "page", desc: "WCAG target and reading settings", descBn: "WCAG লক্ষ্য ও পড়ার সেটিংস", keywords: "accessibility wcag text size contrast motion" },
  { title: "Saved", titleBn: "সেভ করা", href: "/saved", kind: "page", desc: "Bookmarked courses and products", descBn: "বুকমার্ক করা কোর্স ও প্রোডাক্ট", keywords: "saved bookmarks favourites" },
  { title: "My account", titleBn: "আমার অ্যাকাউন্ট", href: "/account", kind: "page", desc: "Profile, role and enquiries", descBn: "প্রোফাইল, ভূমিকা ও জিজ্ঞাসা", keywords: "account profile role enquiries" },
  { title: "Status", titleBn: "স্ট্যাটাস", href: "/status", kind: "page", desc: "Live platform status", descBn: "লাইভ প্ল্যাটফর্ম স্ট্যাটাস", keywords: "status health uptime operational" },
  { title: "Changelog", titleBn: "পরিবর্তনের তালিকা", href: "/changelog", kind: "page", desc: "WHYTRL platform milestones", descBn: "WHYTRL প্ল্যাটফর্মের মাইলফলক", keywords: "changelog updates whats new releases" },
  { title: "Sitemap", titleBn: "সাইটম্যাপ", href: "/sitemap", kind: "page", desc: "All WHYTRL pages", descBn: "WHYTRL-এর সব পেজ", keywords: "sitemap all pages" },
  { title: "Help center", titleBn: "হেল্প সেন্টার", href: "/help", kind: "page", desc: "Guides by topic", descBn: "বিষয় অনুযায়ী গাইড", keywords: "help guides knowledge base articles" },
  { title: "Press & brand kit", titleBn: "প্রেস ও ব্র্যান্ড কিট", href: "/company/press", kind: "page", desc: "Logos, facts, media contact", descBn: "লোগো, তথ্য, মিডিয়া যোগাযোগ", keywords: "press media brand logos kit fact sheet" },
  { title: "Book a consultation", titleBn: "পরামর্শের অনুরোধ", href: "/book", kind: "page", desc: "Request a consultation", descBn: "পরামর্শের অনুরোধ করুন", keywords: "book consultation call meeting appointment" },
  { title: "Support tickets", titleBn: "সাপোর্ট টিকিট", href: "/support/tickets", kind: "page", desc: "Open and track a support ticket", descBn: "সাপোর্ট টিকিট খুলুন ও খোঁজ রাখুন", keywords: "ticket support reference track issue" },
  { title: "Privacy center", titleBn: "প্রাইভেসি সেন্টার", href: "/account/privacy", kind: "page", desc: "Export or delete your data", descBn: "আপনার ডেটা export বা মুছুন", keywords: "privacy export delete my data gdpr" },
  { title: "Log in", titleBn: "লগইন", href: "/login", kind: "page", desc: "Sign in with Google or Microsoft", descBn: "Google বা Microsoft দিয়ে সাইন ইন", keywords: "login sign in account google microsoft" },
  { title: "Quote estimator", titleBn: "কোট এস্টিমেটর", href: "/quote", kind: "page", desc: "Honest effort range for your project — not a price", descBn: "আপনার প্রজেক্টের সৎ পরিশ্রমের ধারণা — দাম নয়", keywords: "quote estimate cost price effort timeline budget" },
  { title: "Partners", titleBn: "পার্টনার", href: "/partners", kind: "page", desc: "Partner with WHYTRL", descBn: "WHYTRL-এর সাথে পার্টনার হোন", keywords: "partners partnership urdho collaborate" },
  { title: "General application", titleBn: "সাধারণ আবেদন", href: "/company/careers/apply", kind: "page", desc: "Introduce yourself to WHYTRL", descBn: "WHYTRL-এর কাছে নিজের পরিচয় দিন", keywords: "apply application careers join introduce yourself" },
  { title: "Developer API keys", titleBn: "ডেভেলপার API key", href: "/account/api-keys", kind: "page", desc: "API keys for the public API v1", descBn: "পাবলিক API v1-এর জন্য API key", keywords: "api key developer token rate limit" },
  { title: "Account security", titleBn: "অ্যাকাউন্ট নিরাপত্তা", href: "/account/security", kind: "page", desc: "Two-factor authentication (TOTP)", descBn: "টু-ফ্যাক্টর অথেনটিকেশন (TOTP)", keywords: "security two factor 2fa totp authenticator recovery" },
];

/** Anchor slug for a service card on /services, e.g. "UI/UX Design" → "ui-ux-design". */
export function serviceSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Client-side search index: pages + products + services + 220 courses. */
export const SEARCH_INDEX: SearchEntry[] = [
  ...PAGE_ENTRIES,
  ...products.map((p) => ({
    title: p.name,
    titleBn: p.name,
    href: `/products/${p.slug}`,
    kind: "product" as const,
    desc: p.en.tagline,
    descBn: p.bn.tagline,
    keywords: `${p.name} ${p.en.tagline}`.toLowerCase(),
  })),
  ...services.map((s) => ({
    title: s.en.t,
    titleBn: s.bn.t,
    href: `/services#${serviceSlug(s.en.t)}`,
    kind: "service" as const,
    desc: s.en.x,
    descBn: s.bn.x,
    keywords: `${s.en.t} ${s.brief}`.toLowerCase(),
  })),
  ...courses.map((c) => ({
    title: `${c.name} course`,
    titleBn: `${c.name} কোর্স`,
    href: `/courses/${courseSlug(c.name)}`,
    kind: "course" as const,
    desc: `Ask about the ${c.name} course`,
    descBn: `${c.name} কোর্স সম্পর্কে জানুন`,
    keywords: `${c.name} course ${c.category}`.toLowerCase(),
  })),
];

export function searchSite(query: string, limit = 8): SearchEntry[] {
  const raw = query.trim();
  const q = raw.toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  const scored = SEARCH_INDEX.map((entry) => {
    const title = entry.title.toLowerCase();
    const hay = `${title} ${entry.keywords} ${entry.desc.toLowerCase()}`;
    const hayBn = `${entry.titleBn} ${entry.descBn}`;
    let score = 0;
    if (title === q) score += 100;
    else if (title.startsWith(q)) score += 60;
    else if (title.includes(q)) score += 40;
    if (entry.titleBn.includes(raw)) score += 40;
    if (hay.includes(q)) score += 20;
    // Multi-word queries: every token should contribute (e.g. "python course",
    // "website design"); a token that matches nothing sinks the entry.
    for (const token of tokens) {
      if (title.startsWith(token)) score += 18;
      else if (title.includes(token)) score += 14;
      else if (hay.includes(token) || hayBn.includes(token)) score += 8;
      else if (token.length >= 4 && hay.split(/\s+/).some((w) => w.startsWith(token.slice(0, -1)))) score += 3;
      else score -= 12;
    }
    return { entry, score };
  }).filter((s) => s.score > 0);
  scored.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));
  return scored.slice(0, limit).map((s) => s.entry);
}

export function navLabel(lang: Lang, en: string, bn: string): string {
  return lang === "bn" ? bn : en;
}

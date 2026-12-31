/**
 * Quote estimator: an honest EFFORT range (working days), never a price.
 * Ranges are deliberately wide — real scope is agreed after discussion,
 * and the UI says so in both languages. Pure functions, unit-tested.
 */

export interface QuoteOption {
  id: string;
  en: string;
  bn: string;
  /** [minDays, maxDays] of build effort. */
  days: [number, number];
}

export const QUOTE_SITE_TYPES: QuoteOption[] = [
  { id: "landing", en: "Landing page", bn: "ল্যান্ডিং পেজ", days: [3, 7] },
  { id: "portfolio", en: "Portfolio website", bn: "পোর্টফোলিও ওয়েবসাইট", days: [5, 10] },
  { id: "business", en: "Business / company website", bn: "ব্যবসা / কোম্পানি ওয়েবসাইট", days: [10, 20] },
  { id: "shop", en: "Online shop (e-commerce)", bn: "অনলাইন শপ (ই-কমার্স)", days: [20, 40] },
  { id: "webapp", en: "Web application / software tool", bn: "ওয়েব অ্যাপ্লিকেশন / সফটওয়্যার টুল", days: [25, 60] },
  { id: "redesign", en: "Redesign of an existing site", bn: "বিদ্যমান সাইটের রিডিজাইন", days: [7, 18] },
];

export const QUOTE_FEATURES: QuoteOption[] = [
  { id: "contact-form", en: "Contact / enquiry form", bn: "যোগাযোগ / জিজ্ঞাসা ফর্ম", days: [1, 2] },
  { id: "booking", en: "Booking / appointment requests", bn: "বুকিং / অ্যাপয়েন্টমেন্ট অনুরোধ", days: [3, 6] },
  { id: "accounts", en: "User accounts & login", bn: "ব্যবহারকারী অ্যাকাউন্ট ও লগইন", days: [5, 10] },
  { id: "admin", en: "Admin panel", bn: "অ্যাডমিন প্যানেল", days: [5, 12] },
  { id: "cms", en: "Blog / news (CMS)", bn: "ব্লগ / নিউজ (CMS)", days: [3, 7] },
  { id: "payments", en: "Online payment integration", bn: "অনলাইন পেমেন্ট ইন্টিগ্রেশন", days: [4, 10] },
  { id: "multilingual", en: "Two languages (EN / বাংলা)", bn: "দুটি ভাষা (EN / বাংলা)", days: [3, 8] },
  { id: "search", en: "Site search", bn: "সাইট সার্চ", days: [2, 5] },
  { id: "api", en: "Third-party API integration", bn: "থার্ড-পার্টি API ইন্টিগ্রেশন", days: [3, 10] },
  { id: "animation", en: "Rich animation & interactions", bn: "সমৃদ্ধ অ্যানিমেশন ও ইন্টারঅ্যাকশন", days: [3, 8] },
  { id: "seo", en: "SEO setup (sitemap, metadata, structured data)", bn: "SEO সেটআপ (সাইটম্যাপ, মেটাডেটা, স্ট্রাকচার্ড ডেটা)", days: [1, 3] },
];

export interface QuoteInput {
  siteType: string;
  pages: number;
  features: string[];
}

export interface QuoteEstimate {
  minDays: number;
  maxDays: number;
  /** Human range, e.g. "3–5 weeks" or "5–9 working days". */
  labelEn: string;
  labelBn: string;
  summaryEn: string;
}

function rangeLabel(minDays: number, maxDays: number): { en: string; bn: string } {
  if (maxDays <= 10) {
    return {
      en: `${minDays}–${maxDays} working days`,
      bn: `${minDays}–${maxDays} কর্মদিবস`,
    };
  }
  const minWeeks = Math.max(1, Math.round(minDays / 5));
  const maxWeeks = Math.max(minWeeks + 1, Math.round(maxDays / 5));
  return {
    en: `about ${minWeeks}–${maxWeeks} weeks`,
    bn: `প্রায় ${minWeeks}–${maxWeeks} সপ্তাহ`,
  };
}

export function estimateQuote(input: QuoteInput): QuoteEstimate {
  const type = QUOTE_SITE_TYPES.find((s) => s.id === input.siteType) ?? QUOTE_SITE_TYPES[2]!;
  const pages = Math.min(60, Math.max(1, Math.floor(input.pages) || 1));
  const chosen = QUOTE_FEATURES.filter((f) => input.features.includes(f.id));

  let [min, max] = type.days;
  // Pages beyond the first five add design/build effort, with diminishing
  // returns once templates exist: ~0.4–0.8 day per extra page.
  const extraPages = Math.max(0, pages - 5);
  min += Math.round(extraPages * 0.4);
  max += Math.round(extraPages * 0.8);
  for (const feature of chosen) {
    min += feature.days[0];
    max += feature.days[1];
  }
  // Discovery, review rounds and launch checks are real effort too.
  min = Math.ceil(min * 1.15);
  max = Math.ceil(max * 1.2);
  if (max <= min) max = min + 2;

  const label = rangeLabel(min, max);
  const summaryEn = [
    `Quote estimate (effort only, not a price): ${type.en}, ${pages} page(s)`,
    chosen.length
      ? `features: ${chosen.map((f) => f.en).join(", ")}`
      : "no extra features selected",
    `estimated effort ${label.en} (${min}–${max} working days)`,
  ].join("; ");

  return { minDays: min, maxDays: max, labelEn: label.en, labelBn: label.bn, summaryEn };
}

import { faqs } from "@/data/faqs";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { courses } from "@/data/courses";
import type { Lang } from "./i18n";

/**
 * WHYTRL site assistant knowledge engine.
 *
 * Honest by design: it answers ONLY from real site data (FAQ, products,
 * services, course catalogue, contact/login help) and routes anything
 * else to WhatsApp/email. It is not a general AI model.
 *
 * Future AI provider plug-in: set AI_PROVIDER_API_KEY (and optionally
 * AI_PROVIDER_MODEL) in the environment and implement the provider call
 * in `answerWithProvider` — the widget UI and this fallback stay as-is.
 * Until then the site-knowledge answers below are the whole product.
 */
export interface AssistantAnswer {
  text: string;
  links: { href: string; label: string }[];
  matched: boolean;
}

const CONTACT_LINKS = (lang: Lang) => [
  { href: "/contact", label: lang === "bn" ? "যোগাযোগ পেজ" : "Contact page" },
  { href: "https://wa.me/8801595163116", label: "WhatsApp · 01595-163116" },
];

const STOPWORDS = new Set([
  "what", "when", "where", "which", "does", "have", "with", "your", "you",
  "the", "and", "for", "can", "how", "are", "this", "that",
]);

function words(s: string): string[] {
  return s
    .toLowerCase()
    .split(/[^a-z0-9\u0980-\u09FF]+/)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w));
}

function overlapScore(query: string, text: string): number {
  const q = new Set(words(query));
  let score = 0;
  for (const w of words(text)) if (q.has(w)) score += 1;
  return score;
}

export function answerQuestion(question: string, lang: Lang): AssistantAnswer {
  const q = question.trim().toLowerCase();
  const bn = lang === "bn";
  if (!q) {
    return {
      text: bn ? "কী জানতে চান? নিচের প্রশ্নগুলো থেকে বেছে নিতে পারেন।" : "What would you like to know? You can pick a suggested question below.",
      links: [],
      matched: false,
    };
  }

  // Contact / reach us
  if (/(contact|email|phone|whatsapp|যোগাযোগ|ইমেইল|ফোন)/.test(q)) {
    return {
      text: bn
        ? "আমাদের ইমেইল officialwhytrl@gmail.com, আর WhatsApp 01595-163116। প্রজেক্টের ব্রিফ পাঠাতে যোগাযোগ পেজটাই সবচেয়ে সহজ।"
        : "Email us at officialwhytrl@gmail.com or message WhatsApp 01595-163116. The contact page is the easiest way to send a project brief.",
      links: CONTACT_LINKS(lang),
      matched: true,
    };
  }

  // Login / account / admin
  if (/(log ?in|sign ?in|account|admin|লগইন|অ্যাকাউন্ট|অ্যাডমিন)/.test(q)) {
    return {
      text: bn
        ? "Google বা Microsoft অ্যাকাউন্ট দিয়ে সাইন ইন করা যায়। সাইন ইনের পর আপনার অ্যাকাউন্ট পেজে প্রোফাইল ও ভূমিকা দেখতে পাবেন; অ্যাডমিন প্যানেল শুধু অনুমোদিত অ্যাডমিনদের জন্য।"
        : "You can sign in with a Google or Microsoft account. After signing in, your account page shows your profile and role; the admin panel is only for authorized admins.",
      links: [
        { href: "/login", label: bn ? "সাইন ইন" : "Sign in" },
        { href: "/account", label: bn ? "আমার অ্যাকাউন্ট" : "My account" },
        { href: "/security", label: bn ? "নিরাপত্তা" : "Security" },
      ],
      matched: true,
    };
  }

  // Products by name
  for (const p of products) {
    if (q.includes(p.name.toLowerCase()) || q.includes(p.slug.replace(/-/g, " "))) {
      const copy = bn ? p.bn : p.en;
      return {
        text: `${p.name} — ${copy.summary}`,
        links: [{ href: `/products/${p.slug}`, label: p.name }, ...CONTACT_LINKS(lang)],
        matched: true,
      };
    }
  }
  if (/(product|প্রোডাক্ট)/.test(q)) {
    return {
      text: bn
        ? "WHYTRL প্রোডাক্ট পরিবারে আছে Cyberlocked (অ্যাডভান্সড সিকিউরিটি সিস্টেম প্ল্যাটফর্ম), FIDARAR AI (কৃত্রিম বুদ্ধিমত্তা প্রজেক্ট) ও FIDARAR Business (চ্যাট-ফার্স্ট বিজনেস প্ল্যাটফর্ম)। পার্টনার URDHO-ও আছে।"
        : "The WHYTRL product family: Cyberlocked (advanced security system platform), FIDARAR AI (artificial intelligence project) and FIDARAR Business (chat-first business platform), plus our partner URDHO.",
      links: [{ href: "/products", label: bn ? "সব প্রোডাক্ট" : "All products" }],
      matched: true,
    };
  }

  // Courses by name
  const course = courses.find((c) => {
    const name = c.name.toLowerCase();
    // Short names (C, R, D) must match as whole words, not substrings.
    return name.length <= 2
      ? new RegExp(`\b${name}\b`).test(q)
      : q.includes(name);
  });
  if (course || /(course|কোর্স|শিখ)/.test(q)) {
    return {
      text: course
        ? bn
          ? `হ্যাঁ, ${course.name} আমাদের ১৪৬টি কোর্স বিষয়ের তালিকায় আছে। কোর্স পেজে কার্ডে ট্যাপ করলেই জিজ্ঞাসার ফর্ম তৈরি হয়ে যাবে।`
          : `Yes — ${course.name} is in our catalogue of 146 course subjects. Tap its card on the courses page and the enquiry form is pre-filled for you.`
        : bn
          ? "আমাদের তালিকায় ১৪৬টি কোর্স বিষয় আছে — প্রোগ্রামিং ভাষা থেকে ডিজাইন পর্যন্ত। কোর্স পেজে খুঁজে দেখুন, পছন্দেরটা সেভও করে রাখতে পারবেন।"
          : "Our catalogue lists 146 course subjects, from programming languages to design. Search the courses page — you can also bookmark subjects to your saved list.",
      links: [
        { href: "/courses", label: bn ? "কোর্সসমূহ" : "Courses" },
        { href: "/saved", label: bn ? "সেভ করা" : "Saved" },
      ],
      matched: true,
    };
  }

  // Services
  const service = services
    .map((s) => ({ s, score: overlapScore(q, `${s.en.t} ${s.en.x}`) }))
    .sort((a, b) => b.score - a.score)[0];
  if (/(service|সেবা|website|ওয়েবসাইট বান|software|সফটওয়্যার)/.test(q) && service && service.score > 0) {
    const copy = bn ? service.s.bn : service.s.en;
    return {
      text: `${copy.t} — ${copy.m}`,
      links: [
        { href: "/services", label: bn ? "সব সেবা" : "All services" },
        ...CONTACT_LINKS(lang),
      ],
      matched: true,
    };
  }

  // FAQ best match
  const faq = faqs
    .map((f) => ({ f, score: overlapScore(q, `${f.en.q} ${f.en.a}`) + overlapScore(q, f.bn.q) }))
    .sort((a, b) => b.score - a.score)[0];
  if (faq && faq.score >= 2) {
    const copy = bn ? faq.f.bn : faq.f.en;
    return {
      text: copy.a,
      links: [{ href: "/support", label: bn ? "সাপোর্ট ও সাধারণ প্রশ্ন" : "Support & FAQ" }],
      matched: true,
    };
  }

  // Honest fallback — never invent an answer.
  return {
    text: bn
      ? "এই প্রশ্নের উত্তর আমার সাইট-জ্ঞানের মধ্যে নেই — আমি শুধু WHYTRL-এর পেজ, প্রোডাক্ট, সেবা ও কোর্স সম্পর্কে জানি। সরাসরি আমাদের জিজ্ঞেস করুন, মানুষ উত্তর দেবে।"
      : "That is outside my site knowledge — I only know WHYTRL's pages, products, services and courses. Ask us directly and a human will reply.",
    links: CONTACT_LINKS(lang),
    matched: false,
  };
}

export const SUGGESTED_QUESTIONS: { en: string; bn: string }[] = [
  { en: "What products is WHYTRL building?", bn: "WHYTRL কী কী প্রোডাক্ট বানাচ্ছে?" },
  { en: "How do we start a project?", bn: "প্রজেক্ট কীভাবে শুরু করব?" },
  { en: "What does a website cost?", bn: "ওয়েবসাইটের খরচ কত?" },
  { en: "Do you have a Python course?", bn: "Python কোর্স আছে?" },
  { en: "How do I log in?", bn: "লগইন কীভাবে করব?" },
  { en: "How can I contact WHYTRL?", bn: "যোগাযোগ কীভাবে করব?" },
];

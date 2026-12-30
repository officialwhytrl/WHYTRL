import type { Lang } from "@/lib/i18n";

export interface ProductCopy {
  tagline: string;
  summary: string;
  /** Honest, non-invented detail paragraphs. */
  body: string[];
  status: string;
}

export interface Product {
  slug: string;
  name: string;
  /** One-line description used in the mega menu / launcher. */
  en: ProductCopy;
  bn: ProductCopy;
  logo?: string;
  logoAlt?: string;
  /** Short glyph shown when no official logo exists yet. */
  glyph: string;
  externalUrl?: string;
  partner?: boolean;
}

/**
 * WHYTRL product family. Copy stays truthful: no invented features,
 * prices, launch dates or statistics. Where details are not public
 * yet, the page says so and routes to contact.
 */
export const products: Product[] = [
  {
    slug: "cyberlocked",
    name: "Cyberlocked",
    glyph: "◈",
    logo: "/assets/brand/cyberlocked-logo.jpg",
    logoAlt: "Cyberlocked logo — navy shield with a blue check mark",
    en: {
      tagline: "Advanced security system platform",
      summary:
        "Cyberlocked is WHYTRL's advanced security system platform — security researched and engineered as a product, not an afterthought.",
      body: [
        "Security is where the WHYTRL method matters most: ask কেন an attack works before deciding কীভাবে to stop it. Cyberlocked is being built under WHYTRL as an advanced security system platform, applying that research-first approach to protecting accounts, data and systems.",
        "We are not publishing a feature list or launch date until the platform is ready to be judged on what it actually does. If security is your কেন — for your business, your platform or your users — talk to us and we will share where Cyberlocked stands and how it could fit.",
      ],
      status: "WHYTRL Project",
    },
    bn: {
      tagline: "অ্যাডভান্সড সিকিউরিটি সিস্টেম প্ল্যাটফর্ম",
      summary:
        "Cyberlocked হলো WHYTRL-এর অ্যাডভান্সড সিকিউরিটি সিস্টেম প্ল্যাটফর্ম — নিরাপত্তা এখানে পরে ভাবা বিষয় নয়, গবেষণা করে তৈরি প্রোডাক্ট।",
      body: [
        "নিরাপত্তার ক্ষেত্রেই WHYTRL পদ্ধতি সবচেয়ে জরুরি: আক্রমণ কেন কাজ করে তা আগে জিজ্ঞেস করা, তারপর কীভাবে থামানো যায় তা ঠিক করা। Cyberlocked তৈরি হচ্ছে WHYTRL-এর অধীনে একটি অ্যাডভান্সড সিকিউরিটি সিস্টেম প্ল্যাটফর্ম হিসেবে, অ্যাকাউন্ট, ডেটা ও সিস্টেম রক্ষায় সেই গবেষণা-প্রথম পদ্ধতি প্রয়োগ করে।",
        "প্ল্যাটফর্মটি আসলে কী করতে পারে তার ভিত্তিতে বিচার করার মতো প্রস্তুত না হওয়া পর্যন্ত আমরা ফিচারের তালিকা বা লঞ্চের তারিখ প্রকাশ করছি না। নিরাপত্তাই যদি আপনার কেন হয় — আপনার ব্যবসা, প্ল্যাটফর্ম বা ব্যবহারকারীদের জন্য — আমাদের সাথে কথা বলুন, Cyberlocked এখন কোথায় আছে এবং কীভাবে কাজে লাগতে পারে তা জানিয়ে দেব।",
      ],
      status: "WHYTRL প্রজেক্ট",
    },
  },
  {
    slug: "fidarar-ai",
    name: "FIDARAR AI",
    glyph: "✦",
    en: {
      tagline: "Artificial intelligence project",
      summary:
        "FIDARAR AI is WHYTRL's artificial intelligence project — intelligence built the WHYTRL way: question first, model second.",
      body: [
        "FIDARAR AI is the artificial intelligence arm of the WHYTRL product family. True to the lab's name, it starts from কেন — what problem is actually worth solving with AI — before reaching for কীভাবে.",
        "We are deliberately not announcing capabilities, models or dates that we cannot yet demonstrate. If you have an AI problem you want researched and prototyped, bring us the কেন and we will explore it with you.",
      ],
      status: "WHYTRL Project",
    },
    bn: {
      tagline: "কৃত্রিম বুদ্ধিমত্তা প্রজেক্ট",
      summary:
        "FIDARAR AI হলো WHYTRL-এর কৃত্রিম বুদ্ধিমত্তা প্রজেক্ট — WHYTRL পদ্ধতিতে তৈরি: আগে প্রশ্ন, তারপর মডেল।",
      body: [
        "FIDARAR AI হলো WHYTRL প্রোডাক্ট পরিবারের কৃত্রিম বুদ্ধিমত্তা শাখা। ল্যাবের নামের মতোই, এর শুরু কেন দিয়ে — AI দিয়ে আসলে কোন সমস্যাটা সমাধানের যোগ্য — তারপর আসে কীভাবে।",
        "যা এখনো দেখাতে পারি না, এমন সক্ষমতা, মডেল বা তারিখ আমরা ইচ্ছা করেই ঘোষণা করছি না। AI নিয়ে কোনো সমস্যা গবেষণা ও প্রোটোটাইপ করতে চাইলে কেন-টা নিয়ে আসুন, একসাথে খুঁজে দেখব।",
      ],
      status: "WHYTRL প্রজেক্ট",
    },
  },
  {
    slug: "fidarar-business",
    name: "FIDARAR Business",
    glyph: "◎",
    en: {
      tagline: "Chat-first business communication platform",
      summary:
        "FIDARAR Business is a chat-first business communication platform under WHYTRL — business conversation with the ease of everyday messaging.",
      body: [
        "Businesses already talk to customers where messaging feels natural. FIDARAR Business is being built under WHYTRL as a chat-first business communication platform, designed around that familiar ease — so connecting and conversing with customers feels like the messaging people already know.",
        "We are not publishing pricing or a launch date yet. If chat-first customer communication is something your business needs, message us and we will share the current state of the platform and hear what you need from it.",
      ],
      status: "WHYTRL Project",
    },
    bn: {
      tagline: "চ্যাট-ফার্স্ট বিজনেস কমিউনিকেশন প্ল্যাটফর্ম",
      summary:
        "FIDARAR Business হলো WHYTRL-এর অধীনে একটি চ্যাট-ফার্স্ট বিজনেস কমিউনিকেশন প্ল্যাটফর্ম — প্রতিদিনের মেসেজিংয়ের সহজ অভিজ্ঞতায় ব্যবসায়িক কথোপকথন।",
      body: [
        "ব্যবসাগুলো ইতিমধ্যেই সেখানে ক্রেতাদের সাথে কথা বলে, যেখানে মেসেজিং স্বাভাবিক মনে হয়। FIDARAR Business তৈরি হচ্ছে WHYTRL-এর অধীনে একটি চ্যাট-ফার্স্ট বিজনেস কমিউনিকেশন প্ল্যাটফর্ম হিসেবে, সেই পরিচিত সহজ অভিজ্ঞতা ঘিরে — যাতে ক্রেতাদের সাথে যুক্ত হওয়া ও কথা বলা পরিচিত মেসেজিংয়ের মতোই লাগে।",
        "আমরা এখনো দাম বা লঞ্চের তারিখ প্রকাশ করছি না। চ্যাট-ফার্স্ট ক্রেতা যোগাযোগ আপনার ব্যবসার দরকার হলে মেসেজ করুন — প্ল্যাটফর্মের বর্তমান অবস্থা জানাব এবং আপনার প্রয়োজন শুনব।",
      ],
      status: "WHYTRL প্রজেক্ট",
    },
  },
  {
    slug: "urdho",
    name: "URDHO",
    glyph: "Ū",
    logo: "/assets/brand/urdho-icon.jpg",
    logoAlt: "URDHO logo — white Ū symbol with two orange dots on navy",
    externalUrl: "https://urdho-official-team-website-portfol.vercel.app/",
    partner: true,
    en: {
      tagline: "Our partner — team, services and projects",
      summary:
        "URDHO is WHYTRL's partner. Shared expertise and team members across both brands — two brands, one direction, growing together.",
      body: [
        "The official URDHO website presents its team, services and projects, including a working Bangla/English text Encrypter you can use in the browser. WHYTRL and URDHO work side by side: shared expertise, two brands, one direction.",
        "WHYTRL is the technology and research company with the long-term ambition to serve people in every country; URDHO is the partner we build with. Visit the URDHO website to see its work directly.",
      ],
      status: "Partner · Live",
    },
    bn: {
      tagline: "আমাদের পার্টনার — টিম, সেবা ও প্রজেক্ট",
      summary:
        "URDHO হলো WHYTRL-এর পার্টনার। দুটি ব্র্যান্ড জুড়ে ভাগ করা দক্ষতা ও টিম সদস্য — দুটি ব্র্যান্ড, একটি দিক, একসাথে বেড়ে ওঠা।",
      body: [
        "URDHO-র অফিসিয়াল ওয়েবসাইটে তাদের টিম, সেবা ও প্রজেক্ট তুলে ধরা হয়েছে, যার মধ্যে আছে ব্রাউজারেই ব্যবহার করা যায় এমন বাংলা/ইংরেজি টেক্সট Encrypter। WHYTRL ও URDHO পাশাপাশি কাজ করে: ভাগ করা দক্ষতা, দুটি ব্র্যান্ড, একটি দিক।",
        "WHYTRL হলো টেকনোলজি ও গবেষণা কোম্পানি, যার দীর্ঘমেয়াদি লক্ষ্য পৃথিবীর সব দেশের মানুষকে সেবা দেওয়া; URDHO সেই পার্টনার যার সাথে আমরা বানাই। তাদের কাজ সরাসরি দেখতে URDHO ওয়েবসাইটে যান।",
      ],
      status: "পার্টনার · লাইভ",
    },
  },
];

export function productBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export type { Lang };

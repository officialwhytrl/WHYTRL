import type { Lang } from "@/lib/i18n";

export interface MemberCopy { role: string; short: string; bio: string; where: string; focus: string }
export interface Member { init: string; name: string; en: MemberCopy; bn: MemberCopy }

/** WHYTRL team members (migrated from the original website). */
export const members: Member[] = [
  {
    "init": "BB",
    "name": "MD. Bayojid Bostami",
    "en": {
      "role": "Founder & Team Lead",
      "short": "Founder & Team Lead",
      "bio": "Founded WHYTRL and leads its direction — product, technology and the long-term vision of serving people in every country, building a global software company from Bangladesh in the spirit of Google and Microsoft.",
      "where": "WHYTRL · Dhaka, Bangladesh",
      "focus": "Product direction, technology vision & company leadership"
    },
    "bn": {
      "role": "প্রতিষ্ঠাতা ও টিম লিড",
      "short": "প্রতিষ্ঠাতা ও টিম লিড",
      "bio": "WHYTRL প্রতিষ্ঠা করেছেন এবং এর দিকনির্দেশনা দেন — প্রোডাক্ট, প্রযুক্তি এবং Google ও Microsoft-এর মতো বাংলাদেশ থেকে বৈশ্বিক সফটওয়্যার কোম্পানি গড়ে পৃথিবীর সব দেশের মানুষকে সেবা দেওয়ার দীর্ঘমেয়াদি ভিশন।",
      "where": "WHYTRL · ঢাকা, বাংলাদেশ",
      "focus": "প্রোডাক্টের দিকনির্দেশনা, প্রযুক্তি ভিশন ও কোম্পানির নেতৃত্ব"
    }
  },
  {
    "init": "FS",
    "name": "MD Fahimul Islam Srabon",
    "en": {
      "role": "Lead Developer",
      "short": "Lead Developer",
      "bio": "Leads development at WHYTRL and directs our partner URDHO — responsible for the engineering behind its website and tools.",
      "where": "URDHO × WHYTRL · Dhaka, Bangladesh",
      "focus": "URDHO website & tools — lead development"
    },
    "bn": {
      "role": "লিড ডেভেলপার",
      "short": "লিড ডেভেলপার",
      "bio": "WHYTRL-এ ডেভেলপমেন্টের নেতৃত্ব দেন এবং পার্টনার URDHO পরিচালনা করেন — এর ওয়েবসাইট ও টুলের পেছনের ইঞ্জিনিয়ারিংয়ের দায়িত্বে।",
      "where": "URDHO × WHYTRL · ঢাকা, বাংলাদেশ",
      "focus": "URDHO ওয়েবসাইট ও টুল — লিড ডেভেলপমেন্ট"
    }
  },
  {
    "init": "AH",
    "name": "MD Ashraful Islam Hridoy",
    "en": {
      "role": "Team Coordinator",
      "short": "Team Coordinator",
      "bio": "Coordinates people, plans and delivery across WHYTRL and URDHO, working in coding and website design.",
      "where": "URDHO × WHYTRL · Dhaka, Bangladesh",
      "focus": "Coding + website design, team coordination"
    },
    "bn": {
      "role": "টিম কোঅর্ডিনেটর",
      "short": "টিম কোঅর্ডিনেটর",
      "bio": "WHYTRL ও URDHO জুড়ে মানুষ, পরিকল্পনা ও ডেলিভারি সমন্বয় করেন; কোডিং ও ওয়েবসাইট ডিজাইনে কাজ করেন।",
      "where": "URDHO × WHYTRL · ঢাকা, বাংলাদেশ",
      "focus": "কোডিং + ওয়েবসাইট ডিজাইন, টিম সমন্বয়"
    }
  },
  {
    "init": "FR",
    "name": "Fardin-Rahad",
    "en": {
      "role": "Media Manager",
      "short": "Media Manager",
      "bio": "Runs our social media and marketing — the voice that takes WHYTRL and URDHO to the people who need what we build.",
      "where": "URDHO × WHYTRL · Dhaka, Bangladesh",
      "focus": "Social media marketing for WHYTRL × URDHO"
    },
    "bn": {
      "role": "মিডিয়া ম্যানেজার",
      "short": "মিডিয়া ম্যানেজার",
      "bio": "আমাদের সোশ্যাল মিডিয়া ও মার্কেটিং চালান — যে কণ্ঠ WHYTRL ও URDHO-কে পৌঁছে দেয় তাদের কাছে, যাদের আমাদের কাজ দরকার।",
      "where": "URDHO × WHYTRL · ঢাকা, বাংলাদেশ",
      "focus": "WHYTRL × URDHO-র সোশ্যাল মিডিয়া মার্কেটিং"
    }
  }
];

export type { Lang };

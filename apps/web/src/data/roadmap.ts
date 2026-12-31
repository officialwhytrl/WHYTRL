export interface RoadmapCopy { w: string; t: string; x: string }
export interface RoadmapStep { now?: boolean; en: RoadmapCopy; bn: RoadmapCopy }

/** WHYTRL roadmap stages (migrated from the original website). */
export const roadmap: RoadmapStep[] = [
  {
    "now": true,
    "en": {
      "w": "Now · Foundation",
      "t": "Core engineering",
      "x": "Software engineering, product design and marketing — the disciplines behind every WHYTRL product, refined through research and practice."
    },
    "bn": {
      "w": "এখন · ভিত্তি",
      "t": "কোর ইঞ্জিনিয়ারিং",
      "x": "সফটওয়্যার ইঞ্জিনিয়ারিং, প্রোডাক্ট ডিজাইন ও মার্কেটিং — প্রতিটি WHYTRL প্রোডাক্টের পেছনের দক্ষতাগুলো, গবেষণা ও অনুশীলনে পরিমার্জিত।"
    }
  },
  {
    "now": true,
    "en": {
      "w": "Now · With URDHO",
      "t": "Products in public",
      "x": "The URDHO website, the Encrypter and the official WHYTRL platform — with the WHYTRL product family taking shape: Cyberlocked, FIDARAR AI, FIDARAR Business and WHYTRL Code."
    },
    "bn": {
      "w": "এখন · URDHO-র সাথে",
      "t": "সবার জন্য প্রোডাক্ট",
      "x": "URDHO ওয়েবসাইট, Encrypter এবং অফিসিয়াল WHYTRL প্ল্যাটফর্ম — সাথে আকার নিচ্ছে WHYTRL প্রোডাক্ট পরিবার: Cyberlocked, FIDARAR AI, FIDARAR Business ও WHYTRL Code।"
    }
  },
  {
    "en": {
      "w": "Next",
      "t": "Client growth",
      "x": "Websites, software and digital tools for businesses and organisations — scoped clearly, priced transparently, delivered professionally."
    },
    "bn": {
      "w": "এরপর",
      "t": "ক্লায়েন্ট বৃদ্ধি",
      "x": "ব্যবসা ও প্রতিষ্ঠানের জন্য ওয়েবসাইট, সফটওয়্যার ও ডিজিটাল টুল — স্পষ্ট পরিধি, স্বচ্ছ দাম, পেশাদার ডেলিভারি।"
    }
  },
  {
    "en": {
      "w": "Then",
      "t": "Expand the company",
      "x": "More specialists, deeper research, and our own product lines. WHYTRL and URDHO growing side by side as partners."
    },
    "bn": {
      "w": "তারপর",
      "t": "কোম্পানি সম্প্রসারণ",
      "x": "আরও বিশেষজ্ঞ, গভীর গবেষণা এবং নিজেদের প্রোডাক্ট লাইন। WHYTRL ও URDHO পার্টনার হিসেবে পাশাপাশি বেড়ে উঠবে।"
    }
  },
  {
    "en": {
      "w": "The Goal",
      "t": "A global technology company",
      "x": "The long-term vision: serve people in every country — a global technology and research company from Bangladesh, in the spirit of Google and Microsoft. Ask কেন. Build কীভাবে."
    },
    "bn": {
      "w": "লক্ষ্য",
      "t": "বৈশ্বিক টেকনোলজি কোম্পানি",
      "x": "দীর্ঘমেয়াদি ভিশন: পৃথিবীর সব দেশের মানুষকে সেবা দেওয়া — Google ও Microsoft-এর মতো বাংলাদেশ থেকে গড়ে ওঠা বৈশ্বিক টেকনোলজি ও গবেষণা কোম্পানি। কেন জিজ্ঞেস করো। কীভাবে বানাও।"
    }
  }
];

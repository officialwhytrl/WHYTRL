export interface InsightCopy {
  title: string;
  summary: string;
  body: string[];
}

export interface Insight {
  slug: string;
  /** Honest publication label — December 2026, no invented exact dates. */
  dateLabel: string;
  en: InsightCopy;
  bn: InsightCopy;
}

/**
 * WHYTRL Insights — true articles about how WHYTRL works.
 * No invented statistics, clients, or author credentials.
 */
export const insights: Insight[] = [
  {
    slug: "ask-keno-build-kivabe",
    dateLabel: "December 2026",
    en: {
      title: "Ask কেন. Build কীভাবে. The WHYTRL research method",
      summary:
        "Every WHYTRL project starts with a question, not a feature list. Here is the method behind our name.",
      body: [
        "WHYTRL stands for Why Technology And Research Labs, and the name is the method. কেন means why; কীভাবে means how. Before we design or code anything, we ask why the problem exists, who it hurts, and what a good outcome actually looks like. Only then do we ask how to build it.",
        "In practice the method has five steps: কেন (understand the problem), কীভাবে (research the approaches), prototype (build the smallest thing that tests the idea), build (engineer the real product), and learn (measure, listen, improve). Skipping the first two steps is how software gets built that nobody needed.",
        "This is also how we work with clients. When you send us a brief, we reply with কেন questions before we quote — because a clear why makes the how cheaper, faster and more honest. If a project needs capabilities beyond our current scope, we say so before starting, not after.",
      ],
    },
    bn: {
      title: "আগে কেন। তারপর কীভাবে। WHYTRL-এর গবেষণা পদ্ধতি",
      summary:
        "WHYTRL-এর প্রতিটি প্রজেক্ট শুরু হয় একটি প্রশ্ন দিয়ে, ফিচারের তালিকা দিয়ে নয়। আমাদের নামের পেছনের পদ্ধতিটা এই।",
      body: [
        "WHYTRL মানে Why Technology And Research Labs, আর নামটাই পদ্ধতি। ডিজাইন বা কোড শুরুর আগে আমরা জিজ্ঞেস করি সমস্যাটা কেন আছে, কার ক্ষতি হচ্ছে, আর ভালো ফলাফল আসলে দেখতে কেমন। তারপরই আসে কীভাবে বানাব।",
        "বাস্তবে পদ্ধতিটা পাঁচ ধাপের: কেন (সমস্যা বোঝা), কীভাবে (উপায়গুলো গবেষণা করা), প্রোটোটাইপ (ধারণা যাচাইয়ের সবচেয়ে ছোট জিনিসটা বানানো), বানাও (আসল প্রোডাক্ট তৈরি), আর শেখো (মাপা, শোনা, উন্নত করা)। প্রথম দুই ধাপ বাদ দিলেই এমন সফটওয়্যার তৈরি হয় যা কারো দরকার ছিল না।",
        "ক্লায়েন্টের সাথেও আমরা এভাবেই কাজ করি। ব্রিফ পাঠালে কোটেশনের আগে কেন প্রশ্ন নিয়ে উত্তর দিই — কারণ স্পষ্ট কেন থাকলে কীভাবে হয় সস্তা, দ্রুত আর সৎ। কোনো প্রজেক্ট আমাদের বর্তমান পরিধির বাইরে হলে শুরুর আগেই জানিয়ে দিই, পরে নয়।",
      ],
    },
  },
  {
    slug: "building-a-product-family",
    dateLabel: "December 2026",
    en: {
      title: "One lab, a growing product family",
      summary:
        "Cyberlocked, FIDARAR AI, FIDARAR Business and WHYTRL Code: why WHYTRL builds products under one roof instead of one app at a time.",
      body: [
        "WHYTRL is building a family of products rather than a single app: Cyberlocked, an advanced security system platform; FIDARAR AI, our artificial intelligence project; FIDARAR Business, a chat-first business communication platform; and WHYTRL Code, our code editor for the web. Our partner URDHO builds alongside us — two brands, one direction.",
        "A family shares foundations. The account system, security thinking and design language we build for one product make the next one stronger. This very website runs on that shared platform: Google and Microsoft sign-in, bot protection, an admin panel and a bilingual interface, engineered once and reused.",
        "We are deliberately careful about promises. We do not publish feature lists, prices or launch dates for products until they can be judged on what they actually do. When there is something real to announce, it will appear in our newsroom first.",
      ],
    },
    bn: {
      title: "একটি ল্যাব, বেড়ে ওঠা প্রোডাক্ট পরিবার",
      summary:
        "Cyberlocked, FIDARAR AI, FIDARAR Business ও WHYTRL Code: WHYTRL কেন একটা একটা অ্যাপ না বানিয়ে এক ছাদের নিচে প্রোডাক্ট পরিবার গড়ছে।",
      body: [
        "WHYTRL একটা অ্যাপ নয়, প্রোডাক্টের একটি পরিবার গড়ছে: Cyberlocked, একটি অ্যাডভান্সড সিকিউরিটি সিস্টেম প্ল্যাটফর্ম; FIDARAR AI, আমাদের কৃত্রিম বুদ্ধিমত্তা প্রজেক্ট; FIDARAR Business, চ্যাট-ফার্স্ট বিজনেস কমিউনিকেশন প্ল্যাটফর্ম; আর WHYTRL Code, ওয়েবের জন্য আমাদের কোড এডিটর। আমাদের পার্টনার URDHO পাশাপাশি বানাচ্ছে — দুটি ব্র্যান্ড, একটি দিক।",
        "পরিবার মানে ভাগ করা ভিত্তি। এক প্রোডাক্টের জন্য বানানো অ্যাকাউন্ট সিস্টেম, নিরাপত্তা-চিন্তা আর ডিজাইন ভাষা পরেরটাকে শক্তিশালী করে। এই ওয়েবসাইটটাই সেই ভাগ করা প্ল্যাটফর্মে চলে: Google ও Microsoft সাইন-ইন, বট সুরক্ষা, অ্যাডমিন প্যানেল আর দুই ভাষার ইন্টারফেস — একবার তৈরি, বারবার ব্যবহার।",
        "প্রতিশ্রুতির ব্যাপারে আমরা ইচ্ছা করেই সতর্ক। প্রোডাক্ট আসলে কী করতে পারে তার ভিত্তিতে বিচার করার মতো না হওয়া পর্যন্ত ফিচারের তালিকা, দাম বা লঞ্চের তারিখ প্রকাশ করি না। ঘোষণা করার মতো বাস্তব কিছু থাকলে তা প্রথমে আমাদের নিউজরুমেই আসবে।",
      ],
    },
  },
  {
    slug: "learning-in-public-courses",
    dateLabel: "December 2026",
    en: {
      title: "Learning in public: why we catalogue 186 courses",
      summary:
        "Our courses catalogue maps the landscape we are learning and teaching across — from programming languages to design.",
      body: [
        "The WHYTRL courses catalogue lists 186 subjects: programming languages, web and mobile frameworks, data and AI, tools, cloud, design and more. It is a map of the territory a modern software team needs to understand, drawn honestly — each subject with its real logo, searchable and filterable.",
        "Cataloguing is itself the কেন step applied to learning. Before choosing what to study or teach next, you need to see the whole landscape: what exists, what connects to what, and where the gaps are. The catalogue makes that visible for us and for anyone who asks us about learning.",
        "If you want to learn a subject, tap its card and ask us — the enquiry form is pre-filled for you. We will reply honestly about what we can teach now and what we are still learning ourselves. Growing skills and growing the company are the same project at WHYTRL.",
      ],
    },
    bn: {
      title: "প্রকাশ্যে শেখা: কেন আমরা ১৮৬টি কোর্সের তালিকা রেখেছি",
      summary:
        "আমাদের কোর্স তালিকা সেই ভূখণ্ডের মানচিত্র যেখানে আমরা শিখছি ও শেখাচ্ছি — প্রোগ্রামিং ভাষা থেকে ডিজাইন পর্যন্ত।",
      body: [
        "WHYTRL কোর্স তালিকায় আছে ১৮৬টি বিষয়: প্রোগ্রামিং ভাষা, ওয়েব ও মোবাইল ফ্রেমওয়ার্ক, ডেটা ও AI, টুলস, ক্লাউড, ডিজাইন আরও অনেক কিছু। এটি আধুনিক সফটওয়্যার টিমের বোঝা দরকার এমন ভূখণ্ডের মানচিত্র, সৎভাবে আঁকা — প্রতিটি বিষয় তার আসল লোগোসহ, খোঁজা ও ফিল্টার করা যায়।",
        "তালিকা করাটাই শেখার ক্ষেত্রে কেন ধাপ। এরপর কী শিখব বা শেখাব তা বাছার আগে পুরো ভূখণ্ডটা দেখা দরকার: কী আছে, কোনটা কোনটার সাথে যুক্ত, আর ফাঁক কোথায়। এই তালিকা তা আমাদের জন্য এবং শেখা নিয়ে যারা জিজ্ঞেস করে তাদের সবার জন্য দৃশ্যমান করে।",
        "কোনো বিষয় শিখতে চাইলে কার্ডে ট্যাপ করে জিজ্ঞেস করুন — ফর্মটি তৈরি করে দেওয়া হবে। এখন কী শেখাতে পারি আর নিজেরা এখনো কী শিখছি, তা সৎভাবে জানিয়ে দেব। WHYTRL-এ দক্ষতা বাড়ানো আর কোম্পানি বাড়ানো একই প্রজেক্ট।",
      ],
    },
  },
];

export function getInsight(slug: string): Insight | undefined {
  return insights.find((i) => i.slug === slug);
}

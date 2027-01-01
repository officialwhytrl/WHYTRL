import type { Lang } from "@/lib/i18n";

export interface ProductCopy {
  tagline: string;
  summary: string;
  /** Honest, non-invented detail paragraphs. */
  body: string[];
  /** Honest status badge, e.g. "In development" — never a launch promise. */
  status: string;
  /** How this product fits the WHYTRL family (ecosystem relation), 1–2 lines. */
  relation: string;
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
      tagline: "Advanced security platform — researched first, built to protect",
      summary:
        "Cyberlocked is WHYTRL's advanced security system platform — security researched and engineered as a product, not an afterthought.",
      body: [
        "Security is where the WHYTRL method matters most: ask why an attack works before deciding how to stop it. Cyberlocked is being built under WHYTRL as an advanced security system platform, applying that research-first approach to protecting accounts, data and systems.",
        "We are not publishing a feature list or launch date until the platform is ready to be judged on what it actually does. If security is your why — for your business, your platform or your users — talk to us and we will share where Cyberlocked stands and how it could fit.",
      ],
      status: "WHYTRL Project · In development",
      relation:
        "The security arm of the family: the product where WHYTRL's why-first research is applied to protecting accounts, data and systems.",
    },
    bn: {
      tagline: "অ্যাডভান্সড নিরাপত্তা প্ল্যাটফর্ম — আগে গবেষণা, তারপর সুরক্ষা",
      summary:
        "Cyberlocked হলো WHYTRL-এর অ্যাডভান্সড সিকিউরিটি সিস্টেম প্ল্যাটফর্ম — নিরাপত্তা এখানে পরে ভাবা বিষয় নয়, গবেষণা করে তৈরি প্রোডাক্ট।",
      body: [
        "নিরাপত্তার ক্ষেত্রেই WHYTRL পদ্ধতি সবচেয়ে জরুরি: আক্রমণ কেন কাজ করে তা আগে জিজ্ঞেস করা, তারপর কীভাবে থামানো যায় তা ঠিক করা। Cyberlocked তৈরি হচ্ছে WHYTRL-এর অধীনে একটি অ্যাডভান্সড সিকিউরিটি সিস্টেম প্ল্যাটফর্ম হিসেবে, অ্যাকাউন্ট, ডেটা ও সিস্টেম রক্ষায় সেই গবেষণা-প্রথম পদ্ধতি প্রয়োগ করে।",
        "প্ল্যাটফর্মটি আসলে কী করতে পারে তার ভিত্তিতে বিচার করার মতো প্রস্তুত না হওয়া পর্যন্ত আমরা ফিচারের তালিকা বা লঞ্চের তারিখ প্রকাশ করছি না। নিরাপত্তাই যদি আপনার কেন হয় — আপনার ব্যবসা, প্ল্যাটফর্ম বা ব্যবহারকারীদের জন্য — আমাদের সাথে কথা বলুন, Cyberlocked এখন কোথায় আছে এবং কীভাবে কাজে লাগতে পারে তা জানিয়ে দেব।",
      ],
      status: "WHYTRL প্রজেক্ট · তৈরি হচ্ছে",
      relation:
        "পরিবারের নিরাপত্তা শাখা: যে প্রোডাক্টে WHYTRL-এর কেন-প্রথম গবেষণা অ্যাকাউন্ট, ডেটা ও সিস্টেম রক্ষায় প্রয়োগ হয়।",
    },
  },
  {
    slug: "fidarar-ai",
    name: "FIDARAR AI",
    glyph: "✦",
    externalUrl: "https://fidararai.vercel.app",
    en: {
      tagline: "Artificial intelligence — question first, model second",
      summary:
        "FIDARAR AI is WHYTRL's artificial intelligence product, now live on the web — intelligence built the WHYTRL way: question first, model second.",
      body: [
        "FIDARAR AI is the artificial intelligence arm of the WHYTRL product family. True to the lab's name, it starts from why — what problem is actually worth solving with AI — before reaching for how.",
        "FIDARAR AI is live at fidararai.vercel.app — open it in your browser and try the chat in English and Bangla, no install needed. It currently runs in a clearly labelled demo mode while live AI answers, accounts and payments are switched on step by step, so what you see is exactly where it stands today. If you have an AI problem you want researched and prototyped, bring us the why and we will explore it with you.",
      ],
      status: "WHYTRL Product · Live · Demo mode",
      relation:
        "The intelligence arm of the family — live on its own at fidararai.vercel.app, and already at work as the assistant inside WHYTRL Code.",
    },
    bn: {
      tagline: "কৃত্রিম বুদ্ধিমত্তা — আগে প্রশ্ন, তারপর মডেল",
      summary:
        "FIDARAR AI হলো WHYTRL-এর কৃত্রিম বুদ্ধিমত্তা প্রোডাক্ট, এখন ওয়েবে লাইভ — WHYTRL পদ্ধতিতে তৈরি: আগে প্রশ্ন, তারপর মডেল।",
      body: [
        "FIDARAR AI হলো WHYTRL প্রোডাক্ট পরিবারের কৃত্রিম বুদ্ধিমত্তা শাখা। ল্যাবের নামের মতোই, এর শুরু কেন দিয়ে — AI দিয়ে আসলে কোন সমস্যাটা সমাধানের যোগ্য — তারপর আসে কীভাবে।",
        "FIDARAR AI এখন লাইভ আছে fidararai.vercel.app-এ — ব্রাউজারে খুলে ইংরেজি ও বাংলায় চ্যাট চেষ্টা করুন, ইনস্টল লাগবে না। আপাতত এটি পরিষ্কারভাবে চিহ্নিত ডেমো মোডে চলছে, আর আসল AI উত্তর, অ্যাকাউন্ট ও পেমেন্ট ধাপে ধাপে চালু হচ্ছে — ফলে যা দেখছেন, আজ ঠিক সেখানেই আছে। AI নিয়ে কোনো সমস্যা গবেষণা ও প্রোটোটাইপ করতে চাইলে কেন-টা নিয়ে আসুন, একসাথে খুঁজে দেখব।",
      ],
      status: "WHYTRL প্রোডাক্ট · লাইভ · ডেমো মোড",
      relation:
        "পরিবারের বুদ্ধিমত্তা শাখা — নিজে লাইভ আছে fidararai.vercel.app-এ, আর ইতিমধ্যেই WHYTRL Code-এর ভেতরে সহায়ক হিসেবে কাজ করছে।",
    },
  },
  {
    slug: "fidarar-business",
    name: "FIDARAR Business",
    glyph: "◎",
    en: {
      tagline: "Chat-first business communication that feels like everyday messaging",
      summary:
        "FIDARAR Business is a chat-first business communication platform under WHYTRL — business conversation with the ease of everyday messaging.",
      body: [
        "Businesses already talk to customers where messaging feels natural. FIDARAR Business is being built under WHYTRL as a chat-first business communication platform, designed around that familiar ease — so connecting and conversing with customers feels like the messaging people already know.",
        "We are not publishing pricing or a launch date yet. If chat-first customer communication is something your business needs, message us and we will share the current state of the platform and hear what you need from it.",
      ],
      status: "WHYTRL Project · In development",
      relation:
        "The communication arm of the family: customer conversation designed around the messaging ease people already know.",
    },
    bn: {
      tagline: "চ্যাট-ফার্স্ট বিজনেস যোগাযোগ — প্রতিদিনের মেসেজিংয়ের মতোই সহজ",
      summary:
        "FIDARAR Business হলো WHYTRL-এর অধীনে একটি চ্যাট-ফার্স্ট বিজনেস কমিউনিকেশন প্ল্যাটফর্ম — প্রতিদিনের মেসেজিংয়ের সহজ অভিজ্ঞতায় ব্যবসায়িক কথোপকথন।",
      body: [
        "ব্যবসাগুলো ইতিমধ্যেই সেখানে ক্রেতাদের সাথে কথা বলে, যেখানে মেসেজিং স্বাভাবিক মনে হয়। FIDARAR Business তৈরি হচ্ছে WHYTRL-এর অধীনে একটি চ্যাট-ফার্স্ট বিজনেস কমিউনিকেশন প্ল্যাটফর্ম হিসেবে, সেই পরিচিত সহজ অভিজ্ঞতা ঘিরে — যাতে ক্রেতাদের সাথে যুক্ত হওয়া ও কথা বলা পরিচিত মেসেজিংয়ের মতোই লাগে।",
        "আমরা এখনো দাম বা লঞ্চের তারিখ প্রকাশ করছি না। চ্যাট-ফার্স্ট ক্রেতা যোগাযোগ আপনার ব্যবসার দরকার হলে মেসেজ করুন — প্ল্যাটফর্মের বর্তমান অবস্থা জানাব এবং আপনার প্রয়োজন শুনব।",
      ],
      status: "WHYTRL প্রজেক্ট · তৈরি হচ্ছে",
      relation:
        "পরিবারের যোগাযোগ শাখা: মানুষের পরিচিত মেসেজিংয়ের সহজ অভিজ্ঞতা ঘিরে ডিজাইন করা ক্রেতা কথোপকথন।",
    },
  },
  {
    slug: "whytrl-code",
    name: "WHYTRL Code",
    glyph: "</>",
    externalUrl: "https://whytrl-code.vercel.app",
    en: {
      tagline: "Browser code editor with FIDARAR AI built in",
      summary:
        "WHYTRL Code is WHYTRL's code editor — a focused, browser-based workspace for writing, running and previewing code, built the WHYTRL way: ask why, build how.",
      body: [
        "WHYTRL Code brings a modern code editor to the browser: a file explorer for creating, renaming, uploading, downloading and deleting files and folders; tabbed editing with syntax highlighting, line numbers, a minimap, auto-indent, bracket auto-close, autocomplete and snippets; search and replace across every file; a command palette; themes and settings; an integrated terminal, Problems and Outline panels; version history; and auto-save, so your files stay in your workspace. It opens with a starter project so you can start writing immediately.",
        "FIDARAR AI, WHYTRL's AI product, is built into the editor as its assistant and works in Ask, Plan and Agent modes with @file and @codebase context, proposes multi-file edits you review as diffs and apply or reject file by file, and supports inline editing — in Bangla and English. Local source control lets you stage, commit, browse history and restore earlier states inside the workspace, and public GitHub repositories can be imported to work on. Source control here is honestly local: it is not a hosted Git service.",
        "A JavaScript debugger with breakpoints, stepping, watch expressions and variable inspection sits alongside a test runner, formatting, rename, go-to-definition, references, code folding and multi-cursor editing. JSON, CSV, image and Markdown files get rich views, and tasks, automations, a shortcuts editor, line comments and workspace sharing round out the workspace.",
        "WHYTRL Code also has a VS Code-style extension system. The Extensions view (Ctrl+Shift+X) offers search, categories, installed and enabled lists, and a details page for each extension with its README, publisher and permissions. The WHYTRL Extension Gallery includes 21 real, installable extensions — among them a FIDARAR AI Prompt Pack, Bangla snippets, TODO, JSON, Markdown and Git tools, themes and a Bangla interface — with no invented download counts or ratings, and no hosted marketplace yet. Extensions declare a package.json-style manifest with contribution points for commands, keybindings, themes, snippets, languages, views and settings, run in a sandboxed extension host with lazy activation and a permissions consent prompt, and can be installed from a .whyext file or URL, and VS Code .vsix packages can be imported — themes, snippets, languages, keybindings, commands and simple web-compatible code are converted with an honest compatibility report. You can also scaffold and package your own extension, with developer documentation included. Not every Marketplace extension can run here: extensions that need Node.js or desktop APIs are reported honestly as skipped, and imported code gets no network access.",
        "JavaScript runs right in the editor, with results in the Output panel, and HTML and Markdown preview live with their linked CSS and JavaScript. Python also runs in the browser (standard library); C++ files can be edited today and are downloaded to run on your own computer. We would rather state that plainly than promise what the editor does not do yet.",
        "WHYTRL Code is live on the web (v3.6.0) at whytrl-code.vercel.app — open it in your browser and start writing, no install needed. It is under active development; there is no desktop download or price to announce yet. Try it, and tell us what your why needs from a code editor.",
      ],
      status: "WHYTRL Product · Live · Web version v3.6.0",
      relation:
        "The builder's workspace of the family — where FIDARAR AI is put to work inside a real editor, in Bangla and English.",
    },
    bn: {
      tagline: "ব্রাউজার কোড এডিটর, ভেতরে FIDARAR AI",
      summary:
        "WHYTRL Code হলো WHYTRL-এর কোড এডিটর — ব্রাউজারেই কোড লেখা, চালানো ও প্রিভিউ দেখার মনোযোগী ওয়ার্কস্পেস, WHYTRL পদ্ধতিতে তৈরি: আগে কেন, তারপর কীভাবে।",
      body: [
        "WHYTRL Code আধুনিক কোড এডিটর ব্রাউজারে নিয়ে এসেছে: ফাইল ও ফোল্ডার তৈরি, rename, upload, download ও delete করার file explorer; syntax highlighting, line number, minimap, auto-indent, bracket auto-close, autocomplete ও snippets সহ tab-ভিত্তিক editing; সব ফাইলে search ও replace; command palette; theme ও settings; integrated terminal, Problems ও Outline panel; version history; আর auto-save — যাতে আপনার ফাইল workspace-এই থেকে যায়। শুরুতে একটি starter project থাকে, যাতে সাথে সাথেই লেখা শুরু করা যায়।",
        "WHYTRL-এর AI product FIDARAR AI এডিটরের assistant হিসেবে ভেতরেই আছে এবং Ask, Plan ও Agent mode-এ কাজ করে, @file ও @codebase context নিয়ে; একাধিক ফাইলের edit প্রস্তাব diff আকারে দেখে ফাইল অনুযায়ী apply বা reject করা যায়, inline edit-ও আছে — বাংলা ও English দুই ভাষাতেই। Local source control-এ workspace-এর ভেতরেই stage, commit, history দেখা ও আগের অবস্থা restore করা যায়, আর public GitHub repository import করে কাজ করা যায়। এই source control সৎভাবেই local: এটি hosted Git service নয়।",
        "Breakpoint, stepping, watch expression ও variable inspection সহ JavaScript debugger-এর পাশাপাশি আছে test runner, formatting, rename, go-to-definition, references, code folding ও multi-cursor editing। JSON, CSV, image ও Markdown ফাইলের rich view আছে; tasks, automations, shortcuts editor, line comment ও workspace sharing দিয়ে workspace পূর্ণ হয়।",
        "WHYTRL Code-এ VS Code-ধাঁচের extension system-ও আছে। Extensions view-তে (Ctrl+Shift+X) search, category, installed ও enabled তালিকা এবং প্রতিটি extension-এর README, publisher ও permission সহ details page পাওয়া যায়। WHYTRL Extension Gallery-তে আছে ২১টি সত্যিকারের ইনস্টল করা যায় এমন এক্সটেনশন — যার মধ্যে FIDARAR AI Prompt Pack, Bangla snippets, TODO, JSON, Markdown ও Git tools, theme এবং বাংলা interface রয়েছে — কোনো বানানো ডাউনলোড সংখ্যা বা রেটিং ছাড়া, আর হোস্ট করা মার্কেটপ্লেস এখনো নেই। Extension-গুলো package.json-ধাঁচের manifest-এ commands, keybindings, themes, snippets, languages, views ও settings-এর contribution point ঘোষণা করে, sandboxed extension host-এ lazy activation ও permission consent prompt সহ চলে, এবং .whyext ফাইল বা URL থেকে ইনস্টল করা যায়, আর VS Code-এর .vsix প্যাকেজও আমদানি করা যায় — থিম, স্নিপেট, ভাষা, কী-বাইন্ডিং, কমান্ড ও সহজ ওয়েব-উপযোগী কোড সৎ সামঞ্জস্য প্রতিবেদনসহ রূপান্তরিত হয়। নিজের extension scaffold করে package-ও করা যায়, developer documentation সহ। সব Marketplace এক্সটেনশন এখানে চলতে পারে না: যেগুলোর Node.js বা ডেস্কটপ API লাগে সেগুলো সৎভাবে বাদ বলে জানানো হয়, আর আমদানি করা কোড কোনো নেটওয়ার্ক পায় না।",
        "JavaScript এডিটরের ভেতরেই চলে, ফলাফল দেখা যায় আউটপুট প্যানেলে; HTML ও Markdown সংযুক্ত CSS ও JavaScript সহ লাইভ প্রিভিউ হয়। Python-ও ব্রাউজারে চলে (স্ট্যান্ডার্ড লাইব্রেরি); C++ ফাইল এখন সম্পাদনা করা যায়, চালাতে ডাউনলোড করে নিজের কম্পিউটারে নিতে হয়। এডিটর যা এখনো করে না, তা প্রতিশ্রুতি দেওয়ার চেয়ে সোজাসুজি বলাই ভালো।",
        "WHYTRL Code এখন ওয়েবে লাইভ (v3.6.0) — whytrl-code.vercel.app-এ ব্রাউজারেই খুলে লেখা শুরু করুন, ইনস্টল লাগবে না। এটি সক্রিয় উন্নয়নের অধীনে আছে; ডেস্কটপ ডাউনলোড বা দাম ঘোষণার মতো এখনো কিছু নেই। চেষ্টা করে দেখুন, আর কোড এডিটর থেকে আপনার কেন-এর কী দরকার তা আমাদের জানান।",
      ],
      status: "WHYTRL প্রোডাক্ট · লাইভ · ওয়েব সংস্করণ v3.6.0",
      relation:
        "পরিবারের নির্মাতার ওয়ার্কস্পেস — যেখানে FIDARAR AI বাস্তব এডিটরের ভেতরে কাজ করে, বাংলা ও English দুই ভাষাতেই।",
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
      tagline: "Our partner — team, services and projects, live on the web",
      summary:
        "URDHO is WHYTRL's partner. Shared expertise and team members across both brands — two brands, one direction, growing together.",
      body: [
        "The official URDHO website presents its team, services and projects, including a working Bangla/English text Encrypter you can use in the browser. WHYTRL and URDHO work side by side: shared expertise, two brands, one direction.",
        "WHYTRL is the technology and research company with the long-term ambition to serve people in every country; URDHO is the partner we build with. Visit the URDHO website to see its work directly.",
      ],
      status: "Partner · Live",
      relation:
        "Not a WHYTRL product but our partner: shared expertise and people across both brands — two brands, one direction.",
    },
    bn: {
      tagline: "আমাদের পার্টনার — টিম, সেবা ও প্রজেক্ট, ওয়েবে লাইভ",
      summary:
        "URDHO হলো WHYTRL-এর পার্টনার। দুটি ব্র্যান্ড জুড়ে ভাগ করা দক্ষতা ও টিম সদস্য — দুটি ব্র্যান্ড, একটি দিক, একসাথে বেড়ে ওঠা।",
      body: [
        "URDHO-র অফিসিয়াল ওয়েবসাইটে তাদের টিম, সেবা ও প্রজেক্ট তুলে ধরা হয়েছে, যার মধ্যে আছে ব্রাউজারেই ব্যবহার করা যায় এমন বাংলা/ইংরেজি টেক্সট Encrypter। WHYTRL ও URDHO পাশাপাশি কাজ করে: ভাগ করা দক্ষতা, দুটি ব্র্যান্ড, একটি দিক।",
        "WHYTRL হলো টেকনোলজি ও গবেষণা কোম্পানি, যার দীর্ঘমেয়াদি লক্ষ্য পৃথিবীর সব দেশের মানুষকে সেবা দেওয়া; URDHO সেই পার্টনার যার সাথে আমরা বানাই। তাদের কাজ সরাসরি দেখতে URDHO ওয়েবসাইটে যান।",
      ],
      status: "পার্টনার · লাইভ",
      relation:
        "WHYTRL প্রোডাক্ট নয়, আমাদের পার্টনার: দুটি ব্র্যান্ড জুড়ে ভাগ করা দক্ষতা ও মানুষ — দুটি ব্র্যান্ড, একটি দিক।",
    },
  },
];

export function productBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export type { Lang };

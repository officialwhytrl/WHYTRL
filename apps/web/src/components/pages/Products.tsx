"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { products, type Product } from "@/data/products";
import { CtaBand, PageShell } from "@/components/site/PageShell";
import { ShareButtons } from "@/components/widgets/ShareButtons";
import { SavedButton } from "@/components/widgets/SavedButton";
import type { EnquiryPrefill } from "@/components/site/ContactSection";

/** Contact-form enquiry type for each product's Ask button. */
const ENQUIRY_TYPE_BY_SLUG: Record<string, string> = {
  cyberlocked: "Cyberlocked — security platform enquiry",
  "fidarar-ai": "FIDARAR AI enquiry",
  "fidarar-business": "FIDARAR Business enquiry",
  "whytrl-code": "WHYTRL Code enquiry",
};

function ProductLogo({ product, large = false }: { product: Product; large?: boolean }) {
  if (product.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={product.logo} alt={product.logoAlt ?? `${product.name} logo`} width={512} height={512} loading={large ? "eager" : "lazy"} decoding="async" fetchPriority={large ? "high" : "auto"} />
    );
  }
  return (
    <span className="launcher-glyph" aria-hidden="true" style={large ? { fontSize: "6rem" } : undefined}>
      {product.glyph}
    </span>
  );
}

export function ProductsIndex() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[{ en: "Products", bn: "প্রোডাক্ট" }]}
      kickerEn="WHYTRL Products"
      kickerBn="WHYTRL প্রোডাক্ট"
      titleEn="One lab. A growing product family."
      titleBn="একটি ল্যাব। বাড়তে থাকা প্রোডাক্ট পরিবার।"
      leadEn="Every WHYTRL product starts with why and is built with the same research-first method — security, artificial intelligence, business communication and the WHYTRL Code editor under one roof, with our partner URDHO alongside."
      leadBn="প্রতিটি WHYTRL প্রোডাক্ট শুরু হয় কেন দিয়ে এবং তৈরি হয় একই গবেষণা-প্রথম পদ্ধতিতে — নিরাপত্তা, কৃত্রিম বুদ্ধিমত্তা, বিজনেস কমিউনিকেশন ও WHYTRL Code এডিটর এক ছাদের নিচে, পাশে আমাদের পার্টনার URDHO।"
    >
      <div className="launcher">
        {products.map((p) => (
          <Link key={p.slug} href={`/products/${p.slug}`} className="launcher-card">
            <span className="launcher-logo">
              <ProductLogo product={p} />
            </span>
            <span className="launcher-status">{t(lang, p.en.status, p.bn.status)}</span>
            <h2>{p.name}</h2>
            <p>
              <strong>{t(lang, p.en.tagline, p.bn.tagline)}</strong>
            </p>
            <p>{t(lang, p.en.relation, p.bn.relation)}</p>
            <span className="card-link" style={{ color: "var(--blue)", fontWeight: 800 }}>
              {t(lang, "Learn more →", "আরও জানুন →")}
            </span>
          </Link>
        ))}
      </div>

      <section className="page-section">
        <h2>{t(lang, "Why one roof?", "কেন এক ছাদের নিচে?")}</h2>
        <p>
          {t(
            lang,
            "These are not four unrelated bets. One lab researches each why, then engineers the how — so what we learn building security sharpens how we build intelligence, and FIDARAR AI already works inside WHYTRL Code as its assistant. Shared method, shared standards, one family — and URDHO as the partner we build alongside, not a product we claim as our own.",
            "এগুলো চারটি সম্পর্কহীন বাজি নয়। একটি ল্যাব প্রতিটি কেন গবেষণা করে, তারপর কীভাবে তৈরি করে — ফলে নিরাপত্তা বানাতে গিয়ে যা শিখি তা বুদ্ধিমত্তা বানানোকে তীক্ষ্ণ করে, আর FIDARAR AI ইতিমধ্যেই WHYTRL Code-এর ভেতরে সহায়ক হিসেবে কাজ করছে। ভাগ করা পদ্ধতি, ভাগ করা মান, একটি পরিবার — আর URDHO সেই পার্টনার যার পাশাপাশি আমরা বানাই, নিজেদের প্রোডাক্ট বলে দাবি করি না।",
          )}
        </p>
      </section>

      <section className="page-section">
        <h2>{t(lang, "How to read our status badges", "আমাদের স্ট্যাটাস ব্যাজ কীভাবে পড়বেন")}</h2>
        <p>
          {t(
            lang,
            "A badge tells you exactly where a product stands today. We do not publish prices, launch dates, user counts or feature lists we cannot yet demonstrate — when something changes, the badge and the product page change with it.",
            "ব্যাজ দেখলেই বুঝবেন প্রোডাক্টটি আজ ঠিক কোথায় আছে। যা এখনো দেখাতে পারি না, এমন দাম, লঞ্চের তারিখ, ব্যবহারকারীর সংখ্যা বা ফিচারের তালিকা আমরা প্রকাশ করি না — কিছু বদলালে ব্যাজ ও প্রোডাক্ট পেজও সাথে বদলায়।",
          )}
        </p>
        <div className="card-grid" style={{ marginTop: 24 }}>
          <article className="info-card">
            <p className="launcher-status">{t(lang, "In development", "তৈরি হচ্ছে")}</p>
            <h3>{t(lang, "Being built, not yet public", "তৈরি হচ্ছে, এখনো সবার জন্য নয়")}</h3>
            <p>
              {t(
                lang,
                "Cyberlocked and FIDARAR Business are WHYTRL projects under active work. Ask us and we will share where each one stands.",
                "Cyberlocked ও FIDARAR Business সক্রিয়ভাবে চলমান WHYTRL প্রজেক্ট। জিজ্ঞেস করলে প্রতিটি কোথায় আছে জানিয়ে দেব।",
              )}
            </p>
          </article>
          <article className="info-card">
            <p className="launcher-status">{t(lang, "Live on the web", "ওয়েবে লাইভ")}</p>
            <h3>{t(lang, "Real software, live today", "বাস্তব সফটওয়্যার, আজই লাইভ")}</h3>
            <p>
              {t(
                lang,
                "WHYTRL Code is a working browser editor at v3.6.0, live at whytrl-code.vercel.app, and FIDARAR AI is live at fidararai.vercel.app in a clearly labelled demo mode while live AI answers, accounts and payments are switched on step by step. Each product page states its limits as plainly as its features.",
                "WHYTRL Code v3.6.0-এ থাকা একটি কার্যকর ব্রাউজার এডিটর, লাইভ আছে whytrl-code.vercel.app-এ, আর FIDARAR AI লাইভ আছে fidararai.vercel.app-এ পরিষ্কারভাবে চিহ্নিত ডেমো মোডে — আসল AI উত্তর, অ্যাকাউন্ট ও পেমেন্ট ধাপে ধাপে চালু হচ্ছে। প্রতিটি প্রোডাক্ট পেজে ফিচারের মতোই সীমাবদ্ধতাও সোজাসুজি লেখা আছে।",
              )}
            </p>
          </article>
          <article className="info-card">
            <p className="launcher-status">{t(lang, "Partner · Live", "পার্টনার · লাইভ")}</p>
            <h3>{t(lang, "Live today, with our partner", "আজই লাইভ, আমাদের পার্টনারের সাথে")}</h3>
            <p>
              {t(
                lang,
                "URDHO's official website is live now — team, services and projects you can visit and judge directly.",
                "URDHO-র অফিসিয়াল ওয়েবসাইট এখনই লাইভ — টিম, সেবা ও প্রজেক্ট সরাসরি দেখে বিচার করতে পারবেন।",
              )}
            </p>
          </article>
        </div>
      </section>

      <CtaBand
        titleEn="Not sure which product fits your why?"
        titleBn="কোন প্রোডাক্ট আপনার কেন-এর জন্য ঠিক, বুঝতে পারছেন না?"
        bodyEn="Tell us the problem. We will point you to the right product — or research and prototype something new with you."
        bodyBn="সমস্যাটা জানান। সঠিক প্রোডাক্টের দিকে নির্দেশ দেব — অথবা আপনার সাথে নতুন কিছু গবেষণা ও প্রোটোটাইপ করব।"
      />
    </PageShell>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const { lang } = useLang();
  const router = useRouter();
  const ask = () => {
    try {
      window.sessionStorage.setItem(
        "whytrl-enquiry-prefill",
        JSON.stringify({
          type: ENQUIRY_TYPE_BY_SLUG[product.slug] ?? "Something else",
          message:
            lang === "bn"
              ? `${product.name} সম্পর্কে জানতে চাই।`
              : `I would like to know about ${product.name}.`,
          nonce: Date.now(),
        } satisfies EnquiryPrefill),
      );
    } catch {
      // storage unavailable — contact page still works without prefill
    }
    router.push("/contact");
  };
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.en.summary,
    url: `${base}/products/${product.slug}`,
    ...(product.logo ? { image: `${base}${product.logo}` } : {}),
    brand: { "@type": "Organization", name: "WHYTRL" },
  };
  const copy = lang === "bn" ? product.bn : product.en;
  const others = products.filter((p) => p.slug !== product.slug);
  return (
    <PageShell
      trail={[
        { href: "/products", en: "Products", bn: "প্রোডাক্ট" },
        { en: product.name, bn: product.name },
      ]}
      kickerEn={copy.status}
      kickerBn={copy.status}
      titleEn={product.name}
      titleBn={product.name}
      leadEn={product.en.summary}
      leadBn={product.bn.summary}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="product-hero">
        <div className="prose">
          {copy.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <p>
            <strong>{t(lang, "Where it fits: ", "পরিবারে এর জায়গা: ")}</strong>
            {copy.relation}{" "}
            <Link href="/products" style={{ color: "var(--blue)", fontWeight: 800 }}>
              {t(lang, "See the whole family →", "পুরো পরিবার দেখুন →")}
            </Link>
          </p>
          <div className="product-actions">
            <button type="button" className="btn primary" onClick={ask}>
              {t(lang, `Ask about ${product.name}`, `${product.name} সম্পর্কে জিজ্ঞেস করুন`)} →
            </button>
            {product.externalUrl && (
              <a className="btn" href={product.externalUrl} target="_blank" rel="noopener">
                {product.slug === "whytrl-code" ? t(lang, "Open WHYTRL Code ↗", "WHYTRL Code খুলুন ↗") : product.slug === "fidarar-ai" ? t(lang, "Open FIDARAR AI ↗", "FIDARAR AI খুলুন ↗") : t(lang, "Visit the URDHO website ↗", "URDHO ওয়েবসাইট দেখুন ↗")}
              </a>
            )}
            <a className="btn wa" href="mailto:officialwhytrl@gmail.com">
              {t(lang, "Email us", "ইমেইল করুন")}
            </a>
            <SavedButton
              item={{
                kind: "product",
                id: product.slug,
                title: product.name,
                href: `/products/${product.slug}`,
              }}
            />
          </div>
          <ShareButtons title={`${product.name} — WHYTRL`} />
        </div>
        <div className="product-logo-plate">
          <ProductLogo product={product} large />
        </div>
      </div>

      <section className="page-section product-trust" aria-label={t(lang, "Status and fit", "অবস্থা ও পরিবারে জায়গা")}>
        <div className="card-grid">
          <article className="info-card">
            <p className="launcher-status">{t(lang, "Honest status", "সৎ অবস্থা")}</p>
            <h2>{copy.status}</h2>
            <p>{t(lang,
              "This badge is the whole claim. If it is not live, we do not publish a price, launch date or feature list we cannot yet demonstrate.",
              "এই ব্যাজই পুরো দাবি। লাইভ না হলে, যা এখনো দেখাতে পারি না এমন দাম, লঞ্চের তারিখ বা ফিচারের তালিকা আমরা প্রকাশ করি না।")}</p>
          </article>
          <article className="info-card">
            <p className="launcher-status">{t(lang, "In the family", "পরিবারে")}</p>
            <h2>{t(lang, "Why it exists", "কেন এটি আছে")}</h2>
            <p>{copy.relation}</p>
          </article>
          <article className="info-card">
            <p className="launcher-status">{t(lang, "Next step", "পরের ধাপ")}</p>
            <h2>{product.externalUrl ? t(lang, "See it live", "লাইভ দেখুন") : t(lang, "Ask us directly", "সরাসরি জিজ্ঞেস করুন")}</h2>
            <p>{product.slug === "whytrl-code"
              ? t(lang, "WHYTRL Code v3.6.0 is live in your browser at whytrl-code.vercel.app — JavaScript and Python (standard library) run in the browser, with FIDARAR AI in Ask, Plan and Agent modes. No install needed.",
                      "WHYTRL Code v3.6.0 ব্রাউজারেই লাইভ আছে whytrl-code.vercel.app-এ — JavaScript ও Python (স্ট্যান্ডার্ড লাইব্রেরি) ব্রাউজারে চলে, FIDARAR AI আছে জিজ্ঞাসা, পরিকল্পনা ও এজেন্ট মোডে। ইনস্টল লাগবে না।")
              : product.slug === "fidarar-ai"
                ? t(lang, "FIDARAR AI is live at fidararai.vercel.app — try the chat in English and Bangla. It runs in a clearly labelled demo mode for now, while live AI answers, accounts and payments are switched on step by step.",
                        "FIDARAR AI লাইভ আছে fidararai.vercel.app-এ — ইংরেজি ও বাংলায় চ্যাট চেষ্টা করুন। আপাতত এটি পরিষ্কারভাবে চিহ্নিত ডেমো মোডে চলছে, আর আসল AI উত্তর, অ্যাকাউন্ট ও পেমেন্ট ধাপে ধাপে চালু হচ্ছে।")
                : product.externalUrl
                ? t(lang, "Visit the live site and judge the work directly — then talk to us about yours.",
                        "লাইভ সাইট দেখে কাজ সরাসরি বিচার করুন — তারপর আপনার কাজ নিয়ে কথা বলুন।")
                : t(lang, "Tell us your why and we will share where this product stands today — plainly, with no invented dates.",
                        "আপনার কেন জানান, এই প্রোডাক্ট আজ কোথায় আছে সোজাসুজি জানিয়ে দেব — বানানো তারিখ ছাড়া।")}</p>
            {product.externalUrl && (
              <a className="card-link" href={product.externalUrl} target="_blank" rel="noopener"
                 aria-label={product.slug === "whytrl-code" ? t(lang, "Open WHYTRL Code (opens in a new tab)", "WHYTRL Code খুলুন (নতুন ট্যাবে খুলবে)") : product.slug === "fidarar-ai" ? t(lang, "Open FIDARAR AI (opens in a new tab)", "FIDARAR AI খুলুন (নতুন ট্যাবে খুলবে)") : t(lang, "Visit the URDHO website (opens in a new tab)", "URDHO ওয়েবসাইট দেখুন (নতুন ট্যাবে খুলবে)")}>
                {product.slug === "whytrl-code" ? t(lang, "Open WHYTRL Code ↗", "WHYTRL Code খুলুন ↗") : product.slug === "fidarar-ai" ? t(lang, "Open FIDARAR AI ↗", "FIDARAR AI খুলুন ↗") : t(lang, "Visit the URDHO website ↗", "URDHO ওয়েবসাইট দেখুন ↗")}
              </a>
            )}
          </article>
        </div>
      </section>

      <section className="page-section other-products">
        <h2>{t(lang, "One family — more from WHYTRL", "একটি পরিবার — WHYTRL থেকে আরও")}</h2>
        <div className="launcher">
          {others.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="launcher-card">
              <span className="launcher-logo">
                <ProductLogo product={p} />
              </span>
              <span className="launcher-status">{t(lang, p.en.status, p.bn.status)}</span>
              <h3>{p.name}</h3>
              <p>
                <strong>{t(lang, p.en.tagline, p.bn.tagline)}</strong>
              </p>
              <span className="card-link" style={{ color: "var(--blue)", fontWeight: 800 }}>
                {t(lang, "Learn more →", "আরও জানুন →")}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

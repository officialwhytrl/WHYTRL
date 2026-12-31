"use client";

import Link from "next/link";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { products, type Product } from "@/data/products";
import { CtaBand, PageShell } from "@/components/site/PageShell";
import { ShareButtons } from "@/components/widgets/ShareButtons";
import { SavedButton } from "@/components/widgets/SavedButton";

function ProductLogo({ product, large = false }: { product: Product; large?: boolean }) {
  if (product.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={product.logo} alt={product.logoAlt ?? `${product.name} logo`} />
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
      leadEn="Every WHYTRL product starts with কেন. Explore the family — security, artificial intelligence, business communication, the WHYTRL Code editor, and our partner URDHO."
      leadBn="প্রতিটি WHYTRL প্রোডাক্ট শুরু হয় কেন দিয়ে। পরিবারটি দেখুন — নিরাপত্তা, কৃত্রিম বুদ্ধিমত্তা, বিজনেস কমিউনিকেশন, WHYTRL Code এডিটর, আর আমাদের পার্টনার URDHO।"
    >
      <div className="launcher">
        {products.map((p) => (
          <Link key={p.slug} href={`/products/${p.slug}`} className="launcher-card">
            <span className="launcher-logo">
              <ProductLogo product={p} />
            </span>
            <span className="launcher-status">{t(lang, p.en.status, p.bn.status)}</span>
            <h2>{p.name}</h2>
            <p>{t(lang, p.en.tagline, p.bn.tagline)}</p>
            <span className="card-link" style={{ color: "var(--blue)", fontWeight: 800 }}>
              {t(lang, "Learn more →", "আরও জানুন →")}
            </span>
          </Link>
        ))}
      </div>
      <CtaBand
        titleEn="Not sure which product fits your কেন?"
        titleBn="কোন প্রোডাক্ট আপনার কেন-এর জন্য ঠিক, বুঝতে পারছেন না?"
        bodyEn="Tell us the problem. We will point you to the right product — or research and prototype something new with you."
        bodyBn="সমস্যাটা জানান। সঠিক প্রোডাক্টের দিকে নির্দেশ দেব — অথবা আপনার সাথে নতুন কিছু গবেষণা ও প্রোটোটাইপ করব।"
      />
    </PageShell>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const { lang } = useLang();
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
          <div className="product-actions">
            <Link className="btn primary" href="/contact">
              {t(lang, `Ask about ${product.name}`, `${product.name} সম্পর্কে জিজ্ঞেস করুন`)} →
            </Link>
            {product.externalUrl && (
              <a className="btn" href={product.externalUrl} target="_blank" rel="noopener">
                {t(lang, "Visit the URDHO website ↗", "URDHO ওয়েবসাইট দেখুন ↗")}
              </a>
            )}
            <a
              className="btn wa"
              href="mailto:officialwhytrl@gmail.com"
              target="_blank"
              rel="noopener"
            >
              Email · officialwhytrl@gmail.com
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

      <section className="page-section other-products">
        <h2>{t(lang, "More from WHYTRL", "WHYTRL থেকে আরও")}</h2>
        <div className="launcher">
          {others.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="launcher-card">
              <span className="launcher-logo">
                <ProductLogo product={p} />
              </span>
              <h3>{p.name}</h3>
              <p>{t(lang, p.en.tagline, p.bn.tagline)}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

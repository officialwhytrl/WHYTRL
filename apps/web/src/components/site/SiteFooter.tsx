"use client";

import Image from "next/image";
import Link from "next/link";
import { t, type Lang } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { products } from "@/data/products";
import { NewsletterForm } from "@/components/widgets/NewsletterForm";
import { InstallAppButton } from "@/components/widgets/InstallApp";
import { prefersReducedMotion } from "@/components/widgets/ScrollReveal";

interface FootCol {
  en: string;
  bn: string;
  links: { href: string; en: string; bn: string; external?: boolean }[];
}

/** Multi-column sitemap footer (Microsoft pattern): Products, Company,
 *  Resources, Support and Legal, plus contacts and language note. */
export function SiteFooter({ lang: langProp }: { lang?: Lang } = {}) {
  const ctx = useLang();
  const lang = langProp ?? ctx.lang;

  const cols: FootCol[] = [
    {
      en: "Products",
      bn: "প্রোডাক্ট",
      links: [
        ...products.map((p) => ({
          href: `/products/${p.slug}`,
          en: p.name,
          bn: p.name,
        })),
        { href: "/products", en: "All products", bn: "সব প্রোডাক্ট" },
      ],
    },
    {
      en: "Company",
      bn: "কোম্পানি",
      links: [
        { href: "/company", en: "About WHYTRL", bn: "WHYTRL সম্পর্কে" },
        { href: "/company/team", en: "Team", bn: "টিম" },
        { href: "/company/careers", en: "Careers", bn: "ক্যারিয়ার" },
        { href: "/partners", en: "Partners", bn: "পার্টনার" },
        { href: "/company/newsroom", en: "Newsroom", bn: "নিউজরুম" },
        { href: "/insights", en: "Insights", bn: "ইনসাইটস" },
        { href: "/company/press", en: "Press & brand kit", bn: "প্রেস ও ব্র্যান্ড কিট" },
        { href: "/changelog", en: "Changelog", bn: "পরিবর্তনের তালিকা" },
      ],
    },
    {
      en: "Resources",
      bn: "রিসোর্স",
      links: [
        { href: "/services", en: "Services", bn: "সেবা" },
        { href: "/courses", en: "Our Courses", bn: "আমাদের কোর্সসমূহ" },
        { href: "/quote", en: "Quote estimator", bn: "কোট এস্টিমেটর" },
        { href: "/developers", en: "Developers", bn: "ডেভেলপার" },
        { href: "/security", en: "Security", bn: "নিরাপত্তা" },
        { href: "/search", en: "Search", bn: "খুঁজুন" },
        { href: "/saved", en: "Saved", bn: "সেভ করা" },
        { href: "/sitemap", en: "Sitemap", bn: "সাইটম্যাপ" },
      ],
    },
    {
      en: "Support",
      bn: "সাপোর্ট",
      links: [
        { href: "/support", en: "Support & FAQ", bn: "সাপোর্ট ও সাধারণ প্রশ্ন" },
        { href: "/help", en: "Help center", bn: "হেল্প সেন্টার" },
        { href: "/support/tickets", en: "Support tickets", bn: "সাপোর্ট টিকিট" },
        { href: "/book", en: "Book a consultation", bn: "পরামর্শের অনুরোধ" },
        { href: "/contact", en: "Contact", bn: "যোগাযোগ" },
        { href: "/login", en: "Sign in", bn: "সাইন ইন" },
        { href: "/account", en: "My account", bn: "আমার অ্যাকাউন্ট" },
        { href: "/status", en: "Status", bn: "স্ট্যাটাস" },
        {
          href: "https://urdho-official-team-website-portfol.vercel.app/",
          en: "URDHO ↗",
          bn: "URDHO ↗",
          external: true,
        },
      ],
    },
    {
      en: "Legal",
      bn: "আইনি",
      links: [
        { href: "/privacy", en: "Privacy Policy", bn: "গোপনীয়তা নীতি" },
        { href: "/terms", en: "Terms of Use", bn: "ব্যবহারের শর্ত" },
        { href: "/accessibility", en: "Accessibility", bn: "অ্যাক্সেসিবিলিটি" },
      ],
    },
  ];

  return (
    <footer>
      <div className="wrap">
        <div className="foot-top foot-sitemap">
          <div className="foot-brand">
            <Image
              src="/assets/brand/whytrl-logo.jpg"
              alt="WHYTRL logo — interlocking blue and silver W"
              width={601}
              height={480}
              sizes="88px"
            />
            <div>
              <span className="fname">WHYTRL</span>
              <small>
                {t(lang, "Why Technology And Research Labs", "হোয়াই টেকনোলজি অ্যান্ড রিসার্চ ল্যাবস")}
              </small>
              <small>{t(lang, "Dhaka, Bangladesh", "ঢাকা, বাংলাদেশ")}</small>
              <small className="foot-contact">
                <a href="mailto:officialwhytrl@gmail.com">{t(lang, "Email us ↗", "ইমেইল করুন ↗")}</a>
              </small>
              <small className="foot-contact">
                <InstallAppButton variant="footer" />
              </small>
            </div>
          </div>
          {cols.map((col) => (
            <nav key={col.en} aria-label={t(lang, col.en, col.bn)}>
              <h2 className="foot-title">{t(lang, col.en, col.bn)}</h2>
              <div className="foot-links">
                {col.links.map((link) =>
                  link.external ? (
                    <a key={link.href + link.en} href={link.href} target="_blank" rel="noopener">
                      {t(lang, link.en, link.bn)}
                    </a>
                  ) : (
                    <Link key={link.href + link.en} href={link.href}>
                      {t(lang, link.en, link.bn)}
                    </Link>
                  ),
                )}
              </div>
            </nav>
          ))}
        </div>
        <div className="foot-newsletter">
          <NewsletterForm source="footer" />
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} WHYTRL</span>
          <span className="motto">{t(lang, "Ask why. Learn how. Build.", "কেন জিজ্ঞেস করো। কীভাবে শেখো। বানাও।")}</span>
          <span>
            {t(lang, "This site is available in English and Bangla.", "এই সাইট ইংরেজি ও বাংলায় পাওয়া যায়।")}
          </span>
          <a
            href="#main-content"
            onClick={(e) => {
              // Real top of the page (the announcement/header above
              // #main-content included), not just the main landmark.
              e.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? "auto" : "smooth",
              });
              document
                .querySelector<HTMLElement>(".brand")
                ?.focus({ preventScroll: true });
            }}
          >
            {t(lang, "Back to top ↑", "উপরে ফিরুন ↑")}
          </a>
        </div>
      </div>
    </footer>
  );
}

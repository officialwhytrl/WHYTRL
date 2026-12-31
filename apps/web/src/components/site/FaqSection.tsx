"use client";

import { useState } from "react";
import { faqs } from "@/data/faqs";
import { t, type Lang } from "@/lib/i18n";

export function FaqSection({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="sec" id="faq" data-reveal>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="entry">
              <span className="no">08</span>
              <span>{t(lang, "Questions, answered", "প্রশ্নের উত্তর")}</span>
            </div>
            <h2 className="title">
              {t(lang, "Before you ask", "জিজ্ঞেস করার আগে")}{" "}
              <span className="hl">{t(lang, "why?", "কেন?")}</span>
            </h2>
          </div>
          <p className="sub">
            {t(
              lang,
              "The questions clients ask before starting a project with WHYTRL — answered straight.",
              "WHYTRL-এর সাথে প্রজেক্ট শুরু করার আগে ক্লায়েন্টরা যে প্রশ্ন করেন — সোজাসাপ্টা উত্তর।",
            )}
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, i) => {
            const isOpen = i === open;
            return (
              <article key={faq.en.q} className={`faq${isOpen ? " open" : ""}`}>
                <button
                  type="button"
                  className="faq-head"
                  id={`faq-button-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{faq[lang].q}</span>
                  <span className="plus" aria-hidden="true">+</span>
                </button>
                <div
                  className="faq-body"
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  hidden={!isOpen}
                >
                  {faq[lang].a}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

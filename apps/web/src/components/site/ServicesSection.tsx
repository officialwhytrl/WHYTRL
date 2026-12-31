"use client";

import { useState } from "react";
import { services } from "@/data/services";
import { t, type Lang } from "@/lib/i18n";

export function ServicesSection({
  lang,
  onStart,
}: {
  lang: Lang;
  onStart: (briefType: string, message: string) => void;
}) {
  const [open, setOpen] = useState(0);

  return (
    <section className="sec" id="services" data-reveal>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="entry">
              <span className="no">05</span>
              <span>{t(lang, "Services", "সেবা")}</span>
            </div>
            <h2 className="title">
              {t(lang, "What we can", "আমরা যা বানাতে পারি")}{" "}
              <span className="hl">{t(lang, "build for you.", "আপনার জন্য।")}</span>
            </h2>
          </div>
          <p className="sub">
            {t(
              lang,
              "Eight services across web, software, design, marketing and research. Open one to see what is included — then start it directly from there.",
              "ওয়েব, সফটওয়্যার, ডিজাইন, মার্কেটিং ও গবেষণা জুড়ে আটটি সেবা। একটি খুলে দেখুন কী কী আছে — তারপর সেখান থেকেই সরাসরি শুরু করুন।",
            )}
          </p>
        </div>

        <div className="svc-list">
          {services.map((service, i) => {
            const isOpen = i === open;
            const copy = service[lang];
            return (
              <article key={service.brief} className={`svc${isOpen ? " open" : ""}`}>
                <button
                  type="button"
                  className="svc-head"
                  aria-expanded={isOpen}
                  aria-controls={`svc-details-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="s-no">0{i + 1}</span>
                  <span>
                    <h3>{copy.t}</h3>
                    <span className="s-x">{copy.x}</span>
                  </span>
                  <span className="plus">+</span>
                </button>
                <div className="svc-body" id={`svc-details-${i}`}>
                  <p>{copy.m}</p>
                  <button
                    type="button"
                    className="btn blue small"
                    onClick={() =>
                      onStart(
                        service.brief,
                        lang === "bn"
                          ? `আমি ${copy.t} দিয়ে শুরু করতে চাই।`
                          : `I would like to start with ${copy.t}.`,
                      )
                    }
                  >
                    {t(lang, "Start with this", "এটি দিয়ে শুরু করুন")} →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

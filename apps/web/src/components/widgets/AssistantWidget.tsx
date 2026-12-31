"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { answerQuestion, SUGGESTED_QUESTIONS, type AssistantAnswer } from "@/lib/assistant";

interface Message {
  from: "user" | "assistant";
  text: string;
  links?: AssistantAnswer["links"];
}

/**
 * WHYTRL site assistant: answers from real site data only (see
 * lib/assistant.ts), labelled honestly, routes unknown questions to
 * WhatsApp/email. A real AI provider can be plugged in later via env.
 */
export function AssistantWidget() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  const ask = (question: string) => {
    const q = question.trim();
    if (!q) return;
    const answer = answerQuestion(q, lang);
    setMessages((m) => [
      ...m,
      { from: "user", text: q },
      { from: "assistant", text: answer.text, links: answer.links },
    ]);
    setInput("");
  };

  return (
    <div className="assistant">
      {open && (
        <section
          className="assistant-panel"
          aria-label={t(lang, "WHYTRL site assistant", "WHYTRL সাইট সহকারী")}
        >
          <div className="assistant-head">
            <div>
              <strong>{t(lang, "WHYTRL Assistant", "WHYTRL সহকারী")}</strong>
              <small>
                {t(
                  lang,
                  "Answers from WHYTRL site information only — not a general AI.",
                  "শুধু WHYTRL সাইটের তথ্য থেকে উত্তর দেয় — সাধারণ AI নয়।",
                )}
              </small>
            </div>
            <button type="button" aria-label={t(lang, "Close assistant", "সহকারী বন্ধ করুন")} onClick={() => setOpen(false)}>
              ✕
            </button>
          </div>
          <div className="assistant-messages" ref={listRef}>
            {messages.length === 0 && (
              <p className="assistant-hello">
                {t(
                  lang,
                  "Hello! Ask me about WHYTRL products, services, courses, login or contact.",
                  "হ্যালো! WHYTRL-এর প্রোডাক্ট, সেবা, কোর্স, লগইন বা যোগাযোগ নিয়ে জিজ্ঞেস করুন।",
                )}
              </p>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`assistant-msg ${m.from}`}>
                <p>{m.text}</p>
                {m.links && m.links.length > 0 && (
                  <p className="assistant-links">
                    {m.links.map((l) =>
                      l.href.startsWith("http") ? (
                        <a key={l.href + l.label} href={l.href} target="_blank" rel="noopener">
                          {l.label} ↗
                        </a>
                      ) : (
                        <Link key={l.href + l.label} href={l.href} onClick={() => setOpen(false)}>
                          {l.label} →
                        </Link>
                      ),
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>
          <div className="assistant-suggestions">
            {SUGGESTED_QUESTIONS.map((s) => (
              <button key={s.en} type="button" onClick={() => ask(t(lang, s.en, s.bn))}>
                {t(lang, s.en, s.bn)}
              </button>
            ))}
          </div>
          <form
            className="assistant-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t(lang, "Ask about WHYTRL…", "WHYTRL নিয়ে জিজ্ঞেস করুন…")}
              aria-label={t(lang, "Ask the WHYTRL assistant", "WHYTRL সহকারীকে জিজ্ঞেস করুন")}
            />
            <button type="submit">{t(lang, "Ask", "জিজ্ঞেস")}</button>
          </form>
        </section>
      )}
      <button
        type="button"
        className="assistant-fab"
        aria-expanded={open}
        aria-label={t(lang, "Open WHYTRL assistant", "WHYTRL সহকারী খুলুন")}
        onClick={() => setOpen((o) => !o)}
      >
        ?
      </button>
    </div>
  );
}

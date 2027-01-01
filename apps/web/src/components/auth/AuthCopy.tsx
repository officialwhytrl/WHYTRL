"use client";

import Link from "next/link";
import { useLang } from "@/lib/language";
import { t } from "@/lib/i18n";

/** Bilingual copy for the public auth surfaces (login / access denied). */
export function LoginHeading() {
  const { lang } = useLang();
  return (
    <>
      <h1>{t(lang, "Welcome back", "আবার স্বাগতম")}</h1>
      <p>
        {t(
          lang,
          "Sign in with your Google or Microsoft account. WHYTRL never sees or stores your password.",
          "আপনার Google বা Microsoft অ্যাকাউন্ট দিয়ে সাইন ইন করুন। WHYTRL আপনার পাসওয়ার্ড কখনো দেখে না বা সংরক্ষণ করে না।",
        )}
      </p>
    </>
  );
}

export function LoginError() {
  const { lang } = useLang();
  return (
    <div className="auth-error" role="alert">
      {t(lang, "Sign-in could not be completed. Please try again, or ", "সাইন ইন সম্পন্ন করা যায়নি। আবার চেষ্টা করুন, অথবা ")}
      <a href="mailto:officialwhytrl@gmail.com">{t(lang, "email us", "ইমেইল করুন")}</a>
      {t(lang, ".", "।")}
    </div>
  );
}

export function LoginNotConfigured() {
  const { lang } = useLang();
  return (
    <div className="auth-setup">
      {t(
        lang,
        "Sign-in is not switched on yet. Please use the contact page and we will help you directly.",
        "সাইন ইন এখনো চালু হয়নি। যোগাযোগ পেজ ব্যবহার করুন, আমরা সরাসরি সাহায্য করব।",
      )}
    </div>
  );
}

export function BackHomeLink() {
  const { lang } = useLang();
  return (
    <p className="auth-note">
      <Link href="/">{t(lang, "← Back to WHYTRL home", "← WHYTRL হোমে ফিরে যান")}</Link>
    </p>
  );
}

export function UnauthorizedCopy() {
  const { lang } = useLang();
  return (
    <>
      <h1>{t(lang, "Access denied", "প্রবেশাধিকার নেই")}</h1>
      <p>
        {t(
          lang,
          "Your account does not have permission to open the WHYTRL admin panel. If you believe this is a mistake, ",
          "আপনার অ্যাকাউন্টের WHYTRL অ্যাডমিন প্যানেল খোলার অনুমতি নেই। এটি ভুল মনে হলে ",
        )}
        <a href="mailto:officialwhytrl@gmail.com">{t(lang, "email us", "ইমেইল করুন")}</a>
        {t(lang, ".", "।")}
      </p>
    </>
  );
}

"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { TurnstileWidget } from "./TurnstileWidget";
import { useLang } from "@/lib/language";
import { t } from "@/lib/i18n";

/**
 * Login panel: human verification first, then Google/Microsoft OAuth.
 * The Turnstile token is exchanged for a signed login-gate cookie;
 * without it the server rejects the Auth.js sign-in POST.
 */
export function LoginPanel({
  providers,
  turnstileSiteKey,
  callbackUrl,
}: {
  providers: { id: string; name: string }[];
  turnstileSiteKey: string | undefined;
  callbackUrl: string;
}) {
  const { lang } = useLang();
  const [token, setToken] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);

  const needsTurnstile = Boolean(turnstileSiteKey);
  const ready = !needsTurnstile || Boolean(token);

  async function startSignIn(providerId: string) {
    setError(null);
    setBusy(providerId);
    try {
      if (needsTurnstile) {
        const res = await fetch("/api/security/login-gate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ turnstileToken: token }),
        });
        if (!res.ok) {
          await res.json().catch(() => ({}));
          throw new Error(
            t(lang, "Human verification failed. Please try again.", "মানুষ যাচাই ব্যর্থ হয়েছে। আবার চেষ্টা করুন।"),
          );
        }
      }
      await signIn(providerId, { callbackUrl });
    } catch {
      setError(
        t(lang, "Sign-in failed. Please try again.", "সাইন ইন ব্যর্থ হয়েছে। আবার চেষ্টা করুন।"),
      );
      setBusy(null);
      setToken(null);
      setResetKey((n) => n + 1);
    }
  }

  return (
    <div>
      {error ? (
        <div className="auth-error" role="alert">
          {error}
        </div>
      ) : null}

      <TurnstileWidget
        siteKey={turnstileSiteKey}
        onToken={setToken}
        resetKey={resetKey}
      />

      <div className="auth-providers">
        {providers.map((provider) => (
          <button
            key={provider.id}
            type="button"
            className="auth-provider"
            disabled={!ready || busy !== null}
            onClick={() => startSignIn(provider.id)}
          >
            {provider.id === "google" ? <GoogleMark /> : <MicrosoftMark />}
            {busy === provider.id
              ? t(lang, "Redirecting…", "নিয়ে যাওয়া হচ্ছে…")
              : t(lang, `Continue with ${provider.name}`, `${provider.name} দিয়ে চালিয়ে যান`)}
          </button>
        ))}
      </div>

      {needsTurnstile && !token ? (
        <p className="auth-note">
          {t(lang, "Complete the human verification above to enable sign-in. This keeps robots and bots away from WHYTRL accounts.", "সাইন ইন চালু করতে উপরের মানুষ যাচাই সম্পন্ন করুন। এতে রোবট ও বট WHYTRL অ্যাকাউন্ট থেকে দূরে থাকে।")}
        </p>
      ) : null}
    </div>
  );
}

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z" />
    </svg>
  );
}

function MicrosoftMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 23 23" aria-hidden="true">
      <rect x="1" y="1" width="10" height="10" fill="#f25022" />
      <rect x="12" y="1" width="10" height="10" fill="#7fba00" />
      <rect x="1" y="12" width="10" height="10" fill="#00a4ef" />
      <rect x="12" y="12" width="10" height="10" fill="#ffb900" />
    </svg>
  );
}

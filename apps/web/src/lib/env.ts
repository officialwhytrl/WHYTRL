/**
 * Central environment access.
 *
 * The app must build and boot for local development without real secrets,
 * so missing values degrade gracefully (features report "not configured")
 * instead of crashing. In production, missing required values fail closed:
 * login providers are not offered, Turnstile verification rejects, and
 * database-backed routes return 503. See docs/DEPLOYMENT.md.
 */

export const isProduction = process.env.NODE_ENV === "production";
const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

function clean(value: string | undefined): string | undefined {
  const v = value?.trim();
  return v ? v : undefined;
}

export const env = {
  databaseUrl: clean(process.env.DATABASE_URL),
  authSecret: clean(process.env.AUTH_SECRET),
  authUrl: clean(process.env.AUTH_URL),
  googleId: clean(process.env.AUTH_GOOGLE_ID),
  googleSecret: clean(process.env.AUTH_GOOGLE_SECRET),
  microsoftId: clean(process.env.AUTH_MICROSOFT_ENTRA_ID_ID),
  microsoftSecret: clean(process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET),
  microsoftIssuer:
    clean(process.env.AUTH_MICROSOFT_ENTRA_ID_ISSUER) ??
    "https://login.microsoftonline.com/common/v2.0",
  turnstileSiteKey: clean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY),
  turnstileSecretKey: clean(process.env.TURNSTILE_SECRET_KEY),
  adminEmails: (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean),
  siteUrl: clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000",
  /** Bearer secret for /api/cron/* (webhook delivery retries). Unset = cron fails closed. */
  cronSecret: clean(process.env.CRON_SECRET),
};

export const features = {
  database: Boolean(env.databaseUrl),
  googleAuth: Boolean(env.googleId && env.googleSecret),
  microsoftAuth: Boolean(env.microsoftId && env.microsoftSecret),
  turnstile: Boolean(env.turnstileSiteKey && env.turnstileSecretKey),
  cron: Boolean(env.cronSecret),
};

/**
 * Secret used by Auth.js and the login-gate cookie signer.
 * A clearly-labelled fallback exists only so `next build` and local dev
 * work before AUTH_SECRET is set; production runtime requires the real one.
 */
export function authSecret(): string {
  if (env.authSecret) return env.authSecret;
  if (isProduction && !isBuildPhase) {
    throw new Error(
      "AUTH_SECRET is required in production. Generate one with `npx auth secret` " +
        "and set it in your Vercel/Render environment variables.",
    );
  }
  return "whytrl-local-development-only-secret-do-not-use-in-production";
}

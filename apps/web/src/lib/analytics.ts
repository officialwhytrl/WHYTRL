/**
 * Analytics-ready, privacy-first.
 *
 * No tracking script is loaded today, and the cookie notice truthfully
 * says there are no tracking cookies. When the owner chooses a
 * cookieless provider (e.g. Vercel Analytics / Speed Insights or a
 * self-hosted Umami), set NEXT_PUBLIC_ANALYTICS_ID in the hosting
 * environment and wire the provider here — plus add its origin to the
 * CSP in next.config.ts and update the privacy page in the same change.
 * Until then this module intentionally does nothing.
 */
export const analyticsId = process.env.NEXT_PUBLIC_ANALYTICS_ID ?? null;
export const analyticsEnabled = Boolean(analyticsId);

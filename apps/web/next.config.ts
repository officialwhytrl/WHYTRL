import type { NextConfig } from "next";

/**
 * Security headers are applied to every response. The CSP allows:
 * - Self-hosted fonts via next/font (no font CDN)
 * - Cloudflare Turnstile (script + iframe)
 * - https: frames for the in-page course PDF viewer (external publisher
 *   PDFs); scripts/objects stay locked down, and publishers may still
 *   block embedding themselves (viewer shows an open-in-new-tab fallback)
 * - same-origin images (brand/course logos) and data: URIs for tiny icons
 * Inline styles are required by React style props; inline scripts are
 * required by Next.js hydration. Everything else is locked to 'self'.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self' https://accounts.google.com https://login.microsoftonline.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: https://lh3.googleusercontent.com https://graph.microsoft.com",
  "connect-src 'self' https://challenges.cloudflare.com",
  "frame-src 'self' https:",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@whytrl/shared"],
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "graph.microsoft.com" },
    ],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Service worker must never be cached, or updates never arrive.
        source: "/sw.js",
        headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }],
      },
      {
        // Brand/course assets: cache a day, revalidate in background.
        // (Not immutable — a logo file may be replaced under the same name.)
        source: "/assets/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        // The WHYTRL outline PDF is embedded by our own course pages.
        source: "/api/courses/:slug/outline.pdf",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy.replace(
              "frame-ancestors 'none'",
              "frame-ancestors 'self'",
            ),
          },
        ],
      },
    ];
  },
};

export default nextConfig;

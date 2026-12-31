import type { Metadata } from "next";

/**
 * Shared page metadata.
 *
 * Why this exists: Next.js merges metadata shallowly, so a route that
 * sets its own `openGraph: { title, description }` silently loses the
 * root layout's OG image, type and site name (verified in the built
 * HTML: /courses shipped og:title/og:description only). Every public
 * route goes through pageMetadata() so title, description, canonical,
 * Open Graph and Twitter cards are always complete and consistent.
 *
 * The default share image is the existing WHYTRL brand logo asset
 * (601×480) — no new artwork, logo used exactly as-is.
 */
export const OG_IMAGE = {
  url: "/assets/brand/whytrl-logo.jpg",
  width: 601,
  height: 480,
  alt: "WHYTRL logo — interlocking blue and silver W",
} as const;

export interface PageMetadataInput {
  /** Page title; the layout template appends " — WHYTRL". */
  title: string;
  /** Set when `title` is already the full document title (homepage). */
  absoluteTitle?: boolean;
  description: string;
  /** Canonical path, e.g. "/courses". */
  path: string;
  /** Defaults to "<title> — WHYTRL" (or the absolute title). */
  ogTitle?: string;
  /** Defaults to `description`. */
  ogDescription?: string;
  /** Share image URL; defaults to the WHYTRL logo. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  robots?: Metadata["robots"];
}

export function pageMetadata(input: PageMetadataInput): Metadata {
  const ogTitle =
    input.ogTitle ??
    (input.absoluteTitle ? input.title : `${input.title} — WHYTRL`);
  const ogDescription = input.ogDescription ?? input.description;
  const image = input.image
    ? { url: input.image, alt: input.imageAlt ?? ogTitle }
    : { ...OG_IMAGE };
  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: input.path },
    ...(input.robots ? { robots: input.robots } : {}),
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: input.path,
      siteName: "WHYTRL",
      locale: "en_US",
      alternateLocale: ["bn_BD"],
      type: input.type ?? "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [image.url],
    },
  };
}

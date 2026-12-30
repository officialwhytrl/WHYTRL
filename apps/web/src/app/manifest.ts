import type { MetadataRoute } from "next";

/**
 * PWA manifest. Icons reference the existing WHYTRL logo files as-is.
 * NOTE: the current logo file is 601x480 (not square) — replace with
 * square 192x192 and 512x512 PNG icons when brand assets are ready for
 * full installability on every platform.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WHYTRL — Why Technology And Research Labs",
    short_name: "WHYTRL",
    description:
      "Ask কেন, build কীভাবে. WHYTRL products, services and courses in English and বাংলা.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1220",
    theme_color: "#0b1220",
    lang: "en",
    icons: [
      {
        src: "/assets/brand/whytrl-logo.jpg",
        sizes: "601x480",
        type: "image/jpeg",
        purpose: "any",
      },
      {
        src: "/favicon.jpg",
        sizes: "601x480",
        type: "image/jpeg",
        purpose: "any",
      },
    ],
  };
}

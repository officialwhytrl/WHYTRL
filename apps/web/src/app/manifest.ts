import type { MetadataRoute } from "next";

/**
 * PWA manifest. Square icons are the original WHYTRL logo padded
 * (centred, uncropped, unstretched) on its own white background colour,
 * generated from public/assets/brand/whytrl-logo.jpg.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WHYTRL — Why Technology And Research Labs",
    short_name: "WHYTRL",
    description:
      "Ask why, build how. WHYTRL products, services and courses in English and Bangla.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0b1220",
    theme_color: "#0b1220",
    lang: "en",
    icons: [
      {
        src: "/assets/brand/whytrl-icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/brand/whytrl-icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/brand/whytrl-icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

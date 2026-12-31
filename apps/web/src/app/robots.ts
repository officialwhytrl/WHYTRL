import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  const base = env.siteUrl.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Private/auth surfaces only. Noindex pages (/login, /saved,
        // /offline) stay crawlable so crawlers can see the noindex.
        disallow: ["/admin", "/api/", "/account"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}

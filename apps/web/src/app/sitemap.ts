import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { products } from "@/data/products";
import { insights } from "@/data/insights";
import { courseSlug, courses } from "@/data/courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.siteUrl.replace(/\/$/, "");
  const routes = [
    "",
    "/products",
    ...products.map((p) => `/products/${p.slug}`),
    "/services",
    "/courses",
    ...courses.map((c) => `/courses/${courseSlug(c.name)}`),
    "/quote",
    "/partners",
    "/company/careers/apply",
    "/company",
    "/company/team",
    "/company/careers",
    "/company/newsroom",
    "/support",
    "/contact",
    "/security",
    "/developers",
    "/privacy",
    "/terms",
    "/search",
    "/login",
    "/insights",
    ...insights.map((a) => `/insights/${a.slug}`),
    "/accessibility",
    "/status",
    "/changelog",
    "/sitemap",
    "/help",
    "/company/press",
    "/book",
    "/support/tickets",
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/products") ? 0.9 : 0.7,
  }));
}

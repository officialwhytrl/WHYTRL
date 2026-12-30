import { randomBytes } from "node:crypto";
import { getDb } from "./db";

/** Phase 3 shared helpers: tickets, CSV, content, search analytics. */

const REF_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

/** Human-friendly ticket reference, e.g. WTR-7K4QX2. Shown once. */
export function makeTicketReference(random: () => number = Math.random): string {
  let code = "";
  if (random === Math.random) {
    const bytes = randomBytes(6);
    for (const b of bytes) code += REF_ALPHABET[b % REF_ALPHABET.length];
  } else {
    for (let i = 0; i < 6; i++) {
      code += REF_ALPHABET[Math.floor(random() * REF_ALPHABET.length)];
    }
  }
  return `WTR-${code}`;
}

export function isTicketReference(value: string): boolean {
  return /^WTR-[A-Z2-9]{6}$/.test(value.trim().toUpperCase());
}

/** Spreadsheet formula-injection-safe CSV cell. */
export function csvCell(value: unknown): string {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  if (/[",\n\r]/.test(text)) text = `"${text.replace(/"/g, '""')}"`;
  return text;
}

export function toCsv(headers: string[], rows: unknown[][]): string {
  return [
    headers.map(csvCell).join(","),
    ...rows.map((row) => row.map(csvCell).join(",")),
  ].join("\r\n");
}

/** Normalize a search query for aggregate counting (no identity stored). */
export function normalizeQuery(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, " ").slice(0, 80);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

/** A post is public when published and its schedule time has arrived. */
export function isPostPublic(
  post: { status: string; publishAt: Date | null },
  now: Date = new Date(),
): boolean {
  return post.status === "PUBLISHED" && (!post.publishAt || post.publishAt <= now);
}

export interface PageParams {
  limit: number;
  offset: number;
}

export function parsePagination(params: URLSearchParams): PageParams {
  const limitRaw = Number(params.get("limit") ?? 20);
  const offsetRaw = Number(params.get("offset") ?? 0);
  return {
    limit: Number.isFinite(limitRaw)
      ? Math.min(100, Math.max(1, Math.floor(limitRaw)))
      : 20,
    offset: Number.isFinite(offsetRaw)
      ? Math.max(0, Math.floor(offsetRaw))
      : 0,
  };
}

export interface PublicPost {
  slug: string;
  kind: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  bodyEn: string;
  bodyBn: string;
  publishAt: Date | null;
  createdAt: Date;
}

/** Published DB posts; degrades to [] when DB is absent/unavailable. */
export async function publishedPosts(kind?: "NEWS" | "INSIGHT"): Promise<PublicPost[]> {
  const db = getDb();
  if (!db) return [];
  try {
    const posts = await db.contentPost.findMany({
      where: {
        status: "PUBLISHED",
        ...(kind ? { kind } : {}),
        OR: [{ publishAt: null }, { publishAt: { lte: new Date() } }],
      },
      orderBy: [{ publishAt: "desc" }, { createdAt: "desc" }],
      take: 50,
      select: {
        slug: true, kind: true, titleEn: true, titleBn: true,
        summaryEn: true, summaryBn: true, bodyEn: true, bodyBn: true,
        publishAt: true, createdAt: true,
      },
    });
    return posts;
  } catch {
    return [];
  }
}

export interface BannerSetting {
  textEn: string;
  textBn: string;
  href: string;
  active: boolean;
  expiresAt: string;
}

export async function announcementBanner(): Promise<BannerSetting | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const row = await db.siteSetting.findUnique({ where: { key: "banner" } });
    if (!row) return null;
    const value = row.value as Partial<BannerSetting>;
    if (!value.active || !value.textEn) return null;
    if (value.expiresAt && new Date(value.expiresAt) <= new Date()) return null;
    return {
      textEn: value.textEn,
      textBn: value.textBn ?? "",
      href: value.href ?? "",
      active: true,
      expiresAt: value.expiresAt ?? "",
    };
  } catch {
    return null;
  }
}

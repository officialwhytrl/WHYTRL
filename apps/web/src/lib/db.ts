import { PrismaClient } from "@prisma/client";
import { env } from "./env";

/**
 * Prisma client singleton (avoids exhausting connections in dev HMR).
 * Returns null when DATABASE_URL is not configured so public pages and
 * builds keep working; callers must handle the null case explicitly.
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export function getDb(): PrismaClient | null {
  if (!env.databaseUrl) return null;
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
    });
  }
  return globalForPrisma.prisma;
}

/** Like getDb(), but throws a clear error for routes that require the DB. */
export function requireDb(): PrismaClient {
  const db = getDb();
  if (!db) {
    throw new Error(
      "DATABASE_URL is not configured. Set it in your environment (see docs/DEPLOYMENT.md).",
    );
  }
  return db;
}

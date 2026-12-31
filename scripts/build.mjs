// Vercel build: run DB migrations only when a real database is configured.
// Preview deployments without a database skip migrations and build the site,
// which degrades honestly for DB-backed features.
import { execSync } from "node:child_process";

const db = process.env.DATABASE_URL || "";
const realDb = db && !db.includes("localhost") && !db.includes("preview:preview");
if (realDb) {
  console.log("Real DATABASE_URL found: running prisma migrate deploy");
  execSync("npm run db:deploy", { stdio: "inherit" });
} else {
  console.log("No production database configured: skipping migrations for this build");
}
execSync("npm run build", { stdio: "inherit" });

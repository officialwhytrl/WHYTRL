/**
 * Seed the database with the WHYTRL course catalogue.
 *
 * Run: npm run db:seed   (requires DATABASE_URL and applied migrations)
 *
 * Admin bootstrap is NOT done here — no fake users are created. Set
 * ADMIN_EMAILS in the environment; that account is promoted to
 * SUPER_ADMIN automatically on first Google/Microsoft sign-in.
 */
import { PrismaClient } from "@prisma/client";
import { courses } from "../src/data/courses";

const prisma = new PrismaClient();

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  console.log(`Seeding ${courses.length} courses...`);
  for (const [index, course] of courses.entries()) {
    const slug = slugify(course.name);
    await prisma.course.upsert({
      where: { slug },
      update: {
        name: course.name,
        symbol: course.symbol,
        color: course.color,
        category: course.category,
        logoPath: course.logo ?? null,
        lightPlate: course.lightPlate ?? false,
        iconKey: course.icon ?? null,
        sortOrder: index,
      },
      create: {
        slug,
        name: course.name,
        symbol: course.symbol,
        color: course.color,
        category: course.category,
        logoPath: course.logo ?? null,
        lightPlate: course.lightPlate ?? false,
        iconKey: course.icon ?? null,
        sortOrder: index,
      },
    });
  }
  const count = await prisma.course.count();
  console.log(`Done. Courses in database: ${count}`);
  console.log(
    "Reminder: set ADMIN_EMAILS and sign in once with Google/Microsoft to become SUPER_ADMIN.",
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

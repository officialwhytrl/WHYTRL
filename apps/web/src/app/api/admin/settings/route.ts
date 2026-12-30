import { z } from "zod";
import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

const schema = z.object({
  textEn: z.string().trim().max(200),
  textBn: z.string().trim().max(200).default(""),
  href: z.string().trim().max(300).default(""),
  active: z.boolean().default(false),
  expiresAt: z.string().trim().max(40).default(""),
});

/** Announcement banner setting. ADMIN+, audited. */
export async function POST(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Check the fields." }, { status: 422 });
  const value = parsed.data;
  if (value.href && !value.href.startsWith("/") && !value.href.startsWith("https://")) {
    return Response.json({ error: "Link must be site-relative or https." }, { status: 422 });
  }
  await db.siteSetting.upsert({
    where: { key: "banner" },
    create: { key: "banner", value, updatedBy: user.id },
    update: { value, updatedBy: user.id },
  });
  await auditLog({ actorId: user.id, action: "settings.banner_updated", metadata: { active: value.active }, req });
  return Response.json({ ok: true });
}

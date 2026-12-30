import { z } from "zod";
import { contentPostSchema } from "@whytrl/shared";
import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

/** CMS-lite create/update. ADMIN+, audited, revision history kept. */
export async function POST(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const json = await req.json().catch(() => null);
  const parsed = contentPostSchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: "Check the fields.", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) }, { status: 422 });
  }
  const input = parsed.data;
  const publishAt = input.publishAt ? new Date(input.publishAt) : null;
  if (publishAt && Number.isNaN(publishAt.getTime())) {
    return Response.json({ error: "Invalid publish date." }, { status: 422 });
  }
  const data = {
    kind: input.kind, slug: input.slug, titleEn: input.titleEn, titleBn: input.titleBn,
    summaryEn: input.summaryEn, summaryBn: input.summaryBn,
    bodyEn: input.bodyEn, bodyBn: input.bodyBn, status: input.status, publishAt,
  };
  try {
    if (input.id) {
      const existing = await db.contentPost.findUnique({ where: { id: input.id } });
      if (!existing) return Response.json({ error: "Post not found" }, { status: 404 });
      const post = await db.contentPost.update({
        where: { id: input.id },
        data: { ...data, revision: { increment: 1 } },
        select: { id: true, revision: true },
      });
      await db.contentRevision.create({
        data: { postId: post.id, revision: post.revision, titleEn: input.titleEn, bodyEn: input.bodyEn, editorId: user.id },
      });
      await auditLog({ actorId: user.id, action: "content.updated", target: post.id, metadata: { slug: input.slug, status: input.status, revision: post.revision }, req });
      return Response.json({ ok: true, id: post.id, revision: post.revision });
    }
    const post = await db.contentPost.create({
      data: { ...data, authorId: user.id },
      select: { id: true, revision: true },
    });
    await db.contentRevision.create({
      data: { postId: post.id, revision: 1, titleEn: input.titleEn, bodyEn: input.bodyEn, editorId: user.id },
    });
    await auditLog({ actorId: user.id, action: "content.created", target: post.id, metadata: { slug: input.slug, status: input.status }, req });
    return Response.json({ ok: true, id: post.id, revision: 1 }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error && err.message.includes("Unique") ? "That slug is already used." : "Could not save post.";
    return Response.json({ error: message }, { status: 409 });
  }
}

export async function DELETE(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Missing id" }, { status: 422 });
  await db.contentPost.delete({ where: { id } }).catch(() => null);
  await auditLog({ actorId: user.id, action: "content.deleted", target: id, req });
  return Response.json({ ok: true });
}

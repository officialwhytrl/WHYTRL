import { ContentEditor } from "@/components/admin/Phase3Admin";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const db = getDb();
  if (!db) {
    return (
      <>
        <h1>Content</h1>
        <p className="admin-sub">
          Database is not configured yet. Set DATABASE_URL and run the
          migrations — see docs/DEPLOYMENT.md.
        </p>
      </>
    );
  }

  const posts = await db.contentPost.findMany({
    orderBy: { updatedAt: "desc" },
    take: 200,
  });

  return (
    <>
      <h1>Content</h1>
      <p className="admin-sub">
        News and insight posts (English + বাংলা). Drafts stay private;
        published posts appear on the public site once their publish time
        has arrived.
      </p>
      <ContentEditor
        posts={posts.map((post) => ({
          id: post.id,
          kind: post.kind,
          slug: post.slug,
          titleEn: post.titleEn,
          titleBn: post.titleBn,
          summaryEn: post.summaryEn,
          summaryBn: post.summaryBn,
          bodyEn: post.bodyEn,
          bodyBn: post.bodyBn,
          status: post.status,
          publishAt: post.publishAt ? post.publishAt.toISOString() : null,
          revision: post.revision,
          createdAt: post.createdAt.toISOString(),
          updatedAt: post.updatedAt.toISOString(),
        }))}
      />
    </>
  );
}

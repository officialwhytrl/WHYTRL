import { VerifyForm } from "@/components/admin/Phase4Admin";

export const dynamic = "force-dynamic";

/**
 * TOTP step-up gate for the admin panel. The admin layout redirects here
 * when the signed-in admin has two-factor enabled and no fresh step-up
 * cookie; this page itself is exempt from that redirect.
 */
export default async function AdminVerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const next =
    params.next && params.next.startsWith("/admin") && !params.next.startsWith("//")
      ? params.next
      : "/admin";
  return (
    <div className="admin-panel p4-verify-card">
      <h1>Verify it&apos;s you</h1>
      <p className="admin-sub">
        Two-factor authentication is enabled on your account. Enter the
        6-digit code from your authenticator app (or a recovery code) to
        continue to the admin panel. You will be asked once per session.
      </p>
      <VerifyForm next={next} />
    </div>
  );
}

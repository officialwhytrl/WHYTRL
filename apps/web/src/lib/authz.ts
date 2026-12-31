import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { hasRole, type Role } from "@whytrl/shared";
import { auth } from "./auth";
import { getDb } from "./db";
import { STEP_UP_COOKIE, verifyStepUpToken } from "./totp";

/**
 * Server-side authorization helpers. Middleware only checks that a session
 * cookie exists; these helpers perform the real session + role check on
 * the server for every admin page and API route. Never trust the client.
 */

export async function getSessionUser() {
  const session = await auth();
  return session?.user ?? null;
}

/** For pages: redirects to /login or /unauthorized when not allowed. */
export async function requireRolePage(minimum: Role, callbackUrl: string) {
  const user = await getSessionUser();
  if (!user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }
  if (!hasRole(user.role, minimum)) {
    redirect("/unauthorized");
  }
  return user;
}

/** For API routes: returns the user or a ready-to-return error Response. */
export async function requireRoleApi(
  minimum: Role,
): Promise<
  | { user: NonNullable<Awaited<ReturnType<typeof getSessionUser>>>; error: null }
  | { user: null; error: Response }
> {
  const user = await getSessionUser();
  if (!user) {
    return {
      user: null,
      error: Response.json(
        { error: "Authentication required" },
        { status: 401 },
      ),
    };
  }
  if (!hasRole(user.role, minimum)) {
    return {
      user: null,
      error: Response.json({ error: "Insufficient role" }, { status: 403 }),
    };
  }
  if (hasRole(minimum, "ADMIN") && !(await adminStepUpSatisfied(user.id))) {
    return {
      user: null,
      error: Response.json(
        { error: "Two-factor step-up required", code: "step_up_required" },
        { status: 403 },
      ),
    };
  }
  return { user, error: null };
}

/**
 * TOTP step-up: when the signed-in admin has two-factor enabled, the
 * admin area additionally requires a fresh code per session (signed
 * HttpOnly cookie set by /admin/verify, 8-hour expiry). Users without
 * 2FA are unaffected. Returns true when access may proceed.
 */
export async function adminStepUpSatisfied(userId: string): Promise<boolean> {
  const db = getDb();
  if (!db) return true;
  let credential: { enabledAt: Date | null } | null = null;
  try {
    credential = await db.totpCredential.findUnique({
      where: { userId },
      select: { enabledAt: true },
    });
  } catch {
    return true; // table may not exist before the phase4 migration runs
  }
  if (!credential?.enabledAt) return true;
  const store = await cookies();
  return verifyStepUpToken(store.get(STEP_UP_COOKIE)?.value, userId);
}

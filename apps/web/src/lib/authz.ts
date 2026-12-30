import { redirect } from "next/navigation";
import { hasRole, type Role } from "@whytrl/shared";
import { auth } from "./auth";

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
  return { user, error: null };
}

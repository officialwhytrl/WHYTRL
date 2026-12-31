import { NextResponse, type NextRequest } from "next/server";

/**
 * Edge middleware: first line of defence for /admin.
 *
 * Database sessions cannot be verified at the edge (Prisma is not
 * edge-compatible), so middleware checks for the Auth.js session cookie
 * and redirects anonymous visitors to /login. The authoritative session
 * and role check runs server-side in the admin layout and every admin
 * API route (see src/lib/authz.ts).
 */
const SESSION_COOKIES = [
  "__Secure-authjs.session-token",
  "authjs.session-token",
  "__Secure-next-auth.session-token",
  "next-auth.session-token",
];

export function middleware(req: NextRequest) {
  const hasSession = SESSION_COOKIES.some((name) => req.cookies.has(name));
  if (!hasSession) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set(
      "callbackUrl",
      req.nextUrl.pathname + req.nextUrl.search,
    );
    return NextResponse.redirect(loginUrl);
  }
  // Lets the admin layout know the path (e.g. to exempt /admin/verify
  // from the TOTP step-up redirect).
  const headers = new Headers(req.headers);
  headers.set("x-whytrl-pathname", req.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/admin/:path*"],
};

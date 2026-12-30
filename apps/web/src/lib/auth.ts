import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import MicrosoftEntraId from "next-auth/providers/microsoft-entra-id";
import { PrismaAdapter } from "@auth/prisma-adapter";
import type { Role } from "@whytrl/shared";
import { getDb } from "./db";
import { authSecret, env, features } from "./env";
import { auditLog } from "./security/audit";

/**
 * Auth.js (NextAuth v5) configuration.
 *
 * - Providers: Google and Microsoft Entra ID (only registered when their
 *   env credentials exist, so the app builds/boots before setup).
 * - Sessions: database sessions via the Prisma adapter when DATABASE_URL
 *   is configured (production). Without a database (local UI work only)
 *   it falls back to JWT sessions so the login UI can be exercised.
 * - Roles live on the User record and are copied into the session.
 * - ADMIN_EMAILS allowlist: matching emails are promoted to SUPER_ADMIN
 *   on sign-in — this is how the first admin is bootstrapped.
 *
 * OAuth callback URLs to register with Google/Microsoft:
 *   <site>/api/auth/callback/google
 *   <site>/api/auth/callback/microsoft-entra-id
 */

const db = getDb();

function roleForEmail(email: string | null | undefined): Role | null {
  if (email && env.adminEmails.includes(email.toLowerCase())) {
    return "SUPER_ADMIN";
  }
  return null;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: authSecret(),
  trustHost: true,
  adapter: db ? PrismaAdapter(db) : undefined,
  session: {
    strategy: db ? "database" : "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60,
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    ...(features.googleAuth
      ? [
          Google({
            clientId: env.googleId,
            clientSecret: env.googleSecret,
            authorization: {
              params: { prompt: "select_account" },
            },
          }),
        ]
      : []),
    ...(features.microsoftAuth
      ? [
          MicrosoftEntraId({
            clientId: env.microsoftId,
            clientSecret: env.microsoftSecret,
            issuer: env.microsoftIssuer,
          }),
        ]
      : []),
  ],
  callbacks: {
    async signIn({ user }) {
      // Bootstrap / re-assert super-admin for allowlisted emails.
      const promoted = roleForEmail(user.email);
      if (promoted && db && user.id) {
        try {
          await db.user.update({
            where: { id: user.id },
            data: { role: promoted },
          });
        } catch {
          // User row may not exist yet on the very first sign-in; the
          // session callback below still grants the role for this session,
          // and the next sign-in persists it.
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = roleForEmail(user.email) ?? user.role ?? "USER";
      }
      return token;
    },
    async session({ session, user, token }) {
      const id = user?.id ?? token?.id;
      const dbRole = (user as { role?: Role } | undefined)?.role;
      const role =
        roleForEmail(session.user?.email) ?? dbRole ?? token?.role ?? "USER";
      if (session.user) {
        if (id) session.user.id = id;
        session.user.role = role;
      }
      return session;
    },
  },
  events: {
    async signIn({ user, account }) {
      await auditLog({
        actorId: user.id ?? null,
        action: "auth.sign_in",
        target: account?.provider,
        metadata: { email: user.email ?? null },
      });
    },
    async signOut(message) {
      const userId =
        "session" in message ? message.session?.userId : message.token?.id;
      await auditLog({ actorId: userId ?? null, action: "auth.sign_out" });
    },
  },
});

/** Providers that are actually configured, for the login page UI. */
export const configuredProviders = [
  ...(features.googleAuth
    ? [{ id: "google", name: "Google" } as const]
    : []),
  ...(features.microsoftAuth
    ? [{ id: "microsoft-entra-id", name: "Microsoft" } as const]
    : []),
];

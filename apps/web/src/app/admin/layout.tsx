import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { signOut } from "@/lib/auth";
import { adminStepUpSatisfied, requireRolePage } from "@/lib/authz";
import { NotificationBell } from "@/components/admin/Phase4Admin";
import "../phase3-admin.css";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/users", label: "Users & Roles" },
  { href: "/admin/courses", label: "Courses" },
  { href: "/admin/security", label: "Security & Audit" },
  { href: "/admin/subscribers", label: "Subscribers" },
  { href: "/admin/feedback", label: "Page Feedback" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/content", label: "Content (CMS)" },
  { href: "/admin/tickets", label: "Support Tickets" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/api-keys", label: "API Keys" },
  { href: "/admin/webhooks", label: "Webhooks" },
  { href: "/admin/settings", label: "Settings" },
] as const;

/**
 * Admin shell. The authoritative authorization check happens here on the
 * server (session + role from the database) for every admin page;
 * middleware only redirects anonymous visitors earlier.
 */
export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireRolePage("ADMIN", "/admin");

  // TOTP step-up: admins with two-factor enabled verify once per session.
  // /admin/verify itself is exempt (middleware passes the pathname).
  const pathname = (await headers()).get("x-whytrl-pathname") ?? "/admin";
  if (pathname !== "/admin/verify" && !(await adminStepUpSatisfied(user.id))) {
    redirect(`/admin/verify?next=${encodeURIComponent(pathname)}`);
  }

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Link className="brand" href="/" aria-label="WHYTRL home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/brand/whytrl-logo.jpg"
            alt="WHYTRL logo — interlocking blue and silver W"
            width={601}
            height={480}
            decoding="async"
          />
          <span>
            <span className="bname">WHYTRL</span>
            <span className="bsub">Admin Panel</span>
          </span>
        </Link>

        <nav className="admin-nav" aria-label="Admin">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <Link href="/">View website ↗</Link>
        </nav>

        <div className="admin-user">
          <b>{user.name ?? user.email ?? "Admin"}</b>
          <span>{user.email}</span>
          <br />
          <span className={`role-pill${user.role === "SUPER_ADMIN" ? " super" : ""}`}>
            {user.role}
          </span>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <button type="submit" className="admin-signout">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main id="main-content" className="admin-main">
        <div className="p4-admin-topbar">
          <NotificationBell />
        </div>
        {children}
      </main>
    </div>
  );
}

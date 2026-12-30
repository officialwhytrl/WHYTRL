import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { signOut } from "@/lib/auth";
import { requireRolePage } from "@/lib/authz";

export const metadata: Metadata = {
  title: "Admin — WHYTRL",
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

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Link className="brand" href="/" aria-label="WHYTRL home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/brand/whytrl-logo.jpg"
            alt="WHYTRL logo — interlocking blue and silver W"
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

      <main className="admin-main">{children}</main>
    </div>
  );
}

import { getDb } from "./db";

/**
 * Admin notifications: created when something new needs attention
 * (enquiry, ticket, booking, subscriber, feedback). Read state is
 * per-admin. Creation is best-effort — it must never break the public
 * submission that triggered it.
 */
export type NotificationKind =
  | "enquiry.created"
  | "ticket.created"
  | "booking.created"
  | "subscriber.created"
  | "feedback.created";

export interface NotificationDraft {
  type: NotificationKind;
  title: string;
  body: string;
  href: string;
  entityId?: string;
}

/** Pure builder so titles/links are unit-testable. */
export function notificationFor(
  kind: NotificationKind,
  detail: { id?: string; label?: string } = {},
): NotificationDraft {
  const label = detail.label?.trim();
  switch (kind) {
    case "enquiry.created":
      return {
        type: kind,
        title: "New enquiry",
        body: label ? `Type: ${label}` : "A new enquiry was submitted.",
        href: "/admin/enquiries",
        entityId: detail.id,
      };
    case "ticket.created":
      return {
        type: kind,
        title: "New support ticket",
        body: label ? `Reference ${label}` : "A new support ticket was opened.",
        href: "/admin/tickets",
        entityId: detail.id,
      };
    case "booking.created":
      return {
        type: kind,
        title: "New consultation request",
        body: label ? `Topic: ${label}` : "A consultation was requested.",
        href: "/admin/bookings",
        entityId: detail.id,
      };
    case "subscriber.created":
      return {
        type: kind,
        title: "New newsletter subscriber",
        body: label ?? "Someone subscribed to the newsletter.",
        href: "/admin/subscribers",
        entityId: detail.id,
      };
    case "feedback.created":
      return {
        type: kind,
        title: "New page feedback",
        body: label ? `On ${label}` : "Someone left page feedback.",
        href: "/admin/feedback",
        entityId: detail.id,
      };
  }
}

export async function createAdminNotification(draft: NotificationDraft): Promise<void> {
  const db = getDb();
  if (!db) return;
  try {
    await db.adminNotification.create({
      data: {
        type: draft.type,
        title: draft.title,
        body: draft.body,
        href: draft.href,
        entityId: draft.entityId ?? null,
      },
    });
  } catch (err) {
    console.error("[notifications] create failed", err);
  }
}

export async function notifyAdmins(
  kind: NotificationKind,
  detail: { id?: string; label?: string } = {},
): Promise<void> {
  await createAdminNotification(notificationFor(kind, detail));
}

export async function unreadCountFor(userId: string): Promise<number> {
  const db = getDb();
  if (!db) return 0;
  return db.adminNotification.count({
    where: { reads: { none: { userId } } },
  });
}

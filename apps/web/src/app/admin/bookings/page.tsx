import { BookingList } from "@/components/admin/Phase3Admin";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  const db = getDb();
  if (!db) {
    return (
      <>
        <h1>Booking requests</h1>
        <p className="admin-sub">
          Database is not configured yet. Set DATABASE_URL and run the
          migrations — see docs/DEPLOYMENT.md.
        </p>
      </>
    );
  }

  const bookings = await db.bookingRequest.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  const pending = bookings.filter((b) => b.status === "REQUESTED").length;

  return (
    <>
      <h1>Booking requests</h1>
      <p className="admin-sub">
        {bookings.length} shown, {pending} awaiting a decision. These are
        consultation requests — nothing is confirmed until you mark it
        CONFIRMED and contact the person.
      </p>
      <BookingList
        bookings={bookings.map((booking) => ({
          id: booking.id,
          name: booking.name,
          email: booking.email,
          topic: booking.topic,
          preferredAt: booking.preferredAt,
          message: booking.message,
          lang: booking.lang,
          status: booking.status,
          adminNote: booking.adminNote,
          createdAt: booking.createdAt.toISOString(),
          updatedAt: booking.updatedAt.toISOString(),
        }))}
      />
    </>
  );
}

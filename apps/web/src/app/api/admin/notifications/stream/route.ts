import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { unreadCountFor } from "@/lib/notifications";

export const dynamic = "force-dynamic";

/**
 * Server-Sent Events stream of the admin unread-notification count.
 * Auth + ADMIN role (incl. TOTP step-up) are enforced before streaming.
 * The stream checks the DB every 5s, emits only on change (plus a
 * heartbeat comment), and closes after ~55s — EventSource reconnects
 * automatically, and the bell falls back to polling if SSE fails.
 */
export async function GET(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  const encoder = new TextEncoder();
  let lastUnread = -1;
  let timer: ReturnType<typeof setInterval> | undefined;
  let closeTimer: ReturnType<typeof setTimeout> | undefined;

  const stream = new ReadableStream({
    async start(controller) {
      const send = async () => {
        try {
          const unread = db ? await unreadCountFor(user.id) : 0;
          if (unread !== lastUnread) {
            lastUnread = unread;
            controller.enqueue(
              encoder.encode(`event: notifications\ndata: ${JSON.stringify({ unread })}\n\n`),
            );
          } else {
            controller.enqueue(encoder.encode(`: heartbeat\n\n`));
          }
        } catch {
          // DB hiccup: keep the stream open, next tick retries.
        }
      };
      await send();
      timer = setInterval(send, 5000);
      closeTimer = setTimeout(() => {
        clearInterval(timer);
        try {
          controller.close();
        } catch {
          // already closed
        }
      }, 55_000);
      req.signal.addEventListener("abort", () => {
        clearInterval(timer);
        clearTimeout(closeTimer);
        try {
          controller.close();
        } catch {
          // already closed
        }
      });
    },
    cancel() {
      clearInterval(timer);
      clearTimeout(closeTimer);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-store, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}

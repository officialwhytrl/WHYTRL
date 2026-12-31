"use client";

/**
 * Phase 4 admin client components: notification bell (SSE + polling
 * fallback), API key oversight, webhook management with delivery log,
 * application review, and the TOTP step-up verify form.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

async function sendJson(url: string, method: string, body?: unknown) {
  const res = await fetch(url, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown> & {
    error?: string;
  };
  if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status})`);
  return data;
}

function fmt(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString();
}

/* ------------------------------------------------------------------ */
/* Notification bell                                                   */
/* ------------------------------------------------------------------ */

interface NotificationItem {
  id: string;
  type: string;
  title: string;
  body: string;
  href: string;
  read: boolean;
  createdAt: string;
}

export function NotificationBell() {
  const router = useRouter();
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationItem[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    try {
      const data = await sendJson("/api/admin/notifications", "GET");
      setUnread((data.unread as number) ?? 0);
      setItems((data.notifications as NotificationItem[]) ?? []);
    } catch {
      // bell is best-effort; admin pages themselves still work
    }
  }, []);

  useEffect(() => {
    void load();
    let poll: ReturnType<typeof setInterval> | undefined;
    let source: EventSource | undefined;
    try {
      source = new EventSource("/api/admin/notifications/stream");
      source.addEventListener("notifications", (event) => {
        try {
          const data = JSON.parse((event as MessageEvent).data) as { unread?: number };
          if (typeof data.unread === "number") setUnread(data.unread);
        } catch {
          // ignore malformed event
        }
      });
      source.onerror = () => {
        // SSE unavailable (proxy, step-up, …): fall back to polling.
        source?.close();
        if (!poll) poll = setInterval(() => void load(), 30_000);
      };
    } catch {
      poll = setInterval(() => void load(), 30_000);
    }
    return () => {
      source?.close();
      if (poll) clearInterval(poll);
    };
  }, [load]);

  useEffect(() => {
    if (!open) return;
    void load();
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open, load]);

  const openItem = async (item: NotificationItem) => {
    setOpen(false);
    if (!item.read) {
      try {
        const data = await sendJson("/api/admin/notifications", "POST", { id: item.id });
        setUnread((data.unread as number) ?? 0);
      } catch {
        // navigation matters more than the read flag
      }
    }
    router.push(item.href);
  };

  const markAll = async () => {
    try {
      const data = await sendJson("/api/admin/notifications", "POST", { all: true });
      setUnread((data.unread as number) ?? 0);
      setItems((prev) => prev.map((i) => ({ ...i, read: true })));
    } catch {
      // ignore
    }
  };

  return (
    <div ref={panelRef} style={{ position: "relative" }}>
      <button
        type="button"
        className="p4-bell"
        aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.7 21a2 2 0 0 1-3.4 0" />
        </svg>
        {unread > 0 && <span className="p4-bell-badge">{unread > 99 ? "99+" : unread}</span>}
      </button>
      {open && (
        <div className="p4-bell-panel" role="region" aria-label="Admin notifications">
          <h3>Notifications</h3>
          {items.length === 0 ? (
            <p className="p4-muted" style={{ padding: "0 12px" }}>
              Nothing yet. New enquiries, tickets, bookings, subscribers and
              feedback will appear here.
            </p>
          ) : (
            items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`p4-bell-item${item.read ? "" : " unread"}`}
                onClick={() => void openItem(item)}
              >
                {item.title}
                <small>
                  {item.body} · {fmt(item.createdAt)}
                </small>
              </button>
            ))
          )}
          {unread > 0 && (
            <div className="p4-bell-actions">
              <button type="button" className="btn small" onClick={() => void markAll()}>
                Mark all read
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step-up verify                                                      */
/* ------------------------------------------------------------------ */

export function VerifyForm({ next }: { next: string }) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await sendJson("/api/admin/verify", "POST", { code: code.trim() });
      router.push(next);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed.");
      setBusy(false);
    }
  };

  return (
    <form className="p4-form" onSubmit={submit}>
      <label className="p4-field">
        <span>Authenticator or recovery code</span>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          required
          autoFocus
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="123456"
        />
      </label>
      {error && <p className="p4-error" role="alert">{error}</p>}
      <button type="submit" className="btn primary" disabled={busy}>
        {busy ? "Verifying…" : "Verify and continue"}
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Admin API keys                                                      */
/* ------------------------------------------------------------------ */

export interface AdminApiKeyItem {
  id: string;
  name: string;
  display: string;
  scopes: string[];
  usageCount: number;
  lastUsedAt: string | null;
  revokedAt: string | null;
  createdAt: string;
  owner: string;
}

export function AdminApiKeys({ initial }: { initial: AdminApiKeyItem[] }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const revoke = async (id: string) => {
    if (!window.confirm("Revoke this API key for its owner?")) return;
    try {
      await sendJson("/api/admin/api-keys", "DELETE", { id });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not revoke.");
    }
  };
  if (initial.length === 0) return <p className="admin-empty">No developer API keys have been created yet.</p>;
  return (
    <div>
      {error && <p className="p4-error" role="alert">{error}</p>}
      <div style={{ overflowX: "auto" }}>
        <table className="admin-table">
          <thead>
            <tr><th>Key</th><th>Owner</th><th>Scopes</th><th>Uses</th><th>Last used</th><th>Status</th><th aria-label="Actions" /></tr>
          </thead>
          <tbody>
            {initial.map((key) => (
              <tr key={key.id}>
                <td>{key.name}<br /><code>{key.display}</code></td>
                <td>{key.owner}</td>
                <td>{key.scopes.join(", ")}</td>
                <td>{key.usageCount}</td>
                <td>{fmt(key.lastUsedAt)}</td>
                <td>{key.revokedAt ? <span className="p4-pill revoked">Revoked</span> : <span className="p4-pill active">Active</span>}</td>
                <td>
                  {!key.revokedAt && (
                    <button type="button" className="btn small" onClick={() => revoke(key.id)}>Revoke</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Webhooks                                                            */
/* ------------------------------------------------------------------ */

export interface WebhookEndpointItem {
  id: string;
  name: string;
  url: string;
  events: string[];
  active: boolean;
  createdAt: string;
}

export interface WebhookDeliveryItem {
  id: string;
  event: string;
  endpoint: string;
  status: string;
  attempts: number;
  lastStatusCode: number | null;
  lastError: string | null;
  nextAttemptAt: string;
  createdAt: string;
  deliveredAt: string | null;
}

const EVENT_LABELS: Record<string, string> = {
  "enquiry.created": "Enquiry created",
  "ticket.created": "Support ticket created",
  "booking.created": "Consultation requested",
  "subscriber.created": "Newsletter subscriber created",
};

export function WebhooksManager({
  endpoints,
  deliveries,
  availableEvents,
}: {
  endpoints: WebhookEndpointItem[];
  deliveries: WebhookDeliveryItem[];
  availableEvents: string[];
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [events, setEvents] = useState<string[]>([...availableEvents]);
  const [secret, setSecret] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const toggleEvent = (event: string) =>
    setEvents((prev) => (prev.includes(event) ? prev.filter((e) => e !== event) : [...prev, event]));

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const data = await sendJson("/api/admin/webhooks", "POST", { name, url, events });
      setSecret(data.secret as string);
      setName("");
      setUrl("");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create endpoint.");
    } finally {
      setBusy(false);
    }
  };

  const toggleActive = async (endpoint: WebhookEndpointItem) => {
    try {
      await sendJson("/api/admin/webhooks", "PATCH", { id: endpoint.id, active: !endpoint.active });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update endpoint.");
    }
  };

  const remove = async (endpoint: WebhookEndpointItem) => {
    if (!window.confirm(`Delete webhook endpoint ${endpoint.url}? Its delivery log goes too.`)) return;
    try {
      await sendJson("/api/admin/webhooks", "DELETE", { id: endpoint.id });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete endpoint.");
    }
  };

  const processNow = async () => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const data = await sendJson("/api/admin/webhooks", "PATCH", { action: "process" });
      const result = data.result as { attempted: number; delivered: number; failed: number; rescheduled: number };
      setNotice(
        `Processed ${result.attempted} due deliver${result.attempted === 1 ? "y" : "ies"}: ` +
          `${result.delivered} delivered, ${result.rescheduled} rescheduled, ${result.failed} failed.`,
      );
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Processing failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <section className="admin-panel">
        <h2>Register endpoint</h2>
        <p className="admin-sub">
          Deliveries are POSTed as JSON with an <code>X-WHYTRL-Signature</code> header
          (<code>t=&lt;unix&gt;,v1=&lt;HMAC-SHA256 of &quot;t.body&quot;&gt;</code>). HTTPS
          public URLs only; redirects are not followed. Retries back off over
          ~12 hours; schedule <code>/api/cron/webhooks</code> with{" "}
          <code>CRON_SECRET</code> for automatic retries.
        </p>
        <form className="p4-form" onSubmit={create}>
          <div className="p4-form-grid">
            <label className="p4-field">
              <span>Name (optional)</span>
              <input type="text" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Team chat bridge" />
            </label>
            <label className="p4-field">
              <span>Endpoint URL (https)</span>
              <input type="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/hooks/whytrl" />
            </label>
          </div>
          <fieldset className="p4-checks">
            <legend>Events</legend>
            {availableEvents.map((event) => (
              <label key={event} className="p4-check">
                <input type="checkbox" checked={events.includes(event)} onChange={() => toggleEvent(event)} />
                <span>{EVENT_LABELS[event] ?? event} <code>({event})</code></span>
              </label>
            ))}
          </fieldset>
          {error && <p className="p4-error" role="alert">{error}</p>}
          <button type="submit" className="btn primary" disabled={busy}>
            {busy ? "Working…" : "Register endpoint"}
          </button>
        </form>
        {secret && (
          <div className="p4-secret-box" role="status" style={{ marginTop: 18 }}>
            <p><strong>Signing secret — copy it now, it is never shown again.</strong></p>
            <p><code>{secret}</code></p>
            <button type="button" className="btn small" onClick={() => setSecret(null)}>
              I saved it — hide
            </button>
          </div>
        )}
      </section>

      <section className="admin-panel">
        <h2>Endpoints</h2>
        {endpoints.length === 0 ? (
          <p className="admin-empty">No webhook endpoints registered yet.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr><th>Endpoint</th><th>Events</th><th>Status</th><th>Created</th><th aria-label="Actions" /></tr>
              </thead>
              <tbody>
                {endpoints.map((endpoint) => (
                  <tr key={endpoint.id}>
                    <td>{endpoint.name || "—"}<br /><code>{endpoint.url}</code></td>
                    <td>{endpoint.events.join(", ")}</td>
                    <td>{endpoint.active ? <span className="p4-pill active">Active</span> : <span className="p4-pill revoked">Disabled</span>}</td>
                    <td>{fmt(endpoint.createdAt)}</td>
                    <td>
                      <button type="button" className="btn small" onClick={() => toggleActive(endpoint)}>
                        {endpoint.active ? "Disable" : "Enable"}
                      </button>{" "}
                      <button type="button" className="btn small" onClick={() => remove(endpoint)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p style={{ marginTop: 16 }}>
          <button type="button" className="btn" disabled={busy} onClick={() => void processNow()}>
            Process due deliveries now
          </button>
        </p>
        {notice && <p role="status">{notice}</p>}
      </section>

      <section className="admin-panel">
        <h2>Delivery log (latest 100)</h2>
        {deliveries.length === 0 ? (
          <p className="admin-empty">No deliveries yet. They appear when a subscribed event happens.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr><th>Event</th><th>Endpoint</th><th>Status</th><th>Attempts</th><th>Last result</th><th>Next try</th><th>Created</th></tr>
              </thead>
              <tbody>
                {deliveries.map((d) => (
                  <tr key={d.id}>
                    <td><code>{d.event}</code></td>
                    <td>{d.endpoint}</td>
                    <td>{d.status}</td>
                    <td>{d.attempts}</td>
                    <td>{d.lastError ?? (d.lastStatusCode ? `HTTP ${d.lastStatusCode}` : "—")}</td>
                    <td>{d.status === "PENDING" ? fmt(d.nextAttemptAt) : "—"}</td>
                    <td>{fmt(d.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Applications                                                        */
/* ------------------------------------------------------------------ */

export interface ApplicationItem {
  id: string;
  kind: string;
  name: string;
  email: string;
  area: string;
  message: string;
  portfolioUrl: string | null;
  lang: string;
  status: string;
  adminNote: string | null;
  createdAt: string;
}

const APPLICATION_STATUSES = ["NEW", "REVIEWING", "CONTACTED", "CLOSED", "SPAM"];

export function ApplicationsList({ applications }: { applications: ApplicationItem[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<"ALL" | "CAREER" | "PARTNER">("ALL");
  const [error, setError] = useState("");
  const shown = applications.filter((a) => filter === "ALL" || a.kind === filter);

  const setStatus = async (item: ApplicationItem, status: string) => {
    try {
      await sendJson("/api/admin/applications", "PATCH", {
        id: item.id,
        status,
        adminNote: item.adminNote ?? "",
      });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update.");
    }
  };

  return (
    <div>
      <p>
        {(["ALL", "CAREER", "PARTNER"] as const).map((f) => (
          <button
            key={f}
            type="button"
            className={`btn small${filter === f ? " primary" : ""}`}
            style={{ marginRight: 8 }}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f === "ALL" ? "All" : f === "CAREER" ? "Career" : "Partner"}
          </button>
        ))}
      </p>
      {error && <p className="p4-error" role="alert">{error}</p>}
      {shown.length === 0 ? (
        <p className="admin-empty">No applications in this view yet.</p>
      ) : (
        shown.map((item) => (
          <article key={item.id} className="admin-panel">
            <p className="admin-sub" style={{ margin: 0 }}>
              {item.kind === "CAREER" ? "General career application" : "Partner application"} ·{" "}
              {item.area} · {fmt(item.createdAt)} · {item.lang.toUpperCase()}
            </p>
            <h3 style={{ margin: "6px 0" }}>
              {item.name} — <a href={`mailto:${item.email}`}>{item.email}</a>
            </h3>
            {item.portfolioUrl && (
              <p>
                <a href={item.portfolioUrl} target="_blank" rel="noopener noreferrer">
                  {item.portfolioUrl} ↗
                </a>
              </p>
            )}
            <p style={{ whiteSpace: "pre-wrap" }}>{item.message}</p>
            <label>
              Status{" "}
              <select
                value={item.status}
                onChange={(e) => void setStatus(item, e.target.value)}
                aria-label={`Status for ${item.name}`}
              >
                {APPLICATION_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
          </article>
        ))
      )}
    </div>
  );
}

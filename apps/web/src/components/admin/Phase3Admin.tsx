"use client";

/**
 * Phase 3 admin client components: content editor, ticket queue,
 * booking list, announcement-banner settings, CSV export links and
 * analytics charts. Server pages pass plain serializable props
 * (dates as ISO strings); every write goes through the admin APIs,
 * which re-check the ADMIN role server-side.
 */

import { useState } from "react";
import { useRouter } from "next/navigation";

/* ------------------------------------------------------------------ */
/* shared helpers                                                      */
/* ------------------------------------------------------------------ */

async function sendJson(
  url: string,
  method: string,
  body?: unknown,
): Promise<{ ok?: boolean; id?: string; error?: string }> {
  const res = await fetch(url, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    id?: string;
    error?: string;
  };
  if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status})`);
  return data;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

function fmtDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString();
}

type Notice = { kind: "ok" | "err"; text: string } | null;

function NoticeBox({ notice }: { notice: Notice }) {
  if (!notice) return null;
  return (
    <p
      className={`p3a-notice ${notice.kind}`}
      role={notice.kind === "err" ? "alert" : "status"}
    >
      {notice.kind === "err" ? `Error: ${notice.text}` : notice.text}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* content editor                                                      */
/* ------------------------------------------------------------------ */

export interface ContentPostItem {
  id: string;
  kind: string; // NEWS | INSIGHT
  slug: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  bodyEn: string;
  bodyBn: string;
  status: string; // DRAFT | PUBLISHED
  publishAt: string | null; // ISO string
  revision: number;
  createdAt: string;
  updatedAt: string;
}

interface ContentForm {
  id: string | null;
  kind: string;
  slug: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  bodyEn: string;
  bodyBn: string;
  status: string;
  publishAt: string; // datetime-local value (UTC) or ""
}

const EMPTY_CONTENT: ContentForm = {
  id: null,
  kind: "NEWS",
  slug: "",
  titleEn: "",
  titleBn: "",
  summaryEn: "",
  summaryBn: "",
  bodyEn: "",
  bodyBn: "",
  status: "DRAFT",
  publishAt: "",
};

export function ContentEditor({ posts }: { posts: ContentPostItem[] }) {
  const router = useRouter();
  const [form, setForm] = useState<ContentForm>(EMPTY_CONTENT);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const set = (patch: Partial<ContentForm>) =>
    setForm((f) => ({ ...f, ...patch }));

  function edit(post: ContentPostItem) {
    setNotice(null);
    setForm({
      id: post.id,
      kind: post.kind,
      slug: post.slug,
      titleEn: post.titleEn,
      titleBn: post.titleBn,
      summaryEn: post.summaryEn,
      summaryBn: post.summaryBn,
      bodyEn: post.bodyEn,
      bodyBn: post.bodyBn,
      status: post.status,
      publishAt: post.publishAt ? post.publishAt.slice(0, 16) : "",
    });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice(null);
    try {
      const slug = form.slug.trim() || slugify(form.titleEn);
      if (!slug) throw new Error("A slug is required — add one or a title.");
      const data = await sendJson("/api/admin/content", "POST", {
        ...(form.id ? { id: form.id } : {}),
        kind: form.kind,
        slug,
        titleEn: form.titleEn.trim(),
        titleBn: form.titleBn,
        summaryEn: form.summaryEn,
        summaryBn: form.summaryBn,
        bodyEn: form.bodyEn,
        bodyBn: form.bodyBn,
        status: form.status,
        publishAt: form.publishAt ? `${form.publishAt}:00Z` : null,
      });
      setNotice({
        kind: "ok",
        text: form.id ? "Post saved." : "Post created.",
      });
      setForm((f) => ({ ...f, slug, id: data.id ?? f.id }));
      router.refresh();
    } catch (err) {
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Save failed",
      });
    } finally {
      setBusy(false);
    }
  }

  async function onDelete(post: ContentPostItem) {
    if (
      !window.confirm(
        `Delete “${post.titleEn}” (${post.slug}) permanently? This cannot be undone.`,
      )
    ) {
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      await sendJson(
        `/api/admin/content?id=${encodeURIComponent(post.id)}`,
        "DELETE",
      );
      if (form.id === post.id) setForm(EMPTY_CONTENT);
      setNotice({ kind: "ok", text: `Deleted “${post.titleEn}”.` });
      router.refresh();
    } catch (err) {
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Delete failed",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="p3a-stack">
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Kind</th>
              <th>Status</th>
              <th>Slug</th>
              <th>Publish at (UTC)</th>
              <th>Rev.</th>
              <th>Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.length === 0 ? (
              <tr>
                <td colSpan={8} className="admin-empty">
                  No posts yet. Create the first one with the form below.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id}>
                  <td>
                    <b>{post.titleEn}</b>
                    {post.titleBn ? (
                      <>
                        <br />
                        <span className="p3a-muted">{post.titleBn}</span>
                      </>
                    ) : null}
                  </td>
                  <td>{post.kind}</td>
                  <td>
                    <span className="role-pill">{post.status}</span>
                  </td>
                  <td>
                    <code>{post.slug}</code>
                  </td>
                  <td>
                    {post.publishAt ? fmtDate(post.publishAt) : "—"}
                  </td>
                  <td>{post.revision}</td>
                  <td>{fmtDate(post.updatedAt)}</td>
                  <td>
                    <div className="p3a-row-actions">
                      <button
                        type="button"
                        className="btn small"
                        disabled={busy}
                        onClick={() => edit(post)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn small p3a-danger"
                        disabled={busy}
                        onClick={() => onDelete(post)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <form className="admin-panel p3a-form" onSubmit={onSubmit}>
        <h2 className="p3a-form-title">
          {form.id ? "Edit post" : "New post"}
        </h2>
        <div className="p3a-grid">
          <label className="p3a-field">
            <span>Kind</span>
            <select
              value={form.kind}
              onChange={(e) => set({ kind: e.target.value })}
            >
              <option value="NEWS">NEWS</option>
              <option value="INSIGHT">INSIGHT</option>
            </select>
          </label>
          <label className="p3a-field">
            <span>Status</span>
            <select
              value={form.status}
              onChange={(e) => set({ status: e.target.value })}
            >
              <option value="DRAFT">DRAFT</option>
              <option value="PUBLISHED">PUBLISHED</option>
            </select>
          </label>
          <label className="p3a-field">
            <span>Title (English) *</span>
            <input
              required
              value={form.titleEn}
              onChange={(e) => set({ titleEn: e.target.value })}
            />
          </label>
          <label className="p3a-field">
            <span>Title (বাংলা)</span>
            <input
              value={form.titleBn}
              onChange={(e) => set({ titleBn: e.target.value })}
            />
          </label>
          <label className="p3a-field">
            <span>Slug (leave empty to generate from the English title)</span>
            <input
              value={form.slug}
              pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
              title="Lowercase letters, numbers and hyphens only"
              placeholder={slugify(form.titleEn) || "my-post-slug"}
              onChange={(e) => set({ slug: e.target.value })}
            />
          </label>
          <label className="p3a-field">
            <span>Publish at (UTC, optional — schedule)</span>
            <input
              type="datetime-local"
              value={form.publishAt}
              onChange={(e) => set({ publishAt: e.target.value })}
            />
          </label>
          <label className="p3a-field p3a-wide">
            <span>Summary (English)</span>
            <textarea
              rows={2}
              value={form.summaryEn}
              onChange={(e) => set({ summaryEn: e.target.value })}
            />
          </label>
          <label className="p3a-field p3a-wide">
            <span>Summary (বাংলা)</span>
            <textarea
              rows={2}
              value={form.summaryBn}
              onChange={(e) => set({ summaryBn: e.target.value })}
            />
          </label>
          <label className="p3a-field p3a-wide">
            <span>Body (English)</span>
            <textarea
              rows={8}
              value={form.bodyEn}
              onChange={(e) => set({ bodyEn: e.target.value })}
            />
          </label>
          <label className="p3a-field p3a-wide">
            <span>Body (বাংলা)</span>
            <textarea
              rows={8}
              value={form.bodyBn}
              onChange={(e) => set({ bodyBn: e.target.value })}
            />
          </label>
        </div>
        <NoticeBox notice={notice} />
        <div className="p3a-actions">
          <button type="submit" className="btn small primary" disabled={busy}>
            {busy ? "Saving…" : form.id ? "Save changes" : "Create post"}
          </button>
          {form.id ? (
            <button
              type="button"
              className="btn small"
              disabled={busy}
              onClick={() => {
                setForm(EMPTY_CONTENT);
                setNotice(null);
              }}
            >
              Cancel editing / new post
            </button>
          ) : null}
        </div>
        <p className="p3a-muted">
          Drafts and future-scheduled posts are not public. A post becomes
          public only when its status is PUBLISHED and its publish time (if
          set) has arrived.
        </p>
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* support tickets                                                     */
/* ------------------------------------------------------------------ */

export interface TicketItem {
  id: string;
  reference: string;
  name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
  lang: string;
  status: string;
  priority: string;
  replyNote: string | null;
  createdAt: string;
  updatedAt: string;
}

const TICKET_STATUSES = [
  "OPEN",
  "IN_PROGRESS",
  "WAITING",
  "RESOLVED",
  "CLOSED",
] as const;
const TICKET_PRIORITIES = ["LOW", "NORMAL", "HIGH", "URGENT"] as const;

function TicketRow({ ticket }: { ticket: TicketItem }) {
  const router = useRouter();
  const [status, setStatus] = useState(ticket.status);
  const [priority, setPriority] = useState(ticket.priority);
  const [replyNote, setReplyNote] = useState(ticket.replyNote ?? "");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  async function save() {
    setBusy(true);
    setNotice(null);
    try {
      await sendJson("/api/admin/tickets", "PATCH", {
        id: ticket.id,
        status,
        priority,
        replyNote,
      });
      setNotice({ kind: "ok", text: "Saved." });
      router.refresh();
    } catch (err) {
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Save failed",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="admin-panel p3a-queue-item">
      <div className="p3a-queue-head">
        <div>
          <b>{ticket.subject}</b>{" "}
          <span className="role-pill">{ticket.reference}</span>{" "}
          <span className="role-pill">{ticket.status}</span>{" "}
          <span className="role-pill">{ticket.priority}</span>
          <div className="p3a-muted">
            {ticket.name} · {ticket.email} · {ticket.category} ·{" "}
            {ticket.lang} · {fmtDate(ticket.createdAt)}
          </div>
        </div>
      </div>
      <p className="p3a-message">{ticket.message}</p>
      <div className="p3a-grid">
        <label className="p3a-field">
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {TICKET_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="p3a-field">
          <span>Priority</span>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            {TICKET_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label className="p3a-field p3a-wide">
          <span>Reply note (internal / shown per ticket policy)</span>
          <textarea
            rows={3}
            value={replyNote}
            onChange={(e) => setReplyNote(e.target.value)}
          />
        </label>
      </div>
      <NoticeBox notice={notice} />
      <div className="p3a-actions">
        <button
          type="button"
          className="btn small primary"
          disabled={busy}
          onClick={save}
        >
          {busy ? "Saving…" : "Save ticket"}
        </button>
      </div>
    </article>
  );
}

export function TicketQueue({ tickets }: { tickets: TicketItem[] }) {
  if (tickets.length === 0) {
    return (
      <div className="admin-panel">
        <p className="admin-empty">No support tickets yet.</p>
      </div>
    );
  }
  return (
    <div className="p3a-stack">
      {tickets.map((ticket) => (
        <TicketRow key={ticket.id} ticket={ticket} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* booking / consultation requests                                     */
/* ------------------------------------------------------------------ */

export interface BookingItem {
  id: string;
  name: string;
  email: string;
  topic: string;
  preferredAt: string;
  message: string;
  lang: string;
  status: string;
  adminNote: string | null;
  createdAt: string;
  updatedAt: string;
}

const BOOKING_STATUSES = [
  "REQUESTED",
  "CONFIRMED",
  "DECLINED",
  "DONE",
  "CANCELLED",
] as const;

function BookingRow({ booking }: { booking: BookingItem }) {
  const router = useRouter();
  const [status, setStatus] = useState(booking.status);
  const [adminNote, setAdminNote] = useState(booking.adminNote ?? "");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  async function save() {
    setBusy(true);
    setNotice(null);
    try {
      await sendJson("/api/admin/bookings", "PATCH", {
        id: booking.id,
        status,
        adminNote,
      });
      setNotice({ kind: "ok", text: "Saved." });
      router.refresh();
    } catch (err) {
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Save failed",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="admin-panel p3a-queue-item">
      <div className="p3a-queue-head">
        <div>
          <b>{booking.topic}</b>{" "}
          <span className="role-pill">{booking.status}</span>
          <div className="p3a-muted">
            {booking.name} · {booking.email} · preferred:{" "}
            {booking.preferredAt} · {booking.lang} · requested{" "}
            {fmtDate(booking.createdAt)}
          </div>
        </div>
      </div>
      <p className="p3a-message">{booking.message}</p>
      <div className="p3a-grid">
        <label className="p3a-field">
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {BOOKING_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="p3a-field p3a-wide">
          <span>Admin note (internal)</span>
          <textarea
            rows={2}
            value={adminNote}
            onChange={(e) => setAdminNote(e.target.value)}
          />
        </label>
      </div>
      <NoticeBox notice={notice} />
      <div className="p3a-actions">
        <button
          type="button"
          className="btn small primary"
          disabled={busy}
          onClick={save}
        >
          {busy ? "Saving…" : "Save request"}
        </button>
      </div>
    </article>
  );
}

export function BookingList({ bookings }: { bookings: BookingItem[] }) {
  if (bookings.length === 0) {
    return (
      <div className="admin-panel">
        <p className="admin-empty">No consultation requests yet.</p>
      </div>
    );
  }
  return (
    <div className="p3a-stack">
      {bookings.map((booking) => (
        <BookingRow key={booking.id} booking={booking} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* announcement banner settings                                        */
/* ------------------------------------------------------------------ */

export interface BannerInitial {
  textEn: string;
  textBn: string;
  href: string;
  active: boolean;
  expiresAt: string; // ISO string or ""
}

export function BannerSettingsForm({ initial }: { initial: BannerInitial }) {
  const router = useRouter();
  const [textEn, setTextEn] = useState(initial.textEn);
  const [textBn, setTextBn] = useState(initial.textBn);
  const [href, setHref] = useState(initial.href);
  const [active, setActive] = useState(initial.active);
  const [expiresAt, setExpiresAt] = useState(
    initial.expiresAt ? initial.expiresAt.slice(0, 16) : "",
  );
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice(null);
    try {
      await sendJson("/api/admin/settings", "POST", {
        textEn: textEn.trim(),
        textBn,
        href: href.trim(),
        active,
        expiresAt: expiresAt ? `${expiresAt}:00Z` : "",
      });
      setNotice({ kind: "ok", text: "Banner settings saved." });
      router.refresh();
    } catch (err) {
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Save failed",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="admin-panel p3a-form" onSubmit={onSubmit}>
      <h2 className="p3a-form-title">Announcement banner</h2>
      <div className="p3a-grid">
        <label className="p3a-field p3a-wide">
          <span>Banner text (English)</span>
          <input value={textEn} onChange={(e) => setTextEn(e.target.value)} />
        </label>
        <label className="p3a-field p3a-wide">
          <span>Banner text (বাংলা)</span>
          <input value={textBn} onChange={(e) => setTextBn(e.target.value)} />
        </label>
        <label className="p3a-field">
          <span>Link (optional, e.g. /contact)</span>
          <input
            value={href}
            placeholder="/contact"
            onChange={(e) => setHref(e.target.value)}
          />
        </label>
        <label className="p3a-field">
          <span>Expires at (UTC, optional)</span>
          <input
            type="datetime-local"
            value={expiresAt}
            onChange={(e) => setExpiresAt(e.target.value)}
          />
        </label>
        <label className="p3a-check">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
          />
          <span>Banner active</span>
        </label>
      </div>
      <NoticeBox notice={notice} />
      <div className="p3a-actions">
        <button type="submit" className="btn small primary" disabled={busy}>
          {busy ? "Saving…" : "Save banner"}
        </button>
      </div>
      <p className="p3a-muted">
        The banner shows only while it is active, has English text, and has
        not expired.
      </p>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* CSV exports                                                         */
/* ------------------------------------------------------------------ */

const EXPORT_TYPES = [
  { type: "enquiries", label: "Enquiries CSV" },
  { type: "subscribers", label: "Subscribers CSV" },
  { type: "feedback", label: "Page feedback CSV" },
  { type: "tickets", label: "Support tickets CSV" },
  { type: "bookings", label: "Booking requests CSV" },
] as const;

export function ExportLinks() {
  return (
    <div className="p3a-export-links">
      {EXPORT_TYPES.map((item) => (
        <a
          key={item.type}
          className="btn small"
          href={`/api/admin/export?type=${item.type}`}
          download
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* analytics charts                                                    */
/* ------------------------------------------------------------------ */

export interface AnalyticsSeries {
  label: string;
  points: { date: string; count: number }[];
}

function SeriesChart({ series }: { series: AnalyticsSeries }) {
  const points = series.points;
  const max = Math.max(1, ...points.map((p) => p.count));
  const total = points.reduce((sum, p) => sum + p.count, 0);
  const width = 600;
  const height = 160;
  const padTop = 18;
  const padBottom = 22;
  const plotH = height - padTop - padBottom;
  const slot = points.length > 0 ? width / points.length : width;
  const barW = Math.max(2, slot * 0.7);
  const first = points[0]?.date ?? "";
  const last = points[points.length - 1]?.date ?? "";
  const summary = `${series.label}: ${total} in the last ${points.length} days, peak ${max === 1 && total === 0 ? 0 : max} in one day, from ${first} to ${last}.`;

  return (
    <figure className="admin-panel p3a-chart">
      <figcaption className="p3a-chart-title">
        {series.label}{" "}
        <span className="p3a-muted">
          ({total} total, peak {total === 0 ? 0 : max}/day)
        </span>
      </figcaption>
      <svg
        className="p3a-chart-svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={summary}
        preserveAspectRatio="none"
      >
        <title>{summary}</title>
        <line
          x1={0}
          y1={padTop + plotH}
          x2={width}
          y2={padTop + plotH}
          stroke="currentColor"
          strokeOpacity={0.35}
        />
        {points.map((point, i) => {
          const h = (point.count / max) * plotH;
          return (
            <rect
              key={point.date}
              x={i * slot + (slot - barW) / 2}
              y={padTop + plotH - h}
              width={barW}
              height={Math.max(h, point.count > 0 ? 2 : 0)}
              fill="currentColor"
            >
              <title>{`${point.date}: ${point.count}`}</title>
            </rect>
          );
        })}
        <text x={0} y={height - 6} className="p3a-chart-axis">
          {first}
        </text>
        <text
          x={width}
          y={height - 6}
          textAnchor="end"
          className="p3a-chart-axis"
        >
          {last}
        </text>
        <text x={0} y={12} className="p3a-chart-axis">
          max {total === 0 ? 0 : max}
        </text>
      </svg>
      <details className="p3a-chart-data">
        <summary>{series.label} — daily data table</summary>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Count</th>
            </tr>
          </thead>
          <tbody>
            {points.map((point) => (
              <tr key={point.date}>
                <td>{point.date}</td>
                <td>{point.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

export function AnalyticsCharts({ series }: { series: AnalyticsSeries[] }) {
  return (
    <div className="p3a-charts">
      {series.map((s) => (
        <SeriesChart key={s.label} series={s} />
      ))}
    </div>
  );
}

"use client";

/**
 * Phase 3 account client actions: privacy data controls and session
 * revocation. Every action is confirmed inline (first click arms the
 * button, second click runs it) and re-checked server-side against
 * the signed-in session — nothing here trusts client-supplied identity.
 */

import { useState } from "react";
import { useRouter } from "next/navigation";

type Notice = { kind: "ok" | "err"; text: string } | null;

async function postJson(url: string, body: unknown): Promise<void> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status})`);
}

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
/* privacy actions                                                     */
/* ------------------------------------------------------------------ */

type PrivacyAction = "delete-enquiries" | "delete-tickets" | "request-deletion";

export function PrivacyActions({
  enquiryCount,
  ticketCount,
  deletionRequested,
}: {
  enquiryCount: number;
  ticketCount: number;
  deletionRequested: boolean;
}) {
  const router = useRouter();
  const [armed, setArmed] = useState<PrivacyAction | null>(null);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  async function run(action: PrivacyAction) {
    if (armed !== action) {
      setArmed(action);
      setNotice(null);
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      await postJson("/api/account/privacy", {
        action,
        ...(action === "request-deletion" && reason.trim()
          ? { reason: reason.trim() }
          : {}),
      });
      setArmed(null);
      setNotice({
        kind: "ok",
        text:
          action === "delete-enquiries"
            ? "Your enquiries matched to this email were deleted."
            : action === "delete-tickets"
              ? "Your support tickets matched to this email were deleted."
              : "Account deletion request submitted. Your account is not deleted instantly — the request is recorded for review.",
      });
      router.refresh();
    } catch (err) {
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Request failed",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="p3a-stack">
      <div className="p3a-actions">
        <button
          type="button"
          className="btn small p3a-danger"
          disabled={busy || enquiryCount === 0}
          onClick={() => run("delete-enquiries")}
        >
          {armed === "delete-enquiries"
            ? `Confirm: delete ${enquiryCount} enquir${enquiryCount === 1 ? "y" : "ies"}?`
            : `Delete my enquiries (${enquiryCount})`}
        </button>
        <button
          type="button"
          className="btn small p3a-danger"
          disabled={busy || ticketCount === 0}
          onClick={() => run("delete-tickets")}
        >
          {armed === "delete-tickets"
            ? `Confirm: delete ${ticketCount} ticket${ticketCount === 1 ? "" : "s"}?`
            : `Delete my support tickets (${ticketCount})`}
        </button>
        {armed === "delete-enquiries" || armed === "delete-tickets" ? (
          <button
            type="button"
            className="btn small"
            disabled={busy}
            onClick={() => setArmed(null)}
          >
            Cancel
          </button>
        ) : null}
      </div>
      <p className="p3a-muted">
        Deleting enquiries or tickets removes the records matched to your
        account email. This cannot be undone. Download your data export
        first if you want a copy.
      </p>

      <div className="p3a-form">
        <label className="p3a-field p3a-wide">
          <span>Reason for account deletion (optional)</span>
          <textarea
            rows={3}
            value={reason}
            disabled={busy || deletionRequested}
            onChange={(e) => setReason(e.target.value)}
          />
        </label>
        <div className="p3a-actions">
          <button
            type="button"
            className="btn small p3a-danger"
            disabled={busy || deletionRequested}
            onClick={() => run("request-deletion")}
          >
            {deletionRequested
              ? "Deletion already requested"
              : armed === "request-deletion"
                ? "Confirm: submit deletion request?"
                : "Request account deletion"}
          </button>
          {armed === "request-deletion" ? (
            <button
              type="button"
              className="btn small"
              disabled={busy}
              onClick={() => setArmed(null)}
            >
              Cancel
            </button>
          ) : null}
        </div>
        <p className="p3a-muted">
          This submits a deletion request for review; it does not delete
          your account instantly.
        </p>
      </div>

      <NoticeBox notice={notice} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* session revocation                                                  */
/* ------------------------------------------------------------------ */

export function RevokeSessionButton({
  sessionId,
  disabled,
}: {
  sessionId: string;
  disabled?: boolean;
}) {
  const router = useRouter();
  const [armed, setArmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  async function run() {
    if (!armed) {
      setArmed(true);
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      await postJson("/api/account/sessions", {
        action: "revoke",
        sessionId,
      });
      setNotice({ kind: "ok", text: "Session revoked." });
      router.refresh();
    } catch (err) {
      setArmed(false);
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Revoke failed",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <span className="p3a-inline-actions">
      <button
        type="button"
        className="btn small p3a-danger"
        disabled={busy || disabled}
        onClick={run}
      >
        {armed ? "Confirm revoke?" : "Revoke"}
      </button>
      {armed ? (
        <button
          type="button"
          className="btn small"
          disabled={busy}
          onClick={() => setArmed(false)}
        >
          Cancel
        </button>
      ) : null}
      <NoticeBox notice={notice} />
    </span>
  );
}

export function RevokeOthersButton({ disabled }: { disabled?: boolean }) {
  const router = useRouter();
  const [armed, setArmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  async function run() {
    if (!armed) {
      setArmed(true);
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      await postJson("/api/account/sessions", { action: "revoke-others" });
      setArmed(false);
      setNotice({ kind: "ok", text: "Other sessions revoked." });
      router.refresh();
    } catch (err) {
      setArmed(false);
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Revoke failed",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="p3a-actions">
        <button
          type="button"
          className="btn small p3a-danger"
          disabled={busy || disabled}
          onClick={run}
        >
          {armed
            ? "Confirm: revoke all other sessions?"
            : "Revoke all other sessions"}
        </button>
        {armed ? (
          <button
            type="button"
            className="btn small"
            disabled={busy}
            onClick={() => setArmed(false)}
          >
            Cancel
          </button>
        ) : null}
      </div>
      <NoticeBox notice={notice} />
    </div>
  );
}

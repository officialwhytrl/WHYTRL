"use client";

/**
 * Phase 4 account components: developer API keys and TOTP two-factor
 * security. Raw keys / secrets / recovery codes exist only in the
 * one-time API response and in this component's state until dismissed.
 */

import { useCallback, useEffect, useState } from "react";

interface ApiKeyItem {
  id: string;
  name: string;
  display: string;
  scopes: string[];
  usageCount: number;
  lastUsedAt: string | null;
  revokedAt: string | null;
  createdAt: string;
}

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

export function ApiKeysManager() {
  const [keys, setKeys] = useState<ApiKeyItem[] | null>(null);
  const [name, setName] = useState("");
  const [scopeCourses, setScopeCourses] = useState(true);
  const [scopeProducts, setScopeProducts] = useState(true);
  const [rawKey, setRawKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await sendJson("/api/account/api-keys", "GET");
      setKeys((data.keys as ApiKeyItem[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load keys.");
      setKeys([]);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const scopes = [
        ...(scopeCourses ? ["read:courses"] : []),
        ...(scopeProducts ? ["read:products"] : []),
      ];
      const data = await sendJson("/api/account/api-keys", "POST", { name, scopes });
      setRawKey(data.rawKey as string);
      setCopied(false);
      setName("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create key.");
    } finally {
      setBusy(false);
    }
  };

  const revoke = async (id: string) => {
    if (!window.confirm("Revoke this API key? Apps using it will stop working immediately.")) return;
    setError("");
    try {
      await sendJson("/api/account/api-keys", "DELETE", { id });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not revoke key.");
    }
  };

  return (
    <div>
      <section className="page-section" style={{ marginTop: 0 }}>
        <h2>Create a key</h2>
        <p className="p4-muted">
          Keys authenticate the public API v1 (<code>Authorization: Bearer wtrl_…</code>)
          and raise your limit from 120 to 600 requests/minute. A key can only read
          the resources in its scopes. The raw key is shown once — store it in a
          password manager or your server&apos;s environment, never in client-side code.
        </p>
        <form className="p4-form" onSubmit={create}>
          <label className="p4-field">
            <span>Key name</span>
            <input
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. My course widget"
            />
          </label>
          <fieldset className="p4-checks">
            <legend>Scopes</legend>
            <label className="p4-check">
              <input type="checkbox" checked={scopeCourses} onChange={() => setScopeCourses((v) => !v)} />
              <span>read:courses — GET /api/v1/courses</span>
            </label>
            <label className="p4-check">
              <input type="checkbox" checked={scopeProducts} onChange={() => setScopeProducts((v) => !v)} />
              <span>read:products — GET /api/v1/products</span>
            </label>
          </fieldset>
          {error && <p className="p4-error" role="alert">{error}</p>}
          <button type="submit" className="btn primary" disabled={busy}>
            {busy ? "Creating…" : "Create API key"}
          </button>
        </form>
        {rawKey && (
          <div className="p4-secret-box" role="status" style={{ marginTop: 20 }}>
            <p>
              <strong>Copy your new key now — it will not be shown again.</strong>
            </p>
            <p><code>{rawKey}</code></p>
            <p>
              <button
                type="button"
                className="btn small"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(rawKey);
                    setCopied(true);
                  } catch {
                    // clipboard unavailable; user can select the text
                  }
                }}
              >
                {copied ? "✓ Copied" : "Copy key"}
              </button>{" "}
              <button type="button" className="btn small" onClick={() => setRawKey(null)}>
                I saved it — hide
              </button>
            </p>
          </div>
        )}
      </section>

      <section className="page-section">
        <h2>Your keys</h2>
        {keys === null ? (
          <p className="p4-muted">Loading…</p>
        ) : keys.length === 0 ? (
          <p className="p4-muted">No API keys yet. Create your first one above.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="p4-key-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Key</th>
                  <th>Scopes</th>
                  <th>Uses</th>
                  <th>Last used</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {keys.map((key) => (
                  <tr key={key.id}>
                    <td>{key.name}</td>
                    <td><code>{key.display}</code></td>
                    <td>{key.scopes.join(", ")}</td>
                    <td>{key.usageCount}</td>
                    <td>{fmt(key.lastUsedAt)}</td>
                    <td>
                      {key.revokedAt ? (
                        <span className="p4-pill revoked">Revoked</span>
                      ) : (
                        <span className="p4-pill active">Active</span>
                      )}
                    </td>
                    <td>
                      {!key.revokedAt && (
                        <button type="button" className="btn small" onClick={() => revoke(key.id)}>
                          Revoke
                        </button>
                      )}
                    </td>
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

interface SecurityStatus {
  configured: boolean;
  enabled: boolean;
  pending: boolean;
  enabledAt: string | null;
  recoveryCodesRemaining: number;
}

export function SecurityManager() {
  const [status, setStatus] = useState<SecurityStatus | null>(null);
  const [setup, setSetup] = useState<{ secretFormatted: string; otpauthUrl: string } | null>(null);
  const [code, setCode] = useState("");
  const [recoveryCodes, setRecoveryCodes] = useState<string[] | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await sendJson("/api/account/security", "GET");
      setStatus(data as unknown as SecurityStatus);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load security status.");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const act = async (action: "setup" | "enable" | "disable") => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const data = await sendJson("/api/account/security", "POST", {
        action,
        code: code.trim() || undefined,
      });
      if (action === "setup") {
        setSetup({
          secretFormatted: data.secretFormatted as string,
          otpauthUrl: data.otpauthUrl as string,
        });
      } else if (action === "enable") {
        setSetup(null);
        setCode("");
        setRecoveryCodes((data.recoveryCodes as string[]) ?? []);
        setNotice("Two-factor authentication is now enabled.");
      } else {
        setSetup(null);
        setCode("");
        setRecoveryCodes(null);
        setNotice("Two-factor authentication has been disabled.");
      }
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  };

  if (!status) return <p className="p4-muted">{error || "Loading…"}</p>;
  if (!status.configured) {
    return (
      <p className="p4-muted">
        Two-factor storage is not configured yet (database). It will appear here
        once the platform database is connected.
      </p>
    );
  }

  return (
    <div>
      {notice && <p role="status"><strong>{notice}</strong></p>}
      {error && <p className="p4-error" role="alert">{error}</p>}

      {recoveryCodes && (
        <section className="page-section" style={{ marginTop: 0 }}>
          <h2>Save your recovery codes</h2>
          <p className="p4-muted">
            Each code works once if you lose your authenticator. They are shown
            only now — store them somewhere safe, separate from your phone.
          </p>
          <div className="p4-recovery-grid">
            {recoveryCodes.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <p style={{ marginTop: 14 }}>
            <button type="button" className="btn small" onClick={() => setRecoveryCodes(null)}>
              I saved them — hide
            </button>
          </p>
        </section>
      )}

      {!status.enabled && !setup && (
        <section className="page-section" style={{ marginTop: 0 }}>
          <h2>Authenticator app (TOTP)</h2>
          <p className="p4-muted">
            Add a second factor with any authenticator app (Google Authenticator,
            Microsoft Authenticator, Authy, 1Password…). For admin accounts, a
            fresh code will also be required once per session before entering
            the admin panel.
          </p>
          <button type="button" className="btn primary" disabled={busy} onClick={() => act("setup")}>
            Set up two-factor authentication
          </button>
        </section>
      )}

      {!status.enabled && setup && (
        <section className="page-section" style={{ marginTop: 0 }}>
          <h2>Add WHYTRL to your authenticator</h2>
          <p className="p4-muted">
            In your authenticator app choose “enter a setup key” (manual entry)
            and type this secret. On the same phone, you can instead tap the
            link below to open your authenticator app directly.
          </p>
          <div className="p4-secret-box">
            <code>{setup.secretFormatted}</code>
          </div>
          <p>
            <a className="btn small" href={setup.otpauthUrl}>
              Open in authenticator app ↗
            </a>
          </p>
          <form
            className="p4-form"
            onSubmit={(e) => {
              e.preventDefault();
              void act("enable");
            }}
          >
            <label className="p4-field">
              <span>6-digit code from the app</span>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="123456"
              />
            </label>
            <button type="submit" className="btn primary" disabled={busy}>
              {busy ? "Verifying…" : "Verify and enable"}
            </button>
          </form>
        </section>
      )}

      {status.enabled && (
        <section className="page-section" style={{ marginTop: 0 }}>
          <h2>Two-factor is on</h2>
          <p className="p4-muted">
            Enabled {fmt(status.enabledAt)}. Recovery codes remaining:{" "}
            {status.recoveryCodesRemaining}. Admin access asks for a fresh code
            once per session.
          </p>
          <form
            className="p4-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (window.confirm("Disable two-factor authentication?")) void act("disable");
            }}
          >
            <label className="p4-field">
              <span>Authenticator or recovery code (required to disable)</span>
              <input
                type="text"
                autoComplete="one-time-code"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="123456"
              />
            </label>
            <button type="submit" className="btn" disabled={busy}>
              {busy ? "Working…" : "Disable two-factor"}
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

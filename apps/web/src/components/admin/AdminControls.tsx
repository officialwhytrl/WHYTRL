"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ROLES, type Role } from "@whytrl/shared";

const ENQUIRY_STATUSES = [
  "NEW",
  "IN_PROGRESS",
  "REPLIED",
  "CLOSED",
  "SPAM",
] as const;

export function RoleSelect({
  userId,
  role,
  disabled,
}: {
  userId: string;
  role: Role;
  disabled?: boolean;
}) {
  const router = useRouter();
  const [value, setValue] = useState<Role>(role);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onChange(next: Role) {
    setValue(next);
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role: next }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Role update failed");
      router.refresh();
    } catch (err) {
      setValue(role);
      setError(err instanceof Error ? err.message : "Role update failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <span>
      <select
        className="admin-select"
        value={value}
        disabled={disabled || busy}
        aria-label="User role"
        onChange={(e) => onChange(e.target.value as Role)}
      >
        {ROLES.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </select>
      {error ? (
        <span role="alert" style={{ color: "#8c1d1d", display: "block" }}>
          {error}
        </span>
      ) : null}
    </span>
  );
}

export function EnquiryStatusSelect({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onChange(next: string) {
    setValue(next);
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: next }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Status update failed");
      router.refresh();
    } catch (err) {
      setValue(status);
      setError(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <span>
      <select
        className="admin-select"
        value={value}
        disabled={busy}
        aria-label="Enquiry status"
        onChange={(e) => onChange(e.target.value)}
      >
        {ENQUIRY_STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      {error ? (
        <span role="alert" style={{ color: "#8c1d1d", display: "block" }}>
          {error}
        </span>
      ) : null}
    </span>
  );
}

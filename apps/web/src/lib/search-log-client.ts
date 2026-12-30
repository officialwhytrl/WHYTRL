/** Fire-and-forget aggregate search logging (no identity sent/stored). */
export function logSearch(query: string, zeroResult: boolean): void {
  const q = query.trim();
  if (q.length < 2) return;
  try {
    void fetch("/api/search-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: q, zeroResult }),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    /* never break search */
  }
}

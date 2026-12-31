/**
 * Route loading skeleton (server component, zero client JS).
 * Geometry mirrors PageShell — breadcrumb, kicker, title, lead, then a
 * card grid or detail lines — with reserved heights in polish.css so
 * real content replaces it without layout shift.
 */
export function PageSkeleton({
  variant = "grid",
  cards = 6,
}: {
  variant?: "grid" | "detail";
  cards?: number;
}) {
  return (
    <main id="main-content" className="page-main" tabIndex={-1} aria-busy="true">
      <div className="wrap sk-shell" role="status">
        <span className="sk-sr-only">Loading… / লোড হচ্ছে…</span>
        <span className="sk-bar sk-crumb" aria-hidden="true" />
        <span className="sk-bar sk-kicker" aria-hidden="true" />
        <span className="sk-bar sk-title" aria-hidden="true" />
        <span className="sk-bar sk-title sk-title-short" aria-hidden="true" />
        <span className="sk-bar sk-lead" aria-hidden="true" />
        <span className="sk-bar sk-lead sk-lead-short" aria-hidden="true" />
        {variant === "grid" ? (
          <div className="sk-grid" aria-hidden="true">
            {Array.from({ length: cards }, (_, i) => (
              <div className="sk-card" key={i}>
                <span className="sk-bar sk-logo" />
                <span className="sk-bar sk-line" />
                <span className="sk-bar sk-line sk-line-short" />
              </div>
            ))}
          </div>
        ) : (
          <div className="sk-detail" aria-hidden="true">
            <span className="sk-bar sk-line" />
            <span className="sk-bar sk-line" />
            <span className="sk-bar sk-line sk-line-short" />
            <span className="sk-bar sk-line" />
            <span className="sk-bar sk-line sk-line-short" />
          </div>
        )}
      </div>
    </main>
  );
}

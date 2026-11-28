export default function Pagination({ page, pageCount, resultCount, loading, onPageChange, t }) {
  const firstResult = resultCount === 0 ? 0 : (page - 1) * 20 + 1;
  const lastResult = Math.min(page * 20, resultCount);

  return (
    <nav className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-soft)] pt-5 sm:flex-row" aria-label={t.pageNavigation}>
      <p className="text-xs text-[var(--text-subtle)]">
        {firstResult}–{lastResult} / {resultCount} {t.totalCharacters}
      </p>
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1 || loading}
          className="rounded-lg border border-[var(--border-color)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← <span className="hidden sm:inline">{t.previous}</span>
        </button>
        <label className="flex items-center gap-2 text-xs font-semibold text-[var(--text-subtle)]">
          <span className="sr-only">{t.pageSelect}</span>
          <select
            value={page}
            disabled={loading}
            onChange={(event) => onPageChange(Number(event.target.value))}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--surface)] px-2.5 py-2 text-xs font-semibold text-[var(--text-primary)] outline-none focus:border-[var(--accent)] disabled:opacity-50"
          >
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
              <option key={pageNumber} value={pageNumber}>{t.page} {pageNumber}</option>
            ))}
          </select>
          / {pageCount}
        </label>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pageCount || loading}
          className="rounded-lg border border-[var(--border-color)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="hidden sm:inline">{t.next}</span> →
        </button>
      </div>
    </nav>
  );
}

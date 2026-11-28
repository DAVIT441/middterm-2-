export default function SearchControls({ query, onQueryChange, onSearch, status, onStatusChange, sortOrder, onSortChange, resultCount, t }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch(query.trim());
  }

  return (
    <section className="mb-7" aria-label={`${t.searchButton} / ${t.filter}`}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">{t.searchPlaceholder}</span>
          <svg className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-subtle)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--input-bg)] py-3.5 pl-12 pr-4 text-sm text-[var(--text-strong)] outline-none transition placeholder:text-[var(--text-subtle)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-glow)]"
          />
        </label>
        <button type="submit" className="rounded-lg bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-[var(--accent-contrast)] transition hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2">
          {t.searchButton}
        </button>
      </form>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.filter}>
          <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-subtle)]">{t.filter}</span>
          {[
            ['all', t.all],
            ['alive', t.alive],
            ['dead', t.dead],
            ['unknown', t.unknown],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => onStatusChange(value)}
              aria-pressed={status === value}
              className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                status === value ? 'border-[var(--accent)] bg-[var(--accent-glow)] text-[var(--accent)]' : 'border-[var(--border-color)] bg-transparent text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <span className="text-xs text-[var(--text-subtle)]"><span className="font-bold text-[var(--text-strong)]">{resultCount.toLocaleString()}</span> {t.totalCharacters}</span>
          <label className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            {t.sort}
            <select
              value={sortOrder}
              onChange={(event) => onSortChange(event.target.value)}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--surface)] px-2.5 py-2 text-xs font-semibold text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
            >
              <option value="asc">{t.ascending}</option>
              <option value="desc">{t.descending}</option>
            </select>
          </label>
        </div>
      </div>
    </section>
  );
}

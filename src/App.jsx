import { useEffect, useMemo, useRef, useState } from 'react';
import CharacterCard from './components/CharacterCard.jsx';
import CharacterGrid from './components/CharacterGrid.jsx';
import DetailsModal from './components/DetailsModal.jsx';
import Pagination from './components/Pagination.jsx';
import SearchControls from './components/SearchControls.jsx';
import { translations } from './translations.js';

const API_URL = 'https://rickandmortyapi.com/api/character';

function Header({ totalCount, language, onLanguageChange, darkMode, onThemeToggle, t }) {
  return (
    <header className="hero-header border-b border-[var(--border-soft)] bg-[var(--header-bg)]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <a href="#" className="flex min-w-0 items-center gap-3" aria-label={t.brand}>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-[var(--accent)] text-[10px] font-black text-[var(--accent)] shadow-[0_0_16px_var(--accent-glow)]">RSM</span>
          <span className="min-w-0">
            <span className="block truncate text-xs font-bold tracking-wide text-[var(--text-strong)] sm:text-sm">{t.brand}</span>
            <span className="block truncate text-[10px] text-[var(--text-subtle)]">{t.brandSubtitle}</span>
          </span>
        </a>
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex rounded-full border border-[var(--border-color)] bg-[var(--surface)] p-0.5" role="group" aria-label={t.switchLanguage}>
            {['ka', 'en'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => onLanguageChange(option)}
                aria-pressed={language === option}
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition sm:px-3 ${language === option ? 'bg-[var(--accent)] text-[var(--accent-contrast)]' : 'text-[var(--text-muted)] hover:text-[var(--text-strong)]'}`}
              >
                {option === 'ka' ? 'GEO' : 'ENG'}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label={darkMode ? t.switchThemeLight : t.switchThemeDark}
            title={darkMode ? t.switchThemeLight : t.switchThemeDark}
            className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-base transition hover:border-[var(--accent)]"
          >
            {darkMode ? '☀' : '☾'}
          </button>
        </div>
      </nav>
      <div className="mx-auto grid max-w-7xl gap-6 px-5 pb-8 pt-6 sm:px-8 sm:pb-10 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-3xl">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)] sm:text-xs">{t.eyebrow}</p>
          <h1 className="text-3xl font-black leading-tight tracking-tight text-[var(--text-strong)] sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-1 text-lg font-extrabold tracking-wide text-[var(--highlight)] sm:text-2xl">
            {t.titleEnglish}
          </p>
          <p className="mt-3 max-w-xl text-xs leading-5 text-[var(--text-muted)] sm:text-sm">
            {t.intro}
          </p>
        </div>
        <div className="flex items-center gap-3 border-l-2 border-[var(--accent)] pl-3 text-xs leading-5 text-[var(--text-muted)] md:ml-4">
          <span className="text-2xl font-black text-[var(--accent)] sm:text-3xl">{totalCount?.toLocaleString() ?? '—'}</span>
          <span>{t.totalCharacters}</span>
        </div>
      </div>
    </header>
  );
}

function LoadingState({ page, t }) {
  return (
    <div className="flex min-h-64 items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] text-sm font-medium text-[var(--text-muted)]" role="status" aria-live="polite">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--border-color)] border-t-[var(--accent)]" />
      <span>{t.loading.replace('{page}', page)}</span>
    </div>
  );
}

function ErrorState({ message, onRetry, t }) {
  return (
    <div className="rounded-2xl border border-[var(--danger-border)] bg-[var(--danger-bg)] px-6 py-12 text-center" role="alert">
      <h2 className="text-lg font-bold text-[var(--danger-text)]">{t.loadingFailed}</h2>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[var(--text-muted)]">{message}</p>
      <button onClick={onRetry} className="mt-6 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-contrast)] transition hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2">
        {t.retry}
      </button>
    </div>
  );
}

function EmptyState({ hasSearch, onReset, t }) {
  return (
    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-6 py-14 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--highlight)]">Archive</p>
      <h2 className="mt-3 text-lg font-bold text-[var(--text-strong)]">{t.emptyTitle}</h2>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        {hasSearch ? t.emptySearch : t.emptyFilter}
      </p>
      <button onClick={onReset} className="mt-5 text-sm font-bold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:text-[var(--highlight)]">
        {t.resetFilters}
      </button>
    </div>
  );
}

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const [pageInfo, setPageInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [language, setLanguage] = useState('ka');
  const [darkMode, setDarkMode] = useState(true);
  const pageCache = useRef(new Map());
  const characterListRef = useRef(null);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
  }, [darkMode, language]);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page) });
    if (submittedSearch) params.set('name', submittedSearch);
    if (status !== 'all') params.set('status', status);
    const cacheKey = params.toString();
    const cachedData = pageCache.current.get(cacheKey);

    if (cachedData) {
      setCharacters(cachedData.results);
      setPageInfo(cachedData.info);
      setError('');
      setLoading(false);
      return () => controller.abort();
    }

    let timedOut = false;
    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 15000);

    async function loadCharacters() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${API_URL}/?${params.toString()}`, { signal: controller.signal });

        if (response.status === 404) {
          setCharacters([]);
          setPageInfo(null);
          return;
        }
        if (!response.ok) {
          throw new Error(`server:${response.status}`);
        }

        const data = await response.json();
        const result = {
          results: data.results ?? [],
          info: data.info ?? null,
        };
        pageCache.current.set(cacheKey, result);
        setCharacters(result.results);
        setPageInfo(result.info);
      } catch (fetchError) {
        if (timedOut) {
          setError('timeout');
          setLoading(false);
        } else if (fetchError.name !== 'AbortError') {
          setError(fetchError instanceof TypeError ? 'network' : fetchError.message || 'generic');
        }
      } finally {
        clearTimeout(timeoutId);
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadCharacters();
    return () => controller.abort();
  }, [page, retry, status, submittedSearch]);

  const sortedCharacters = useMemo(() => {
    return [...characters].sort((a, b) => {
      const comparison = a.name.localeCompare(b.name);
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [characters, sortOrder]);

  function resetFilters() {
    setSearchQuery('');
    setSubmittedSearch('');
    setStatus('all');
    setPage(1);
  }

  function changePage(nextPage) {
    setPage(nextPage);
    requestAnimationFrame(() => {
      characterListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  return (
    <div className="app-shell" data-theme={darkMode ? 'dark' : 'light'}>
      <Header
        totalCount={pageInfo?.count}
        language={language}
        onLanguageChange={setLanguage}
        darkMode={darkMode}
        onThemeToggle={() => setDarkMode((current) => !current)}
        t={t}
      />
      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        <SearchControls
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onSearch={(query) => {
            setSubmittedSearch(query);
            setPage(1);
          }}
          status={status}
          onStatusChange={(nextStatus) => {
            setStatus(nextStatus);
            setPage(1);
          }}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          resultCount={pageInfo?.count ?? 0}
          language={language}
          t={t}
        />

        {error ? (
          <ErrorState
            message={error === 'timeout' ? t.timeoutError : error === 'network' ? t.networkError : error.startsWith('server:') ? `${language === 'ka' ? 'სერვერის შეცდომა' : 'Server error'}: HTTP ${error.slice(7)}` : t.genericError}
            onRetry={() => setRetry((current) => current + 1)}
            t={t}
          />
        ) : loading && characters.length === 0 ? (
          <LoadingState page={page} t={t} />
        ) : sortedCharacters.length === 0 ? (
          <EmptyState hasSearch={Boolean(submittedSearch)} onReset={resetFilters} t={t} />
        ) : (
          <>
            {loading && (
              <p className="mb-4 text-xs font-medium text-[var(--text-muted)]" role="status" aria-live="polite">
                {t.loading.replace('{page}', page)}
              </p>
            )}
            <CharacterGrid sectionRef={characterListRef} t={t}>
              {sortedCharacters.map((character) => (
                <CharacterCard
                  key={character.id}
                  character={character}
                  onSelect={() => setSelectedCharacter(character)}
                  language={language}
                  t={t}
                />
              ))}
            </CharacterGrid>
            <Pagination
              page={page}
              pageCount={pageInfo?.pages ?? 1}
              resultCount={pageInfo?.count ?? 0}
              loading={loading}
              onPageChange={changePage}
              t={t}
            />
          </>
        )}
      </main>
      <footer className="border-t border-[var(--border-soft)] bg-[var(--header-bg)] px-5 py-6 text-center text-xs text-[var(--text-muted)]">
        {t.source} <a className="font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-2 hover:text-[var(--highlight)]" href="https://rickandmortyapi.com/" target="_blank" rel="noreferrer">Rick and Morty API</a>
      </footer>
      <DetailsModal character={selectedCharacter} onClose={() => setSelectedCharacter(null)} language={language} t={t} />
    </div>
  );
}

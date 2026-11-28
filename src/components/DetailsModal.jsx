import { useEffect } from 'react';
import { getCharacterStatusLabel } from '../utils/characterStatus.js';

export default function DetailsModal({ character, onClose, language, t }) {
  useEffect(() => {
    if (!character) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [character, onClose]);

  if (!character) return null;

  const details = [
    [t.status, getCharacterStatusLabel(character.status, language)],
    [t.species, character.species],
    [t.gender, character.gender],
    [t.origin, character.origin?.name],
    [t.lastLocation, character.location?.name],
    [t.episodes, character.episode?.length ?? 0],
  ];

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="character-title"
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-2xl shadow-black/40"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="დახურვა"
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-lg text-white transition hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        >
          ×
        </button>
        <div className="grid sm:grid-cols-[220px_1fr]">
          <img src={character.image} alt={character.name} className="h-64 w-full bg-[var(--surface)] object-cover sm:h-full" />
          <div className="p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--highlight)]">{t.details} № {character.id}</p>
            <h2 id="character-title" className="mt-2 text-2xl font-black text-[var(--text-strong)]">{character.name}</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">{character.species}{character.type ? ` · ${character.type}` : ''}</p>
            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--border-soft)] pt-5 sm:grid-cols-2">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-subtle)]">{label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{value || t.unknownValue}</dd>
                </div>
              ))}
            </dl>
            <button type="button" onClick={onClose} className="mt-7 w-full rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-bold text-[var(--accent-contrast)] transition hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2">
              {t.close}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

import { getCharacterStatusLabel } from '../utils/characterStatus.js';

function statusStyle(status) {
  if (status === 'Alive') return 'bg-[var(--alive-bg)] text-[var(--alive-text)]';
  if (status === 'Dead') return 'bg-[var(--dead-bg)] text-[var(--dead-text)]';
  return 'bg-[var(--unknown-bg)] text-[var(--unknown-text)]';
}

export default function CharacterCard({ character, onSelect, language, t }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] text-left shadow-md shadow-[var(--shadow-color)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
      aria-label={`${character.name} — ${t.details}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface)]">
        <img
          src={character.image}
          alt={character.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <span className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[10px] font-bold ${statusStyle(character.status)}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {getCharacterStatusLabel(character.status, language)}
        </span>
      </div>
      <div className="p-3.5 sm:p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--highlight)]">{t.record} № {character.id}</p>
        <h3 className="mt-1 truncate text-sm font-bold text-[var(--text-strong)] group-hover:text-[var(--accent)] sm:text-base">{character.name}</h3>
        <p className="mt-1 truncate text-xs text-[var(--text-muted)]">{character.species}{character.type ? ` · ${character.type}` : ''}</p>
        <div className="mt-3 border-t border-[var(--border-soft)] pt-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-subtle)]">{t.lastLocation}</p>
          <p className="mt-1 truncate text-xs font-medium text-[var(--text-primary)]">{character.location?.name || t.unknownValue}</p>
        </div>
      </div>
    </button>
  );
}

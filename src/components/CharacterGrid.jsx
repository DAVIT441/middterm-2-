export default function CharacterGrid({ children, sectionRef, t }) {
  return (
    <section ref={sectionRef} id="character-list" className="scroll-mt-4" aria-label={t.listTitle}>
      <div className="mb-4 flex items-center justify-between border-b border-[var(--border-soft)] pb-3">
        <h2 className="text-sm font-bold text-[var(--text-strong)] sm:text-base">{t.listTitle}</h2>
        <span className="text-xs text-[var(--text-subtle)]">{t.listHint}</span>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {children}
      </div>
    </section>
  );
}

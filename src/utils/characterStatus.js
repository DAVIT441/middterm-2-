export function getCharacterStatusLabel(status, language = 'ka') {
  const labels = {
    ka: { Alive: 'ცოცხალია', Dead: 'გარდაცვლილია', Unknown: 'სტატუსი უცნობია' },
    en: { Alive: 'Alive', Dead: 'Dead', Unknown: 'Unknown status' },
  };

  return labels[language][status] ?? labels[language].Unknown;
}

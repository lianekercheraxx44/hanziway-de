export interface HskLevel {
  level: number;
  name: string;
  words: string;
  cumulative: string;
  tagline: string;
  description: string;
  skills: string[];
  focus: string;
}

export const hskLevels: HskLevel[] = [
  {
    level: 1,
    name: 'HSK 1',
    words: '150',
    cumulative: '150',
    tagline: 'Deine ersten Wörter auf Chinesisch',
    description: 'Der Anfang. Du lernst eine kleine Zahl alltäglicher Wörter und einfacher Sätze kennen und kannst sie verwenden — Begrüßungen, Zahlen, Familie und einfache Bedürfnisse.',
    skills: ['Personen begrüßen und dich vorstellen', 'Einfache Fragen stellen und beantworten', 'Kurze, einfache Sätze lesen'],
    focus: 'Pinyin-Töne, grundlegende Zeichen, Wortstellung',
  },
  {
    level: 2,
    name: 'HSK 2',
    words: '300',
    cumulative: '450',
    tagline: 'Einfache Alltagssituationen meistern',
    description: 'Du sprichst über vertraute Themen: Einkaufen, Essen, Zeit und deinen Alltag. Die Sätze werden etwas länger und nützlicher.',
    skills: ['Über den Alltag sprechen', 'Essen bestellen und Preise fragen', 'Personen und Orte einfach beschreiben'],
    focus: 'Zählwörter, 了, Zeitangaben',
  },
  {
    level: 3,
    name: 'HSK 3',
    words: '600',
    cumulative: '1.050',
    tagline: 'Sicher durch echte Gespräche',
    description: 'Ein großer Schritt. Du kommst auf Reisen mit den meisten Situationen zurecht und kannst Erfahrungen, Pläne und Meinungen einfach ausdrücken.',
    skills: ['Gespräche über vertraute Themen führen', 'Vergangene Ereignisse beschreiben', 'Einfache Meinungen und Gründe äußern'],
    focus: 'Aspektpartikeln, Komplemente, komplexe Sätze',
  },
  {
    level: 4,
    name: 'HSK 4',
    words: '1.200',
    cumulative: '2.250',
    tagline: 'Über mehr Themen sprechen',
    description: 'Du verstehst die Kernaussagen längerer Texte und kannst über abstrakte Themen wie Arbeit, Bildung und Medien sprechen.',
    skills: ['Kurze Nachrichten und Artikel verstehen', 'Über Arbeit und Studium sprechen', 'Gründe nennen und Details geben'],
    focus: 'Konjunktionen, 把-Sätze, Passiv',
  },
  {
    level: 5,
    name: 'HSK 5',
    words: '2.500',
    cumulative: '4.750',
    tagline: 'Sicher lesen und sich ausdrücken',
    description: 'Du kannst Zeitungen und Magazine lesen, Filmen folgen und klare, strukturierte Meinungen zu allgemeinen Themen vertreten.',
    skills: ['Authentische Artikel lesen', 'Gespräche in natürlichem Tempo verstehen', 'Strukturierte kurze Aufsätze schreiben'],
    focus: 'Redewendungen, formale Sprache, Nuancen',
  },
  {
    level: 6,
    name: 'HSK 6',
    words: '5.000',
    cumulative: '9.750',
    tagline: 'Fast muttersprachliches Verständnis',
    description: 'Das höchste Niveau. Du verstehst fast alles, was du liest und hörst, und kannst dich präzise schriftlich und mündlich ausdrücken.',
    skills: ['Komplexe Texte verstehen', 'Ideen präzise ausdrücken', 'Formale und literarische Sprache verwenden'],
    focus: 'Klassische Wendungen, Stil, Präzision',
  },
];

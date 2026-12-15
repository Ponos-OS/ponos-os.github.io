export const eyebrow =
  'text-xs font-semibold tracking-widest text-accent-400 uppercase';
const btn =
  'inline-flex items-center gap-1.5 rounded-full border font-semibold transition duration-150 hover:-translate-y-0.5';
export const btnMd = `${btn} px-5 py-3 text-sm sm:px-6 sm:text-base`;
export const btnSm = `${btn} px-4 py-2 text-sm`;
export const btnSolid =
  'border-transparent bg-accent-500 text-ink-950 shadow-lg shadow-accent-500/30 hover:bg-accent-400';
export const btnGhost =
  'border-ink-600 text-snow hover:border-accent-400 hover:bg-accent-950';
export const cardBase =
  'relative flex flex-col gap-2.5 rounded-2xl border border-ink-700 bg-linear-to-br from-ink-800 to-ink-900 p-5 sm:p-6';
export const cardIndex = 'font-serif text-sm text-accent-400 italic';
export const cardTitle = 'font-serif text-xl font-semibold sm:text-2xl';
export const cardText = 'text-sm text-ink-300 sm:text-base';
export const sectionBase = 'mx-auto max-w-6xl px-6 py-16 md:py-24 lg:py-28';
export const sectionHead = 'reveal mb-10 flex flex-col gap-2.5';
export const sectionTitle = 'text-3xl sm:text-4xl lg:text-5xl';
export const emphasis =
  'bg-linear-to-r from-accent-200 to-accent-500 bg-clip-text text-transparent italic';
export const aboutText =
  'font-serif text-lg leading-relaxed text-ink-200 sm:text-xl';
export const pad = (i: number) => String(i + 1).padStart(2, '0');

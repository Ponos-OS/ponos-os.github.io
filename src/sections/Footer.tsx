import { copy } from '../data/copy';

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-2 border-t border-ink-800 px-6 pt-8 pb-12 text-sm text-ink-400 sm:flex-row sm:gap-8">
      <span>{`© ${currentYear} ${copy.brand}`}</span>
      <span>{copy.footer}</span>
    </footer>
  );
}

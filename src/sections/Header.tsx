import { copy } from '../data/copy';

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 flex items-center justify-between border-b border-ink-600/50 bg-ink-950/75 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-10">
      <a
        className="flex items-center gap-2.5 text-lg font-semibold"
        href="#top"
        aria-label="Ponos-OS home"
      >
        <img
          className="rounded-lg"
          src="/logo.svg"
          alt=""
          width="32"
          height="32"
        />
        <span>{copy.brand}</span>
      </a>
      <nav className="flex gap-4 sm:gap-6 lg:gap-8" aria-label="Primary">
        {copy.navLinks.map((link) => (
          <a
            key={link.href}
            className="text-sm text-ink-300 transition-colors duration-150 hover:text-accent-300 sm:text-base"
            href={link.href}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

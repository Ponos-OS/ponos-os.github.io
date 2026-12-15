import { ArrowUpRight } from '../components/ArrowUpRight';
import { SocialLinks } from '../components/SocialLinks';
import { copy } from '../data/copy';
import { btnGhost, btnMd, btnSolid, emphasis, eyebrow } from '../styles';

export function Hero() {
  const { hero } = copy;

  return (
    <section className="relative grid min-h-hero place-items-center overflow-hidden px-6 pt-24 pb-16 bg-hero sm:pt-28">
      <div
        className="absolute inset-0 hero-grid opacity-35"
        aria-hidden="true"
      />
      <div className="relative flex max-w-4xl animate-rise flex-col items-center gap-6 text-center motion-reduce:animate-none">
        <img
          className="size-20 rounded-3xl shadow-2xl ring-1 shadow-accent-500/40 ring-ink-600 sm:size-24"
          src="/logo.svg"
          alt="Ponos-OS logo"
          width="96"
          height="96"
        />
        <p className={eyebrow}>{hero.eyebrow}</p>
        <h1 className="text-5xl leading-none font-semibold sm:text-6xl lg:text-7xl">
          {hero.turning} <em className={emphasis}>{hero.effort}</em> {hero.into}{' '}
          <em className={emphasis}>{hero.progress}</em>
          {hero.period}
        </h1>
        <p className="max-w-2xl text-lg text-ink-300 sm:text-xl">{hero.lead}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a className={`${btnMd} ${btnSolid}`} href="#projects">
            {hero.explore}
          </a>
          <a
            className={`${btnMd} ${btnGhost}`}
            href="https://github.com/Ponos-OS"
            target="_blank"
            rel="noopener noreferrer"
          >
            {hero.github} <ArrowUpRight size={16} />
          </a>
        </div>
        <SocialLinks />
      </div>
    </section>
  );
}

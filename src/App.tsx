import { useEffect } from 'react';

import { ArrowUpRight } from './components/Icons';
import { SocialLinks } from './components/SocialLinks';
import projectGroups from './data/projects.json';

interface Project {
  name: string;
  alt: string;
  description: string;
  links: { buttonName: string; address: string }[];
}

const projects: Project[] =
  projectGroups.find((group) => group.type === 'org')?.projects ?? [];

const principles = [
  {
    title: 'Effort that compounds',
    text: 'Learning, writing and making are hard work. We build tools that make each hour of effort count for more.',
  },
  {
    title: 'Thoughtful by default',
    text: 'Small, focused and carefully designed. We would rather do one thing well than pile on features.',
  },
  {
    title: 'Open where it counts',
    text: 'Many of our projects are open source on GitHub. Use them, learn from them, fork them, or help us improve them.',
  },
];

const eyebrow =
  'text-xs font-semibold tracking-widest text-accent-400 uppercase';
const btn =
  'inline-flex items-center gap-1.5 rounded-full border font-semibold transition duration-150 hover:-translate-y-0.5';
const btnMd = `${btn} px-5 py-3 text-sm sm:px-6 sm:text-base`;
const btnSm = `${btn} px-4 py-2 text-sm`;
const btnSolid =
  'border-transparent bg-accent-500 text-ink-950 shadow-lg shadow-accent-500/30 hover:bg-accent-400';
const btnGhost =
  'border-ink-600 text-snow hover:border-accent-400 hover:bg-accent-950';
const cardBase =
  'relative flex flex-col gap-2.5 rounded-2xl border border-ink-700 bg-linear-to-br from-ink-800 to-ink-900 p-5 sm:p-6';
const cardIndex = 'font-serif text-sm text-accent-400 italic';
const cardTitle = 'font-serif text-xl font-semibold sm:text-2xl';
const cardText = 'text-sm text-ink-300 sm:text-base';
const sectionBase = 'mx-auto max-w-6xl px-6 py-16 md:py-24 lg:py-28';
const sectionHead = 'reveal mb-10 flex flex-col gap-2.5';
const sectionTitle = 'text-3xl sm:text-4xl lg:text-5xl';
const emphasis =
  'bg-linear-to-r from-accent-200 to-accent-500 bg-clip-text text-transparent italic';
const aboutText = 'font-serif text-lg leading-relaxed text-ink-200 sm:text-xl';

const currentYear = new Date().getFullYear();
const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#connect', label: 'Connect' },
];
const pad = (i: number) => String(i + 1).padStart(2, '0');

/** Fades `.reveal` elements in as they scroll into view. */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function App() {
  useReveal();

  return (
    <>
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
          <span>Ponos-OS</span>
        </a>
        <nav className="flex gap-4 sm:gap-6 lg:gap-8" aria-label="Primary">
          {navLinks.map((link) => (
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

      <main id="top">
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
            <p className={eyebrow}>Tools for learning & creativity</p>
            <h1 className="text-5xl leading-none font-semibold sm:text-6xl lg:text-7xl">
              Turning <em className={emphasis}>effort</em> into{' '}
              <em className={emphasis}>progress</em>.
            </h1>
            <p className="max-w-2xl text-lg text-ink-300 sm:text-xl">
              Ponos-OS builds thoughtful tools for learning, creativity, and
              wellbeing. From a novel reader with an AI companion to templates
              that get you started right.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a className={`${btnMd} ${btnSolid}`} href="#projects">
                Explore projects
              </a>
              <a
                className={`${btnMd} ${btnGhost}`}
                href="https://github.com/Ponos-OS"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight size={16} />
              </a>
            </div>
            <SocialLinks />
          </div>
        </section>

        <section id="projects" className={sectionBase}>
          <div className={sectionHead}>
            <p className={eyebrow}>What we make</p>
            <h2 className={sectionTitle}>Projects</h2>
            <p className="max-w-xl text-ink-300">
              A growing family of apps, services and templates. Most of them
              work together around{' '}
              <strong className="font-semibold text-accent-300">
                smart-novel
              </strong>
              .
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <article
                className={`${cardBase} reveal transition duration-200 hover:-translate-y-1 hover:border-accent-600 hover:shadow-2xl hover:shadow-accent-500/20`}
                key={project.name}
              >
                <span className={cardIndex}>{pad(i)}</span>
                <h3 className={cardTitle}>{project.name}</h3>
                <p className={cardText}>{project.description}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  {project.links.map((link, j) => (
                    <a
                      key={link.address}
                      className={`${btnSm} ${j === 0 ? btnSolid : btnGhost}`}
                      href={link.address}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.buttonName}: ${project.alt}`}
                    >
                      {link.buttonName} <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="about"
          className={`${sectionBase} border-t border-ink-800`}
        >
          <div className={sectionHead}>
            <p className={eyebrow}>Who we are</p>
            <h2 className={sectionTitle}>About us</h2>
          </div>
          <div className="mb-12 grid max-w-3xl reveal gap-5">
            <p className={aboutText}>
              <strong className="text-accent-300">Ponos</strong> (πόνος) is the
              Greek word for toil, the labour behind every worthwhile thing. We
              think that toil deserves good tools. Ponos-OS is where we build
              them: software that helps people learn something new, make
              something of their own, and look after themselves while they do
              it.
            </p>
            <p className={aboutText}>
              We are a small team, so we pick our battles. Each project is
              shaped by real use and kept as simple as it can be. Some are open
              source, some are commercial, and we are upfront about which is
              which.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {principles.map((p, i) => (
              <div className={`${cardBase} reveal`} key={p.title}>
                <span className={cardIndex}>{pad(i)}</span>
                <h3 className={cardTitle}>{p.title}</h3>
                <p className={cardText}>{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="connect" className={sectionBase}>
          <div className="flex reveal flex-col items-center gap-4 rounded-3xl border border-ink-700 px-6 py-10 text-center bg-connect sm:py-14 lg:py-16">
            <h2 className={sectionTitle}>Let's talk</h2>
            <p className="text-ink-300">
              Questions, ideas, or want to contribute? Reach out on any of
              these.
            </p>
            <SocialLinks />
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-2 border-t border-ink-800 px-6 pt-8 pb-12 text-sm text-ink-400 sm:flex-row sm:gap-8">
        <span>© {currentYear} Ponos-OS</span>
        <span>Built with care, one effort at a time.</span>
      </footer>
    </>
  );
}

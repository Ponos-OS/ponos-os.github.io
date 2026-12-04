import { ArrowUpRight } from './components/Icons';
import { useEffect } from 'react';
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

const currentYear = new Date().getFullYear();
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
      <header className="nav">
        <a className="brand" href="#top" aria-label="Ponos-OS home">
          <img src="/logo.svg" alt="" width="32" height="32" />
          <span>Ponos-OS</span>
        </a>
        <nav aria-label="Primary">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#connect">Connect</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-inner">
            <img
              className="hero-logo"
              src="/logo.svg"
              alt="Ponos-OS logo"
              width="96"
              height="96"
            />
            <p className="eyebrow">Tools for learning & creativity</p>
            <h1>
              Turning <em>effort</em> into <em>progress</em>.
            </h1>
            <p className="lead">
              Ponos-OS builds thoughtful tools for learning, creativity, and
              wellbeing. From a novel reader with an AI companion to templates
              that get you started right.
            </p>
            <div className="hero-cta">
              <a className="btn btn-solid" href="#projects">
                Explore projects
              </a>
              <a
                className="btn btn-ghost"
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

        <section id="projects" className="section">
          <div className="section-head reveal">
            <p className="eyebrow">What we make</p>
            <h2>Projects</h2>
            <p className="section-lead">
              A growing family of apps, services and templates. Most of them
              work together around <strong>smart-novel</strong>.
            </p>
          </div>
          <div className="grid">
            {projects.map((project, i) => (
              <article className="card reveal" key={project.name}>
                <span className="card-index">{pad(i)}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="card-links">
                  {project.links.map((link, j) => (
                    <a
                      key={link.address}
                      className={`btn btn-sm ${j === 0 ? 'btn-solid' : 'btn-ghost'}`}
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

        <section id="about" className="section about">
          <div className="section-head reveal">
            <p className="eyebrow">Who we are</p>
            <h2>About us</h2>
          </div>
          <div className="about-body reveal">
            <p className="about-text">
              <strong>Ponos</strong> (πόνος) is the Greek word for toil, the
              labour behind every worthwhile thing. We think that toil deserves
              good tools. Ponos-OS is where we build them: software that helps
              people learn something new, make something of their own, and look
              after themselves while they do it.
            </p>
            <p className="about-text">
              We are a small team, so we pick our battles. Each project is
              shaped by real use and kept as simple as it can be. Some are open
              source, some are commercial, and we are upfront about which is
              which.
            </p>
          </div>
          <div className="principles">
            {principles.map((p, i) => (
              <div className="principle reveal" key={p.title}>
                <span className="card-index">{pad(i)}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="connect" className="section connect">
          <div className="connect-card reveal">
            <h2>Let's talk</h2>
            <p>
              Questions, ideas, or want to contribute? Reach out on any of
              these.
            </p>
            <SocialLinks />
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {currentYear} Ponos-OS</span>
        <span>Built with care, one effort at a time.</span>
      </footer>
    </>
  );
}

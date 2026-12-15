import { ArrowUpRight } from '../components/ArrowUpRight';
import { copy } from '../data/copy';
import projectGroups from '../data/projects.json';
import {
  btnGhost,
  btnSm,
  btnSolid,
  cardBase,
  cardIndex,
  cardText,
  cardTitle,
  eyebrow,
  pad,
  sectionBase,
  sectionHead,
  sectionTitle,
} from '../styles';

interface Project {
  name: string;
  alt: string;
  description: string;
  links: { buttonName: string; address: string }[];
}

const projects: Project[] =
  projectGroups.find((group) => group.type === 'org')?.projects ?? [];

export function Projects() {
  const { projects: text } = copy;

  return (
    <section id="projects" className={sectionBase}>
      <div className={sectionHead}>
        <p className={eyebrow}>{text.eyebrow}</p>
        <h2 className={sectionTitle}>{text.title}</h2>
        <p className="max-w-xl text-ink-300">
          {text.lead}{' '}
          <strong className="font-semibold text-accent-300">
            {text.highlight}
          </strong>
          {text.period}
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
  );
}

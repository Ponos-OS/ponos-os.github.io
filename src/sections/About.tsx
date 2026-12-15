import { copy } from '../data/copy';
import {
  aboutText,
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

export function About() {
  const { about, principles } = copy;

  return (
    <section id="about" className={`${sectionBase} border-t border-ink-800`}>
      <div className={sectionHead}>
        <p className={eyebrow}>{about.eyebrow}</p>
        <h2 className={sectionTitle}>{about.title}</h2>
      </div>
      <div className="mb-12 grid max-w-3xl reveal gap-5">
        <p className={aboutText}>
          <strong className="text-accent-300">{about.ponos}</strong>{' '}
          {about.greek} {about.p1}
        </p>
        <p className={aboutText}>{about.p2}</p>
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
  );
}

import { SocialLinks } from '../components/SocialLinks';
import { copy } from '../data/copy';
import { sectionBase, sectionTitle } from '../styles';

export function Connect() {
  return (
    <section id="connect" className={sectionBase}>
      <div className="flex reveal flex-col items-center gap-4 rounded-3xl border border-ink-700 px-6 py-10 text-center bg-connect sm:py-14 lg:py-16">
        <h2 className={sectionTitle}>{copy.connect.title}</h2>
        <p className="text-ink-300">{copy.connect.text}</p>
        <SocialLinks />
      </div>
    </section>
  );
}

import { useEffect } from 'react';
import { useParams } from 'react-router';

import { copy } from './data/copy';
import policies from './data/policies.json';

interface PolicyVersion {
  updated: string;
  intro: string;
  contact: string;
  sections: { heading: string; paragraphs: string[] }[];
}
interface GamePolicies {
  name: string;
  versions: Record<string, PolicyVersion>;
}

const para = 'mb-4 leading-relaxed text-ink-300';
const main = 'mx-auto max-w-3xl px-5 pt-12 pb-16 sm:px-6 sm:pt-16';
const heading = 'mb-2 text-3xl leading-tight sm:text-4xl';
const games: Record<string, GamePolicies> = policies;

export function PrivacyPolicy() {
  const { game = '', version = '' } = useParams();
  const policy = Object.hasOwn(games, game) ? games[game] : undefined;
  const content =
    policy && Object.hasOwn(policy.versions, version)
      ? policy.versions[version]
      : undefined;
  const title = policy
    ? `Privacy Policy for ${policy.name}`
    : 'Privacy policy not found';

  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | Ponos-OS`;
    return () => {
      document.title = previous;
    };
  }, [title]);

  if (!policy || !content) {
    return (
      <main className={main}>
        <h1 className={heading}>{title}</h1>
        <p className={para}>{copy.notFound}</p>
      </main>
    );
  }

  return (
    <main className={main}>
      <h1 className={heading}>{title}</h1>
      <p className="mb-4 text-sm text-ink-400">
        {`${copy.version} ${version.replace(/^v/, '')} · ${copy.lastUpdated} ${content.updated}`}
      </p>
      <p className={para}>
        {content.intro} {copy.contact}{' '}
        <a
          className="text-accent-300 underline underline-offset-4"
          href={`mailto:${content.contact}`}
        >
          {content.contact}
        </a>
        {'.'}
      </p>
      {content.sections.map((section) => (
        <section key={section.heading}>
          <h2 className="mt-8 mb-2 text-xl sm:text-2xl">{section.heading}</h2>
          {section.paragraphs.map((text) => (
            <p className={para} key={text}>
              {text}
            </p>
          ))}
        </section>
      ))}
    </main>
  );
}

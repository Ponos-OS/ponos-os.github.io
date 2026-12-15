import { useEffect } from 'react';
import { useParams } from 'react-router';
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
      <main className="policy">
        <h1>{title}</h1>
        <p>We couldn't find that policy version.</p>
      </main>
    );
  }

  return (
    <main className="policy">
      <h1>{title}</h1>
      <p className="updated">
        Version {version.replace(/^v/, '')} · Last updated: {content.updated}
      </p>
      <p>
        {content.intro} Contact:{' '}
        <a href={`mailto:${content.contact}`}>{content.contact}</a>.
      </p>
      {content.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </section>
      ))}
    </main>
  );
}

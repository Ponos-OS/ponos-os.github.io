import type { ReactNode } from 'react';

import {
  siDevdotto,
  siFacebook,
  siGithub,
  siInstagram,
  siReddit,
  siX,
} from 'simple-icons';

import { AtSign } from './Icons';

// Brand logos come from simple-icons.
function BrandIcon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

// simple-icons has no LinkedIn logo.
const linkedInPath =
  'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z';

interface SocialLink {
  title: string;
  href: string;
  icon: ReactNode;
}

const socialLinks: SocialLink[] = [
  {
    title: 'GitHub',
    href: 'https://github.com/Ponos-OS',
    icon: <BrandIcon path={siGithub.path} />,
  },
  {
    title: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kasir-barati/',
    icon: <BrandIcon path={linkedInPath} />,
  },
  {
    title: 'Email',
    href: 'mailto:kasir.barati@gmail.com',
    icon: <AtSign />,
  },
  {
    title: 'Reddit',
    href: 'https://www.reddit.com/user/m-jawad-b-khorasani',
    icon: <BrandIcon path={siReddit.path} />,
  },
  {
    title: 'X',
    href: 'https://x.com/kasir_barati',
    icon: <BrandIcon path={siX.path} />,
  },
  {
    title: 'Facebook',
    href: 'https://www.facebook.com/Ponos.OS.Studio',
    icon: <BrandIcon path={siFacebook.path} />,
  },
  {
    title: 'Instagram',
    href: 'https://www.instagram.com/node.js.developers.kh/',
    icon: <BrandIcon path={siInstagram.path} />,
  },
  {
    title: 'Dev.to',
    href: 'https://dev.to/kasir-barati',
    icon: <BrandIcon path={siDevdotto.path} />,
  },
];

export function SocialLinks() {
  return (
    <ul
      className="flex flex-wrap justify-center gap-2"
      aria-label="Social media"
    >
      {socialLinks.map((link) => (
        <li key={link.title}>
          <a
            className="group relative grid size-11 place-items-center rounded-full border border-ink-700 bg-ink-900 text-ink-300 transition duration-150 hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-300"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.title}
          >
            {link.icon}
            <span
              className="pointer-events-none absolute bottom-full mb-2 translate-y-1 rounded-md bg-ink-700 px-2 py-0.5 text-xs whitespace-nowrap text-snow opacity-0 transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              aria-hidden="true"
            >
              {link.title}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

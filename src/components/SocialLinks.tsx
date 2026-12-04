import { AtSign } from './Icons';
import type { ReactNode } from 'react';
import {
    siDevdotto,
    siFacebook,
    siGithub,
    siInstagram,
    siReddit,
    siX,
} from 'simple-icons';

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
        <ul className="socials" aria-label="Social media">
            {socialLinks.map((link) => (
                <li key={link.title}>
                    <a
                        className="social"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.title}
                    >
                        {link.icon}
                        <span className="tip" aria-hidden="true">
                            {link.title}
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    );
}

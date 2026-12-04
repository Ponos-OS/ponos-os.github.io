import type { ReactNode } from 'react';

function StrokeIcon({ size, children }: { size: number; children: ReactNode }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {children}
        </svg>
    );
}

export function ArrowUpRight({ size = 16 }: { size?: number }) {
    return (
        <StrokeIcon size={size}>
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
        </StrokeIcon>
    );
}

export function AtSign({ size = 22 }: { size?: number }) {
    return (
        <StrokeIcon size={size}>
            <circle cx="12" cy="12" r="4" />
            <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
        </StrokeIcon>
    );
}

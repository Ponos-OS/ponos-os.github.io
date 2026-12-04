# [ponos-os.github.io](https://ponos-os.github.io/)

Landing page for Ponos-OS. A single page built with Vite, React and TypeScript, deployed to GitHub Pages.

## Development

```bash
pnpm install
pnpm dev
```

| Command             | What it does                      |
| ------------------- | --------------------------------- |
| `pnpm build`        | Lint (oxlint), type-check, bundle |
| `pnpm lint`         | Run oxlint                        |
| `pnpm format`       | Format with oxfmt                 |
| `pnpm format:check` | Check formatting                  |

Pushing to `main` builds the site and publishes `dist/` to the `gh-pages` branch.

The project list lives in `src/data/projects.json`.

## License

Copyright (c) 2026 Ponos-OS

The source code is released under the [MIT License](../LICENSE).

These are NOT covered by the MIT License, and all rights are reserved:

- The Ponos-OS name, logo and cover image (`public/logo.png`, `public/logo.svg`, `public/cover.png`). Do not use them in a way that implies endorsement by or affiliation with Ponos-OS.
- The written copy of the site, such as the intro and the About section (`src/App.tsx`).

Each project listed on the site is governed by the license in its own repository.

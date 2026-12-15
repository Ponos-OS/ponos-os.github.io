// GitHub Pages can't rewrite routes, so emit the SPA shell at every client
// route (HTTP 200 on direct load) and as 404.html (catch-all for the rest).
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const policies = JSON.parse(
  readFileSync(new URL('../src/data/policies.json', import.meta.url), 'utf8'),
);
const routes = Object.entries(policies).flatMap(([game, { versions }]) =>
  Object.keys(versions).map(
    (version) => `games/${game}/privacy-policy/${version}`,
  ),
);

copyFileSync(join(dist, 'index.html'), join(dist, '404.html'));
for (const route of routes) {
  const target = join(dist, route, 'index.html');
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(join(dist, 'index.html'), target);
}

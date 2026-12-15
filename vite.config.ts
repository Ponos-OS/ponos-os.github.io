import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

// The dev server doesn't serve a public/ directory's index.html. GitHub Pages
// does, so mirror it: /a/b redirects to /a/b/, and /a/b/ serves a/b/index.html.
function publicDirectoryIndex(): Plugin {
  return {
    name: 'public-directory-index',
    configureServer(server) {
      const publicDir = join(server.config.root, 'public');
      server.middlewares.use((req, res, next) => {
        const path = new URL(req.url ?? '/', 'http://localhost').pathname;
        const directory = join(publicDir, decodeURIComponent(path));
        const hasIndex =
          path !== '/' &&
          directory.startsWith(publicDir) &&
          existsSync(directory) &&
          statSync(directory).isDirectory() &&
          existsSync(join(directory, 'index.html'));
        if (!hasIndex) {
          return next();
        }
        if (!path.endsWith('/')) {
          res.statusCode = 301;
          res.setHeader('Location', `${path}/`);
          return res.end();
        }
        req.url = `${path}index.html`;
        return next();
      });
    },
  };
}

// Served from the root of https://ponos-os.github.io/
export default defineConfig({
  base: '/',
  // Pages under public/ (e.g. generated policies) are plain HTML files, so
  // don't fall back to the app's index.html for their directory URLs.
  appType: 'mpa',
  plugins: [react(), tailwindcss(), publicDirectoryIndex()],
});

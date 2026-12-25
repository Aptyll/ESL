import { renameSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

/**
 * GitHub Pages serves the root of the main branch, so the index.html there must be the built page.
 * The page's source is app.html. The dev server shows it at "/", and a build names it index.html.
 */
function appPage(): Plugin {
  let out = 'dist';
  return {
    name: 'app-page',
    configResolved: (c) => void (out = c.build.outDir),
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') req.url = '/app.html';
        next();
      });
    },
    closeBundle: () => renameSync(`${out}/app.html`, `${out}/index.html`),
  };
}

export default defineConfig({
  // Relative paths, so the built site works from any folder or host.
  base: './',
  plugins: [react(), appPage()],
  build: { rollupOptions: { input: 'app.html' } },
  test: { include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'content/**/*.test.mjs'] },
});

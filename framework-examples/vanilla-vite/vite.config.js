import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const PAGES = ['kitchen-sink', 'forms', 'events'];

// Serves /forms as /forms/ (dev and preview), so every example app exposes the same
// route without a trailing slash. A production static host needs the equivalent rule.
function cleanUrls() {
  const rewrite = (req, _res, next) => {
    const [path, query] = req.url.split('?');
    if (PAGES.some((page) => path === `/${page}`)) {
      req.url = `${path}/${query ? `?${query}` : ''}`;
    }
    next();
  };
  return {
    name: 'clean-urls',
    configureServer(server) { server.middlewares.use(rewrite); },
    configurePreviewServer(server) { server.middlewares.use(rewrite); },
  };
}

// Multi-page app: one HTML entry per route (same routes as every other framework example).
export default defineConfig({
  appType: 'mpa',
  plugins: [cleanUrls()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        ...Object.fromEntries(PAGES.map((page) => [
          page, resolve(import.meta.dirname, `${page}/index.html`),
        ])),
      },
    },
  },
});

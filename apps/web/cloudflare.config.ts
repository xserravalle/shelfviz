import { defineConfig } from 'cf/config';

/**
 * Cloudflare Workers Static Assets configuration for the ShelfViz web app.
 * Uses Workers Static Assets (not legacy Pages) so SPA routing and future
 * Hono API Workers share one platform.
 */
export default defineConfig({
  worker: {
    name: 'shelfviz-web',
    compatibilityDate: '2026-12-30',
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
});

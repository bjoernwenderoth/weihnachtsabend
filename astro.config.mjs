// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL und BASE_PATH werden beim Deploy von GitHub Actions gesetzt
// (siehe .github/workflows/deploy.yml). Lokal läuft die Seite unter "/".
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
});

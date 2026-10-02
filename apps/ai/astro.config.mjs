import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createSitemapConfig } from '@sneat/astro/scripts/sitemap.mjs';

const SITE = 'https://datatug.ai';
// Keep in sync with src/i18n/config.ts (astro.config cannot import the TS module).
const LOCALES = ['en', 'ru'];
const DEFAULT_LOCALE = 'en';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  server: { port: 4331 },
  devToolbar: { enabled: false },
  // Astro i18n routing gives components Astro.currentLocale for free.
  i18n: { defaultLocale: DEFAULT_LOCALE, locales: LOCALES, routing: { prefixDefaultLocale: false } },
  integrations: [sitemap(createSitemapConfig({ site: SITE, locales: LOCALES, defaultLocale: DEFAULT_LOCALE }))],
  vite: { ssr: { noExternal: ['@datatug/site-kit', '@sneat/astro'] } },
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createSitemapConfig } from '@sneat/astro/scripts/sitemap.mjs';

import { copyFileSync, cpSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { LOCALES, DEFAULT_LOCALE } from './locales.mjs';

const SITE = 'https://datatug.ai';

/**
 * The hero prototypes (/directions/*) and their photoreal artwork are a design
 * record, not part of the site: they are built only when PREVIEW_ROUTES=1.
 * A production build has neither the routes nor the images.
 */
const PREVIEWS = process.env.PREVIEW_ROUTES === '1';
const previews = {
  name: 'datatug-previews',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      for (const d of ['a', 'b', 'c', 'h1', 'h2', 'h3']) injectRoute({ pattern: `/directions/${d}`, entrypoint: `./src/previews/${d}.astro` });
    },
    'astro:build:done': ({ dir }) => cpSync(new URL('./preview/img/', import.meta.url), fileURLToPath(new URL('./img/', dir)), { recursive: true }),
  },
};

/**
 * The edge rules, written next to the pages (there is no worker script).
 * dist/_headers for Workers Assets: security headers on every response, a long
 * immutable cache for the content-hashed files in /_astro/, and, until launch,
 * `X-Robots-Tag: noindex`. Indexing is OFF by default: set PUBLIC_SITE_INDEXABLE=true
 * in the launch build to drop the header (and the robots meta tag in Page.astro).
 */
const INDEXABLE = ['true', '1'].includes(process.env.PUBLIC_SITE_INDEXABLE ?? '');
const APP_ORIGIN = new URL(process.env.PUBLIC_DATATUG_APP_URL?.trim() || 'https://datatug.app').origin;
const CSP = [
  "default-src 'self'",
  // inline: the no-flash theme bootstrap and JSON-LD; no third-party script is loaded
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  // data: is the AG Grid icon font, which the grid inlines
  "font-src 'self' data:",
  "connect-src 'self'",
  `form-action 'self' ${APP_ORIGIN}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join('; ');
const headers = {
  name: 'datatug-edge-rules',
  hooks: {
    'astro:build:done': ({ dir }) => {
      // The default locale has no prefix: /en and /en/ are not pages, they fold into the root.
      writeFileSync(new URL('./_redirects', dir), `/${DEFAULT_LOCALE} / 301\n/${DEFAULT_LOCALE}/ / 301\n`);
      // Workers Assets serves the nearest 404.html up the tree. Astro writes /ru/404/index.html, so give
      // each locale folder its own 404.html and a miss under /ru/ gets the Russian page.
      for (const l of LOCALES.filter((x) => x !== DEFAULT_LOCALE)) copyFileSync(new URL(`./${l}/404/index.html`, dir), new URL(`./${l}/404.html`, dir));
      writeFileSync(
        new URL('./_headers', dir),
        [
          '/*',
          '  X-Content-Type-Options: nosniff',
          '  X-Frame-Options: DENY',
          '  Referrer-Policy: strict-origin-when-cross-origin',
          '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
          '  Strict-Transport-Security: max-age=31536000; includeSubDomains',
          `  Content-Security-Policy: ${CSP}`,
          ...(INDEXABLE ? [] : ['  X-Robots-Tag: noindex']),
          '',
          '/_astro/*',
          '  Cache-Control: public, max-age=31536000, immutable',
          '',
          '/img/*',
          '  Cache-Control: public, max-age=604800, stale-while-revalidate=2592000',
          '',
        ].join('\n'),
      );
    },
  },
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  // Styles are inlined: one request fewer on the critical path matters more here than caching ~20 kB (gzip) of CSS.
  build: { format: 'directory', inlineStylesheets: 'always' },
  server: { port: 4331 },
  devToolbar: { enabled: false },
  // Astro i18n routing gives components Astro.currentLocale for free.
  i18n: { defaultLocale: DEFAULT_LOCALE, locales: LOCALES, routing: { prefixDefaultLocale: false } },
  // /kit/* are the component examples: noindex, and kept out of the sitemap (as are the previews).
  integrations: [...(PREVIEWS ? [previews] : []), headers, sitemap(createSitemapConfig({ site: SITE, locales: LOCALES, defaultLocale: DEFAULT_LOCALE, exclude: ['/directions/', '/kit/'] }))],
  vite: { ssr: { noExternal: ['@datatug/site-kit', '@sneat/astro'] } },
});

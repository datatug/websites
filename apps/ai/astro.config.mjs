import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createSitemapConfig } from '@sneat/astro/scripts/sitemap.mjs';

import { copyFileSync, writeFileSync } from 'node:fs';

import { analyticsCsp, keepConsentScriptExternal, MEASUREMENT_IDS } from '@datatug/site-kit/analytics/sites.mjs';
import { embeddedUnicodeTrie } from '@datatug/site-kit/scripts/embedded-unicode-trie.mjs';
import { LOCALES, DEFAULT_LOCALE } from './locales.mjs';
import { tugqlLinks } from '@datatug/site-kit/scripts/tugql-links.mjs';

const SITE = 'https://datatug.ai';

/**
 * Component examples that are not part of the site (today: /kit/ask-io/, the
 * proof that the kit's composer can be themed with datatug.io's tokens) are built
 * only when PREVIEW_ROUTES=1. A production build has no such route; CI builds with
 * the flag once, to run the test that guards the reuse.
 */
const PREVIEWS = process.env.PREVIEW_ROUTES === '1';
const previews = {
  name: 'datatug-previews',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      injectRoute({ pattern: '/kit/ask-io', entrypoint: './src/previews/ask-io.astro' });
    },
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
// Google Analytics sources join the policy only when the site has a measurement ID (analytics/sites.mjs).
const ga = analyticsCsp(MEASUREMENT_IDS.ai);
const CSP = [
  "default-src 'self'",
  // inline: the no-flash theme bootstrap and JSON-LD; feedback is separate from consent-gated GA.
  ["script-src 'self' 'unsafe-inline'", ...ga.script, 'https://improveit.now'].join(' '),
  // the Perimeter section's film (the kit's VideoThumb): the privacy-enhanced YouTube player, loaded only after a click
  "frame-src https://www.youtube-nocookie.com https://improveit.now",
  "style-src 'self' 'unsafe-inline'",
  ["img-src 'self' data:", ...ga.img].join(' '),
  // data: is the AG Grid icon font, which the grid inlines
  "font-src 'self' data:",
  ["connect-src 'self'", ...ga.connect].join(' '),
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
          // The agent install guides (src/install/guides.ts) are raw Markdown for agents to read, never HTML.
          ...['/install-skills.md', '/install-perimeter.md'].flatMap((p) => [p, '  Content-Type: text/markdown; charset=utf-8', '  Cache-Control: public, max-age=300', '']),
          // /llms.txt is plain text for agents (public/llms.txt), never the HTML 404 or an app shell.
          '/llms.txt',
          '  Content-Type: text/plain; charset=utf-8',
          '  Cache-Control: public, max-age=0, must-revalidate',
          '',
        ].join('\n'),
      );
    },
  },
};

/**
 * @sneat/astro's createSitemapConfig writes the default locale's alternate as /en/<route>/ for every route but the
 * home page, and with prefixDefaultLocale: false there is no /en/<route>/ (only /en/ folds into the root): the cluster would
 * point at pages that do not exist. Rewrite it to the unprefixed route. tests/unit/dist.test.mjs checks that every
 * address in the sitemap is a built page.
 */
/** Pages that exist in some languages only: the ETL landing, English and Russian (src/i18n/etl-page.ts, the kit's ETL_LOCALES; repeated here because this file cannot import TypeScript), and the English-only article. */
const PARTIAL_PAGES = [
  { route: '/etl/', locales: ['en', 'ru'] },
  { route: '/learn/give-your-ai-agent-access-to-data/', locales: ['en'] },
];
const sitemapConfig = createSitemapConfig({ site: SITE, locales: LOCALES, defaultLocale: DEFAULT_LOCALE, exclude: ['/kit/'] });
const serializeCluster = sitemapConfig.serialize;
sitemapConfig.serialize = (item) => {
  const out = serializeCluster(item);
  const prefixed = `${SITE}/${DEFAULT_LOCALE}/`;
  if (out.links) out.links = out.links.map((l) => (l.url.startsWith(prefixed) ? { ...l, url: `${SITE}/${l.url.slice(prefixed.length)}` } : l));
  // A page in some languages only names those and x-default, as its <head> does (layouts/Page.astro, `locales`), not a cluster of fourteen.
  const { pathname } = new URL(item.url);
  const page = PARTIAL_PAGES.find((p) => p.locales.some((l) => pathname === (l === DEFAULT_LOCALE ? p.route : `/${l}${p.route}`)));
  if (page) {
    const address = (l) => `${SITE}${l === DEFAULT_LOCALE ? '' : `/${l}`}${page.route}`;
    out.links = [...page.locales.map((l) => ({ lang: l, url: address(l) })), { lang: 'x-default', url: address(DEFAULT_LOCALE) }];
  }
  return out;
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
  // /kit/* are the component examples (PREVIEW_ROUTES only): noindex, and kept out of the sitemap.
  integrations: [tugqlLinks(), ...(PREVIEWS ? [previews] : []), headers, sitemap(sitemapConfig)],
  vite: { plugins: [embeddedUnicodeTrie()], build: { assetsInlineLimit: keepConsentScriptExternal }, ssr: { noExternal: ['@datatug/site-kit', '@sneat/astro'] } },
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createSitemapConfig } from '@sneat/astro/scripts/sitemap.mjs';
import { copyFileSync, writeFileSync } from 'node:fs';
import { analyticsCsp, keepConsentScriptExternal, MEASUREMENT_IDS } from '@datatug/site-kit/analytics/sites.mjs';
import { embeddedUnicodeTrie } from '@datatug/site-kit/scripts/embedded-unicode-trie.mjs';
import { LOCALES, DEFAULT_LOCALE } from './locales.mjs';
import { tugqlLinks } from '@datatug/site-kit/scripts/tugql-links.mjs';

const SITE = 'https://datatug.app';

/**
 * Indexing is OFF by default (step 1 of docs: the landing appears beside the app, nobody links to it): every page carries
 * `<meta name="robots" content="noindex">` (src/layouts/Layout.astro) and every response `X-Robots-Tag: noindex` (the
 * `_headers` file below). Set PUBLIC_SITE_INDEXABLE=true or 1 in the launch build to drop both. robots.txt never blocks
 * crawling: a crawler that cannot fetch a page cannot see its noindex.
 */
const INDEXABLE = ['true', '1'].includes(process.env.PUBLIC_SITE_INDEXABLE ?? '');
const APP_ORIGIN = new URL(process.env.PUBLIC_DATATUG_APP_URL?.trim() || SITE).origin;
// Google Analytics (consent-gated, see packages/site-kit/src/analytics): its sources are allowed in the policy, but the page
// only requests them after a visitor accepts the banner.
const ga = analyticsCsp(MEASUREMENT_IDS.app);
const CSP = [
  "default-src 'self'",
  // inline: the `js` class and old-link forwarder. ImproveIt is feedback; gtag.js loads only after analytics consent.
  ["script-src 'self' 'unsafe-inline'", ...ga.script, 'https://improveit.now'].join(' '),
  "style-src 'self' 'unsafe-inline'",
  ["img-src 'self' data:", ...ga.img].join(' '),
  "font-src 'self'",
  // the home page's intro video: the privacy-enhanced YouTube player, loaded only after a click (IntroVideo.astro)
  "frame-src https://www.youtube-nocookie.com https://improveit.now",
  ["connect-src 'self'", ...ga.connect].join(' '),
  `form-action 'self' ${APP_ORIGIN}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join('; ');
/**
 * Lesson pages that carry a click-to-load QueryDock embed (src/components/learn/QueryDockEmbed.astro). Only these pages
 * may frame https://querydock.run; every other page keeps CSP exactly as above. Their `_headers` rule detaches the
 * site-wide policy and sets this one (two Content-Security-Policy values would intersect, never widen).
 */
export const QUERYDOCK_EMBED_PAGES = ['/en/learn/sql/window-functions/'];
const QUERYDOCK_EMBED_CSP = CSP.replace(
  'frame-src https://www.youtube-nocookie.com',
  'frame-src https://www.youtube-nocookie.com https://querydock.run',
);

/**
 * The edge rules, written next to the pages (there is no worker script). dist/_redirects: the exact bare addresses that belong to this site
 * (/demo and /features/incident-replay) to their English pages (DEMO_REDIRECT and INCIDENT_REPLAY_REDIRECT below), and the installers'
 * previous addresses /install/get-cli(.ps1) to the root ones (INSTALL_REDIRECTS).
 * dist/_headers for Workers Assets: security
 * headers on every response, a long immutable cache for the content-hashed files in /static/_astro/, and, until
 * launch, `X-Robots-Tag: noindex`. No HSTS: that is the zone's decision, and a browser cannot be told to forget it.
 *
 * Workers Assets serves the nearest 404.html up the tree. Astro writes /en/404/index.html and /ru/404/index.html, so each
 * locale folder also gets its own 404.html and a miss under /ru/ gets the Russian page; a miss anywhere else (for example
 * under /static/) gets the English 404.html at the root.
 */
const edgeRules = {
  name: 'datatug-edge-rules',
  hooks: {
    'astro:build:done': ({ dir }) => {
      for (const l of LOCALES) copyFileSync(new URL(`./${l}/404/index.html`, dir), new URL(`./${l}/404.html`, dir));
      writeFileSync(new URL('./_redirects', dir), [DEMO_REDIRECT, INCIDENT_REPLAY_REDIRECT, PAIN_POINTS_REDIRECT, ...INSTALL_REDIRECTS].map((r) => `${r.from} ${r.to} ${r.status}`).join('\n') + '\n');
      writeFileSync(
        new URL('./_headers', dir),
        [
          '/*',
          '  X-Content-Type-Options: nosniff',
          '  X-Frame-Options: DENY',
          // the same policy as the meta tag in src/layouts/Layout.astro: the app (same origin) gets the full address, every other site nothing
          '  Referrer-Policy: same-origin',
          '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
          `  Content-Security-Policy: ${CSP}`,
          ...(INDEXABLE ? [] : ['  X-Robots-Tag: noindex']),
          '',
          // The CLI scripts at the root (public/get-cli, get-cli.ps1, run-cli, run-cli.ps1, CLI_SCRIPTS below) and the plain-text 404
          // of /install/: plain text, never rendered or sniffed, never indexed (even in the indexable launch build), revalidated on
          // every fetch so a fixed script reaches `curl | sh` at once. Not HTML, so the page-only headers (CSP, framing, permissions)
          // are detached: they mean nothing on a script and the file stays exactly as written.
          ...['/install/*', ...CLI_SCRIPTS.map((name) => `/${name}`)].flatMap((path) => [
            path,
            '  Content-Type: text/plain; charset=utf-8',
            '  Cache-Control: public, max-age=0, must-revalidate',
            '  X-Robots-Tag: noindex, nofollow',
            '  ! Content-Security-Policy',
            '  ! X-Frame-Options',
            '  ! Permissions-Policy',
            '',
          ]),
          // /llms.txt is plain text for agents (public/llms.txt). It stays crawlable: no noindex on this block.
          '/llms.txt',
          '  Content-Type: text/plain; charset=utf-8',
          '  Cache-Control: public, max-age=0, must-revalidate',
          '  ! Content-Security-Policy',
          '  ! X-Frame-Options',
          '  ! Permissions-Policy',
          '',
          // QUERYDOCK_EMBED_PAGES: the same policy plus a frame-src for QueryDock's account-free embed, on these pages only
          ...QUERYDOCK_EMBED_PAGES.flatMap((page) => [page, '  ! Content-Security-Policy', `  Content-Security-Policy: ${QUERYDOCK_EMBED_CSP}`, '']),
          '/static/_astro/*',
          '  Cache-Control: public, max-age=31536000, immutable',
          '',
          '/static/illustrations/*',
          '  Cache-Control: public, max-age=604800, stale-while-revalidate=2592000',
          '',
        ].join('\n'),
      );
    },
  },
};

/**
 * Bare `datatug.app/demo` is the demo's landing page (founder 2026-10-24): the exact route `datatug.app/demo` (wrangler.jsonc) brings that one
 * address, with no query string, to this Worker, and `dist/_redirects` sends it to the English page, temporarily (302: the entry address may still move,
 * and a browser keeps a 301 for good). With a query string (`/demo?scenario=…&q=…`, the sites' hand-off) the route does not match and the app answers,
 * as before; `/demo/start` is the app's short opening address. tests/unit/dist.test.mjs pins the file.
 */
const DEMO_REDIRECT = { from: '/demo', to: '/en/demo/', status: 302 };

/**
 * The Incident Replay landing's logical entry: the exact bare `/features/incident-replay` (no query string, no trailing
 * slash) is registered in wrangler.jsonc and redirected here, temporarily, to its canonical English page. The policy
 * mirrors /demo exactly: a query string (`/features/incident-replay?ref=…`) does not match the exact route and stays the
 * app's, the bare trailing-slash variant and every subpath also stay the app's, and every newly published link uses the
 * canonical `/en/features/incident-replay/` address, which the `/en/*` route already owns (query strings included).
 * No `/features/*` wildcard and no zone rule is added. tests/unit/dist.test.mjs and tests/unit/challenge-hub.test.mjs pin it.
 */
const INCIDENT_REPLAY_REDIRECT = { from: '/features/incident-replay', to: '/en/features/incident-replay/', status: 302 };

/**
 * Bare `/pain-points` is the public name of the English hub. The exact route in wrangler.jsonc brings that one
 * address here, and this redirect sends it to `/en/pain-points/`. Same narrow policy as /demo: temporary, no query
 * string, no trailing slash, no wildcard. tests/unit/dist.test.mjs pins the file.
 */
const PAIN_POINTS_REDIRECT = { from: '/pain-points', to: '/en/pain-points/', status: 302 };

/**
 * The CLI scripts, each at the root of datatug.app (founder decision, 2026-11-04): `curl -fsSL https://datatug.app/get-cli | sh` installs the CLI,
 * `curl -fsSL https://datatug.app/run-cli | sh -s -- <args>` installs or updates it when needed and runs it. Each is an exact route in wrangler.jsonc
 * (the app owns every other root path) and a text/plain `_headers` block above.
 */
export const CLI_SCRIPTS = ['get-cli', 'get-cli.ps1', 'run-cli', 'run-cli.ps1'];

/**
 * The installers' previous home, `/install/get-cli` and `/install/get-cli.ps1` (canonical from 2026-10-15 to 2026-11-04, so in the CLI's README,
 * the docs and users' shell history): permanent redirects to the root addresses, which `curl -L` and `irm` follow. The `/install/*` route stays,
 * so these and the plain-text 404 of public/install/404.html for every other miss under /install/ keep answering.
 */
const INSTALL_REDIRECTS = ['get-cli', 'get-cli.ps1'].map((name) => ({ from: `/install/${name}`, to: `/${name}`, status: 301 }));

const siteSitemap = createSitemapConfig({
  site: SITE,
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  defaultLocaleOwnsRoot: true,
  exclude: ['/directions/'],
  localeIndependent: ['/en/'],
});
/**
 * Three pages exist in English and Russian only: the demo page (src/i18n/demo-page.ts, DEMO_PAGE_LOCALES), the videos page (src/data/videos.ts,
 * VIDEO_LOCALES) and the ETL landing (src/i18n/etl-page.ts, the kit's ETL_LOCALES); repeated here because this file cannot import TypeScript. Their sitemap entries name those two and x-default, the same cluster as
 * their <head> (layouts/Layout.astro, `translations`), not one of fourteen.
 */
const TWO_LANGUAGE_PAGES = [{ route: '/demo/', locales: ['en', 'ru'] }, { route: '/videos/', locales: ['en', 'ru'] }, { route: '/etl/', locales: ['en', 'ru'] }];
const sitemapConfig = {
  ...siteSitemap,
  serialize(item) {
    const { pathname } = new URL(item.url);
    const page = TWO_LANGUAGE_PAGES.find((p) => p.locales.some((l) => pathname === `/${l}${p.route}`));
    if (page) {
      item.links = [
        ...page.locales.map((l) => ({ lang: l, url: new URL(`/${l}${page.route}`, SITE).href })),
        { lang: 'x-default', url: new URL(`/en${page.route}`, SITE).href },
      ];
      return item;
    }
    return siteSitemap.serialize(item);
  },
};

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  // Every file that is not an HTML page is served from /static/ (public/static/ for the images, build.assets for the
  // bundled scripts and styles): any other path on datatug.app is answered by the app, with status 200.
  build: { format: 'directory', assets: 'static/_astro' },
  server: { port: 4350 },
  devToolbar: { enabled: false },
  integrations: [tugqlLinks(), edgeRules, sitemap(sitemapConfig)],
  // The kit is consumed as source (no build step), so Vite must bundle it.
  vite: { plugins: [embeddedUnicodeTrie()], build: { assetsInlineLimit: keepConsentScriptExternal }, ssr: { noExternal: ['@datatug/site-kit', '@sneat/astro'] } },
});

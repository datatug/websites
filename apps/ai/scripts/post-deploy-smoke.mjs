#!/usr/bin/env node
// Post-deploy smoke test for datatug.ai:
//   node scripts/post-deploy-smoke.mjs https://datatug.ai [--fallback] [--indexable]
// --fallback   the build had PUBLIC_DEMO_LIVE=false (expect the on-page prototype, not the hand-off link)
// --indexable  the build had PUBLIC_SITE_INDEXABLE=true (expect no noindex header)
// --project    the build had PUBLIC_DEMO_PROJECT_LIVE=true (expect the demo project's start-chat page as the hand-off, not /demo)
import { createSmoke } from '@sneat/astro/scripts/smoke.mjs';

const args = process.argv.slice(2);
const base = args.find((a) => !a.startsWith('--')) || 'https://datatug.ai';
const live = !args.includes('--fallback');
const indexable = args.includes('--indexable');
const project = args.includes('--project');
const s = createSmoke(base);

await s.expectStatus('/', 200);
await s.expectHtmlLang('/', 'en');
await s.expectHtmlLang('/ru/', 'ru');
await s.expectHreflangCluster('/', ['en', 'ru']);
await s.expectContains('/', 'Your data has meaning.');
await s.expectContains('/ru/', 'У ваших данных есть смысл.');
await s.expectContains('/', live ? (project ? '/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=' : '/demo?scenario=countries-music-per-capita&amp;q=') : 'The live demo in DataTug.app is in development');
// the page names the mode it was built in: the deployed site must be the build that was meant
for (const p of ['/', '/ru/']) await s.expectContains(p, `<meta name="datatug:demo" content="${live ? 'live' : 'fallback'}">`);
await s.expectHtmlLang('/skills/', 'en');
await s.expectHtmlLang('/ru/skills/', 'ru');
await s.expectHreflangCluster('/skills/', ['en', 'ru']);
await s.expectContains('/skills/', '/plugin install datatug@sneat-co');
await s.expectContains('/ru/skills/', '/plugin install datatug@sneat-co');
await s.expectRedirect('/en/', '/');
await s.expectStatus('/definitely-not-a-page/', 404);
await s.expectStatus('/ru/definitely-not-a-page/', 404);
await s.expectContains('/ru/definitely-not-a-page/', 'Такой страницы здесь нет.');
for (const p of ['/sitemap-index.xml', '/robots.txt', '/favicon.svg', '/og/en.png', '/og/ru.png']) await s.expectStatus(p, 200);

// Headers are not covered by the shared helper.
const res = await fetch(new URL('/', base));
const need = (name, test, what) => {
  const v = res.headers.get(name);
  if (!test(v)) {
    console.error(`FAIL header ${name}: ${what} (got ${JSON.stringify(v)})`);
    process.exitCode = 1;
  } else console.log(`ok   header ${name}`);
};
need('x-content-type-options', (v) => v === 'nosniff', 'nosniff');
need('content-security-policy', (v) => !!v && v.includes("frame-ancestors 'none'"), 'a policy with frame-ancestors');
need('strict-transport-security', (v) => !!v, 'present');
need('x-robots-tag', (v) => (indexable ? !v || !v.includes('noindex') : v === 'noindex'), indexable ? 'no noindex' : 'noindex until launch');

s.done();

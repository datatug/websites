#!/usr/bin/env node
// Post-deploy smoke test for datatug.ai:
//   node scripts/post-deploy-smoke.mjs https://datatug.ai [--fallback] [--indexable] [--noindex]
// --fallback   the build had PUBLIC_DEMO_LIVE=false (expect the on-page prototype, not the hand-off link)
// --indexable  the build is indexable (the default: expect no noindex header)
// --noindex    the build had PUBLIC_SITE_INDEXABLE=false (expect the noindex header)
// --project    the build had PUBLIC_DEMO_PROJECT_LIVE=true (expect the demo project's start-chat page as the hand-off, not /demo)
import { createSmoke } from '@sneat/astro/scripts/smoke.mjs';
import { checkLocalized404 } from './check-localized-404.mjs';

const args = process.argv.slice(2);
const base = args.find((a) => !a.startsWith('--')) || 'https://datatug.ai';
const live = !args.includes('--fallback');
const indexable = !args.includes('--noindex');
const project = args.includes('--project');
const s = createSmoke(base);

await s.expectStatus('/', 200);
await s.expectHtmlLang('/', 'en');
await s.expectHtmlLang('/ru/', 'ru');
await s.expectHreflangCluster('/', ['en', 'ru']);
await s.expectContains('/', 'Give AI agents access to data.');
await s.expectContains('/ru/', 'Дайте ИИ-агентам доступ к данным.');
await s.expectContains('/', live ? (project ? '/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=' : '/demo?scenario=countries-music-per-capita&amp;q=') : 'The live demo in DataTug.app is in development');
// the page names the mode it was built in: the deployed site must be the build that was meant
for (const p of ['/', '/ru/']) await s.expectContains(p, `<meta name="datatug:demo" content="${live ? 'live' : 'fallback'}">`);
await s.expectHtmlLang('/skills/', 'en');
await s.expectHtmlLang('/ru/skills/', 'ru');
await s.expectHreflangCluster('/skills/', ['en', 'ru']);
await s.expectContains('/skills/', '/plugin install datatug@datatug');
await s.expectContains('/ru/skills/', '/plugin install datatug@datatug');
await s.expectHtmlLang('/perimeter/', 'en');
await s.expectHtmlLang('/ru/perimeter/', 'ru');
await s.expectContains('/perimeter/', 'https://datatug.ai/install-perimeter.md');
await s.expectContains('/install-skills.md', '/plugin install datatug@datatug');
await s.expectContains('/install-perimeter.md', 'Guided Perimeter onboarding is not released');
await s.expectRedirect('/en/', '/');
await s.expectStatus('/definitely-not-a-page/', 404);
await s.expectStatus('/llms.txt', 200);
{
  const llms = await fetch(new URL('/llms.txt', base));
  const type = llms.headers.get('content-type') ?? '';
  const body = await llms.text();
  if (!/^text\/plain/i.test(type) || !body.startsWith('# DataTug') || /<html/i.test(body)) {
    throw new Error(`/llms.txt must be text/plain product text, got ${type}`);
  }
}
{
  const home = await (await fetch(new URL('/', base))).text();
  const description = (home.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '').replaceAll('&amp;', '&').replaceAll('&#39;', "'");
  if (description.length < 120 || description.length > 160) throw new Error(`homepage meta description is ${description.length} characters`);
}
await checkLocalized404(fetch, base, { indexable });
for (const p of ['/sitemap-index.xml', '/robots.txt', '/favicon.svg', '/og/en.png', '/og/ru.png']) await s.expectStatus(p, 200);

// The agent guides are raw Markdown, never an HTML page.
for (const p of ['/install-skills.md', '/install-perimeter.md']) {
  const type = (await fetch(new URL(p, base))).headers.get('content-type');
  if (type !== 'text/markdown; charset=utf-8') throw new Error(`${p}: Content-Type ${type}, expected text/markdown; charset=utf-8`);
}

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
need('x-robots-tag', (v) => (indexable ? !v || !v.includes('noindex') : v === 'noindex'), indexable ? 'no noindex' : 'noindex');

s.done();

#!/usr/bin/env node
// Post-deploy smoke test for datatug.ai (run by CI after `wrangler deploy`):
//   node scripts/post-deploy-smoke.mjs https://datatug.ai
import { createSmoke } from '@sneat/astro/scripts/smoke.mjs';

const s = createSmoke(process.argv[2] || 'https://datatug.ai');

await s.expectStatus('/', 200);
await s.expectHtmlLang('/', 'en');
await s.expectHtmlLang('/ru/', 'ru');
await s.expectHreflangCluster('/', ['en', 'ru']);
await s.expectContains('/', 'Your data has meaning. Let AI understand it.');
await s.expectContains('/ru/', 'У ваших данных есть смысл.');
await s.expectContains('/', '/demo?scenario=countries-music-per-capita&amp;q=');
await s.expectRedirect('/en/', '/');
await s.expectStatus('/definitely-not-a-page/', 404);
for (const p of ['/sitemap-index.xml', '/robots.txt', '/favicon.svg', '/og/en.png', '/og/ru.png']) await s.expectStatus(p, 200);

s.done();

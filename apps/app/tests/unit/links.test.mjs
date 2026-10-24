import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { INNER_PAGES, FEATURE_PAGES, LINKS, aiSite, featureHref } from '../../src/links.ts';
import { features } from '../../src/content/features.ts';
import { APP_HOME_URL, APP_SIGN_IN_URL, PRICING_PATH, PRICING_URL } from '@datatug/site-kit/ecosystem';

test('the app: sign-in and the start page are the kit\'s two constants, and "Get started" and "Open app" are the same address', () => {
  assert.equal(LINKS.signIn, 'https://datatug.app/login');
  assert.equal(LINKS.signIn, APP_SIGN_IN_URL);
  assert.equal(LINKS.getStarted, 'https://datatug.app/home');
  assert.equal(LINKS.getStarted, APP_HOME_URL);
  assert.equal(LINKS.openApp, APP_HOME_URL);
});

test('pages that stay on datatug.io for good are full datatug.io addresses', () => {
  const stay = { docs: 'docs/', install: 'install/', cli: 'apps/cli/', ai: 'ai/', builtWith: 'built-with/' };
  for (const [key, path] of Object.entries(stay)) assert.equal(LINKS[key], `https://datatug.io/${path}`, key);
});

test('the home page and the six inner pages are this site\'s own, root-relative, and each is built at the address the link names', () => {
  assert.equal(LINKS.home, '/');
  assert.deepEqual(INNER_PAGES, ['ways-to-use', 'knowledge-graph', 'pricing', 'compare', 'terms', 'privacy']);
  const own = { waysToUse: 'ways-to-use', knowledgeGraph: 'knowledge-graph', pricing: 'pricing', compare: 'compare', terms: 'terms', privacy: 'privacy' };
  for (const [key, page] of Object.entries(own)) {
    assert.equal(LINKS[key], `/en/${page}/`, key);
    assert.ok(INNER_PAGES.includes(page), page);
    assert.ok(existsSync(fileURLToPath(new URL(`../../src/pages/en/${page}.astro`, import.meta.url))), `${page}: no page is built at ${LINKS[key]}`);
  }
  assert.equal(LINKS.waysToUseUseCases, '/en/ways-to-use/#use-cases');
  assert.equal(LINKS.waysToUseIntegrations, '/en/ways-to-use/#integrations');
  // and nothing else is built there: a page without a link here is a page nobody can reach
  assert.deepEqual(readdirSync(new URL('../../src/pages/en/', import.meta.url)).map((f) => f.replace(/\.astro$/, '')).sort(), [...INNER_PAGES, 'features', 'under-the-hood'].sort());
  assert.equal(LINKS.features, '/en/features/');
  assert.ok(existsSync(new URL('../../src/pages/en/features/index.astro', import.meta.url)));
  assert.ok(existsSync(new URL('../../src/pages/en/features/[slug].astro', import.meta.url)));
  assert.equal(FEATURE_PAGES.length, features.length);
  assert.equal(FEATURE_PAGES.at(-1), 'context-bag');
  for (const slug of FEATURE_PAGES) assert.equal(featureHref(slug), `/en/features/${slug}/`);
});

test('no destination is a path except this site\'s own pages: on datatug.app a path the landing does not own is answered by the app, so it would never show as broken', () => {
  const ownPages = /^\/(?:en\/(?:features(?:\/[a-z0-9-]+)?|under-the-hood(?:\/(?:ovdb-session-storage|tools-we-built|how-the-demo-works))?|ways-to-use|knowledge-graph|pricing|compare|terms|privacy)\/(?:#[\w-]+)?)?$/;
  for (const [key, value] of Object.entries(LINKS)) assert.match(value, value.startsWith('/') ? ownPages : /^https:\/\//, key);
  assert.equal(aiSite('en'), 'https://datatug.ai/');
  assert.equal(aiSite('ru'), 'https://datatug.ai/ru/');
});

test('the plans and prices are the kit\'s ONE module: this site has no copy and no re-export of its own, and the pricing page\'s address is the kit\'s constant', async () => {
  const mine = await import('@datatug/site-kit/pricing/data.mjs');
  assert.deepEqual(mine.PRICING.plans.map((p) => p.id), ['free', 'pro', 'business', 'enterprise']);
  // the module that datatug.ai\'s home page and this site\'s home page and pricing page read is the same object
  const { PRICING } = await import('../../../../packages/site-kit/src/pricing/data.mjs');
  assert.equal(mine.PRICING, PRICING);
  assert.ok(!existsSync(fileURLToPath(new URL('../../src/data/pricing.mjs', import.meta.url))), 'the re-export of datatug.io\'s module is gone');
  assert.ok(!existsSync(fileURLToPath(new URL('../../../io/src/data/pricing.mjs', import.meta.url))), 'and so is datatug.io\'s own copy');
  assert.equal(LINKS.pricing, PRICING_PATH);
  assert.equal(PRICING_PATH, '/en/pricing/');
  assert.equal(PRICING_URL, 'https://datatug.app/en/pricing/');
});

test('customer invoice actions opt into the editable public demo example', () => {
  const url = new URL(LINKS.demoChinookCustomerInvoices);
  assert.equal(url.searchParams.get('example'), 'customer-invoices');
  assert.equal(url.searchParams.get('id'), 'demodb/chinook-customer-invoice-join');
  assert.equal(url.searchParams.get('env'), 'local');
});

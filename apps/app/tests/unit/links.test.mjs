import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { INNER_PAGES, FEATURE_PAGES, GUIDE_PAGES, COMPARE_PAGES, DATABASE_PAGES, LEARN_ARTICLES, LINKS, aiSite, demoPageHref, featureHref } from '../../src/links.ts';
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
  assert.deepEqual(INNER_PAGES, ['supported-databases', 'ways-to-use', 'knowledge-graph', 'pricing', 'compare', 'terms', 'privacy']);
  const own = { waysToUse: 'ways-to-use', knowledgeGraph: 'knowledge-graph', pricing: 'pricing', compare: 'compare', terms: 'terms', privacy: 'privacy' };
  for (const [key, page] of Object.entries(own)) {
    assert.equal(LINKS[key], `/en/${page}/`, key);
    assert.ok(INNER_PAGES.includes(page), page);
    assert.ok(existsSync(fileURLToPath(new URL(`../../src/pages/en/${page}.astro`, import.meta.url))), `${page}: no page is built at ${LINKS[key]}`);
  }
  assert.equal(LINKS.waysToUseUseCases, '/en/ways-to-use/#use-cases');
  assert.equal(LINKS.waysToUseIntegrations, '/en/ways-to-use/#integrations');
  // and nothing else is built there: a page without a link here is a page nobody can reach
  const pageNames = readdirSync(new URL('../../src/pages/en/', import.meta.url)).map((f) => f.replace(/\.astro$/, ''));
  // (the videos page is built from src/pages/[locale]/videos.astro, in English and Russian, like the demo page)
  assert.deepEqual([...new Set(pageNames)].sort(), [...INNER_PAGES, 'features', 'under-the-hood', 'learn', 'pain-points', 'solutions', 'for'].sort());
  assert.ok(existsSync(new URL('../../src/pages/[locale]/videos.astro', import.meta.url)), 'the videos page: /en/videos/ and /ru/videos/');
  assert.equal(pageNames.filter((name) => name === 'compare').length, 2, 'compare.astro and compare/ both exist');
  assert.equal(pageNames.filter((name) => name === 'supported-databases').length, 2, 'supported-databases.astro and supported-databases/ both exist');
  assert.equal(LINKS.features, '/en/features/');
  assert.ok(existsSync(new URL('../../src/pages/en/features/index.astro', import.meta.url)));
  assert.ok(existsSync(new URL('../../src/pages/en/features/[slug].astro', import.meta.url)));
  assert.equal(FEATURE_PAGES.length, features.length);
  assert.equal(FEATURE_PAGES.at(-1), 'preserve-data-knowledge');
  assert.deepEqual(GUIDE_PAGES, ['mcp-server', 'cli']);
  assert.deepEqual(COMPARE_PAGES, ['chat2db', 'datagrip', 'dbeaver', 'dbeaver-vs-datagrip']);
  assert.deepEqual(DATABASE_PAGES, ['mongodb', 'redis']);
  assert.deepEqual(LEARN_ARTICLES, ['query-firestore-with-sql', 'join-postgresql-and-mysql', 'postgresql-online-playground', 'postgresql-employees-sample-database', 'northwind-sample-database', 'ai/what-is-an-mcp-server', 'ai/read-only-database-access-for-ai-agents', 'sql/snowflake-id', 'sql/generate-snowflake-id', 'sql/query-bigquery-from-the-command-line', 'sql/compare-data-in-two-databases']);
  assert.equal(LINKS.mcpServer, '/en/features/mcp-server/');
  assert.equal(LINKS.sqlCli, '/en/features/cli/');
  assert.equal(LINKS.compareChat2db, '/en/compare/chat2db/');
  assert.equal(LINKS.compareDatagrip, '/en/compare/datagrip/');
  assert.equal(LINKS.compareDbeaver, '/en/compare/dbeaver/');
  assert.equal(LINKS.compareDbeaverVsDatagrip, '/en/compare/dbeaver-vs-datagrip/');
  assert.ok(existsSync(new URL('../../src/pages/en/compare/dbeaver-vs-datagrip.astro', import.meta.url)));
  assert.equal(LINKS.queryFirestoreWithSql, '/en/learn/query-firestore-with-sql/');
  assert.equal(LINKS.joinPostgresqlAndMysql, '/en/learn/join-postgresql-and-mysql/');
  assert.equal(LINKS.postgresqlOnlinePlayground, '/en/learn/postgresql-online-playground/');
  assert.ok(existsSync(new URL('../../src/pages/en/learn/postgresql-online-playground.astro', import.meta.url)));
  assert.equal(LINKS.postgresqlEmployeesSampleDatabase, '/en/learn/postgresql-employees-sample-database/');
  assert.ok(existsSync(new URL('../../src/pages/en/learn/postgresql-employees-sample-database.astro', import.meta.url)));
  assert.equal(LINKS.northwindSampleDatabase, '/en/learn/northwind-sample-database/');
  assert.ok(existsSync(new URL('../../src/pages/en/learn/northwind-sample-database.astro', import.meta.url)));
  assert.equal(LINKS.snowflakeId, '/en/learn/sql/snowflake-id/');
  assert.ok(existsSync(new URL('../../src/pages/en/learn/sql/snowflake-id.astro', import.meta.url)));
  assert.equal(LINKS.queryBigQueryFromTheCommandLine, '/en/learn/sql/query-bigquery-from-the-command-line/');
  assert.ok(existsSync(new URL('../../src/pages/en/learn/sql/query-bigquery-from-the-command-line.astro', import.meta.url)));
  assert.equal(LINKS.compareDataInTwoDatabases, '/en/learn/sql/compare-data-in-two-databases/');
  assert.ok(existsSync(new URL('../../src/pages/en/learn/sql/compare-data-in-two-databases.astro', import.meta.url)));
  assert.equal(LINKS.supportedDatabases, '/en/supported-databases/');
  assert.equal(LINKS.mongodbQueryTool, '/en/supported-databases/mongodb/');
  assert.equal(LINKS.redisQueryTool, '/en/supported-databases/redis/');
  assert.ok(existsSync(new URL('../../src/pages/en/supported-databases/mongodb.astro', import.meta.url)));
  assert.ok(existsSync(new URL('../../src/pages/en/supported-databases/redis.astro', import.meta.url)));
  assert.equal(LINKS.whatIsMcp, '/en/learn/ai/what-is-an-mcp-server/');
  assert.equal(LINKS.readOnlyAgentAccess, '/en/learn/ai/read-only-database-access-for-ai-agents/');
  assert.ok(existsSync(new URL('../../src/pages/en/learn/ai/read-only-database-access-for-ai-agents.astro', import.meta.url)));
  for (const slug of FEATURE_PAGES) assert.equal(featureHref(slug), `/en/features/${slug}/`);
});

test('no destination is a path except this site\'s own pages: on datatug.app a path the landing does not own is answered by the app, so it would never show as broken', () => {
  const ownPages = /^\/(?:en\/(?:features(?:\/[a-z0-9-]+)?|under-the-hood(?:\/(?:ovdb-session-storage|tools-we-built|how-the-demo-works))?|ways-to-use|knowledge-graph|pricing|compare(?:\/[a-z0-9-]+)?|supported-databases(?:\/(?:mongodb|redis))?|terms|privacy|demo|videos|etl|learn(?:\/[a-z0-9/-]+)?|pain-points(?:\/[a-z0-9-]+)?|solutions(?:\/[a-z0-9-]+)?|for(?:\/[a-z0-9-]+)?)\/(?:#[\w-]+)?)?$/;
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

test('the demo: the button opens the app\'s short opening address /demo/start, and the demo page is /en/demo/ or /ru/demo/ (founder 2026-10-24)', () => {
  assert.equal(LINKS.demoProjectStart, 'https://datatug.app/demo/start');
  assert.equal(LINKS.demoPage, '/en/demo/');
  assert.equal(demoPageHref('en'), '/en/demo/');
  assert.equal(demoPageHref('ru'), '/ru/demo/');
  // the page exists in English and Russian only: every other language gets the English one
  assert.equal(demoPageHref('de'), '/en/demo/');
  assert.equal(LINKS.demoTour, `${LINKS.howTheDemoWorks}#tour`);
  assert.equal(LINKS.demoRepo, 'https://github.com/datatug/datatug-demo-project');
  assert.ok(existsSync(fileURLToPath(new URL('../../src/pages/[locale]/demo.astro', import.meta.url))));
});

/**
 * The English-only article "How to give your AI agent access to data safely" (/learn/give-your-ai-agent-access-to-data/), checked in the built site.
 * The build mode (noindex or indexable) is read from the build output, never from the environment.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const read = (p) => readFileSync(join(dist, p), 'utf8');
const ENTITIES = { '&amp;': '&', '&#39;': "'", '&quot;': '"' };
// one pass, so a decoded '&' is never decoded again
const decode = (value) => value.replace(/&(?:amp|#39|quot);/g, (entity) => ENTITIES[entity]);

const PATH = '/learn/give-your-ai-agent-access-to-data/';
const URL_ = `https://datatug.ai${PATH}`;
const FILE = 'learn/give-your-ai-agent-access-to-data/index.html';

test('the article has one h1, a short title, a 140-160 character description and its own datatug.ai canonical', opts, () => {
  const html = read(FILE);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)[1]);
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  assert.equal(title, 'How to give your AI agent access to data safely — DataTug');
  assert.ok(title.length <= 60, `title is ${title.length}`);
  assert.ok(description.length >= 140 && description.length <= 160, `description is ${description.length}`);
  assert.equal(html.match(/<h1[\s>]/g)?.length, 1);
  assert.match(html, /<h1[^>]*>How to give your AI agent access to data safely<\/h1>/);
  assert.match(html, new RegExp(`<link rel="canonical" href="${URL_.replaceAll('.', '\\.')}"`));
  assert.doesNotMatch(html, /<link rel="canonical" href="https:\/\/datatug\.app/);
  for (const name of ['twitter:title', 'twitter:description', 'twitter:image']) assert.match(html, new RegExp(`name="${name}"`));
  for (const property of ['og:title', 'og:description', 'og:url', 'og:image']) assert.match(html, new RegExp(`property="${property}"`));
  assert.match(html, new RegExp(`<meta property="og:url" content="${URL_.replaceAll('.', '\\.')}"`));
});

test('the article is English only: its hreflang cluster is English and x-default, and the sitemap says the same', opts, () => {
  const html = read(FILE);
  assert.match(html, /<html lang="en"/);
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
  assert.deepEqual(alternates, [['en', URL_], ['x-default', URL_]]);
  const sitemap = read('sitemap-0.xml');
  const entry = sitemap.match(new RegExp(`<url><loc>${URL_.replaceAll('.', '\\.')}</loc>.*?</url>`))?.[0];
  assert.ok(entry, 'the sitemap lists the article');
  assert.equal(entry.match(/hreflang="/g).length, 2);
  assert.ok(!existsSync(join(dist, 'ru', 'learn')), 'no Russian version is built');
});

test('the article has BreadcrumbList and Article JSON-LD that match the page', opts, () => {
  const html = read(FILE);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
  const types = graph.map((n) => (Array.isArray(n['@type']) ? n['@type'].join('+') : n['@type']));
  assert.deepEqual(types, ['Organization', 'WebSite', 'SoftwareApplication', 'BreadcrumbList', 'Article+TechArticle']);
  const crumbs = graph.find((n) => n['@type'] === 'BreadcrumbList').itemListElement;
  assert.deepEqual(crumbs.map((c) => c.item), ['https://datatug.ai/', URL_]);
  assert.match(html, /<nav class="art-breadcrumbs"[^>]*aria-label="Breadcrumb"/);
  const article = graph.find((n) => Array.isArray(n['@type']));
  assert.equal(article.headline, 'How to give your AI agent access to data safely');
  assert.equal(article.datePublished, '2026-12-04');
  assert.equal(article.mainEntityOfPage, URL_);
  assert.equal(article.author.name, 'DataTug');
  assert.match(html, /<time datetime="2026-12-04"[^>]*>4 December 2026<\/time>/);
});

test('indexing follows the site build: noindex header and robots meta, or neither', opts, () => {
  const html = read(FILE);
  const headers = read('_headers');
  const noindex = /X-Robots-Tag: noindex/.test(headers);
  assert.equal(/<meta name="robots" content="noindex, nofollow">/.test(html), noindex);
});

test('the article keeps its levels, coming-soon labels and honest limits', opts, () => {
  const html = read(FILE);
  for (const id of ['levels', 'simple', 'proper', 'datatug', 'credentials', 'restrictions', 'cache', 'meaning', 'audit', 'shared', 'cross', 'start', 'limits', 'references']) {
    assert.match(html, new RegExp(`id="${id}"`), id);
  }
  assert.equal((html.match(/<strong[^>]*>Coming soon:<\/strong>/g) ?? []).length, 4);
  assert.match(html, /<strong[^>]*>Coming soon:<\/strong> running the DataTug server isolated from the agent/);
  assert.match(html, /<strong[^>]*>Coming soon:<\/strong> local caching of query results in Parquet files/);
  assert.match(html, /<strong[^>]*>Coming soon:<\/strong> an audit trail/);
  assert.match(html, /<strong[^>]*>Coming soon:<\/strong> the same table, row and column restrictions on the MCP path/);
  assert.match(html, /same operating-system user/);
  assert.match(html, /does not apply row or column filters/);
  assert.match(html, /574 of 1,337 runs/);
  assert.match(html, /href="https:\/\/habr\.com\/ru\/articles\/1115700\/"/);
  assert.doesNotMatch(html.slice(html.indexOf('<article')), /open[- ]source|waitlist|early access|\bbeta\b/i);
});

test('every link into the article body is absolute or an in-page anchor; links to datatug.app and datatug.io pages name their site', opts, () => {
  const html = read(FILE);
  const body = html.slice(html.indexOf('<article class="art-prose"'), html.indexOf('</article>'));
  const hrefs = [...body.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => m[1]);
  assert.ok(hrefs.length >= 15);
  for (const href of hrefs) assert.match(href, /^(?:https:\/\/|#)/, href);
  for (const href of [
    'https://datatug.app/en/pain-points/text-to-sql-you-cannot-trust/',
    'https://datatug.app/en/pain-points/ungoverned-agent-database-access/',
    'https://datatug.app/en/features/cross-source-joins/',
    'https://datatug.app/en/features/mcp-server/',
    'https://datatug.app/en/knowledge-graph/',
    'https://datatug.io/install/',
    'https://datatug.io/en/docs/integrations/mcp/',
    'https://datatug.io/en/docs/concepts/access-policies/',
  ]) assert.ok(hrefs.includes(href), href);
});

test('llms.txt lists the article', () => {
  assert.ok(readFileSync(fileURLToPath(new URL('../../public/llms.txt', import.meta.url)), 'utf8').includes(URL_));
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { QUERYDOCK_FRAGMENT_MAX_CHARS, querydockEmbedLinks, readableEmbedFragment } from '../../src/lib/querydock-embed.mjs';

const examples = JSON.parse(readFileSync(new URL('../../src/content/learn/examples.json', import.meta.url), 'utf8'));
const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const opts = { skip: !existsSync(join(dist, '_headers')) && !process.env.CI ? 'no build output' : false };

// Pinned identically by datatug/datatug-apps apps/querydock-app/src/app/embed/fragment.spec.ts ("cross-repository
// parity"), which owns the grammar. Change both together.
const GOLDEN =
  "#engine=sqlite&title=Fleet+%26+%22tonnage%22+%E2%80%94+%D1%83%D1%80%D0%BE%D0%BA&schema=CREATE+TABLE+t(a+TEXT);&seed=INSERT+INTO+t+VALUES('x%2By'),+('50%25+%231');&query=SELECT+a,+100+AS+p+FROM+t%0AWHERE+a+%3C%3E+'z=1%26q';+--+$+,+;+:+@+/+?";

test('the mirrored encoder emits exactly the golden fragment QueryDock pins', () => {
  assert.equal(
    readableEmbedFragment({
      engine: 'sqlite',
      title: 'Fleet & "tonnage" — урок',
      schema: 'CREATE TABLE t(a TEXT);',
      seed: "INSERT INTO t VALUES('x+y'), ('50% #1');",
      query: "SELECT a, 100 AS p FROM t\nWHERE a <> 'z=1&q'; -- $ , ; : @ / ?",
    }),
    GOLDEN,
  );
});

test('the ranking-with-ties lesson embeds its exact SQL as a readable, form-decodable fragment', () => {
  const { fragment, embed, workspace } = querydockEmbedLinks(examples.ties);
  assert.ok(fragment.startsWith('#engine=sqlite&title=Ranking+with+ties&query=WITH+sales(SaleId,+Team,+Amount)+AS+('));
  const fields = new URLSearchParams(fragment.slice(1));
  assert.deepEqual([...fields.keys()], ['engine', 'title', 'query']);
  assert.equal(fields.get('query'), examples.ties.sql);
  assert.equal(fields.get('title'), examples.ties.title);
  assert.equal(embed, 'https://querydock.run/sql/embed' + fragment);
  assert.equal(workspace, 'https://querydock.run/sql/' + fragment);
  assert.doesNotMatch(fragment, /[\s"<>]/);
  assert.ok(fragment.length < QUERYDOCK_FRAGMENT_MAX_CHARS);
});

test('Chinook examples, oversized examples and unsupported engines never get an account-free embed', () => {
  assert.throws(() => querydockEmbedLinks(examples.customers), TypeError);
  assert.throws(() => querydockEmbedLinks(undefined), TypeError);
  assert.throws(() => querydockEmbedLinks({ ...examples.ties, sql: 'SELECT 1 -- ' + 'x'.repeat(QUERYDOCK_FRAGMENT_MAX_CHARS) }), RangeError);
  assert.throws(() => readableEmbedFragment({ engine: 'mysql', title: 't', query: 'SELECT 1' }), TypeError);
  assert.throws(() => readableEmbedFragment({ engine: 'sqlite', title: 't', query: ' ' }), TypeError);
});

const pages = (dir = dist) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? pages(path) : name.endsWith('.html') ? [path] : [];
  });

test('exactly one article carries the click-to-load embed; no page frames QueryDock on load', opts, () => {
  const article = join(dist, 'en/learn/sql/window-functions/index.html');
  const html = readFileSync(article, 'utf8');
  const { embed, workspace } = querydockEmbedLinks(examples.ties);
  const escape = (text) => text.replaceAll('&', '&amp;');
  assert.ok(html.includes(`data-querydock-embed="ties"`));
  assert.ok(html.includes(`data-embed-src="${escape(embed)}"`) || html.includes(`data-embed-src="${embed}"`));
  assert.ok(html.includes(`href="${escape(workspace)}"`) || html.includes(`href="${workspace}"`));
  assert.match(html, />Try it here</);
  // The example's own actions stay as they are.
  const ties = html.slice(html.indexOf('data-example="ties"'));
  assert.match(ties, /Run in QueryDock[\s\S]*Run in DataTug/);
  for (const page of pages()) {
    const text = readFileSync(page, 'utf8');
    assert.doesNotMatch(text, /<iframe[^>]+querydock\.run/, page);
    if (page !== article) assert.ok(!text.includes('data-querydock-embed'), page);
  }
});

test('only the embed article may frame querydock.run; every other page keeps the site-wide policy', opts, () => {
  const headers = readFileSync(join(dist, '_headers'), 'utf8');
  const policies = [...headers.matchAll(/^ {2}Content-Security-Policy: (.*)$/gm)].map((m) => m[1]);
  assert.equal(policies.length, 2);
  const [site, embed] = policies;
  assert.doesNotMatch(site, /querydock/);
  assert.equal(embed, site.replace('frame-src https://www.youtube-nocookie.com', 'frame-src https://www.youtube-nocookie.com https://querydock.run'));
  assert.match(headers, /^\/en\/learn\/sql\/window-functions\/\n {2}! Content-Security-Policy\n {2}Content-Security-Policy: /m);
  assert.equal((headers.match(/querydock\.run/g) ?? []).length, 1);
});

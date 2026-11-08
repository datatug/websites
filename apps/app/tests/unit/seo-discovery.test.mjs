/**
 * Discovery files and the landing's 404 behaviour.
 * Paths this Worker does not route stay with the app (datatug/datatug-apps), whose shell answers unknown
 * app URLs with status 200 so real deep links keep working. A miss on a path this Worker owns is a real 404.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const read = (rel) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8');
const wrangler = JSON.parse(read('../../wrangler.jsonc').split('\n').filter((l) => !l.trim().startsWith('//')).join('\n'));
const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };

const ROBOTS = `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: https://datatug.app/sitemap-index.xml
`;

test('robots.txt allows every crawler, including the named AI bots, and names the https sitemap', () => {
  assert.equal(read('../../public/robots.txt'), ROBOTS);
  assert.doesNotMatch(ROBOTS, /^Disallow:/m);
});

test('llms.txt is plain text about this site, with real links, and a licence mention points at the public repo', () => {
  const text = read('../../public/llms.txt');
  assert.match(text, /^# DataTug\.app\n/);
  assert.match(text, /data exploration tool for SQL, files and APIs/);
  assert.doesNotMatch(text, /<html|<!doctype/i);
  for (const url of ['https://datatug.app/', 'https://datatug.app/en/pricing/', 'https://datatug.app/en/demo/', 'https://datatug.app/get-cli', 'https://datatug.ai/', 'https://datatug.app/sitemap-index.xml']) {
    assert.ok(text.includes(url), url);
  }
  assert.match(text, /Apache License 2\.0[\s\S]{0,80}https:\/\/github\.com\/datatug\/datatug-cli/);
  assert.doesNotMatch(text, /\$\d|\bEUR\b|\busers\b/i);
});

test('the landing Worker 404s its own misses and routes /llms.txt, and does not take the app hostname', () => {
  assert.equal(wrangler.assets.not_found_handling, '404-page');
  assert.equal(wrangler.main, undefined);
  const patterns = wrangler.routes.map((r) => r.pattern);
  assert.ok(patterns.includes('datatug.app/llms.txt'));
  assert.ok(!patterns.includes('datatug.app/*'));
  assert.ok(!patterns.includes('datatug.app'));
});

test('the built llms.txt is served as text/plain and the 404 page is a real not-found page', opts, () => {
  const llms = readFileSync(join(dist, 'llms.txt'), 'utf8');
  assert.equal(llms, read('../../public/llms.txt'));
  const headers = readFileSync(join(dist, '_headers'), 'utf8');
  assert.match(headers, /\/llms\.txt\n  Content-Type: text\/plain; charset=utf-8\n/);
  assert.doesNotMatch(headers, /\/llms\.txt\n(?:  .+\n)*?  X-Robots-Tag: noindex/);
  const missing = readFileSync(join(dist, '404.html'), 'utf8');
  assert.match(missing, /Page not found|This page is not here/);
  assert.match(missing, /href="\/"/);
  assert.match(missing, /noindex/);
  assert.equal(readFileSync(join(dist, 'robots.txt'), 'utf8'), ROBOTS);
  assert.doesNotMatch(readFileSync(join(dist, 'sitemap-0.xml'), 'utf8'), /llms\.txt/);
});

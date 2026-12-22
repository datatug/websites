/**
 * Discovery files, meta descriptions, canonicals and real 404 pages for datatug.ai.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';

const readSrc = (rel) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8');
const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const read = (p) => readFileSync(join(dist, p), 'utf8');

function files(dir = dist) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [relative(dist, join(dir, e.name)).split('\\').join('/')]));
}

const decode = (value) => value.replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"').replaceAll('&apos;', "'");

const ROBOTS = `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: meta-externalagent
Allow: /

User-agent: Bytespider
Allow: /

User-agent: CCBot
Allow: /

Sitemap: https://datatug.ai/sitemap-index.xml
`;

test('robots.txt allows every crawler, including the named AI bots, and names the https sitemap', () => {
  assert.equal(readSrc('../../public/robots.txt'), ROBOTS);
  assert.doesNotMatch(ROBOTS, /^Disallow:/m);
  for (const bot of ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended']) {
    assert.match(ROBOTS, new RegExp(`User-agent: ${bot}\\nAllow: /`));
  }
});

test('llms.txt is plain text about this site, and the open-source mention links to the public repo', () => {
  const text = readSrc('../../public/llms.txt');
  assert.match(text, /^# DataTug\.ai\n/);
  assert.match(text, /without unlimited power/);
  assert.match(text, /Perimeter is being built/);
  assert.match(text, /work today in the CLI/);
  assert.doesNotMatch(text, /<html|<!doctype/i);
  for (const url of ['https://datatug.ai/', 'https://datatug.ai/perimeter/', 'https://datatug.ai/skills/', 'https://datatug.ai/commands/', 'https://datatug.app/', 'https://datatug.ai/sitemap-index.xml']) {
    assert.ok(text.includes(url), url);
  }
  assert.match(text, /MIT[\s\S]{0,40}https:\/\/github\.com\/datatug\/ai-plugin/);
  assert.doesNotMatch(text, /coming[- ]soon/i);
  assert.doesNotMatch(text, /\b(founder|Alexander|Trakhimenok)\b/i);
});

test('unknown URLs are a 404 page, not an SPA fallback', () => {
  const wrangler = JSON.parse(readSrc('../../wrangler.jsonc').split('\n').filter((l) => !l.trim().startsWith('//')).join('\n'));
  assert.equal(wrangler.assets.not_found_handling, '404-page');
  assert.equal(wrangler.main, undefined);
});

test('built pages: llms.txt is text/plain, descriptions are 120-160 and unique, canonicals match the page, JSON-LD stays', opts, () => {
  assert.equal(read('llms.txt'), readSrc('../../public/llms.txt'));
  assert.equal(read('robots.txt'), ROBOTS);
  assert.match(read('_headers'), /\/llms\.txt\n  Content-Type: text\/plain; charset=utf-8\n/);
  const missing = read('404.html');
  assert.match(missing, /Page not found|This page is not here/);
  assert.match(missing, /noindex/);

  const pages = files().filter((f) => f.endsWith('.html') && !f.includes('404') && !f.startsWith('kit/'));
  assert.ok(pages.length > 4);
  const descriptions = new Map();
  for (const file of pages) {
    const html = read(file);
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
    assert.ok(description.length >= 120 && description.length <= 160, `${file} description is ${description.length}: ${description}`);
    assert.ok(!descriptions.has(description), `${file} repeats the description of ${descriptions.get(description)}`);
    descriptions.set(description, file);
    const path = file === 'index.html' ? '/' : `/${file.replace(/index\.html$/, '')}`;
    const canonical = `https://datatug.ai${path}`;
    assert.match(html, new RegExp(`<link rel="canonical" href="${canonical.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}">`), `${file} canonical`);
  }
  const home = read('index.html');
  assert.match(home, /"@type":"Organization"/);
  assert.match(home, /"@type":"WebSite"/);
  assert.match(home, /"@type":"SoftwareApplication"/);
  assert.match(read('sitemap-index.xml'), /sitemap-0\.xml/);
  assert.match(read('sitemap-0.xml'), /<loc>https:\/\/datatug\.ai\/<\/loc>/);
  assert.doesNotMatch(read('sitemap-0.xml'), /llms\.txt/);
});

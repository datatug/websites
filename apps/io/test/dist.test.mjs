/**
 * Checks on the built site (dist/): what a production build of datatug.io
 * publishes, and what it must not. `pnpm build` first; in CI the build always
 * runs before the tests, so a missing dist/ is a failure there and a skip locally.
 * The demo mode is read from the build output (the composer's data-live), never
 * from the environment.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };

const html = (...p) => readFileSync(join(dist, ...p), 'utf8');
/** Every file under a directory, as paths relative to it. */
const walk = (dir, base = dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n), base) : [join(dir, n).slice(base.length + 1)]));
const pages = () => (built ? walk(dist).filter((f) => f.endsWith('.html') && !f.startsWith('pagefind/')) : []);

test('a production build has no review pages: no /directions/, no component examples, no preview switcher', opts, () => {
  assert.deepEqual(walk(dist).filter((f) => /^(directions|kit)\//.test(f)), []);
  for (const f of pages()) assert.doesNotMatch(html(f), /preview-switcher|Review options/, f);
});

test('no built page is noindex, and the sitemap lists the real pages and nothing under /directions/', opts, () => {
  for (const f of pages()) assert.doesNotMatch(html(f), /<meta name="robots"/, `${f} must be indexable`);
  const sitemap = html('sitemap-0.xml');
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/platform\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/docs\/<\/loc>/);
  assert.doesNotMatch(sitemap, /directions|\/kit\//);
  assert.match(html('sitemap-index.xml'), /sitemap-0\.xml/);
});

test('the installer is served byte for byte as in the repository, and the docs are built', opts, () => {
  assert.equal(readFileSync(join(dist, 'install', 'get-cli'), 'utf8'), readFileSync(join(root, 'public', 'install', 'get-cli'), 'utf8'));
  assert.ok(existsSync(join(dist, 'docs', 'index.html')));
  assert.ok(existsSync(join(dist, 'docs', 'quickstart', 'index.html')));
  assert.ok(existsSync(join(dist, 'pagefind')));
});

test('the home page carries the shared Ask composer, wired to the demo on the app', opts, () => {
  const home = html('index.html');
  const live = home.match(/<div class="dt-ask[^"]*"[^>]*data-live="(true|false)"/)?.[1];
  assert.ok(live, 'the kit composer is on the home page');
  if (live === 'true') {
    const app = home.match(/data-app-url="([^"]+)"/)[1];
    assert.ok(home.includes(`method="get" action="${app}/demo"`), 'the form is a GET to the demo');
    assert.match(home, /<input type="hidden" name="lang" value="en"/);
    assert.match(home, /<textarea[^>]*name="q"/);
    // the server markup's hand-off for the default tab is the URL the kit builds (attribute-escaped)
    const q = encodeURIComponent('Which countries buy the most music relative to their population?');
    assert.ok(home.includes(`data-href="${app}/demo?scenario=countries-music-per-capita&amp;q=${q}&amp;lang=en"`));
    const ask = home.slice(home.indexOf('id="ask"'), home.indexOf('id="explore"'));
    assert.doesNotMatch(ask.replace(/<[^>]+>/g, ' '), /in development|coming soon/i);
  }
  // the three scenarios, and nothing of the old static composer
  for (const id of ['countries-music-per-capita', 'jazz-artists', 'customer-artist-path']) assert.match(home, new RegExp(`data-scenario="${id}"`));
  assert.doesNotMatch(home, /data-ask-chip|ask-chips/);
});

test('the home page keeps the headline and says "across your sources"', opts, () => {
  const home = html('index.html');
  assert.match(home, /Any data\.<br\s*\/?>Your questions\.<br\s*\/?><span>Real answers\.<\/span>/);
  assert.match(home, /across your sources/);
  assert.doesNotMatch(home, /from any source/);
});

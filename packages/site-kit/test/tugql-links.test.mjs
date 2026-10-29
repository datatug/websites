import assert from 'node:assert/strict';
import test from 'node:test';
import { linkFirstTugql, TUGQL_URL, tugqlLinkProblems } from '../src/scripts/tugql-links.mjs';

const LINK = `<a href="${TUGQL_URL}" rel="noopener">TugQL</a>`;
const page = (main, chrome = '') => `<!doctype html><html><head><title>TugQL home</title><meta name="description" content="TugQL"></head><body>${chrome}<main>${main}</main><footer>TugQL</footer></body></html>`;

test('the first prose mention is linked to tugql.org, once', () => {
  const out = linkFirstTugql(page('<p>Run TugQL and more TugQL.</p><p>TugQL again.</p>'));
  assert.equal(out, page(`<p>Run ${LINK} and more TugQL.</p><p>TugQL again.</p>`));
  assert.equal(out.split('href="https://tugql.org/"').length - 1, 1);
});

test('a list item and an inline element are prose; a title (h1-h6) is not', () => {
  assert.match(linkFirstTugql(page('<ul><li>One <strong>TugQL</strong></li></ul>')), /<strong><a href="https:\/\/tugql\.org\/" rel="noopener">TugQL<\/a><\/strong>/);
  assert.equal(linkFirstTugql(page('<h2>TugQL vs SQL</h2><p>Then TugQL.</p>')), page(`<h2>TugQL vs SQL</h2><p>Then ${LINK}.</p>`));
  for (const h of ['h1', 'h3', 'h6']) assert.equal(linkFirstTugql(page(`<${h}>TugQL</${h}>`)), page(`<${h}>TugQL</${h}>`));
});

test('a figure (a diagram and its labels) is not prose, and a page that already links to tugql.org is left alone', () => {
  const figure = '<figure class="map"><div>What are the contracts? <b>TugQL</b> defines queries.</div><figcaption>TugQL</figcaption></figure>';
  assert.equal(linkFirstTugql(page(`${figure}<p>The TugQL entry.</p>`)), page(`${figure}<p>The ${LINK} entry.</p>`));
  const linked = page('<p>See <a href="https://tugql.org/" class="x">TugQL</a>.</p><p>More TugQL here.</p>');
  assert.equal(linkFirstTugql(linked), linked, 'a hand-written link: nothing is added');
  const once = linkFirstTugql(page('<p>TugQL</p>'));
  assert.equal(linkFirstTugql(once), once, 'idempotent');
  const site = page('<p><a href="https://tugql.org/">TugQL website</a></p><p>TugQL is here.</p>');
  assert.equal(linkFirstTugql(site), site, 'an existing link with other words also counts');
});

test('the checker finds a second prose link and a link inside a title, a figure or code', () => {
  assert.deepEqual(tugqlLinkProblems(page(`<p>${LINK} and ${LINK}</p>`)), ['2 prose links to tugql.org']);
  assert.deepEqual(tugqlLinkProblems(page(`<h2>${LINK}</h2>`)), ['a link to tugql.org inside <h2>']);
  assert.deepEqual(tugqlLinkProblems(page(`<figure>${LINK}</figure><pre>${LINK}</pre>`)), ['2 prose links to tugql.org', 'a link to tugql.org inside <figure>', 'a link to tugql.org inside <pre>']);
  assert.deepEqual(tugqlLinkProblems(page(`<p>${LINK}</p><p><a href="https://tugql.org/">TugQL website</a></p>`)), []);
});

test('code, commands, controls, labels, pills and existing links are skipped, and the next prose mention is linked', () => {
  const skipped = [
    '<pre>tugql run TugQL</pre>', '<p><code>TugQL</code></p>', '<button>Run TugQL</button>', '<a href="/x">TugQL docs</a>', '<span class="pill">TugQL</span>',
    '<span class="dt-status">TugQL</span>', '<p class="feature-availability"><span>TugQL joins</span></p>', '<div role="button">TugQL</div>', '<span aria-hidden="true">TugQL</span>',
    '<figure><figcaption>TugQL</figcaption></figure>', '<svg><text>TugQL</text></svg>', '<script>var q = "TugQL";</script>', '<summary>TugQL</summary>', '<nav>TugQL</nav>',
    '<img alt="TugQL" src="/a.png"><!-- TugQL -->',
  ].join('');
  assert.equal(linkFirstTugql(page(`${skipped}<p>Plain TugQL.</p>`)), page(`${skipped}<p>Plain ${LINK}.</p>`));
});

test('a page whose mentions are all in code, labels, the title, meta tags or outside <main> is returned unchanged', () => {
  const html = page('<pre>TugQL</pre><p><code>TugQL</code></p><button>TugQL</button><p>tugql and TugQLite</p>', '<header>TugQL</header>');
  assert.equal(linkFirstTugql(html), html);
  assert.equal(linkFirstTugql('<html><body><main><p>No mention.</p></main></body></html>'), '<html><body><main><p>No mention.</p></main></body></html>');
});

test('only the word is linked, in any language', () => {
  assert.equal(linkFirstTugql(page('<p>Запускайте TugQL, общайтесь с ИИ.</p>')), page(`<p>Запускайте ${LINK}, общайтесь с ИИ.</p>`));
  assert.equal(linkFirstTugql(page('<p>TugQLite and MyTugQL.</p>')), page('<p>TugQLite and MyTugQL.</p>'));
});

test('a page without <main> is read from its body, and void tags and comments do not confuse the walk', () => {
  const html = '<html><head><title>TugQL</title></head><body><nav>TugQL</nav><br><img src="a.png"><!-- <p>TugQL</p> --><p>TugQL is here</p></body></html>';
  assert.equal(linkFirstTugql(html), html.replace('<p>TugQL is here', `<p>${LINK} is here`));
});

test('every built page of the three sites has at most one prose link to tugql.org, never in a title, figure, code or control', async () => {
  const { existsSync, readdirSync, readFileSync, statSync } = await import('node:fs');
  const { join } = await import('node:path');
  const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : f.endsWith('.html') ? [join(dir, f)] : []));
  for (const app of ['app', 'io', 'ai']) {
    const dist = new URL(`../../../apps/${app}/dist/`, import.meta.url).pathname;
    if (!existsSync(dist)) continue; // not built here: each app's own test run covers its dist
    for (const file of walk(dist)) {
      assert.deepEqual(tugqlLinkProblems(readFileSync(file, 'utf8')), [], file.slice(dist.length - 1));
    }
  }
});

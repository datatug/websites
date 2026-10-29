import assert from 'node:assert/strict';
import test from 'node:test';
import { linkFirstTugql, TUGQL_URL } from '../src/scripts/tugql-links.mjs';

const LINK = `<a href="${TUGQL_URL}" rel="noopener">TugQL</a>`;
const page = (main, chrome = '') => `<!doctype html><html><head><title>TugQL home</title><meta name="description" content="TugQL"></head><body>${chrome}<main>${main}</main><footer>TugQL</footer></body></html>`;

test('the first prose mention is linked to tugql.org, once', () => {
  const out = linkFirstTugql(page('<p>Run TugQL and more TugQL.</p><p>TugQL again.</p>'));
  assert.equal(out, page(`<p>Run ${LINK} and more TugQL.</p><p>TugQL again.</p>`));
  assert.equal(out.split('href="https://tugql.org/"').length - 1, 1);
});

test('a heading, a list item and an inline element are prose', () => {
  assert.match(linkFirstTugql(page('<h2>TugQL vs SQL</h2>')), /<h2><a href="https:\/\/tugql\.org\/" rel="noopener">TugQL<\/a> vs SQL<\/h2>/);
  assert.match(linkFirstTugql(page('<ul><li>One <strong>TugQL</strong></li></ul>')), /<strong><a href="https:\/\/tugql\.org\/" rel="noopener">TugQL<\/a><\/strong>/);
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

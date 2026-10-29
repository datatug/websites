/**
 * Links the FIRST visible prose mention of "TugQL" on every built page to https://tugql.org/ (founder 2026-10-29: "TugQL on DataTug websites
 * should link to https://tugql.org/"). One build step for the three sites (datatug.app, datatug.io, datatug.ai), so no dictionary carries markup:
 * the words stay plain text in every language and the link is added to the built HTML.
 *
 * What counts as prose: a text node inside `<main>` (the whole body when a page has none) that is not inside a title (`h1`-`h6`), code or a command
 * (`pre`, `code`, `kbd`, `samp`), a control or label (`button`, `summary`, `select`, `option`, `label`, `textarea`, a `role="button"` or a pill /
 * chip / badge / tag / tab / button / status / label class), an existing link, a figure or its caption (a diagram's labels), navigation (`nav`), an image or script
 * (`svg`, `script`, `style`, `template`, `noscript`) or anything hidden (`aria-hidden`, `hidden`). The `<title>`, meta tags, alt text, JSON-LD and
 * captions are never text nodes of `<main>`, so they are never linked. Only the first eligible mention of the page is linked; a page that
 * already links to tugql.org inside `<main>` (a hand-written link) is left as it is, so the build is idempotent and never doubles a link; a page
 * whose only mentions are in code, in titles, in labels or in a link already is byte-for-byte what it was.
 *
 * External link, same tab, like the other external links of the sites: `rel="noopener"`.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const TUGQL_URL = 'https://tugql.org/';
const LINK = `<a href="${TUGQL_URL}" rel="noopener">TugQL</a>`;

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const SKIP_TAGS = new Set(['pre', 'code', 'kbd', 'samp', 'a', 'button', 'summary', 'select', 'option', 'label', 'textarea', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'figure', 'figcaption', 'nav', 'svg', 'script', 'style', 'template', 'noscript', 'title', 'head', 'math', 'canvas', 'video', 'audio', 'iframe', 'object', 'dialog']);
const SKIP_CLASS = /(^|[-_])(pill|chip|badge|button|btn|tab|tabs|tag|tags|kbd|code|snippet|terminal|breadcrumb|availability|status|label)([-_]|$)/;
const TAG = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][^\s/>]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g;
const ATTR = /([^\s=/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
/** The attributes of a tag as a map (a bare attribute is the empty string). */
function attributes(raw) {
  const out = new Map();
  for (const m of raw.matchAll(ATTR)) out.set(m[1].toLowerCase(), m[2] ?? m[3] ?? m[4] ?? '');
  return out;
}
const WORD = /\bTugQL\b/;
const MAIN = /<main[\s>]/i;
const BODY = /<body[\s>]/i;
const ANY_LINK = /<a\s[^>]*href=["']https?:\/\/tugql\.org[/"'][^>]*>/i;

/** Whether an open element keeps its text from being prose. */
function skips(name, raw) {
  if (SKIP_TAGS.has(name)) return true;
  const a = attributes(raw);
  if (a.get('aria-hidden') === 'true' || a.has('hidden') || a.has('data-no-tugql') || a.get('role') === 'button') return true;
  return (a.get('class') ?? '').split(/\s+/).some((c) => SKIP_CLASS.test(c));
}

/** Returns the page with its first prose "TugQL" linked, or the page itself when there is none. */
export function linkFirstTugql(html) {
  if (!html.includes('TugQL')) return html;
  const start = html.search(MAIN);
  const from = start >= 0 ? start : Math.max(0, html.search(BODY));
  // already linked by hand (or by an earlier run): leave the page alone
  if (ANY_LINK.test(html.slice(from))) return html;
  const stack = [];
  let last = from;
  TAG.lastIndex = from;
  const tryText = (end) => {
    if (stack.some((e) => e.skip)) return null;
    const text = html.slice(last, end);
    const at = text.search(WORD);
    if (at < 0) return null;
    return html.slice(0, last + at) + LINK + html.slice(last + at + 'TugQL'.length);
  };
  for (let m = TAG.exec(html); m; m = TAG.exec(html)) {
    const hit = tryText(m.index);
    if (hit) return hit;
    last = m.index + m[0].length;
    if (m[0].startsWith('<!--')) continue;
    const [, closing, rawName, attrs] = m;
    const name = rawName.toLowerCase();
    if (closing) {
      for (let i = stack.length - 1; i >= 0; i--) if (stack[i].name === name) { stack.length = i; break; }
      if (name === 'main') break;
    } else if (!VOID.has(name) && !m[0].endsWith('/>')) {
      stack.push({ name, skip: skips(name, attrs) });
    }
  }
  return html;
}

/**
 * What is wrong with a built page's TugQL links (for the tests of every site): more than one link whose text is "TugQL" (a hand-written link with
 * other words, such as "TugQL website", is not a prose mention and does not count), or a link inside a title, a figure, code or a control.
 */
const PROSE_LINK = /<a\s[^>]*href=["']https:\/\/tugql\.org\/?["'][^>]*>\s*TugQL\s*<\/a>/g;
const ANY_TUGQL_HREF = /href=["']https:\/\/tugql\.org/;
const NOT_PROSE = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'figure', 'figcaption', 'pre', 'code', 'kbd', 'button', 'summary', 'title'].map((tag) => [tag, new RegExp(`<${tag}[\\s>][\\s\\S]*?</${tag}>`, 'gi')]);
export function tugqlLinkProblems(html) {
  const problems = [];
  const prose = html.match(PROSE_LINK) ?? [];
  if (prose.length > 1) problems.push(`${prose.length} prose links to tugql.org`);
  for (const [tag, container] of NOT_PROSE) {
    for (const m of html.matchAll(container)) if (ANY_TUGQL_HREF.test(m[0])) problems.push(`a link to tugql.org inside <${tag}>`);
  }
  return problems;
}

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

/** The Astro integration: after the build, every page in the output folder. */
export function tugqlLinks() {
  return {
    name: 'tugql-links',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        let changed = 0;
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          const html = await readFile(file, 'utf8');
          const linked = linkFirstTugql(html);
          if (linked !== html) { await writeFile(file, linked); changed++; }
        }
        logger.info(`TugQL linked to ${TUGQL_URL} on ${changed} pages`);
      },
    },
  };
}

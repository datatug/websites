/**
 * Links the FIRST visible prose mention of "TugQL" on every built page to https://tugql.org/ (founder 2026-10-29: "TugQL on DataTug websites
 * should link to https://tugql.org/"). One build step for the three sites (datatug.app, datatug.io, datatug.ai), so no dictionary carries markup:
 * the words stay plain text in every language and the link is added to the built HTML.
 *
 * What counts as prose: a text node inside `<main>` (the whole body when a page has none) that is not inside code or a command (`pre`, `code`,
 * `kbd`, `samp`), a control or label (`button`, `summary`, `select`, `option`, `label`, `textarea`, a `role="button"` or a pill / chip / badge /
 * tag / tab / button / status / label class), an existing link, a figure caption, navigation (`nav`), an image or script
 * (`svg`, `script`, `style`, `template`, `noscript`) or anything hidden (`aria-hidden`, `hidden`). The `<title>`, meta tags, alt text, JSON-LD and
 * captions are never text nodes of `<main>`, so they are never linked. Only the first eligible mention of the page is linked; a page
 * whose only mentions are in code, in labels or in a link already is byte-for-byte what it was.
 *
 * External link, same tab, like the other external links of the sites: `rel="noopener"`.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const TUGQL_URL = 'https://tugql.org/';
const LINK = `<a href="${TUGQL_URL}" rel="noopener">TugQL</a>`;

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const SKIP_TAGS = new Set(['pre', 'code', 'kbd', 'samp', 'a', 'button', 'summary', 'select', 'option', 'label', 'textarea', 'figcaption', 'nav', 'svg', 'script', 'style', 'template', 'noscript', 'title', 'head', 'math', 'canvas', 'video', 'audio', 'iframe', 'object', 'dialog']);
const SKIP_CLASS = /(^|[-_])(pill|chip|badge|button|btn|tab|tabs|tag|tags|kbd|code|snippet|terminal|breadcrumb|availability|status|label)([-_]|$)/;
const TAG = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][^\s/>]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g;
const attr = (attrs, name) => attrs.match(new RegExp(`(?:^|\\s)${name}(?:\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+)))?(?=\\s|/|$)`))?.slice(1).find((v) => v !== undefined) ?? (new RegExp(`(?:^|\\s)${name}(?=\\s|/|$)`).test(attrs) ? '' : null);

/** Whether an open element keeps its text from being prose. */
function skips(name, attrs) {
  if (SKIP_TAGS.has(name)) return true;
  if (attr(attrs, 'aria-hidden') === 'true' || attr(attrs, 'hidden') !== null || attr(attrs, 'data-no-tugql') !== null) return true;
  if (attr(attrs, 'role') === 'button') return true;
  return (attr(attrs, 'class') ?? '').split(/\s+/).some((c) => SKIP_CLASS.test(c));
}

/** Returns the page with its first prose "TugQL" linked, or the page itself when there is none. */
export function linkFirstTugql(html) {
  if (!html.includes('TugQL')) return html;
  const start = html.search(/<main[\s>]/i);
  const from = start >= 0 ? start : Math.max(0, html.search(/<body[\s>]/i));
  const stack = [];
  let last = from;
  TAG.lastIndex = from;
  const tryText = (end) => {
    if (stack.some((e) => e.skip)) return null;
    const text = html.slice(last, end);
    const at = text.search(/\bTugQL\b/);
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

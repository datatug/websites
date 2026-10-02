#!/usr/bin/env node
/**
 * Fails unless dist/ was built in the configuration the caller expects. CI builds
 * each configuration and says which one it believes it built, so a leg that was
 * mislabelled (or a variable that did not reach the build) cannot pass quietly.
 *
 *   node scripts/expect-build.mjs <live|fallback> <indexable|noindex>
 *
 * The mode is read from the BUILD OUTPUT: the <meta name="datatug:demo"> tag and the
 * robots meta tag of every locale's home page, and the edge headers file.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LOCALES, DEFAULT_LOCALE } from '../locales.mjs';

const [wantMode, wantIndex] = process.argv.slice(2);
if (!['live', 'fallback'].includes(wantMode) || !['indexable', 'noindex'].includes(wantIndex)) {
  console.error('usage: expect-build.mjs <live|fallback> <indexable|noindex>');
  process.exit(2);
}
const dist = (p) => fileURLToPath(new URL(`../dist/${p}`, import.meta.url));
const problems = [];
for (const l of LOCALES) {
  const html = readFileSync(dist(l === DEFAULT_LOCALE ? 'index.html' : `${l}/index.html`), 'utf8');
  const mode = html.match(/<meta name="datatug:demo" content="(live|fallback)"/)?.[1];
  if (mode !== wantMode) problems.push(`${l}: built as "${mode}", expected "${wantMode}"`);
  const noindex = /<meta name="robots" content="noindex/.test(html);
  if (noindex !== (wantIndex === 'noindex')) problems.push(`${l}: robots meta says ${noindex ? 'noindex' : 'indexable'}, expected ${wantIndex}`);
}
const headerNoindex = readFileSync(dist('_headers'), 'utf8').includes('X-Robots-Tag: noindex');
if (headerNoindex !== (wantIndex === 'noindex')) problems.push(`_headers says ${headerNoindex ? 'noindex' : 'indexable'}, expected ${wantIndex}`);
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`dist/ is a ${wantMode}, ${wantIndex} build, as expected`);

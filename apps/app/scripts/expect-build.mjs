#!/usr/bin/env node
/**
 * Fails unless dist/ was built in the configuration the caller expects. CI builds each configuration and says which one it
 * believes it built, so a leg that was mislabelled (or a variable that did not reach the build) cannot pass quietly.
 *
 *   node scripts/expect-build.mjs <live|fallback> <indexable|noindex> [demo|project]
 *
 * The optional third argument names the hand-off address of a live build: `demo` (the default: `/demo?scenario=…`, what an unset
 * PUBLIC_DEMO_PROJECT_LIVE builds) or `project` (the demo project's start-chat page, question after `#`).
 *
 * The mode is read from the BUILD OUTPUT: the Ask composer's own data attributes and the robots meta tag of every home page
 * (`/`, `/en/`, `/ru/`), and the edge headers file.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { headerBlocks } from './headers-file.mjs';

const [wantMode, wantIndex, wantHandoff = 'demo'] = process.argv.slice(2);
if (!['live', 'fallback'].includes(wantMode) || !['indexable', 'noindex'].includes(wantIndex) || !['demo', 'project'].includes(wantHandoff)) {
  console.error('usage: expect-build.mjs <live|fallback> <indexable|noindex> [demo|project]');
  process.exit(2);
}
const dist = (p) => fileURLToPath(new URL(`../dist/${p}`, import.meta.url));
const problems = [];
for (const page of ['index.html', 'en/index.html', 'ru/index.html']) {
  const html = readFileSync(dist(page), 'utf8');
  const mode = html.match(/<div class="dt-ask[^"]*"[^>]*data-live="(true|false)"/)?.[1];
  if (mode === undefined) problems.push(`${page}: no Ask composer in the page`);
  else if ((mode === 'true' ? 'live' : 'fallback') !== wantMode) problems.push(`${page}: built as "${mode === 'true' ? 'live' : 'fallback'}", expected "${wantMode}"`);
  // a fallback build hands nothing off, so the hand-off address only exists in live builds
  const project = /<div class="dt-ask[^"]*"[^>]*data-project-live="true"/.test(html);
  if (wantMode === 'live' && project !== (wantHandoff === 'project')) problems.push(`${page}: the hand-off goes to ${project ? 'the project chat' : '/demo'}, expected ${wantHandoff === 'project' ? 'the project chat' : '/demo'}`);
  if (wantMode === 'fallback' && project) problems.push(`${page}: a fallback build must not carry the project-chat hand-off`);
  const noindex = /<meta name="robots" content="noindex/.test(html);
  if (noindex !== (wantIndex === 'noindex')) problems.push(`${page}: robots meta says ${noindex ? 'noindex' : 'indexable'}, expected ${wantIndex}`);
}
const rootBlock = headerBlocks(readFileSync(dist('_headers'), 'utf8')).get('/*'); // the `/*` block only: /install/* is always noindex
if (!rootBlock) problems.push('_headers has no /* block');
const headerNoindex = (rootBlock ?? []).some((l) => /^X-Robots-Tag:\s*noindex/i.test(l));
if (headerNoindex !== (wantIndex === 'noindex')) problems.push(`_headers says ${headerNoindex ? 'noindex' : 'indexable'}, expected ${wantIndex}`);
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`dist/ is a ${wantMode}, ${wantIndex} build${wantMode === 'live' ? `, handing off to ${wantHandoff === 'project' ? 'the project chat' : '/demo'}` : ''}, as expected`);

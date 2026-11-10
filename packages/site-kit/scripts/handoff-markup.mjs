#!/usr/bin/env node
/**
 * The hand-off markup of the built pages, and the proof that a build WITHOUT
 * PUBLIC_DEMO_PROJECT_LIVE still carries exactly the hand-off that was live before the
 * variable existed (the `/demo?scenario=…&q=…&lang=…` address, the textarea `q`).
 *
 *   node packages/site-kit/scripts/handoff-markup.mjs check [--mode unset|project]
 *       compares the built pages of apps/io, apps/ai and apps/app (dist/) with the recorded markup in
 *       packages/site-kit/test/fixtures/handoff-unset/ and exits 1 on any difference.
 *       `--mode project` instead asserts the project shape (no recording: the new address): the question after `#` of
 *       `…/start-chat` in the links and the script, and the question in the query only in the no-JavaScript form.
 *   node packages/site-kit/scripts/handoff-markup.mjs record
 *       writes the recording from the current dist/ directories. Run it on a build of the
 *       commit you are recording (for the first recording: `origin/main` as it was before
 *       the variable) and review the diff of the fixtures: a change there is a change a
 *       visitor can see.
 *
 * "Hand-off markup" is every start tag that takes part in the hand-off (the composer's form,
 * question field, language field and button, the call-to-action links) and the URL template
 * of the composer script. Anything that is not the hand-off is out of scope here; the whole
 * built output was compared byte for byte when the variable was introduced (the PR
 * description of that change has the command).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const fixtureDir = `${root}packages/site-kit/test/fixtures/handoff-unset/`;

/** The built pages that carry a hand-off. */
export const PAGES = [
  { name: 'ai-en', file: 'apps/ai/dist/index.html' },
  { name: 'ai-ru', file: 'apps/ai/dist/ru/index.html' },
  // datatug.app's landing: its home page in each language (`/` is the same markup as `/en/`)
  { name: 'app-en', file: 'apps/app/dist/en/index.html' },
  { name: 'app-ru', file: 'apps/app/dist/ru/index.html' },
];

/** A start tag that takes part in the hand-off. */
const HANDOFF_TAG = /data-ask(?:-form|-input|-cta)?[\s>=]|data-start-cta|data-bar-cta|\/demo(?:\/start)?[?"]|\/project\/|name="(?:q|msg|lang)"/;

/**
 * One line per hand-off start tag (whitespace collapsed), then one per URL template literal in
 * the inline scripts (the minifier's variable names are replaced: they change with unrelated code).
 */
export function extractHandoff(html) {
  const lines = [];
  for (const m of html.matchAll(/<(?!script\b)[a-z][^>]*>/gi)) if (HANDOFF_TAG.test(m[0])) lines.push(`tag: ${m[0].replace(/\s+/g, ' ')}`);
  for (const m of html.matchAll(/`\$\{[\w$]+\}\/(?:demo\?scenario=|project\/)[^`]*`/g)) lines.push(`script: ${m[0].replace(/\$\{[^}]*\}/g, '${…}')}`);
  return `${lines.join('\n')}\n`;
}

const fixture = (name) => `${fixtureDir}${name}.txt`;
const built = (p) => readFileSync(`${root}${p}`, 'utf8');

function check(mode, site) {
  const problems = [];
  const pages = site === 'all' ? PAGES : PAGES.filter(({ name }) => name.startsWith(`${site}-`));
  for (const { name, file } of pages) {
    const html = built(file);
    const now = extractHandoff(html);
    if (mode === 'project') {
      if (!/<form[^>]*action="[^"]*\/project\/github\.com\/datatug\/datatug-demo-project\/demo-project-1\/start-chat"/.test(now)) problems.push(`${name}: the form does not go to the project's start-chat page`);
      if (/\/chat\?msg=|\/chat"/.test(html)) problems.push(`${name}: the old project chat address (…/chat?msg=…) is still in the page`);
      if (/\/start-chat\?/.test(html)) problems.push(`${name}: the page carries a start-chat address with a query (the question belongs after #; the no-JavaScript form's query is written by the browser, not by the page)`);
      if (!/<textarea[^>]*name="msg"/.test(now)) problems.push(`${name}: the question field is not named msg`);
      const tags = now.split('\n').filter((l) => l.startsWith('tag:')).join('\n');
      // the plain /demo links (CTAs, preview href) are the live demo's front door and stay; the old hand-off is the form posting to /demo and its ?scenario=… address
      if (/\/demo\?|scenario=|name="q"|<form[^>]*action="[^"]*\/demo"/.test(tags)) problems.push(`${name}: the old /demo hand-off is still in the markup:\n${tags}`);
      // datatug.io's home and datatug.app's have no closing call to action of this kind; datatug.ai's has
      if (name.startsWith('ai') && !/^tag: <a (?=[^>]*data-start-cta)(?=[^>]*\/start-chat#msg=)/m.test(tags)) problems.push(`${name}: the closing call to action does not go to the project's start-chat page with the question after #`);
      if (!/^script: `\$\{…\}\/project\/github\.com\/datatug\/datatug-demo-project\/demo-project-1\/start-chat#\$\{…\}`$/m.test(now)) problems.push(`${name}: the composer script has no project start-chat builder (question after #)`);
      continue;
    }
    // The plain demo project link (the hero button) is not a hand-off; only its (start-)chat page is.
    if (/datatug-demo-project\/demo-project-1\/(?:-\/)?(?:start-)?chat|data-project-live/.test(html)) problems.push(`${name}: the page mentions the project chat although PUBLIC_DEMO_PROJECT_LIVE is unset`);
    const recorded = readFileSync(fixture(name), 'utf8');
    if (now !== recorded) {
      const a = recorded.split('\n');
      const b = now.split('\n');
      const diff = [...a.filter((l) => !b.includes(l)).map((l) => `- ${l}`), ...b.filter((l) => !a.includes(l)).map((l) => `+ ${l}`)];
      problems.push(`${name}: the hand-off markup differs from the recorded one\n${diff.join('\n')}`);
    }
  }
  if (problems.length) {
    console.error(`FAIL\n${problems.join('\n')}`);
    process.exit(1);
  }
  console.log(mode === 'project' ? 'the built pages hand off to the project start-chat page (question after #)' : `the unset build's hand-off markup equals the recorded one (${pages.map((p) => p.name).join(', ')})`);
}

function record() {
  mkdirSync(fixtureDir, { recursive: true });
  for (const { name, file } of PAGES) {
    const out = extractHandoff(built(file));
    writeFileSync(fixture(name), out);
    console.log(`recorded ${name}: ${out.split('\n').length - 1} lines`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, ...rest] = process.argv.slice(2);
  const mode = rest.includes('--mode') ? rest[rest.indexOf('--mode') + 1] : 'unset';
  const site = rest.includes('--site') ? rest[rest.indexOf('--site') + 1] : 'all';
  if (cmd === 'check' && ['unset', 'project'].includes(mode) && ['all', 'ai'].includes(site)) check(mode, site);
  else if (cmd === 'record') record();
  else {
    console.error('usage: handoff-markup.mjs check [--mode unset|project] [--site all|ai] | record');
    process.exit(2);
  }
}

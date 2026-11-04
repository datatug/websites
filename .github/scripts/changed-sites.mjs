#!/usr/bin/env node
/**
 * Which sites' browser (e2e) lanes a change needs: build.yml's `changes` job.
 *
 *   node .github/scripts/changed-sites.mjs <base> <head>     prints ai=…, io=…, app=…, reason=… (for $GITHUB_OUTPUT)
 *
 * Fails safe: anything this file does not know runs every lane. Only these narrow it:
 *   apps/ai/**   datatug.ai's lanes
 *   apps/io/**   datatug.io's lanes, and datatug.app's (its tests compare its inner pages with datatug.io's build)
 *   apps/app/**  datatug.app landing's lanes
 *   docs/**, spec/**, a Markdown file at the root, .vscode/**   no browser lane
 * Everything else (packages/site-kit, the lockfile, package.json, pnpm-workspace.yaml, .github/**, any new root file) runs all.
 * An empty or unreadable diff runs all. The cheap jobs (check · build · unit tests, both hand-off jobs, actionlint) are not
 * filtered at all: the unit tests read apps/, packages/ and docs/ across sites, so they always run.
 */
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const SITES = ['ai', 'io', 'app'];

/** @param {string[]} files changed paths, repository-relative */
export function sitesFor(files) {
  const all = (reason) => ({ ai: true, io: true, app: true, reason });
  if (files.length === 0) return all('no changed files listed');
  const out = { ai: false, io: false, app: false };
  for (const f of files) {
    if (f.startsWith('apps/ai/')) out.ai = true;
    else if (f.startsWith('apps/io/')) out.io = out.app = true;
    else if (f.startsWith('apps/app/')) out.app = true;
    else if (/^(docs|spec|\.vscode)\//.test(f) || /^[^/]+\.md$/.test(f)) continue;
    else return all(`shared input: ${f}`);
  }
  const on = SITES.filter((s) => out[s]);
  return { ...out, reason: on.length ? `only ${on.join(', ')} changed` : 'documentation only' };
}

function changedFiles(base, head) {
  // three dots: what head adds over its merge base with base (a pull request's own change)
  return execFileSync('git', ['diff', '--name-only', '--no-renames', `${base}...${head}`], { encoding: 'utf8' })
    .split('\n')
    .filter(Boolean);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [base, head] = process.argv.slice(2);
  let result;
  if (!base || !head || /^0+$/.test(base)) result = { ai: true, io: true, app: true, reason: 'no base to compare with' };
  else {
    try {
      result = sitesFor(changedFiles(base, head));
    } catch (e) {
      result = { ai: true, io: true, app: true, reason: `git diff failed: ${String(e.message).split('\n')[0]}` };
    }
  }
  for (const [k, v] of Object.entries(result)) console.log(`${k}=${v}`);
}

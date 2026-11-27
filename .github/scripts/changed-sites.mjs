#!/usr/bin/env node
/**
 * Select the site and keyboard jobs for build.yml.
 *
 *   node .github/scripts/changed-sites.mjs <base> <head> [event] [PR base ref]
 *
 * Fails safe: anything this file does not know runs every lane. Only these narrow it:
 *   apps/ai/**   datatug.ai's lanes
 *   apps/io/**   datatug.io's lanes, and datatug.app's (its tests compare its inner pages with datatug.io's build)
 *   apps/app/**  datatug.app landing's lanes
 *   docs/**, spec/**, a Markdown file at the root, .vscode/**   no browser lane
 * Everything else (packages/site-kit, the lockfile, package.json, pnpm-workspace.yaml, .github/**, any new root file) runs all.
 * An empty or unreadable diff runs all sites. Treat site inputs as potentially focus-related unless they are known to
 * have no effect on rendered pages. Shared inputs always require the full walks on a PR.
 */
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const SITES = ['ai', 'io', 'app'];

const allSites = (reason) => ({ ai: true, io: true, app: true, aiOnly: false, focus: true, reason });
const markdownGuide = /^apps\/ai\/src\/(?:install\/guides\.ts|pages\/install-(?:skills|perimeter)\.md\.ts)$/;
const nonUiInput = /^apps\/(?:ai|io|app)\/(?:README\.md$|tests\/unit\/)/;

/** @param {string[]} files changed paths, repository-relative */
export function sitesFor(files) {
  if (files.length === 0) return allSites('no changed files listed');
  const out = { ai: false, io: false, app: false };
  let focus = false;
  for (const f of files) {
    if (f.startsWith('apps/ai/')) out.ai = true;
    else if (f.startsWith('apps/io/')) out.io = out.app = true;
    else if (f.startsWith('apps/app/')) out.app = true;
    else if (/^(docs|spec|\.vscode)\//.test(f) || /^[^/]+\.md$/.test(f)) continue;
    else return allSites(`shared input: ${JSON.stringify(f)}`);
    if (!markdownGuide.test(f) && !nonUiInput.test(f)) focus = true;
  }
  const on = SITES.filter((s) => out[s]);
  return { ...out, aiOnly: files.every((f) => f.startsWith('apps/ai/')), focus, reason: on.length ? `only ${on.join(', ')} changed` : 'documentation only' };
}

function changedFiles(base, head, event) {
  // Compare the trees on pushes. For PRs, use the changes since the merge base.
  const range = event === 'push' ? `${base}..${head}` : `${base}...${head}`;
  return execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', range, '--'], { encoding: 'utf8' })
    .split('\0')
    .filter(Boolean);
}

export function browserParts(event, focus, walkShards, restShards = 1) {
  const nightly = event === 'schedule' || event === 'workflow_dispatch';
  const shard = (index, total) => total === 1 ? '' : ` ${index + 1}/${total}`;
  const args = (index, total) => total === 1 ? '' : ` --shard=${index + 1}/${total}`;
  const walks = nightly || (event === 'pull_request' && focus)
    ? Array.from({ length: walkShards }, (_, i) => ({ name: `Tab walks${shard(i, walkShards)}`, args: `--grep @tab-walk${args(i, walkShards)}` }))
    : [];
  const rest = nightly ? [] : Array.from({ length: restShards }, (_, i) => ({
    name: `rest${shard(i, restShards)}`, args: `--grep-invert @tab-walk${args(i, restShards)}`, unit: i === 0,
  }));
  return [...walks, ...rest];
}

// These configurations are shared by the build jobs and their Playwright shards.
const browserConfigs = {
  ai: [
    { id: 'live', name: 'live demo', mode: 'live', live: 'true', index: 'noindex', indexable: 'false', handoff: 'demo', project: '' },
    { id: 'fallback', name: 'fallback', mode: 'fallback', live: 'false', index: 'noindex', indexable: 'false', handoff: 'demo', project: '' },
    { id: 'launch', name: 'launch (live, indexable)', mode: 'live', live: 'true', index: 'indexable', indexable: 'true', handoff: 'demo', project: '' },
    { id: 'project', name: 'live demo, project chat', mode: 'live', live: 'true', index: 'noindex', indexable: 'false', handoff: 'project', project: 'true' },
  ],
  io: [
    { id: 'live', name: 'live demo', live: 'true', project: '' },
    { id: 'fallback', name: 'fallback', live: 'false', project: '' },
    { id: 'project', name: 'live demo, project chat', live: 'true', project: 'true' },
  ],
  app: [
    { id: 'fallback', name: 'fallback', mode: 'fallback', live: 'false', project: '', indexable: 'false', index: 'noindex', handoff: 'demo' },
    { id: 'live', name: 'live demo', mode: 'live', live: 'true', project: '', indexable: 'false', index: 'noindex', handoff: 'demo' },
    { id: 'project', name: 'live demo, project chat', mode: 'live', live: 'true', project: 'true', indexable: 'false', index: 'noindex', handoff: 'project' },
    { id: 'indexable', name: 'indexable', mode: 'fallback', live: 'false', project: '', indexable: 'true', index: 'indexable', handoff: 'demo' },
    { id: 'checkout', name: 'pro checkout armed', mode: 'fallback', live: 'false', project: '', indexable: 'false', index: 'noindex', handoff: 'demo', armed: '1', businessArmed: '1' },
  ],
};

export function browserMatrices(event, sites) {
  const nightly = event === 'schedule' || event === 'workflow_dispatch';
  const jobs = SITES.map((site) => {
    const parts = browserParts(event, sites.focus, { ai: 3, io: 2, app: 1 }[site], site === 'app' ? 2 : 1);
    const shared = parts.length > 1;
    const shards = browserConfigs[site].flatMap((config) => parts.map((part) => ({ config, part, shared })));
    if (site === 'ai' && !nightly) {
      shards.push({
        config: { ...browserConfigs.ai[1], id: 'examples', name: 'component examples', preview: '1', grep: 'reusable' },
        part: { name: 'all', args: '', unit: true },
        shared: false,
      });
    }
    return [site, shards];
  });
  const builds = jobs.flatMap(([site, shards]) => {
    if (!sites[site]) return [];
    const configs = new Set(shards.filter(({ shared }) => shared).map(({ config }) => config));
    return configs.size ? [{ site, configs: [...configs] }] : [];
  });
  return { ...Object.fromEntries(jobs), builds };
}

export function selectSites(base, head, event, baseRef) {
  // Retargeting a stacked PR to main may not start another run, so keep all checks on stacked PRs.
  if (event === 'pull_request' && baseRef !== 'main') return allSites('pull request targets a branch other than main');
  if (event === 'schedule' || event === 'workflow_dispatch') return allSites('exhaustive keyboard walks');
  if (!base || !head || /^0+$/.test(base)) return allSites('no base to compare with');
  try {
    const sites = sitesFor(changedFiles(base, head, event));
    return event === 'push' && !sites.aiOnly ? allSites(`push to main: ${sites.reason}`) : sites;
  } catch (e) {
    return allSites(`git diff failed: ${String(e.message).split('\n')[0]}`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [base, head, event = 'pull_request', baseRef = 'main'] = process.argv.slice(2);
  const result = selectSites(base, head, event, baseRef);
  const matrices = browserMatrices(event, result);
  for (const [k, v] of Object.entries({
    ...result,
    aiMatrix: JSON.stringify(matrices.ai),
    ioMatrix: JSON.stringify(matrices.io),
    appMatrix: JSON.stringify(matrices.app),
    buildMatrix: JSON.stringify(matrices.builds),
  })) console.log(`${k}=${v}`);
}

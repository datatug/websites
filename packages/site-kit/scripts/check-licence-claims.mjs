#!/usr/bin/env node
/**
 * Licence-claim guard. Scans the BUILT copy of every site (apps/<app>/dist, HTML) for "open source", "Apache" and
 * "source-available" (and the Russian «открытый код») and fails when a claim is not next to a public
 * repository we have checked.
 *
 * "Next to" means: within WINDOW characters of the claim, in the page's HTML, there is a link to a repository listed in
 * licence-claims-allowlist.json (`repos`), or the page is listed in `pages` (a page whose every claim is about tools that
 * have their own public repository, such as the Built With and Under the hood articles).
 * DataTug CLI (datatug/datatug-cli) is public under Apache-2.0, verified on 2026-10-27.
 * Its licence does not establish a licence for the workspace, web app or other repositories.
 * CloudBeaver (dbeaver/cloudbeaver) is public under Apache-2.0, verified on 2026-12-09 with
 * `gh repo view dbeaver/cloudbeaver --json visibility,licenseInfo`. That entry covers only a claim
 * sitting next to a link to that repository. It does not cover DataTug.
 * DBeaver Community (dbeaver/dbeaver) is public under Apache-2.0, verified on 2026-12-28 with
 * `gh repo view dbeaver/dbeaver --json visibility,licenseInfo`. That entry covers only a claim
 * sitting next to a link to that repository. It does not cover DataTug.
 *
 * `phrases` lists exact sentences (case-insensitive substrings of the page text) that were checked by hand to be about
 * tools with public repositories, not about DataTug itself.
 *
 * The allowlist is the only place to change what is allowed. Add a repo only after
 * `gh repo view <repo> --json visibility,licenseInfo` confirms public visibility and the claimed licence.
 * Usage: node check-licence-claims.mjs [root]   (default: the repository root)
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = process.argv[2] ?? join(here, '..', '..', '..');
const allow = JSON.parse(readFileSync(join(here, 'licence-claims-allowlist.json'), 'utf8'));
const WINDOW = 400;
const CLAIM = /open[- ]source|apache|source[- ]available|открыт\p{L}* (?:исходн\p{L}* )?код/giu;
const REPO_HREF = /https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/g;

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules') continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    else if (name.endsWith('.html')) yield path;
  }
}

const repos = new Set(allow.repos.map((r) => r.toLowerCase()));
const failures = [];
let claims = 0;
for (const app of readdirSync(join(root, 'apps'))) {
  const dist = join(root, 'apps', app, 'dist');
  try { statSync(dist); } catch { continue; }
  for (const file of htmlFiles(dist)) {
    const rel = relative(root, file);
    if (allow.pages.some((p) => rel.includes(p))) continue;
    const html = readFileSync(file, 'utf8').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
    for (const m of html.matchAll(CLAIM)) {
      claims++;
      const raw = html.slice(Math.max(0, m.index - 120), m.index + m[0].length + 120).replace(/\s+/g, ' ').toLowerCase();
      const text = raw.replace(/<[^>]+>/g, '');
      if (allow.phrases.some((ph) => text.includes(ph.toLowerCase()) || raw.includes(ph.toLowerCase()))) continue;
      const near = html.slice(Math.max(0, m.index - WINDOW), m.index + m[0].length + WINDOW);
      const linked = [...near.matchAll(REPO_HREF)].map((x) => x[1].toLowerCase().replace(/\.git$/, ''));
      if (linked.some((r) => repos.has(r))) continue;
      const ctx = html.slice(Math.max(0, m.index - 60), m.index + m[0].length + 60).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
      failures.push(`${rel}: "${m[0]}" is not next to an allowlisted public repo: ...${ctx}...`);
    }
  }
}
if (failures.length) {
  console.error(`Licence-claim guard: ${failures.length} claim(s) without a public repo next to them.`);
  console.error('Licence claims require a nearby verified public repository from licence-claims-allowlist.json. The Apache-2.0 CLI licence does not cover other repositories or the hosted app.\n');
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log(`Licence-claim guard: ${claims} claim(s), all next to an allowlisted public repo or on an allowlisted page.`);

import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { implementation, evidencePrefixes } from '../src/data/supported-databases.mjs';
export function changedEvidence(before, after, prefixes = evidencePrefixes) {
 const relevant = path => prefixes.some(prefix => prefix.endsWith('/') ? path.startsWith(prefix) : path === prefix);
 // Directories carry no content of their own, but every file and every
 // submodule is evidence: ignoring a non-blob entry would let a watched path be
 // replaced without a review request.
 const entries = tree => new Map(tree.filter(item => item.type !== 'tree' && relevant(item.path)).map(item => [item.path,`${item.type}:${item.sha}`]));
 const left = entries(before), right = entries(after);
 return [...new Set([...left.keys(), ...right.keys()])].filter(path => left.get(path) !== right.get(path)).sort();
}
export function checkEvidence(api) {
 const base = `repos/${implementation.repository}`;
 const head = api(`${base}/commits/main`).sha;
 if (!/^[a-f0-9]{40}$/.test(head)) throw new Error('Invalid upstream revision');
 const tree = revision => { const result = api(`${base}/git/trees/${revision}?recursive=1`); if(result.truncated) throw new Error('Evidence tree truncated; cannot certify review coverage'); return result.tree; };
 const changed = changedEvidence(tree(implementation.revision),tree(head));
 return {head,changed};
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
 try {
  // gh uses the caller's existing credential or GH_TOKEN; credentials never enter arguments or output.
  const api = path => JSON.parse(execFileSync('gh',['api',path],{encoding:'utf8',stdio:['ignore','pipe','pipe']}));
  const {head,changed} = checkEvidence(api);
  if(changed.length) {
   console.error(`Implementation review required: ${implementation.revision} → ${head}\n${changed.join('\n')}\nReview claims and tests, then update the pinned catalogue. Changes do not establish new capabilities.`);
   process.exitCode = 1;
  } else console.log(`Implementation evidence unchanged at ${head}; no capability upgrade inferred.`);
 } catch {
  console.error('Evidence check unavailable. Authenticate gh with read access to datatug/datatug-cli, or verify the scheduled workflow’s repository-scoped GitHub App read access. No capability verdict produced.');
  process.exitCode = 2;
 }
}

import { execFileSync } from 'node:child_process';
import { implementation, evidencePaths } from '../src/data/supported-databases.mjs';
// Optional network check: normal build and unit tests stay entirely offline.
const repo = `https://github.com/${implementation.repository}.git`;
const head = execFileSync('git', ['ls-remote', repo, 'refs/heads/main'], {encoding:'utf8'}).split(/\s/)[0];
if (!/^[a-f0-9]{40}$/.test(head)) throw new Error('Cannot resolve upstream main');
const read = async (revision, path) => {
 const response = await fetch(`https://raw.githubusercontent.com/${implementation.repository}/${revision}/${path}`);
 if (!response.ok) throw new Error(`Evidence unavailable: ${revision}/${path}: ${response.status}`);
 return response.text();
};
const changed = [];
for (const path of evidencePaths) {
 const [reviewed, current] = await Promise.all([read(implementation.revision,path), read(head,path)]);
 if (reviewed !== current) changed.push(path);
}
if (changed.length) {
 console.error(`Database evidence changed since ${implementation.revision}; upstream is ${head}. Review these files, update capability claims and tests, then pin the reviewed revision in apps/app/src/data/supported-databases.mjs:\n${changed.join('\n')}`);
 process.exitCode = 1;
} else console.log(`Database evidence unchanged at upstream ${head}; no capability upgrade inferred.`);

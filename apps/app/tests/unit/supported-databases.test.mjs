import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { databases, implementation, evidencePaths, evidenceURL } from '../../src/data/supported-databases.mjs';
const source = path => readFileSync(new URL(path, import.meta.url),'utf8');
test('catalogue pins auditable implementation evidence for every source', () => {
 assert.match(implementation.revision,/^[a-f0-9]{40}$/);
 assert.equal(new Set(databases.map(db=>db.name)).size,databases.length);
 for(const db of databases){ assert.ok(evidencePaths.includes(db.evidence),db.name); assert.ok(db.query && db.scan && db.note); assert.ok(evidenceURL(db.evidence).includes(implementation.revision)); }
});
test('Firestore, BigQuery, DuckDB and HTTP retain operation boundaries',()=>{
 const find = name => databases.find(db=>db.name===name);
 assert.match(find('Firestore').query,/general CLI query not wired/);
 assert.match(find('BigQuery').note,/not the generic --db/);
 assert.match(find('DuckDB').note,/cgo-enabled.*unrestricted/);
 assert.match(find('REST APIs').note,/fixtures/);
});
test('built page exposes table semantics, evidence, limitations and navigation',()=>{
 const html=source('../../dist/en/supported-databases/index.html');
 for(const db of databases) assert.ok(html.includes(db.name),db.name);
 for(const text of ['scope="row"','scope="col"','<caption ','not verified by this review','How this stays current',implementation.revision]) assert.ok(html.includes(text),text);
 const home=source('../../dist/index.html');
 assert.ok(home.includes('href="/en/supported-databases/"'));


});
test('homepage derives its support strip from catalogue and upkeep flags upstream changes',()=>{
 assert.match(source('../../src/components/home/HomePage.astro'),/databases.filter/);
 assert.match(source('../../scripts/check-database-evidence.mjs'),/process.exitCode = 1/);
 assert.match(source('../../../../.github/workflows/database-evidence.yml'),/schedule:/);
});

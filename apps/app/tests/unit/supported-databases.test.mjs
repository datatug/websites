import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { databases, implementation, release, evidencePaths, evidencePrefixes, evidenceURL } from '../../src/data/supported-databases.mjs';
const source = path => readFileSync(new URL(path, import.meta.url),'utf8');
test('catalogue pins auditable implementation evidence for every source', () => {
 assert.match(implementation.revision,/^[a-f0-9]{40}$/);
 assert.equal(new Set(databases.map(db=>db.name)).size,databases.length);
 for(const db of databases){ assert.ok(evidencePaths.includes(db.evidence),db.name); assert.ok(db.query && db.scan && db.note); assert.ok(evidenceURL(db.evidence).includes(implementation.revision)); }
});
test('Firestore, BigQuery, DuckDB and HTTP retain operation boundaries',()=>{
 const find = name => databases.find(db=>db.name===name);
 assert.match(find('Firestore').query,/CLI TugQL via query run/);
 assert.match(find('Firestore').note,/Firebase client Security Rules do not apply/);
 assert.match(find('MongoDB').note,/limits up to 1000/);
 assert.match(find('Redis').query,/Native query redis reads/);
 assert.match(find('Redis').note,/DataTug application policies.*unavailable/);
 for(const name of ['Firestore','MongoDB','Redis']) {
  assert.equal(find(name).group,'implemented');
  assert.match(find(name).query,/CLI 0\.125\.1/);
  assert.match(find(name).note,/Available in DataTug CLI 0\.125\.1/);
  assert.match(find(name).note,/Browser and hosted availability are unverified/);
 }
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

test('drift detects native SQL, scan wiring, Firestore views and newly added providers', async()=>{
 const { changedEvidence, checkEvidence } = await import('../../scripts/check-database-evidence.mjs');
 const paths=['pkg/secureread/native_sql.go','apps/datatugapp/commands/cmd_scan_db.go','apps/datatugapp/datatugui/dtviewers/clouds/gcloud/gcloudui/firestore_collection_ui.go','pkg/newprovider/open.go'];
 const before=paths.slice(0,3).map(path=>({path,type:'blob',sha:'a'}));
 const after=paths.map(path=>({path,type:'blob',sha:'b'}));
 assert.deepEqual(changedEvidence(before,after),paths.sort());
 assert.deepEqual(changedEvidence(after,before),paths.sort());
 assert.deepEqual(changedEvidence(before,before),[]);
 for(const path of ['docs/sources/firestore.md','docs/databases/mongodb.md','docs/query/redis.md']) assert.deepEqual(changedEvidence([], [{path,type:'blob',sha:'b'}]),[path]);
 assert.deepEqual(changedEvidence([], [{path:'docs/news.md',type:'blob',sha:'b'}]),[]);
 assert.throws(()=>checkEvidence(path=>path.endsWith('main')?{sha:'a'.repeat(40)}:{truncated:true}),/truncated/);
});
test('public evidence and dated hosted check receipt are disclosed; terminal Firestore browsing is explicit',()=>{
 assert.equal(implementation.restricted,false);
 assert.match(databases.find(db=>db.name==='Firestore').note,/Existing terminal browsing remains available/);
 const html=source('../../dist/en/supported-databases/index.html');
 assert.match(html,/first hosted evidence check completed successfully/);
 assert.match(html,/href="https:\/\/github\.com\/datatug\/websites\/actions\/runs\/40511984264"/);
 assert.match(html,/<time datetime="2026-10-27"[^>]*>27 October 2026<\/time>/);
 assert.doesNotMatch(html,/first hosted run is pending verification/);
 assert.match(html,/Implementation evidence links are public/);
 assert.match(html,/href="https:\/\/github\.com\/datatug\/datatug-cli"[^>]*>DataTug CLI is open source/);
 assert.ok(html.includes(evidenceURL('LICENSE')));
 assert.match(html,/Apache License 2.0/);
 assert.ok(evidencePrefixes.includes('LICENSE'));
 assert.doesNotMatch(html,/Restricted source|restricted source|Implementation links currently require repository access/);
});

test('scheduled evidence uses the existing App with only implementation repository read access',()=>{
 const workflow=source('../../../../.github/workflows/database-evidence.yml');
 assert.match(workflow,/repositories: datatug-cli/);
 assert.match(workflow,/permission-contents: read/);
 assert.match(workflow,/secrets.SNEAT_RELEASER_PRIVATE_KEY/);
 assert.ok(!workflow.includes('DATATUG_IMPLEMENTATION_READ_TOKEN'));
 assert.ok(!workflow.includes('DATABASE_EVIDENCE_MONITOR_ENABLED'));
});


test('native query release evidence pins the verified public release and exact source',()=>{
 assert.equal(release.version,'0.125.1');
 assert.equal(release.revision,'ec3d6714df17b69133dd76b7a7d82cd5dde291f8');
 assert.equal(release.url,'https://github.com/datatug/datatug/releases/tag/v0.125.1');
 const html=source('../../dist/en/supported-databases/index.html');
 assert.ok(html.includes(release.url));
 assert.match(html,/DataTug CLI 0\.125\.1/);
 assert.doesNotMatch(html,/source build|no released CLI version is verified here/);
});

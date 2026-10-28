import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { databases, implementation, release, evidencePaths, evidencePrefixes, evidenceURL } from '../../src/data/supported-databases.mjs';
const source = path => readFileSync(new URL(path, import.meta.url),'utf8');
test('catalogue pins auditable implementation evidence for every source', () => {
 assert.match(implementation.revision,/^[a-f0-9]{40}$/);
 assert.equal(new Set(databases.map(db=>db.name)).size,databases.length);
 for(const db of databases){ assert.ok(evidencePaths.includes(db.evidence),db.name); assert.ok(db.query && db.scan && db.note && db.web); assert.ok(evidenceURL(db.evidence).includes(implementation.revision)); }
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
test('CouchDB and PostgREST entries state the released CLI path and its real limits',()=>{
 const find = name => databases.find(db=>db.name===name);
 const couch = find('CouchDB'), postgrest = find('PostgREST');
 for (const db of [couch, postgrest]) {
  assert.equal(db.group,'implemented');
  assert.match(db.query,/CLI read-only TugQL via query run \(CLI 0\.126\.0\)/);
  assert.match(db.note,/Available in DataTug CLI 0\.126\.0/);
  assert.match(db.note,/A saved project holds only a connection descriptor/);
  assert.match(db.note,/row and column policies apply/);
  assert.match(db.note,/exploration --from read defaults to 100 rows/);
  assert.match(db.note,/Browser and hosted availability are unverified/);
  assert.doesNotMatch(db.note,/hosted availability (?:is|are) verified/i);
 }
 assert.match(couch.scan,/one collection.*_id.*Mango indexes/);
 assert.match(couch.note,/A filtered query needs a Mango index created outside DataTug/);
 assert.match(couch.note,/no automatic index, fallback or full scan/);
 assert.match(couch.note,/unfiltered read uses CouchDB native _all_docs/);
 assert.match(couch.note,/1000 rows, 20 pages, 10000 offset, 4 MiB per response and 16 MiB per operation/);
 assert.match(couch.note,/Joins, grouping, aggregation, HAVING, subqueries/);
 assert.match(couch.note,/copying into CouchDB is refused/);
 assert.match(couch.note,/does not certify every CouchDB server capability/);
 assert.match(postgrest.scan,/OpenAPI document/);
 assert.match(postgrest.note,/native API\/table access, not the PostgreSQL wire protocol/);
 assert.match(postgrest.note,/comparisons including IS NULL and IS NOT NULL/);
 assert.match(postgrest.note,/200 rows per page, 20 pages, 4 MiB per response, an 8 MiB OpenAPI document, 100000 offset and a 15-second operation deadline/);
 assert.match(postgrest.note,/database role with only the SELECT grants/);
 assert.match(postgrest.note,/database role remains the authority for what can be read/);
 assert.match(postgrest.note,/not proof of hosted Supabase support/);
 assert.match(postgrest.note,/Supabase configured metadata remains undelivered/);
 assert.match(postgrest.note,/copying into PostgREST is refused/);
 assert.doesNotMatch(postgrest.note,/Supabase (?:hosted )?support (?:is|has been) verified/i);
 assert.ok(!databases.some(db=>/supabase|libsql/i.test(db.name)));
 for (const path of ['pkg/dbcopy/couchdb_source.go','pkg/dbcopy/postgrest_source.go','apps/datatugapp/commands/cmd_query.go','docs/databases/couchdb.md','docs/databases/postgrest.md']) assert.ok(evidencePaths.includes(path),path);
 for (const path of ['docs/databases/couchdb.md','docs/databases/postgrest.md']) assert.ok(evidencePrefixes.includes(path),path);
});
test('built page exposes table semantics, evidence, limitations and navigation',()=>{
 const html=source('../../dist/en/supported-databases/index.html');
 for(const db of databases) assert.ok(html.includes(db.name),db.name);
 for(const text of ['scope="row"','scope="col"','<caption ','not verified by this review','How this stays current',implementation.revision]) assert.ok(html.includes(text),text);
 const home=source('../../dist/index.html');
 assert.ok(home.includes('href="/en/supported-databases/"'));


});
test('page distinguishes the CLI path from a per-row Web UI status',()=>{
 for (const db of databases) assert.equal(db.web,'Not verified by this catalogue',db.name);
 const html=source('../../dist/en/supported-databases/index.html');
 assert.match(html,/<th scope="col"[^>]*>Query path \(CLI\)<\/th>/);
 assert.match(html,/<th scope="col"[^>]*>Web UI<\/th>/);
 assert.match(html,/CLI implemented path/);
 assert.ok((html.match(/Not verified by this catalogue/g)??[]).length>=databases.length);
 assert.match(html,/has not accepted or deployed browser support/);
 assert.match(html,/does not assert that no implementation exists/);
 assert.match(html,/PostgREST means native API\/table access, not proof of hosted Supabase support/);
});
test('homepage derives its support strip from catalogue and upkeep flags upstream changes',()=>{
 const homeSource=source('../../src/components/home/HomePage.astro');
 assert.match(homeSource,/databases\.filter/);
 assert.doesNotMatch(homeSource,/CouchDB|PostgREST/);
 assert.match(source('../../scripts/check-database-evidence.mjs'),/process.exitCode = 1/);
 assert.match(source('../../../../.github/workflows/database-evidence.yml'),/schedule:/);
});

test('drift detects native SQL, scan wiring, Firestore views and newly added providers', async()=>{
 const { changedEvidence, checkEvidence } = await import('../../scripts/check-database-evidence.mjs');
 const paths=['pkg/secureread/native_sql.go','apps/datatugapp/commands/cmd_scan_db.go','apps/datatugapp/datatugui/dtviewers/clouds/gcloud/gcloudui/firestore_collection_ui.go','pkg/dbcopy/couchdb_source.go','pkg/dbcopy/postgrest_source.go','apps/datatugapp/commands/cmd_query.go','pkg/newprovider/open.go'];
 const before=paths.slice(0,3).map(path=>({path,type:'blob',sha:'a'}));
 const after=paths.map(path=>({path,type:'blob',sha:'b'}));
 assert.deepEqual(changedEvidence(before,after),paths.sort());
 assert.deepEqual(changedEvidence(after,before),paths.sort());
 assert.deepEqual(changedEvidence(before,before),[]);
 for(const path of ['docs/sources/firestore.md','docs/databases/mongodb.md','docs/query/redis.md','docs/databases/couchdb.md','docs/databases/postgrest.md']) assert.deepEqual(changedEvidence([], [{path,type:'blob',sha:'b'}]),[path]);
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


test('current release evidence pins the verified 0.126.0 release and exact source',()=>{
 assert.equal(release.version,'0.126.0');
 assert.equal(release.revision,'5d28775e301043b4d58525edc73f67dcfb3d207f');
 assert.equal(release.revision,implementation.revision);
 assert.equal(release.published,'2026-10-28');
 assert.equal(release.url,'https://github.com/datatug/datatug-cli/releases/tag/v0.126.0');
 assert.equal(release.hubUrl,'https://github.com/datatug/datatug/releases/tag/v0.126.0');
 const html=source('../../dist/en/supported-databases/index.html');
 assert.ok(html.includes(release.url));
 assert.ok(html.includes(release.hubUrl));
 assert.match(html,/DataTug CLI 0\.126\.0/);
 assert.match(html,/CouchDB and PostgREST direct CLI queries ship in/);
 assert.match(html,/Firestore, MongoDB and Redis direct CLI queries have been available since CLI 0\.125\.1/);
 assert.match(html,/<time datetime="2026-10-28"[^>]*>28 October 2026<\/time>/);
 assert.doesNotMatch(html,/source build|no released CLI version is verified here/);
});

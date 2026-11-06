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
  assert.match(db.note,/read-only TugQL/);
  assert.match(db.note,/environment credentials/);
  assert.match(db.note,/saved projects store only connection descriptors/);
  assert.match(db.note,/DataTug row and column policies apply/);
  assert.match(db.note,/Exploration defaults to 100 rows, up to 1000/);
  assert.match(db.note,/writes are unavailable/);
  assert.doesNotMatch(db.note,/hosted (?:availability|support) (?:is|are) verified/i);
  assert.doesNotMatch(db.note,/undelivered|configured metadata/i);
  // Reader-facing notes stay short; full bounds and unsupported operations live in the linked source guide.
  assert.ok(db.note.split(/\s+/).length<=85,`${db.name} note is too long`);
 }
 assert.match(couch.scan,/one collection.*_id.*Mango indexes/);
 assert.equal(couch.evidence,'pkg/dbcopy/couchdb_source.go');
 assert.match(couch.note,/Filtered reads need an externally created Mango index/);
 assert.match(couch.note,/no automatic index or full scan/);
 assert.match(couch.note,/SQL and writes are unavailable/);
 assert.match(postgrest.scan,/OpenAPI document/);
 assert.equal(postgrest.evidence,'pkg/dbcopy/postgrest_source.go');
 assert.match(postgrest.note,/native API access, not the PostgreSQL wire protocol/);
 assert.match(postgrest.note,/role limited to SELECT grants/);
 assert.match(postgrest.note,/Hosted Supabase support is not verified/);
 assert.doesNotMatch(postgrest.note,/Supabase (?:hosted )?support (?:is|has been) verified/i);
 assert.ok(!databases.some(db=>/supabase/i.test(db.name)));
 for (const path of ['pkg/dbcopy/couchdb_source.go','pkg/dbcopy/postgrest_source.go','apps/datatugapp/commands/cmd_query.go','docs/databases/couchdb.md','docs/databases/postgrest.md']) assert.ok(evidencePaths.includes(path),path);
 for (const path of ['docs/databases/couchdb.md','docs/databases/postgrest.md']) assert.ok(evidencePrefixes.includes(path),path);
});
test('libSQL entry states the released read-only path, native values and its real limits',()=>{
 const libsql=databases.find(db=>db.name==='libSQL');
 assert.ok(libsql,'libSQL row is missing');
 assert.equal(libsql.group,'implemented');
 assert.equal(libsql.evidence,'pkg/dbcopy/libsql_source.go');
 assert.match(libsql.query,/CLI read-only TugQL via query run \(CLI 0\.127\.0\)/);
 assert.match(libsql.scan,/tables.*main schema.*views are not listed/);
 assert.match(libsql.note,/Available in DataTug CLI 0\.127\.0/);
 assert.match(libsql.note,/libSQL server over HTTPS \(Hrana\)/);
 assert.match(libsql.note,/read-only structured TugQL/);
 assert.match(libsql.note,/structured reads compile to SQL, including count, sum and avg \(with distinct variants\), min, max, GROUP BY, HAVING and ORDER BY/);
 assert.match(libsql.note,/Native integer, real, text, blob and NULL values are preserved/);
 assert.match(libsql.note,/DATATUG_LIBSQL_BEARER/);
 assert.match(libsql.note,/projects store only a connection descriptor/);
 assert.match(libsql.note,/row and column policies apply/);
 assert.match(libsql.note,/defaults to 100 rows, never replaces an explicit limit, and pages by the declared key/);
 assert.match(libsql.note,/only main-schema tables and does not discover views/);
 assert.match(libsql.note,/structured read can name a view when it orders explicitly/);
 assert.match(libsql.note,/SQL text, joins, transactions, opaque cursors and writes are unavailable/);
 assert.match(libsql.note,/Hosted Turso is out of scope/);
 assert.doesNotMatch(libsql.note,/all SQL|SQL console|native SQL console|Turso (?:hosted )?(?:support|account) (?:is|are) (?:verified|available)/i);
 assert.ok(libsql.note.split(/\s+/).length<=130,`libSQL note is too long: ${libsql.note.split(/\s+/).length} words`);
 for (const path of ['pkg/dbcopy/libsql_source.go','pkg/api/scan_libsql.go','apps/datatugapp/commands/cmd_query_libsql_real_test.go','scripts/check-journey-libsql.sh','scripts/lib/libsql-cli-journey.sh','docs/databases/libsql.md']) assert.ok(evidencePaths.includes(path),path);
 for (const path of ['docs/databases/libsql.md','scripts/check-journey-libsql.sh','scripts/lib/libsql-cli-journey.sh']) assert.ok(evidencePrefixes.includes(path),path);
});
test('built page exposes table semantics, evidence, limitations and navigation',()=>{
 const html=source('../../dist/en/supported-databases/index.html');
 for(const db of databases) assert.ok(html.includes(db.name),db.name);
 assert.match(html,/<tr id="mongodb"[^>]*><th scope="row"[^>]*><a href="\/en\/supported-databases\/mongodb\/"[^>]*>MongoDB<\/a>/);
 assert.match(html,/<tr id="redis"[^>]*><th scope="row"[^>]*><a href="\/en\/supported-databases\/redis\/"[^>]*>Redis<\/a>/);
 assert.match(html,/<tr id="sqlite"[^>]*><th scope="row"[^>]*>SQLite<small/);
 assert.match(html,/<tr id="firestore"[^>]*><th scope="row"[^>]*>Firestore<small/);
 for(const text of ['scope="row"','scope="col"','<caption ','not verified by this review','How this stays current',implementation.revision]) assert.ok(html.includes(text),text);
 const home=source('../../dist/index.html');
 assert.ok(home.includes('href="/en/supported-databases/"'));
 assert.ok(home.includes('libSQL'),'the homepage strip reads the same catalogue');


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
 assert.match(html,/A local server or SDK check does not establish the deployed Web UI path/);
 assert.match(html,/PostgREST is native API\/table access, not proof of hosted Supabase support/);
 assert.match(html,/libSQL access is to a server endpoint, not hosted Turso account or management support/);
 assert.doesNotMatch(html,/configured metadata remains undelivered/i);
});
test('homepage derives its support strip from catalogue and upkeep flags upstream changes',()=>{
 const homeSource=source('../../src/components/home/HomePage.astro');
 assert.match(homeSource,/databases\.filter/);
 assert.doesNotMatch(homeSource,/CouchDB|PostgREST|libSQL/);
 assert.match(source('../../scripts/check-database-evidence.mjs'),/process.exitCode = 1/);
 assert.match(source('../../../../.github/workflows/database-evidence.yml'),/schedule:/);
});

test('drift detects native SQL, scan wiring, Firestore views and newly added providers', async()=>{
 const { changedEvidence, checkEvidence } = await import('../../scripts/check-database-evidence.mjs');
 const paths=['pkg/secureread/native_sql.go','apps/datatugapp/commands/cmd_scan_db.go','apps/datatugapp/datatugui/dtviewers/clouds/gcloud/gcloudui/firestore_collection_ui.go','pkg/dbcopy/couchdb_source.go','pkg/dbcopy/postgrest_source.go','pkg/dbcopy/libsql_source.go','pkg/api/scan_libsql.go','apps/datatugapp/commands/cmd_query.go','apps/datatugapp/commands/cmd_query_libsql_real_test.go','scripts/check-journey-libsql.sh','scripts/lib/libsql-cli-journey.sh','pkg/newprovider/open.go'];
 const before=paths.slice(0,3).map(path=>({path,type:'blob',sha:'a'}));
 const after=paths.map(path=>({path,type:'blob',sha:'b'}));
 assert.deepEqual(changedEvidence(before,after),paths.sort());
 assert.deepEqual(changedEvidence(after,before),paths.sort());
 assert.deepEqual(changedEvidence(before,before),[]);
 for(const path of ['docs/sources/firestore.md','docs/databases/mongodb.md','docs/query/redis.md','docs/databases/couchdb.md','docs/databases/postgrest.md','docs/databases/libsql.md']) assert.deepEqual(changedEvidence([], [{path,type:'blob',sha:'b'}]),[path]);
 assert.deepEqual(changedEvidence([], [{path:'docs/news.md',type:'blob',sha:'b'}]),[]);
 assert.deepEqual(changedEvidence([], [{path:'pkg/vendored',type:'commit',sha:'b'}]),['pkg/vendored']);
 assert.throws(()=>checkEvidence(path=>path.endsWith('main')?{sha:'a'.repeat(40)}:{truncated:true}),/truncated/);
 assert.throws(()=>checkEvidence(()=>{throw new Error('upstream unavailable')}),/upstream unavailable/);
 assert.throws(()=>checkEvidence(()=>({sha:'short'})),/Invalid upstream revision/);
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


test('current release evidence pins the verified 0.136.1 release and exact source',()=>{
 assert.equal(release.version,'0.136.1');
 assert.equal(release.revision,'b728a0e4d27243268dbdd0f6ddea0003c02370af');
 assert.equal(implementation.revision,'ce0f5233abb4b5c0eb159a47c1babaf90dbb2134');
 assert.equal(release.published,'2026-11-02');
 assert.equal(release.url,'https://github.com/datatug/datatug-cli/releases/tag/v0.136.1');
 assert.equal(release.hubUrl,'https://github.com/datatug/datatug/releases/tag/v0.136.1');
 const html=source('../../dist/en/supported-databases/index.html');
 assert.ok(html.includes(release.url));
 assert.ok(html.includes(release.hubUrl));
 assert.match(html,/DataTug CLI 0\.136\.1/);
 assert.match(html,/ClickHouse CLI reads have shipped since CLI 0\.132\.0 but have not been run end to end yet/);
 assert.match(html,/Typesense direct CLI queries have been available since CLI 0\.129\.0/);
 assert.match(html,/libSQL direct CLI queries have been available since CLI 0\.127\.0/);
 assert.match(html,/CouchDB and PostgREST direct CLI queries have been available since CLI 0\.126\.0/);
 assert.match(html,/Firestore, MongoDB and Redis direct CLI queries have been available since CLI 0\.125\.1/);
 assert.match(html,/<time datetime="2026-11-02"[^>]*>2 November 2026<\/time>/);
 assert.doesNotMatch(html,/source build|no released CLI version is verified here/);
});

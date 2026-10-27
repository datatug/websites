// Reviewed implementation snapshot. Change claims and evidence together; see scripts/check-database-evidence.mjs.
export const implementation = Object.freeze({ repository: 'datatug/datatug-cli', revision: 'ec3d6714df17b69133dd76b7a7d82cd5dde291f8', reviewed: '2026-10-27', restricted: false });
export const release = Object.freeze({ version: '0.125.1', revision: 'ec3d6714df17b69133dd76b7a7d82cd5dde291f8', published: '2026-10-27', url: 'https://github.com/datatug/datatug/releases/tag/v0.125.1' });
export const evidencePaths = [
  'pkg/dbcopy/url.go', 'pkg/dbcopy/scan_open.go', 'pkg/dbcopy/server_source.go',
  'apps/datatugapp/commands/cmd_query_sql.go', 'apps/datatugapp/commands/cmd_query_bigquery.go',
  'apps/datatugapp/commands/cmd_query_bigquery_test.go', 'apps/datatugapp/commands/cmd_query_duckdb_test.go',
  'pkg/secureread/native_sql.go', 'apps/datatugapp/commands/cmd_scan_db.go',
  'apps/datatugapp/datatugui/dtviewers/clouds/gcloud/gcloudui/firestore_collection_ui.go',
  'apps/datatugapp/datatugui/dtviewers/clouds/gcloud/gcloudui/firestore_collections_ui.go',
  'pkg/bigqueryread/README.md', 'pkg/secureread/executor.go',
  'apps/datatugapp/datatugui/dtviewers/clouds/gcloud/gcloudui/firestore_client.go',
  'pkg/dbcopy/firestore_source.go', 'pkg/dbcopy/mongodb_source.go',
  'apps/datatugapp/commands/cmd_query_redis.go',
  'docs/sources/firestore.md', 'docs/databases/mongodb.md', 'docs/query/redis.md',
  'LICENSE', 'go.mod',
];
export const evidenceURL = (path) => `https://github.com/${implementation.repository}/blob/${implementation.revision}/${path}`;
const server = 'CLI schema scan and read-only query paths are implemented. Server reads require unrestricted access (--no-policies); do not assume row or column policy enforcement.';
export const databases = [
  { name: 'SQLite', icon: 'sqlite', group: 'implemented', scan: 'Implemented', query: 'CLI read-only SQL and TugQL', note: 'Local database files. Capabilities depend on the command and access policy.', evidence: 'pkg/dbcopy/url.go' },
  ...[['PostgreSQL','postgresql'],['MySQL','mysql'],['Oracle',''],['SQL Server','']].map(([name,icon]) => ({name, icon, group:'implemented', scan:'Implemented', query:'CLI read-only SQL and TugQL', note:server, evidence:'pkg/dbcopy/scan_open.go'})),
  { name: 'BigQuery', icon: 'googlebigquery', group: 'implemented', scan: 'No general scan claim', query: 'Dedicated CLI preview → approve → run', note: 'Explicit authentication, execution project, byte cap and reviewed source profile required. Bounded scalar queries; not the generic --db query dispatcher. Copy/compare support is operation-specific; this page does not certify it.', evidence:'pkg/bigqueryread/README.md' },
  { name:'DuckDB', icon:null, group:'implemented', scan:'Not verified here', query:'CLI native SQL', note:'Requires a cgo-enabled build and unrestricted access. Availability differs by build.', evidence:'apps/datatugapp/commands/cmd_query_duckdb_test.go' },
  { name:'inGitDB', icon:null, group:'implemented', scan:'Not supported by the scan command', query:'CLI collection queries', note:'Local project directories through DALgo; SQL support is not implied.', evidence:'pkg/dbcopy/url.go' },
  { name:'REST APIs', icon:null, group:'implemented', scan:'Not applicable', query:'Project HTTP queries', note:'Reads saved HTTP query definitions from a project directory; recorded fixtures may be used on request failure. This is not arbitrary URL querying.', evidence:'pkg/dbcopy/url.go' },
  { name:'OpenVaultDB', icon:null, group:'limited', scan:'Not verified here', query:'Source adapter implemented', note:'Dispatcher support exists. No live provider acceptance or hosted availability is certified by this catalogue.', evidence:'pkg/dbcopy/url.go' },
  { name:'Firestore', icon:null, group:'implemented', scan:'No general CLI scan claim', query:'CLI TugQL via query run (CLI 0.125.1)', note:'Available in DataTug CLI 0.125.1. Uses firestore://PROJECT/DATABASE and Google Application Default Credentials with read-only IAM. Firebase client Security Rules do not apply. Supports structured filters, ordering and windows; SQL, joins, projection aliases, computed projections and aggregation are rejected. Existing terminal browsing remains available. Browser and hosted availability are unverified.', evidence:'docs/sources/firestore.md' },
  { name:'MongoDB', icon:null, group:'implemented', scan:'No general CLI scan claim', query:'CLI TugQL via query run (CLI 0.125.1)', note:'Available in DataTug CLI 0.125.1. Uses mongodb:// or mongodb+srv:// and a database read-role identity. Supports one root collection, scalar filters, projection, ordering, limits up to 1000, offsets up to 100000 and a 16 MiB BSON budget. Nested paths, joins, aggregation, cursors, scripts and writes are unavailable. Configured DataTug policies use the shared structured-query executor. Browser and hosted availability are unverified.', evidence:'docs/databases/mongodb.md' },
  { name:'Redis', icon:null, group:'implemented', scan:'No key enumeration', query:'Native query redis reads (CLI 0.125.1)', note:'Available in DataTug CLI 0.125.1. GET/MGET, HGET/HMGET and bounded metadata reads return JSON. Use a read-only Redis ACL identity and rediss:// for verified TLS. SQL, TugQL, DataTug application policies, saved project queries, cluster routing, scripts, writes and unbounded reads are unavailable. Calls have a ten-second deadline and 1 MiB reply cap. Browser and hosted availability are unverified.', evidence:'docs/query/redis.md' },
  ...['Snowflake','Databricks','Airtable','Google Sheets'].map(name => ({name,icon:({'Snowflake':'snowflake','Databricks':'databricks','Airtable':'airtable','Google Sheets':'googlesheets'})[name] ?? null, group:'unverified',scan:'Not verified',query:'No direct connector verified',note:'No supported direct customer connector established by this implementation review. HTTP project queries do not certify a dedicated connector.',evidence:'pkg/dbcopy/url.go'})),
];

// Watch whole implementation directories so new providers and dispatchers trigger review.
export const evidencePrefixes = ['pkg/', 'apps/', 'internal/', 'commercial/', 'LICENSE', 'go.mod', 'go.sum', 'docs/sources/firestore.md', 'docs/databases/mongodb.md', 'docs/query/redis.md'];

// Reviewed implementation snapshot. Change claims and evidence together; see scripts/check-database-evidence.mjs.
export const implementation = Object.freeze({ repository: 'datatug/datatug-cli', revision: '8c3274ded5702b91b9f1d5a7c8d499c9080cb79f', reviewed: '2026-10-27' });
export const evidencePaths = [
  'pkg/dbcopy/url.go', 'pkg/dbcopy/scan_open.go', 'pkg/dbcopy/server_source.go',
  'apps/datatugapp/commands/cmd_query_sql.go', 'apps/datatugapp/commands/cmd_query_bigquery.go',
  'apps/datatugapp/commands/cmd_query_bigquery_test.go', 'apps/datatugapp/commands/cmd_query_duckdb_test.go',
  'pkg/bigqueryread/README.md', 'pkg/secureread/executor.go',
  'apps/datatugapp/datatugui/dtviewers/clouds/gcloud/gcloudui/firestore_client.go',
  'go.mod',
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
  { name:'Firestore', icon:null, group:'limited', scan:'No general CLI scan claim', query:'Existing integration; general CLI query not wired', note:'DataTug has Firestore integration and uses a DALgo Firestore adapter. That does not establish a customer Firestore database query path in the generic CLI dispatcher. Browser and hosted customer-query availability remain unverified here.', evidence:'apps/datatugapp/datatugui/dtviewers/clouds/gcloud/gcloudui/firestore_client.go' },
  ...['MongoDB','Redis','Snowflake','Databricks','Airtable','Google Sheets'].map(name => ({name,icon:({'Snowflake':'snowflake','Databricks':'databricks','Airtable':'airtable','Google Sheets':'googlesheets'})[name] ?? null, group:'unverified',scan:'Not verified',query:'No direct connector verified',note:'No supported direct customer connector established by this implementation review. HTTP project queries do not certify a dedicated connector.',evidence:'pkg/dbcopy/url.go'})),
];

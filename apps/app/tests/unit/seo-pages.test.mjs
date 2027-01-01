/**
 * SEO pages: document title length, meta description length, one H1,
 * a BreadcrumbList, the target phrases, and no OVDB in the title or description.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const read = (path) => readFileSync(join(dist, path), 'utf8');
const decode = (value) => value.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"');
// Repeat until the string stops changing. One pass of this pattern can turn "<scr<script>ipt" back into "<script".
const stripTags = (value) => {
  let previous;
  let current = value;
  do {
    previous = current;
    current = current.replace(/<[^>]+>/g, '');
  } while (current !== previous);
  return current;
};

const pages = [
  {
    file: 'en/features/cross-source-joins/index.html',
    url: 'https://datatug.app/en/features/cross-source-joins/',
    h1: 'Query multiple databases: cross-database query',
    phrases: ['query multiple databases', 'cross-database query', 'cross-database joins', 'sql query across multiple databases', 'join data across databases', 'join postgresql and mysql'],
  },
  {
    file: 'en/features/cli/index.html',
    url: 'https://datatug.app/en/features/cli/',
    h1: 'Terminal SQL client and SQL CLI tool',
    phrases: ['terminal for sql', 'terminal sql', 'sql cli tool', 'terminal database client', 'command line database client', 'query database from terminal', 'structured query language', 'command-line interface', 'text user interface'],
  },
  {
    file: 'en/features/mcp-server/index.html',
    url: 'https://datatug.app/en/features/mcp-server/',
    h1: 'MCP database: a database MCP server',
    phrases: ['mcp database', 'mcp for database', 'database mcp server', 'mcp server postgres', 'model context protocol', 'structured query language', 'command-line interface', 'give an ai agent read-only database access'],
  },
  {
    file: 'en/compare/chat2db/index.html',
    url: 'https://datatug.app/en/compare/chat2db/',
    h1: 'Chat2DB vs DataTug: what Chat2DB is and when to pick which',
    title: 'Chat2DB vs DataTug: Chat2DB alternatives — DataTug',
    phrases: ['chat2db', 'chat2db alternatives', 'chat2db ai alternative', 'chat2db alternative', 'chat2db vs datatug', 'chat2db ai', 'ai sql client', 'what is chat2db', 'structured query language', 'model context protocol', 'command-line interface', 'artificial intelligence', 'large language model'],
  },
  {
    file: 'en/compare/dbeaver/index.html',
    url: 'https://datatug.app/en/compare/dbeaver/',
    h1: 'DBeaver alternatives online, MCP and CLI: when DataTug fits better',
    title: 'DBeaver alternatives online, MCP and CLI — DataTug',
    phrases: ['dbeaver alternatives', 'top alternatives to dbeaver', 'dbeaver alternative', 'dbeaver alternative for windows', 'dbeaver online', 'dbeaver online alternative', 'dbeaver mcp server', 'dbeaver supported databases', 'structured query language', 'model context protocol', 'command-line interface'],
  },
  {
    file: 'en/compare/datagrip/index.html',
    url: 'https://datatug.app/en/compare/datagrip/',
    h1: 'DataGrip alternative',
    title: 'DataGrip alternatives: free, web and CLI — DataTug',
    phrases: ['datagrip alternative', 'datagrip alternatives', 'free datagrip alternative', 'datatug vs datagrip'],
  },
  {
    file: 'en/compare/dbeaver-vs-datagrip/index.html',
    url: 'https://datatug.app/en/compare/dbeaver-vs-datagrip/',
    h1: 'DBeaver vs DataGrip',
    title: 'DBeaver vs DataGrip: free use and differences — DataTug',
    phrases: ['dbeaver vs datagrip', 'datagrip vs dbeaver', 'dbeaver or datagrip', 'datagrip alternative', 'cross-source joins'],
  },
  {
    file: 'en/learn/query-firestore-with-sql/index.html',
    url: 'https://datatug.app/en/learn/query-firestore-with-sql/',
    h1: 'Query Firestore with SQL',
    phrases: ['query firestore with sql', 'firestore query tool'],
  },
  {
    file: 'en/supported-databases/mongodb/index.html',
    url: 'https://datatug.app/en/supported-databases/mongodb/',
    h1: 'MongoDB query tool and command line tools',
    phrases: ['mongodb', 'tugql'],
  },
  {
    file: 'en/supported-databases/redis/index.html',
    url: 'https://datatug.app/en/supported-databases/redis/',
    h1: 'Redis query language and CLI query tool',
    phrases: ['redis query language', 'redis query tool', 'query redis from the cli', 'does redis have a query language'],
  },
  {
    file: 'en/learn/join-postgresql-and-mysql/index.html',
    url: 'https://datatug.app/en/learn/join-postgresql-and-mysql/',
    h1: 'How to join PostgreSQL and MySQL',
    phrases: ['join postgresql and mysql', 'join tables across postgresql and mysql', 'query postgresql and mysql together', 'cross-database join'],
  },
  {
    file: 'en/learn/postgresql-online-playground/index.html',
    url: 'https://datatug.app/en/learn/postgresql-online-playground/',
    h1: 'Free online PostgreSQL database for practice',
    phrases: ['free online postgresql database', 'online postgresql database for practice', 'postgresql online playground', 'postgresql playground', 'postgresql sample database', 'adventureworks', 'employees sample database', 'northwind', 'no install', 'no account', 'structured query language'],
  },
  {
    file: 'en/learn/postgresql-employees-sample-database/index.html',
    url: 'https://datatug.app/en/learn/postgresql-employees-sample-database/',
    h1: 'PostgreSQL Employees sample database',
    phrases: ['postgresql employees sample database', 'employees sample database schema', 'sample employee database sql queries', 'employees database postgresql', 'structured query language', 'open-source relational database', 'no install', 'no account'],
  },
  {
    file: 'en/learn/northwind-sample-database/index.html',
    url: 'https://datatug.app/en/learn/northwind-sample-database/',
    h1: 'Northwind sample database: PostgreSQL and SQLite',
    phrases: ['northwind sample database', 'northwind database postgresql', 'northwind sqlite', 'northwind database schema', 'northwind sample queries', 'northwind database online', 'structured query language', 'open-source relational database', 'database stored in a single file'],
  },
  {
    file: 'en/learn/ai/what-is-an-mcp-server/index.html',
    url: 'https://datatug.app/en/learn/ai/what-is-an-mcp-server/',
    h1: 'What is an MCP server',
    phrases: ['what is an mcp server'],
  },
  {
    file: 'en/learn/ai/read-only-database-access-for-ai-agents/index.html',
    url: 'https://datatug.app/en/learn/ai/read-only-database-access-for-ai-agents/',
    h1: 'Read-only database access for AI agents',
    phrases: ['read-only database access', 'ai agent database access', 'artificial intelligence', 'model context protocol', 'structured query language', 'read only database user'],
  },
  {
    file: 'en/learn/sql/snowflake-id/index.html',
    url: 'https://datatug.app/en/learn/sql/snowflake-id/',
    h1: 'Snowflake ID decoder: what it is and how to decode',
    phrases: ['what is a snowflake id', 'snowflake id', 'snowflake ids', 'snowflake identifier', 'snowflake id decoder', 'twitter snowflake decoder', 'discord snowflake decoder', 'convert a snowflake id to a timestamp in sql', 'structured query language', 'coordinated universal time', 'universally unique identifier', 'universally unique lexicographically sortable identifier'],
  },
  {
    file: 'en/learn/sql/query-bigquery-from-the-command-line/index.html',
    url: 'https://datatug.app/en/learn/sql/query-bigquery-from-the-command-line/',
    h1: 'Query BigQuery from the command line safely',
    phrases: ['query bigquery from the command line', 'bigquery cli', 'byte cap', 'preview → approve → run', 'structured query language', 'command-line interface'],
  },
  {
    file: 'en/learn/sql/compare-data-in-two-databases/index.html',
    url: 'https://datatug.app/en/learn/sql/compare-data-in-two-databases/',
    h1: 'Compare data in two databases',
    phrases: ['compare data in two databases', 'compare two databases', 'database data compare', 'find missing rows between databases', 'compare tables across databases', 'structured query language', 'command-line interface', 'comma-separated values'],
  },
  {
    file: 'en/pain-points/text-to-sql-you-cannot-trust/index.html',
    url: 'https://datatug.app/en/pain-points/text-to-sql-you-cannot-trust/',
    h1: 'Text to SQL accuracy',
    phrases: ['text to sql accuracy', 'text-to-sql accuracy', 'verify ai generated sql', 'can you trust ai-generated sql', 'is ai generated sql correct', 'llm sql errors', 'text-to-sql issues', 'structured query language', 'large language model', 'model context protocol'],
  },
];

test('each new SEO page has one H1, a short title, a 140-160 character description, and breadcrumbs', opts, () => {
  const sitemap = read('sitemap-0.xml');
  for (const page of pages) {
    const html = read(page.file);
    const title = decode(html.match(/<title>([^<]*)<\/title>/)[1]);
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
    const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map((match) => decode(match[1].replace(/<[^>]+>/g, '').trim()));
    assert.equal(h1s.length, 1, page.file);
    assert.equal(h1s[0], page.h1, page.file);
    assert.equal(title, page.title ?? `${page.h1} — DataTug`, page.file);
    assert.ok(title.length <= 60, `${page.file} title is ${title.length}`);
    assert.ok(description.length >= 140 && description.length <= 160, `${page.file} description is ${description.length}: ${description}`);
    assert.match(html, /"@type":"BreadcrumbList"/, page.file);
    assert.match(sitemap, new RegExp(page.url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ');
    assert.doesNotMatch(description, /\bovdb\b/i, `${page.file} description`);
    assert.doesNotMatch(title, /\bovdb\b/i, `${page.file} title`);
    const haystack = `${title}\n${description}\n${visible}`.toLowerCase();
    for (const phrase of page.phrases) assert.ok(haystack.includes(phrase), `${page.file} missing ${phrase}`);
  }
  const joins = read('en/features/cross-source-joins/index.html');
  const firestore = read('en/learn/query-firestore-with-sql/index.html');
  for (const html of [joins, firestore]) {
    assert.match(html, /href="https:\/\/openvaultdb\.com\/"/);
    assert.match(html, /href="\/en\/under-the-hood\/ovdb-session-storage\/"/);
  }
  const mcp = read('en/features/mcp-server/index.html');
  const lede = decode(mcp.match(/<p class="lede">([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, ''));
  assert.match(lede, /MCP for database means/);
  assert.match(lede, /A database MCP server is/);
  assert.match(lede, /Database MCP is/);
  assert.match(lede, /What people usually mean by MCP database is a database an AI assistant reaches through an MCP server/);
  assert.match(lede, /MCP server for database is/);
  assert.match(lede, /MCP server Postgres means/);
  assert.match(lede, /A Postgres MCP server is/);
  assert.match(lede, /An SQLite MCP server is/);
  assert.match(lede, /Model Context Protocol/);
  assert.match(lede, /Structured Query Language/);
  assert.match(lede, /command-line interface/);
  assert.match(mcp, /<h2[^>]*>What is an MCP database server\?</);
  assert.match(mcp, /<h2[^>]*>How this differs from a raw connection string</);
  assert.match(mcp, /<h2[^>]*>Which databases can the DataTug MCP server reach\?</);
  assert.match(mcp, /datatug_describe_meaning/);
  assert.match(mcp, /datatug_find_meaning/);
  assert.match(mcp, /datatug_read_table/);
  assert.match(mcp, /datatug_propose_label/);
  assert.match(mcp, /saved TugQL/);
  assert.doesNotMatch(mcp, /eight tools/);
  assert.doesNotMatch(mcp, /do not include a write/);
  assert.doesNotMatch(mcp, /omit writes/);
  assert.doesNotMatch(read('en/learn/ai/what-is-an-mcp-server/index.html'), /omit writes/);
  assert.match(decode(mcp.match(/<meta name="description" content="([^"]*)"/)[1]), /saved SQL and TugQL on SQLite/);
  assert.match(mcp, /<h2[^>]*>Frequently asked questions</);
  assert.match(mcp, /"@type":"FAQPage"/);
  assert.match(mcp, /What is a database MCP server\?/);
  assert.match(mcp, /Is the database MCP server read-only\?/);
  assert.match(mcp, /Which databases does it support\?/);
  assert.match(mcp, /Does it work with Claude Desktop\?/);
  assert.match(mcp, /href="\/en\/supported-databases\/#sqlite"/);
  assert.match(mcp, /href="\/en\/supported-databases\/#postgresql"/);
  assert.match(mcp, /href="\/en\/supported-databases\/#mysql"/);
  assert.match(mcp, /href="\/en\/learn\/ai\/what-is-an-mcp-server\/"/);
  assert.match(mcp, /href="\/en\/compare\/dbeaver\/"/);
  assert.match(mcp, /href="\/en\/ways-to-use\/"/);
  assert.match(mcp, /href="\/en\/pain-points\/ungoverned-agent-database-access\/"/);
  assert.doesNotMatch(mcp, />Athena</);
  assert.doesNotMatch(mcp, />Airtable</);
  assert.doesNotMatch(mcp, />Google Sheets</);
  const dbeaverPage = read('en/compare/dbeaver/index.html');
  assert.match(dbeaverPage, /href="\/en\/features\/mcp-server\/"[^>]*>database MCP server</);
  assert.match(dbeaverPage, /DBeaver MCP/);
  assert.match(read('en/pain-points/ungoverned-agent-database-access/index.html'), /href="\/en\/features\/mcp-server\/"[^>]*>database MCP server</);
  assert.match(read('en/learn/ai/what-is-an-mcp-server/index.html'), /href="\/en\/features\/mcp-server\/#what-is"/);
  assert.match(read('en/learn/ai/what-is-an-mcp-server/index.html'), /href="\/en\/features\/mcp-server\/#databases"/);
  assert.match(read('en/features/index.html'), /href="\/en\/features\/mcp-server\/"/);
  const ways = read('en/ways-to-use/index.html');
  assert.match(ways, /<p class="ways-lede">[\s\S]*<a href="\/en\/features\/mcp-server\/">MCP for database<\/a>/);
  assert.match(ways, /<a href="\/en\/supported-databases\/mongodb\/">MongoDB query tool<\/a>/);
  assert.match(ways, /<a href="\/en\/supported-databases\/redis\/">Redis query tool<\/a>/);
  assert.match(ways, /<a href="\/en\/features\/mcp-server\/">Database MCP server<\/a>/);
  assert.match(ways, /<a href="\/en\/features\/mcp-server\/">MCP server<\/a>/);
});

test('the read-only agent access lesson defines the terms and is linked with that anchor', opts, () => {
  const html = read('en/learn/ai/read-only-database-access-for-ai-agents/index.html');
  const lede = decode(stripTags(html.match(/<p class="learn-lede">([\s\S]*?)<\/p>/)[1]));
  assert.match(lede, /An AI \(artificial intelligence\) agent is a program that uses a language model to take actions such as running queries/);
  assert.match(lede, /Read-only access is permission to read data but not change it/);
  assert.match(lede, /Read-only database access for an AI agent is a database login with only that permission/);
  assert.match(lede, /AI agent database access is that login/);
  assert.match(lede, /A database role, also called a database user/);
  assert.match(lede, /MCP \(Model Context Protocol\) is a standard way for AI tools to call outside tools and data/);
  assert.match(lede, /SQL \(Structured Query Language\) is the language those queries are written in/);
  assert.match(html, /CREATE ROLE agent_read WITH LOGIN PASSWORD/);
  assert.match(html, /GRANT SELECT ON ALL TABLES IN SCHEMA public TO agent_read/);
  assert.match(html, /ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA public/);
  assert.match(html, /default_transaction_read_only/);
  assert.match(html, /statement_timeout/);
  assert.match(html, /CREATE USER 'agent_read'@'localhost'/);
  assert.match(html, /GRANT SELECT ON appdb\.\* TO 'agent_read'@'localhost'/);
  assert.match(html, /Is read-only enough\?/);
  assert.match(html, /Should the agent use my own credentials\?/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.doesNotMatch(html, /coming soon|pre-launch/i);
  assert.doesNotMatch(html, /connections control is planned/);
  const anchor = /href="\/en\/learn\/ai\/read-only-database-access-for-ai-agents\/"[^>]*>[^<]*read-only database access/i;
  for (const file of [
    'en/learn/index.html',
    'en/learn/ai/index.html',
    'en/learn/ai/what-is-an-mcp-server/index.html',
    'en/pain-points/ungoverned-agent-database-access/index.html',
    'en/features/mcp-server/index.html',
  ]) {
    assert.match(read(file), anchor, file);
  }
});

test('MongoDB and Redis pages define each query term in the lede and do not claim a browser path', opts, () => {
  const ledeOf = (html) => decode(html.match(/<p class="lede">([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, ''));
  const mongo = read('en/supported-databases/mongodb/index.html');
  const redis = read('en/supported-databases/redis/index.html');
  const mongoLede = ledeOf(mongo);
  assert.ok(mongoLede.split(/\s+/).length <= 80, `MongoDB lede is ${mongoLede.split(/\s+/).length} words`);
  assert.match(mongoLede, /MongoDB is a document database/);
  assert.match(mongoLede, /TugQL is DataTug's own query language/);
  assert.match(mongo, /translates it into a MongoDB filter/);
  assert.doesNotMatch(mongo, /does not send MQL filter documents/);
  assert.match(mongo, /SQL text is rejected/);
  assert.match(mongo, /up to 20 matching documents/);
  assert.match(mongo, /CLI 0\.125\.1/);
  assert.doesNotMatch(decode(mongo.match(/<meta name="description" content="([^"]*)"/)[1]), /browser (?:and hosted )?(?:support|availability) (?:is|are) verified|web ui can query mongodb/i);
  assert.match(mongo, /"@type":"FAQPage"/);
  assert.match(mongo, /"@type":"BreadcrumbList"/);
  assert.match(mongo, /href="https:\/\/www\.mongodb\.com\/docs\/mongodb-shell\/"/);
  assert.match(mongo, /href="https:\/\/www\.mongodb\.com\/docs\/manual\/reference\/mql\/"/);
  assert.match(mongo, /href="https:\/\/www\.mongodb\.com\/docs\/manual\/reference\/mql\/query-predicates\/"/);
  assert.match(mongo, /href="https:\/\/www\.mongodb\.com\/docs\/database-tools\/"/);
  assert.match(mongo, /href="https:\/\/www\.mongodb\.com\/docs\/mongodb-shell\/write-scripts\/"/);
  assert.match(mongo, /mongosh/);
  assert.match(mongo, /Nested paths, joins, aggregation, cursors, scripts and writes are unavailable/);
  assert.match(mongo, /Raw Mongo commands and JavaScript are refused/);
  assert.doesNotMatch(mongo, /coming soon|not available yet/i);
  assert.doesNotMatch(mongo, /That TugQL file is the query this page means/);
  assert.doesNotMatch(mongo, /The next sections show/);
  assert.doesNotMatch(mongo, /Use the MongoDB Shell to test queries and interact with the data/);
  {
    const faq = [...mongo.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]))
      .flat()
      .find((node) => node['@type'] === 'FAQPage');
    assert.ok(faq, 'MongoDB FAQPage');
    const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const item of faq.mainEntity) {
      const shown = mongo.match(new RegExp(`<h3>${escapeRegExp(item.name)}</h3><p>([\\s\\S]*?)</p>`));
      assert.ok(shown, item.name);
      assert.equal(decode(shown[1]), item.acceptedAnswer.text);
    }
  }
  const redisLede = ledeOf(redis);
  assert.match(redisLede, /Redis is an in-memory data store/);
  assert.match(redisLede, /Structured Query Language/);
  assert.match(redisLede, /command-line interface/);
  assert.match(redisLede, /TugQL is/);
  assert.match(redisLede, /Access Control List/);
  assert.match(redisLede, /Transport Layer Security/);
  assert.match(redisLede, /JavaScript Object Notation/);
  assert.match(redisLede, /GET reads one key/);
  assert.match(redisLede, /user interface/);
  assert.match(redisLede, /MongoDB is a document database/);
  assert.match(redisLede, /query Redis from the CLI/);
  assert.match(redisLede, /Redis query language is/);
  assert.match(redisLede, /Core Redis does not use SQL/);
  assert.match(redisLede, /native key-value commands/);
  assert.match(redisLede, /bounded native Redis read commands rather than SQL or TugQL/);
  assert.match(redis, /<h2[^>]*>Does Redis have a query language\?<\/h2>/);
  assert.match(redis, /<h2[^>]*>Frequently asked questions<\/h2>/);
  assert.match(redis, /"@type":"FAQPage"/);
  assert.match(redis, /Does Redis have a query language\?/);
  assert.match(redis, /Can I query Redis with SQL in DataTug\?/);
  assert.match(redis, /Which Redis commands can DataTug CLI run\?/);
  assert.match(redis, /FT\.SEARCH/);
  assert.match(redis, /Redis Search, formerly RediSearch/);
  assert.match(redis, /built into Redis 8 and later/);
  assert.match(redis, /href="https:\/\/redis\.io\/docs\/latest\/operate\/oss_and_stack\/stack-with-enterprise\/release-notes\/redisce\/redisos-8\.0-release-notes\/"/);
  assert.match(redis, /does not claim Redis Search, RediSearch or Redis Query Engine support/);
  assert.doesNotMatch(redis, /optional search and query module/);
  assert.doesNotMatch(redis, /coming soon|not available yet/i);
  assert.doesNotMatch(redis, /DataTug (?:CLI )?(?:supports|runs) (?:SQL|TugQL|FT\.SEARCH|RediSearch)/i);
  for (const html of [mongo, redis]) {
    assert.match(html, /Browser and hosted availability are unverified/);
    assert.match(html, /Not verified by this catalogue/);
    assert.match(html, /DataTug CLI is open source/);
    assert.match(html, /Apache License 2\.0/);
    assert.doesNotMatch(html, /browser (?:and hosted )?(?:support|availability) (?:is|are) verified/i);
    assert.doesNotMatch(html, /Web UI (?:can|supports)/i);
  }
  assert.match(mongo, /href="\/en\/supported-databases\/redis\/"/);
  assert.match(redis, /href="\/en\/supported-databases\/mongodb\/"/);
  const catalogue = read('en/supported-databases/index.html');
  assert.match(catalogue, /<tr id="mongodb"[^>]*><th scope="row"[^>]*><a href="\/en\/supported-databases\/mongodb\/"[^>]*>MongoDB<\/a>/);
  assert.match(catalogue, /<tr id="redis"[^>]*><th scope="row"[^>]*><a href="\/en\/supported-databases\/redis\/"[^>]*>Redis<\/a>/);
  assert.match(catalogue, /href="\/en\/supported-databases\/mongodb\/"[^>]*>MongoDB query tool<\/a>/);
  assert.match(read('en/features/cli/index.html'), /href="\/en\/supported-databases\/mongodb\/"[^>]*>MongoDB query tool<\/a>/);
  assert.match(redis, /href="\/en\/supported-databases\/mongodb\/"[^>]*>MongoDB query tool<\/a>/);
  assert.match(catalogue, /href="\/en\/supported-databases\/redis\/"[^>]*>Redis query tool<\/a> explains Redis query language/);
  assert.match(mongo, /explains Redis query language, reads keys with native commands/);
  {
    const cli = read('en/features/cli/index.html');
    assert.match(cli, /<meta name="description" content="[^"]*terminal for SQL[^"]*terminal SQL client[^"]*SQL CLI tool/);
    assert.match(cli, /<section id="terminal-sql"[ >]/);
    assert.match(cli, /query run --sql/);
    assert.match(cli, /<h2>Frequently asked questions<\/h2>/);
    assert.match(cli, /"@type":"FAQPage"/);
    for (const q of ['How do I use DataTug as a terminal for SQL?', 'Does the terminal SQL client have an interactive interface as well as one-shot commands?', 'What output formats can terminal SQL commands return?']) {
      assert.ok(cli.includes(`"name":"${q}"`), q);
      assert.ok(cli.includes(`<h3>${q}</h3>`), q);
    }
    for (const file of ['en/features/index.html', 'en/ways-to-use/index.html', 'en/supported-databases/redis/index.html', 'en/supported-databases/mongodb/index.html']) {
      assert.match(read(file), /href="\/en\/features\/cli\/"/, file);
    }
  }
  assert.match(read('en/features/cli/index.html'), /href="\/en\/supported-databases\/mongodb\/"/);
  assert.match(read('en/features/cli/index.html'), /href="\/en\/supported-databases\/redis\/"/);
  assert.match(read('en/learn/index.html'), /href="\/en\/supported-databases\/mongodb\/"/);
  assert.match(read('en/learn/index.html'), /href="\/en\/supported-databases\/redis\/"/);
  assert.match(read('en/compare/index.html'), /href="\/en\/supported-databases\/mongodb\/"/);
  assert.match(read('en/compare/index.html'), /href="\/en\/supported-databases\/redis\/"/);
  assert.match(read('en/compare/index.html'), /href="\/en\/compare\/dbeaver-vs-datagrip\/"/);
  assert.match(read('en/compare/dbeaver/index.html'), /href="\/en\/compare\/dbeaver-vs-datagrip\/"/);
  assert.match(read('en/compare/datagrip/index.html'), /href="\/en\/compare\/dbeaver-vs-datagrip\/"/);
});

test('DBeaver vs DataGrip defines the main terms in the opening and the rest on the page', opts, () => {
  const html = read('en/compare/dbeaver-vs-datagrip/index.html');
  const lede = decode(html.match(/<p class="lede">([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, ''));
  assert.match(lede, /DBeaver Community is a free desktop database client/);
  assert.match(lede, /dbeaver\.io recommends it for personal projects/);
  assert.match(lede, /integrated development environment/);
  assert.match(lede, /not only SQL/);
  assert.match(lede, /DataGrip is free for non-commercial use/);
  assert.match(lede, /DataTug, a data exploration tool/);
  assert.match(lede, /TugQL is DataTug's query language for sources and joins/);
  assert.doesNotMatch(lede, /command-line interface/);
  assert.doesNotMatch(lede, /Model Context Protocol/);
  const text = decode(stripTags(html));
  assert.match(text, /Structured Query Language/);
  assert.match(text, /command-line interface/);
  assert.match(text, /user interface/);
  assert.match(text, /Model Context Protocol/);
  assert.match(text, /artificial intelligence/i);
  assert.match(text, /An agent is an AI application/);
  assert.match(text, /A foreign key is a column constraint/);
  assert.match(html, /<h2[^>]*>Which one should you pick\?<\/h2>/);
  assert.match(html, /<h2[^>]*>Frequently asked questions<\/h2>/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.match(html, /checked against their official pages on 28 December 2026/);
  assert.equal([...html.matchAll(/28 December 2026/g)].length, 1);
  assert.doesNotMatch(html, /This page does not quote a price/);
  assert.doesNotMatch(html, /Datagrip vs DBeaver free is a common way to ask this/);
  assert.doesNotMatch(html, /DemoDB|MeaningGraph/);
  assert.match(html, /Apache License 2\.0, which allows commercial use/);
  assert.match(html, /The DBeaver 26\.3\.1 release notes on dbeaver\.io also mention connecting AI assistants to databases through DataDam using MCP/);
  assert.doesNotMatch(html, /they are not Community features/);
  assert.match(html, /choice between DBeaver and DataGrip/);
  assert.match(html, /href="https:\/\/github\.com\/dbeaver\/dbeaver"/);
  assert.match(decode(html.match(/<meta name="description" content="([^"]*)"/)[1]), /browser and cross-source joins/);
  assert.match(html, /href="https:\/\/dbeaver\.io\/download\/"/);
  assert.match(html, /href="https:\/\/www\.jetbrains\.com\/datagrip\/"/);
  const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]))
    .flat()
    .find((node) => node['@type'] === 'FAQPage');
  assert.ok(faq, 'FAQPage');
  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const item of faq.mainEntity) {
    const shown = html.match(new RegExp(`<h3>${escapeRegExp(item.name)}</h3><p>([\\s\\S]*?)</p>`));
    assert.ok(shown, item.name);
    assert.equal(decode(shown[1]), item.acceptedAnswer.text);
  }
  for (const q of ['Is DataGrip better than DBeaver?', 'Is DBeaver free for commercial use?', 'Is DataGrip free?', 'Can DBeaver or DataGrip join data across two databases?', 'Where does DataTug fit?']) {
    assert.ok(html.includes(`<h3>${q}</h3>`), q);
  }
  assert.match(html, /href="\/en\/compare\/datagrip\/"/);
  assert.match(html, /href="\/en\/compare\/dbeaver\/"/);
});

test('the Chat2DB compare page defines each term, answers what Chat2DB is, and is linked from related pages', opts, () => {
  const html = read('en/compare/chat2db/index.html');
  const lede = decode(stripTags(html.match(/<p class="lede">([\s\S]*?)<\/p>/)[1]));
  assert.match(lede, /Chat2DB is an AI SQL client/);
  assert.match(lede, /artificial intelligence \(AI\)/);
  assert.match(lede, /Chat2DB alternatives are other tools/);
  assert.match(lede, /A Chat2DB alternative is one of those tools/);
  assert.match(lede, /A Chat2DB AI alternative is another tool/);
  assert.match(lede, /Chat2DB vs DataTug is the comparison/);
  assert.match(lede, /Structured Query Language/);
  assert.match(lede, /Model Context Protocol/);
  assert.match(lede, /command-line interface/);
  assert.match(lede, /large language model/);
  assert.match(lede, /TugQL is DataTug's query language/);
  assert.match(html, /<h2[^>]*>What is Chat2DB\?<\/h2>/);
  assert.match(html, /<h2[^>]*>Chat2DB vs DataTug: when to pick which<\/h2>/);
  assert.match(html, /<h2[^>]*>Frequently asked questions<\/h2>/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /Is there a free Chat2DB alternative\?/);
  assert.match(html, /Can an AI agent query my database through MCP \(Model Context Protocol\)\?/);
  assert.match(html, /href="https:\/\/chat2db\.ai\/resources\/docs\/start-guide\/about-chat2db"/);
  assert.match(html, /href="https:\/\/chat2db\.ai\/resources\/docs\/start-guide\/getting-started"/);
  assert.match(html, /href="https:\/\/chat2db\.ai\/resources\/docs\/connection\/support-database"/);
  assert.match(html, /href="https:\/\/chat2db\.ai\/resources\/docs\/cli\/mcp-agent"/);
  assert.match(html, /checked on 21 December 2026/);
  assert.match(html, /href="\/en\/pain-points\/text-to-sql-you-cannot-trust\/"/);
  assert.match(html, /href="\/en\/features\/mcp-server\/"/);
  assert.match(html, /href="\/en\/learn\/ai\/read-only-database-access-for-ai-agents\/"/);
  assert.match(html, /href="\/en\/compare\/dbeaver\/"[^>]*>DBeaver alternatives</);
  assert.doesNotMatch(html, /coming soon|pre-launch|not-ready|not ready/i);
  assert.match(read('en/compare/index.html'), /href="\/en\/compare\/chat2db\/"[^>]*>Chat2DB alternatives</);
  assert.match(read('en/pain-points/text-to-sql-you-cannot-trust/index.html'), /href="\/en\/compare\/chat2db\/"[^>]*>Chat2DB vs DataTug</);
  assert.match(read('en/features/mcp-server/index.html'), /href="\/en\/compare\/chat2db\/"[^>]*>Chat2DB vs DataTug</);
  assert.match(read('en/learn/ai/read-only-database-access-for-ai-agents/index.html'), /href="\/en\/compare\/chat2db\/"[^>]*>Chat2DB vs DataTug</);
});

test('the DataGrip compare page defines each term in the opening paragraph and links other alternatives', opts, () => {
  const html = read('en/compare/datagrip/index.html');
  const lede = decode(html.match(/<p class="lede">([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, ''));
  assert.match(lede, /DataGrip is JetBrains' desktop database IDE/);
  assert.match(lede, /integrated development environment/);
  assert.match(lede, /Structured Query Language/);
  assert.match(lede, /command-line interface/);
  assert.match(lede, /Model Context Protocol/);
  assert.match(lede, /open standard that lets an artificial intelligence \(AI\) application call tools/);
  assert.match(lede, /TugQL is DataTug's query language for sources and joins/);
  assert.match(html, /<h2[^>]*>Other DataGrip alternatives<\/h2>/);
  assert.match(html, /href="\/en\/compare\/dbeaver\/"[^>]*>DBeaver alternatives</);
  assert.match(html, /href="\/en\/compare\/dbeaver-vs-datagrip\/"[^>]*>DBeaver vs DataGrip</);
  assert.match(html, /href="\/en\/compare\/chat2db\/"[^>]*>Chat2DB alternatives</);
  assert.match(html, /href="\/en\/compare\/"[^>]*>compare</);
  assert.match(read('en/compare/index.html'), /href="\/en\/compare\/datagrip\/"[^>]*>DataGrip alternative</);
});

test('the DBeaver compare page defines each term in the opening paragraph and links other alternatives', opts, () => {
  const html = read('en/compare/dbeaver/index.html');
  const lede = decode(stripTags(html.match(/<p class="lede">([\s\S]*?)<\/p>/)[1]));
  assert.match(lede, /DBeaver alternatives are other tools you open instead of DBeaver/);
  assert.match(lede, /DBeaver Community is a free, open-source desktop database client/);
  assert.match(lede, /Top alternatives to DBeaver means a short list of those tools/);
  assert.match(lede, /A DBeaver alternative is one tool in that list/);
  assert.match(lede, /Structured Query Language/);
  assert.match(lede, /Model Context Protocol/);
  assert.match(lede, /standard way for artificial intelligence \(AI\) assistants to call tools/);
  assert.match(lede, /command-line interface/);
  assert.match(lede, /TugQL is DataTug's query language for sources and joins/);
  assert.match(lede, /A foreign key is a column constraint/);
  assert.match(lede, /DataTug is a data exploration tool/);
  assert.match(html, /<h2[^>]*>When to choose DataTug or DBeaver<\/h2>/);
  assert.match(html, /<h2[^>]*>Other DBeaver alternatives<\/h2>/);
  assert.match(html, /href="\/en\/compare\/datagrip\/"[^>]*>DataGrip alternatives</);
  assert.match(html, /href="\/en\/compare\/dbeaver-vs-datagrip\/"[^>]*>DBeaver vs DataGrip</);
  assert.match(html, /href="\/en\/compare\/chat2db\/"[^>]*>Chat2DB alternatives</);
  assert.match(html, /href="\/en\/features\/mcp-server\/"[^>]*>database MCP server</);
  assert.match(html, /Windows PowerShell, for current amd64 releases/);
  assert.match(html, /DBeaver alternative for Windows/);
  assert.match(html, /DBeaver MCP server/);
  assert.match(lede, /DBeaver online means a database client you use in a browser/);
  assert.match(lede, /A DBeaver online alternative is a tool you open in a browser/);
  assert.match(lede, /DBeaver supported databases are the database engines/);
  assert.match(html, /<section id="online"/);
  assert.match(html, /<h2[^>]*>Is there a DBeaver online version\?<\/h2>/);
  assert.match(html, /<section id="mcp"/);
  assert.match(html, /<h2[^>]*>DBeaver MCP server<\/h2>/);
  assert.match(html, /<section id="databases"/);
  assert.match(html, /<h2[^>]*>DBeaver supported databases<\/h2>/);
  assert.match(html, /href="https:\/\/dbeaver\.io\/download\/"/);
  assert.match(html, /href="https:\/\/dbeaver\.com\/docs\/cloudbeaver\/"/);
  assert.match(html, /href="https:\/\/dbeaver\.com\/cloudbeaver\/"/);
  assert.match(html, /href="https:\/\/dbeaver\.io\/about\/"/);
  assert.match(html, /href="\/en\/demo\/"/);
  assert.match(html, /href="\/en\/supported-databases\/"/);
  assert.match(html, /do not describe a DBeaver online compiler/);
  assert.match(read('en/compare/index.html'), /href="\/en\/compare\/dbeaver\/#online"/);
  assert.match(read('en/compare/index.html'), /href="\/en\/compare\/dbeaver\/#mcp"/);
  assert.match(read('en/compare/index.html'), /href="\/en\/compare\/dbeaver\/#databases"/);
  assert.match(read('en/features/mcp-server/index.html'), /href="\/en\/compare\/dbeaver\/#mcp"/);
  assert.match(read('en/supported-databases/index.html'), /href="\/en\/compare\/dbeaver\/#databases"/);
  assert.match(read('en/compare/index.html'), /href="\/en\/compare\/dbeaver\/"[^>]*>DBeaver alternatives</);
  assert.match(read('en/compare/dbeaver-vs-datagrip/index.html'), /href="\/en\/compare\/dbeaver\/"[^>]*>DBeaver alternatives</);
  assert.match(read('en/compare/chat2db/index.html'), /href="\/en\/compare\/dbeaver\/"[^>]*>DBeaver alternatives</);
  assert.match(read('en/compare/datagrip/index.html'), /href="\/en\/compare\/dbeaver\/"[^>]*>DBeaver alternatives</);
});

test('the BigQuery CLI learn page defines each term in the opening paragraph and is linked from related pages', opts, () => {
  const html = read('en/learn/sql/query-bigquery-from-the-command-line/index.html');
  const lede = decode(html.match(/<p class="learn-lede">([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, ''));
  assert.match(lede, /BigQuery is Google Cloud's serverless data warehouse/);
  assert.match(lede, /Structured Query Language/);
  assert.match(lede, /command-line interface/);
  assert.match(lede, /A byte cap is a limit on how many bytes a query may scan/);
  assert.match(lede, /BigQuery bills by bytes processed/);
  assert.match(lede, /DataTug is a database tool/);
  assert.match(html, /datatug query bigquery preview/);
  assert.match(html, /datatug query bigquery run/);
  assert.match(html, /href="\/en\/compare\/dbeaver\/"[^>]*>DBeaver alternatives</);
  assert.match(html, /href="\/en\/supported-databases\/#bigquery"/);
  assert.doesNotMatch(html, /generic --db query dispatcher is (?:used|available) for BigQuery/i);
  assert.match(html, /not the generic/);
  assert.match(read('en/learn/index.html'), /href="\/en\/learn\/sql\/query-bigquery-from-the-command-line\/"/);
  assert.match(read('en/learn/sql/index.html'), /href="\/en\/learn\/sql\/query-bigquery-from-the-command-line\/"/);
  assert.match(read('en/learn/sql/snowflake-id/index.html'), /href="\/en\/learn\/sql\/query-bigquery-from-the-command-line\/"/);
  assert.match(read('en/compare/dbeaver/index.html'), /Querying BigQuery\?/);
  assert.match(read('en/compare/dbeaver/index.html'), /href="\/en\/learn\/sql\/query-bigquery-from-the-command-line\/"/);
  assert.match(read('en/supported-databases/index.html'), /href="\/en\/learn\/sql\/query-bigquery-from-the-command-line\/"/);
});

test('the PostgreSQL playground learn page defines each term, stays precise, and is linked from related pages', opts, () => {
  const html = read('en/learn/postgresql-online-playground/index.html');
  const lede = decode(html.match(/<p class="learn-lede">([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, ''));
  assert.match(lede, /PostgreSQL, a free relational database/);
  assert.match(lede, /place in the browser/);
  assert.match(lede, /without installing anything/);
  assert.match(lede, /sample database is a ready-made database with example data/);
  assert.match(lede, /Structured Query Language/);
  assert.match(lede, /does not offer a box for typing SQL/);
  assert.match(lede, /DataTug is the database tool/);
  assert.match(lede, /free, read-only online PostgreSQL database for practice/);
  assert.match(lede, /OVDB \(OpenVaultDB\)/);
  assert.match(html, /<section id="practice">/);
  assert.match(html, /href="https:\/\/demodb\.dev\/"/);
  assert.match(html, /<h2>Frequently asked questions<\/h2>/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  for (const q of ['Is this online PostgreSQL database free to use?', 'How can I use this online PostgreSQL database for practice without installing PostgreSQL?', 'Can I run custom SQL queries or modify data in the playground?']) {
    assert.ok(html.includes(`"name":"${q}"`), q);
  }
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/adventureworks-postgresql"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/employees-postgresql"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/employees-postgresql\/table\/employees"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/northwind-postgresql"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/northwind-postgresql\/table\/Customers"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/chinook-postgresql"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/pubs-postgresql"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/sakila-postgresql"/);
  assert.match(html, /href="https:\/\/openvaultdb\.com\/"/);
  assert.match(html, /is not a free-form SQL editor/);
  assert.doesNotMatch(html, /coming soon|not available yet/i);
  assert.match(read('en/learn/index.html'), /href="\/en\/learn\/postgresql-online-playground\/"/);
  assert.match(read('en/demo/index.html'), /href="\/en\/learn\/postgresql-online-playground\/"[^>]*>PostgreSQL sample databases you can open</);
  assert.match(read('en/learn/join-postgresql-and-mysql/index.html'), /href="\/en\/learn\/postgresql-online-playground\/"/);
  assert.match(html, /href="\/en\/learn\/postgresql-employees-sample-database\/"[^>]*>Employees sample database</);
  assert.match(html, /href="\/en\/learn\/northwind-sample-database\/"[^>]*>Northwind sample database</);
});

test('the Employees sample database learn page defines each term, names the hosted schema, and links the demo', opts, () => {
  const html = read('en/learn/postgresql-employees-sample-database/index.html');
  const lede = decode(html.match(/<p class="learn-lede">([\s\S]*?)<\/p>/)[1]);
  assert.match(lede, /PostgreSQL is an open-source relational database/);
  assert.match(lede, /A sample database is a ready-made dataset for learning and testing SQL/);
  assert.match(lede, /Structured Query Language/);
  assert.match(lede, /The PostgreSQL Employees sample database is a selected subset of the MySQL Employees sample/);
  assert.match(lede, /no install and no account/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/employees-postgresql"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/employees-postgresql\/table\/employees"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/employees-postgresql\/table\/departments"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/employees-postgresql\/table\/dept_emp"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/employees-postgresql\/table\/dept_manager"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/employees-postgresql\/table\/titles"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/employees-postgresql\/table\/salaries"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/employees-postgresql\/table\/current_dept_emp"/);
  assert.match(html, /dept_emp_latest_date/);
  assert.match(html, /9999-01-01/);
  assert.match(html, /1,024 employees/);
  assert.match(html, /CC BY-SA 3\.0 Unported/);
  assert.match(html, /does not offer a box for typing SQL/);
  assert.match(html, /SELECT d\.dept_no/);
  assert.match(html, /FROM employees\.titles AS t/);
  assert.match(html, /FROM employees\.dept_manager AS dm/);
  assert.doesNotMatch(html, /coming soon|not available yet/i);
  assert.match(read('en/learn/index.html'), /href="\/en\/learn\/postgresql-employees-sample-database\/"/);
  assert.match(read('en/learn/postgresql-online-playground/index.html'), /href="\/en\/learn\/postgresql-employees-sample-database\/"[^>]*>Employees sample database</);
  assert.match(read('en/learn/join-postgresql-and-mysql/index.html'), /href="\/en\/learn\/postgresql-employees-sample-database\/"/);
  assert.match(read('en/learn/sql/index.html'), /href="\/en\/learn\/postgresql-employees-sample-database\/"/);
});

test('the Northwind sample database learn page defines each term, names the hosted schema, and links both demos', opts, () => {
  const html = read('en/learn/northwind-sample-database/index.html');
  const lede = decode(stripTags(html.match(/<p class="learn-lede">([\s\S]*?)<\/p>/)[1]));
  assert.match(lede, /PostgreSQL is an open-source relational database/);
  assert.match(lede, /SQLite is a database stored in a single file/);
  assert.match(lede, /A sample database is a ready-made dataset for learning and testing SQL/);
  assert.match(lede, /Structured Query Language/);
  assert.match(lede, /The Northwind sample database is a small ready-made dataset of a trading company's customers, orders and products, used for learning SQL/);
  assert.match(lede, /hosted, read-only PostgreSQL edition/);
  assert.match(lede, /editable SQLite copy/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/northwind-postgresql"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/northwind-postgresql\/table\/Territories"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/northwind-postgresql\/table\/Customers"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/ovdb\/northwind-postgresql\/table\/Order%20Details"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/sqlite\/northwind"/);
  assert.match(html, /href="https:\/\/datatug\.app\/demo\/sqlite\/northwind\/table\/Territories"/);
  assert.match(html, /northwind\."Customers"/);
  assert.match(html, /northwind\."Order Details"/);
  assert.match(html, /FROM "Order Details" AS od/);
  assert.match(html, /EmployeeTerritories/);
  assert.match(html, /830 orders/);
  assert.match(html, /2,155 order-detail rows/);
  assert.match(html, /MIT licence/);
  assert.match(html, /4f56e7f5906dfd23b25244c5bfe8fb5da6402efd/);
  assert.match(html, /does not offer a box for typing these statements/);
  assert.doesNotMatch(html, /coming soon|not available yet/i);
  assert.match(read('en/learn/index.html'), /href="\/en\/learn\/northwind-sample-database\/"[^>]*>Northwind sample database/);
  assert.match(read('en/learn/postgresql-online-playground/index.html'), /href="\/en\/learn\/northwind-sample-database\/"[^>]*>Northwind sample database</);
  assert.match(read('en/learn/postgresql-employees-sample-database/index.html'), /href="\/en\/learn\/northwind-sample-database\/"[^>]*>Northwind sample database</);
  assert.match(read('en/learn/sql/index.html'), /href="\/en\/learn\/northwind-sample-database\/"[^>]*>Northwind sample database</);
  assert.match(read('en/learn/join-postgresql-and-mysql/index.html'), /href="\/en\/learn\/northwind-sample-database\/"[^>]*>Northwind sample database</);
  assert.match(read('en/under-the-hood/how-the-demo-works/index.html'), /href="\/en\/learn\/northwind-sample-database\/"[^>]*>Northwind sample database</);
});

test('the data-compare learn page defines each term in the opening paragraph and is linked from related pages', opts, () => {
  const html = read('en/learn/sql/compare-data-in-two-databases/index.html');
  const lede = decode(stripTags(html.match(/<p class="learn-lede">([\s\S]*?)<\/p>/)[1]));
  assert.match(lede, /A data compare checks which rows exist in one database but not the other, and which matching rows have different values/);
  assert.match(lede, /A schema compare is a different check: it compares table and column definitions, not the stored rows/);
  assert.match(lede, /Structured Query Language/);
  assert.match(lede, /command-line interface/);
  assert.match(lede, /comma-separated values/);
  assert.match(lede, /TugQL is DataTug's query language/);
  assert.match(html, /FULL OUTER JOIN warehouse/);
  assert.match(html, /WHERE w\.order_id IS NULL/);
  assert.match(html, /IS DISTINCT FROM/);
  assert.match(html, /does not describe a separate schema-diff or data-sync command/);
  assert.match(html, /A left join keeps a row from the left source when the right source has no equal key/);
  assert.match(html, /It has no not-equal operator and no/);
  assert.match(html, /href="https:\/\/tugql\.org\/docs\/schema\.json"/);
  assert.doesNotMatch(html, /changed-row check above can run across two databases/);
  assert.doesNotMatch(read('en/learn/join-postgresql-and-mysql/index.html'), /uses that join to find missing rows and values that differ/);
  assert.match(html, /href="\/en\/pain-points\/reconciling-exports-by-hand\/"[^>]*>reconcile two CSV exports/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.match(html, /SQL &amp; Data Skills|SQL & Data Skills/);
  assert.doesNotMatch(html, /dbeaver/i);
  assert.match(read('en/learn/index.html'), /href="\/en\/learn\/sql\/compare-data-in-two-databases\/"[^>]*>Compare data in two databases/);
  assert.match(read('en/learn/sql/index.html'), /href="\/en\/learn\/sql\/compare-data-in-two-databases\/"[^>]*>Compare data in two databases/);
  assert.match(read('en/features/cross-source-joins/index.html'), /href="\/en\/learn\/sql\/compare-data-in-two-databases\/"[^>]*>[Cc]ompare data in two databases/);
  assert.match(read('en/learn/join-postgresql-and-mysql/index.html'), /href="\/en\/learn\/sql\/compare-data-in-two-databases\/"[^>]*>[Cc]ompare data in two databases/);
  assert.match(read('en/pain-points/reconciling-exports-by-hand/index.html'), /href="\/en\/learn\/sql\/compare-data-in-two-databases\/"[^>]*>compare data in two databases/);
  const dbeaver = read('en/compare/dbeaver/index.html');
  assert.match(dbeaver, /<title>DBeaver alternatives online, MCP and CLI — DataTug<\/title>/);
  assert.match(dbeaver, /If you want to compare data across databases/);
  assert.match(dbeaver, /href="\/en\/learn\/sql\/compare-data-in-two-databases\/"[^>]*>compare data in two databases/);
});

test('the cross-source joins page defines each term, shows real TugQL and CLI syntax, and links both ways with the join guide', opts, () => {
  const html = read('en/features/cross-source-joins/index.html');
  const title = decode(html.match(/<title>([^<]*)<\/title>/)[1]);
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  for (const text of [title, description]) {
    assert.match(text, /query multiple databases/i);
    assert.match(text, /cross-database/i);
  }
  assert.match(title, /cross-database query/i);
  assert.ok(description.length <= 155, `description is ${description.length}`);
  const lede = decode(html.match(/<p class="features-lede">([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, ''));
  assert.match(lede, /A cross-database query reads tables stored in more than one database, so you can query multiple databases at once, for example PostgreSQL and MySQL/);
  assert.match(lede, /SQL \(Structured Query Language\)/);
  assert.match(lede, /A cross-database join combines rows from tables that live in two different databases/);
  assert.match(lede, /TugQL is DataTug's query language/);
  assert.match(lede, /command-line interface \(CLI\)/);
  assert.match(lede, /SQL query across multiple databases/);
  assert.match(html, /<h2 id="what-is-cross-database-query">What is a cross-database query\?<\/h2>/);
  assert.match(decode(html), /Each database engine only knows its own tables/);
  assert.match(decode(html), /ordinary SQL sent to one engine can't join tables stored in the other/);
  assert.match(decode(html), /Cross-source TugQL joins are available in the CLI and are in development for the browser/);
  assert.match(html, /<h2 id="run-one-query">How to run one SQL query across multiple databases<\/h2>/);
  assert.match(html, /<h2 id="what-datatug-does">Cross-database joins: what DataTug does and does not do<\/h2>/);
  assert.match(html, /<h2 id="faq">Frequently asked questions<\/h2>/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /Can I join PostgreSQL and MySQL in one query\?/);
  assert.match(html, /Is a cross-database query read-only in DataTug\?/);
  assert.match(html, /Does a cross-database query work in the browser\?/);
  const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]))
    .flat()
    .find((node) => node['@type'] === 'FAQPage');
  assert.ok(faq, 'FAQPage');
  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  assert.equal(faq.mainEntity.length, 4);
  for (const item of faq.mainEntity) {
    const shown = html.match(new RegExp(`<h3>${escapeRegExp(item.name)}</h3><p>([\\s\\S]*?)</p>`));
    assert.ok(shown, item.name);
    assert.equal(decode(shown[1]), item.acceptedAnswer.text);
  }
  assert.match(html, /database: chinook/);
  assert.match(html, /database: geo/);
  assert.match(html, /datatug query run --project \.\/demo-project-1 --query sales\/chinook-sales-per-capita --env local --as boss --role admin --format json/);
  assert.match(html, /not a recorded PostgreSQL-to-MySQL result/);
  assert.match(html, /does not accept --no-policies/);
  assert.match(html, /<span>Cross-source TugQL joins in the CLI<\/span>/);
  assert.match(html, /href="\/en\/learn\/join-postgresql-and-mysql\/"/);
  assert.match(html, /href="\/en\/supported-databases\/"/);
  assert.match(html, /href="https:\/\/openvaultdb\.com\/"/);
  const guide = read('en/learn/join-postgresql-and-mysql/index.html');
  assert.match(guide, /href="\/en\/features\/cross-source-joins\/#run-one-query"[^>]*>how to query multiple databases with one TugQL query</);
  assert.match(guide, /href="\/en\/features\/cross-source-joins\/#what-datatug-does"[^>]*>cross-database joins</);
  assert.match(read('en/features/index.html'), /href="\/en\/features\/cross-source-joins\/"[^>]*>Query multiple databases: cross-database query</);
  assert.match(read('en/features/index.html'), /href="\/en\/features\/cross-source-joins\/"[^>]*>cross-database query</);
  assert.match(read('en/supported-databases/index.html'), /href="\/en\/features\/cross-source-joins\/"[^>]*>cross-database query</);
  assert.match(read('en/learn/sql/compare-data-in-two-databases/index.html'), /href="\/en\/features\/cross-source-joins\/"/);
  for (const page of [html, guide]) assert.doesNotMatch(page, /open[- ]source|coming soon|waitlist|early access|\bbeta\b/i);
});

test('the Snowflake ID learn page defines each term, shows checked arithmetic, and is the target of the Polish homepage link', opts, () => {
  const html = read('en/learn/sql/snowflake-id/index.html');
  const lede = decode(stripTags(html.match(/<p class="learn-lede">([\s\S]*?)<\/p>/)[1]));
  assert.match(lede, /What is a Snowflake ID\?/);
  assert.match(lede, /Snowflake ID \(identifier\)/);
  assert.match(lede, /A decoder reads that integer and writes the time and the other fields back out/);
  assert.match(lede, /An epoch is the instant those timestamps count from/);
  assert.match(lede, /SQL \(Structured Query Language\)/);
  assert.match(lede, /UTC \(Coordinated Universal Time\)/);
  assert.match(lede, /UUID \(universally unique identifier\)/);
  assert.match(lede, /ULID \(Universally Unique Lexicographically Sortable Identifier\)/);
  assert.match(lede, /command-line interface \(CLI\)/);
  assert.match(lede, /application programming interface \(API\)/);
  assert.match(html, /2006515713438789637/);
  assert.match(html, /478390625343 × 4194304 = 2006515713438646272/);
  assert.match(html, /35 × 4096 = 143360/);
  assert.match(html, /2006515713438646272 \+ 143360 \+ 5 = 2006515713438789637/);
  assert.match(html, /1288834974657/);
  assert.match(html, /1420070400000/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /What is a Snowflake ID\?/);
  assert.match(html, /How do I decode a Snowflake ID\?/);
  assert.match(html, /How do I decode a Snowflake ID online\?/);
  assert.match(html, /id="decoder"/);
  assert.match(html, /nothing you type is sent anywhere/);
  assert.match(html, /value="2006515713438789637"/);
  assert.match(html, /2026-01-01T00:00:00\.000Z/);
  assert.match(html, /data-field="machine"[^>]*>\s*35\s*</);
  assert.match(html, /data-field="sequence"[^>]*>\s*5\s*</);
  assert.match(html, /data-field="smallest"[^>]*>\s*2006515713438646272\s*</);
  assert.match(html, /href="#decoder"/);
  assert.match(html, /datetime="2026-12-10"/);
  assert.match(html, /How to find a Snowflake account identifier/);
  assert.match(html, /CURRENT_ORGANIZATION_NAME/);
  assert.match(html, /CURRENT_ACCOUNT_NAME/);
  assert.match(html, /no separate Snowflake-ID decoder command in the DataTug CLI/);
  assert.match(html, /not a CLI feature/);
  assert.doesNotMatch(html, /LinkedIn/);
  assert.match(html, /Are Snowflake IDs unique\?/);
  assert.match(html, /Are Snowflake IDs sortable\?/);
  assert.match(html, /<link rel="canonical" href="https:\/\/datatug\.app\/en\/learn\/sql\/snowflake-id\/"/);
  assert.doesNotMatch(html, /<link rel="alternate" hreflang="pl"/);
  assert.match(html, /account identifier/);
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  assert.match(description, /Snowflake ID decoder/);
  assert.match(description, /what a Snowflake ID is and how to decode it/);
  assert.match(read('en/learn/index.html'), /href="\/en\/learn\/sql\/snowflake-id\/"[^>]*>Snowflake ID: what it is and how to decode it/);
  assert.match(read('en/learn/index.html'), /href="\/en\/learn\/sql\/snowflake-id\/#decoder"[^>]*>Snowflake ID decoder/);
  assert.match(read('en/learn/sql/index.html'), /href="\/en\/learn\/sql\/snowflake-id\/"[^>]*>What is a Snowflake ID/);
  assert.match(read('en/learn/sql/index.html'), /href="\/en\/learn\/sql\/snowflake-id\/#decoder"[^>]*>Snowflake ID decoder/);
  assert.match(read('en/learn/sql/window-functions/index.html'), /href="\/en\/learn\/sql\/snowflake-id\/"[^>]*>What is a Snowflake ID/);
  assert.match(read('en/learn/sql/window-functions/index.html'), /href="\/en\/learn\/sql\/snowflake-id\/#decoder"[^>]*>Snowflake ID decoder/);
  assert.match(read('en/learn/sql/query-bigquery-from-the-command-line/index.html'), /href="\/en\/learn\/sql\/snowflake-id\/"[^>]*>What is a Snowflake ID/);
  assert.match(read('en/learn/sql/query-bigquery-from-the-command-line/index.html'), /href="\/en\/learn\/sql\/snowflake-id\/#decoder"[^>]*>Snowflake ID decoder/);
  assert.match(read('en/supported-databases/index.html'), /href="\/en\/learn\/sql\/snowflake-id\/"[^>]*>Snowflake ID/);
  assert.match(read('en/supported-databases/index.html'), /href="\/en\/learn\/sql\/snowflake-id\/#decoder"[^>]*>Snowflake ID decoder/);
  const pl = read('pl/index.html');
  assert.match(pl, /<link rel="canonical" href="https:\/\/datatug\.app\/pl\/"/);
  assert.match(pl, /<link rel="alternate" hreflang="pl" href="https:\/\/datatug\.app\/pl\/"/);
  assert.match(pl, /<link rel="alternate" hreflang="en" href="https:\/\/datatug\.app\/"/);
  assert.match(pl, /<link rel="alternate" hreflang="x-default" href="https:\/\/datatug\.app\/"/);
  assert.doesNotMatch(pl, /<link rel="canonical" href="https:\/\/datatug\.app\/en\/learn\/sql\/snowflake-id\//);
  assert.match(pl, /href="\/en\/learn\/sql\/snowflake-id\/" hreflang="en">Snowflake ID: what it is, structure and how to decode it/);
  assert.match(pl, /chmurowa hurtownia danych/);
  assert.match(pl, /Snowflake, Databricks/);
});

test('the text to SQL accuracy page defines the terms, lists how generated SQL goes wrong, and is linked with that anchor', opts, () => {
  const html = read('en/pain-points/text-to-sql-you-cannot-trust/index.html');
  const lede = decode(stripTags(html.match(/<p class="learn-lede">([\s\S]*?)<\/p>/)[1]));
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  assert.match(lede, /Text-to-SQL is turning a question in plain language into a SQL \(Structured Query Language\) query, usually with an LLM \(large language model\)/);
  assert.match(lede, /Text to SQL accuracy means that query runs and returns the answer the question meant/);
  assert.match(lede, /Artificial intelligence \(AI\)/);
  assert.match(lede, /Model Context Protocol/);
  assert.match(lede, /command-line interface/);
  assert.match(lede, /Representational State Transfer/);
  assert.match(lede, /application programming interface/);
  assert.match(lede, /business intelligence/);
  assert.match(description, /text to SQL accuracy/i);
  assert.match(description, /checklist/i);
  assert.match(html, /<h2>How generated SQL goes wrong<\/h2>/);
  assert.match(html, /Wrong table or wrong column/);
  assert.match(html, /Wrong join key or wrong join type/);
  assert.match(html, /Missing filters/);
  assert.match(html, /Wrong aggregation grain/);
  assert.match(html, /NULL handling/);
  assert.match(html, /Dialect differences/);
  assert.match(html, /Read the schema it used/);
  assert.match(html, /Check row counts before and after joins/);
  assert.match(html, /Spot-check a few rows against the source/);
  assert.match(html, /Compare against a known total/);
  assert.match(html, /href="\/en\/learn\/sql\/joins-vs-subqueries\/"/);
  assert.match(html, /href="\/en\/learn\/sql\/group-by-and-having\/#grain"/);
  assert.match(html, /href="\/en\/learn\/sql\/group-by-and-having\/#nulls"/);
  assert.match(html, /href="\/en\/learn\/sql\/where-vs-having\/"/);
  assert.match(html, /href="\/en\/learn\/sql\/"/);
  assert.match(html, /href="\/en\/learn\/ai\/what-is-an-mcp-server\/"/);
  assert.match(html, /href="\/en\/features\/find-your-data\/"/);
  assert.match(html, /href="\/en\/features\/query-workspace\/"/);
  assert.match(html, /href="\/en\/features\/mcp-server\/"/);
  assert.match(html, /href="\/en\/features\/mcp-server\/#read-only"/);
  assert.match(html, /href="\/en\/features\/cli\/"/);
  assert.match(html, /does not score text to SQL accuracy/);
  assert.match(html, /do not include a text-to-SQL tool/);
  assert.match(html, /datatug scan/);
  assert.match(html, /datatug show/);
  assert.match(html, /schema browsing there is in preview/);
  assert.match(html, /Read-only access, as shipped, is two limits/);
  assert.match(html, /The twelve MCP tools do not write database rows/);
  assert.match(html, /datatug_propose_label/);
  assert.doesNotMatch(html, /connections control is planned/);
  assert.doesNotMatch(html, /control that is still planned/);
  assert.doesNotMatch(html, /"@type":"FAQPage"/);
  assert.match(html, /"@type":"Article"/);
  const anchor = /href="\/en\/pain-points\/text-to-sql-you-cannot-trust\/"[^>]*>text to SQL accuracy/i;
  for (const file of [
    'en/pain-points/index.html',
    'en/pain-points/ungoverned-agent-database-access/index.html',
    'en/features/mcp-server/index.html',
    'en/features/cli/index.html',
    'en/features/find-your-data/index.html',
    'en/features/query-workspace/index.html',
    'en/learn/ai/what-is-an-mcp-server/index.html',
    'en/learn/ai/index.html',
    'en/learn/sql/index.html',
    'en/learn/sql/joins-vs-subqueries/index.html',
    'en/learn/sql/group-by-and-having/index.html',
    'en/learn/sql/where-vs-having/index.html',
  ]) {
    assert.match(read(file), anchor, file);
  }
});

test('the generate Snowflake IDs learn page defines each term, shows the generators, and links both ways with the Snowflake ID page', opts, () => {
  const html = read('en/learn/sql/generate-snowflake-id/index.html');
  const title = decode(html.match(/<title>([^<]*)<\/title>/)[1]);
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  assert.equal(title, 'How to generate Snowflake IDs: SQL examples — DataTug');
  assert.ok(title.length <= 60, `title is ${title.length}`);
  assert.ok(description.length >= 140 && description.length <= 160, `description is ${description.length}`);
  assert.match(title, /generate Snowflake IDs/);
  assert.match(description, /generate Snowflake IDs/i);
  assert.match(description, /Snowflake ID generator/);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
  assert.equal(h1s.length, 1);
  assert.equal(decode(h1s[0][1]), 'How to generate Snowflake IDs: SQL examples');
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.match(html, /"@type":"FAQPage"/);
  const lede = decode(stripTags(html.match(/<p class="learn-lede">([\s\S]*?)<\/p>/)[1]));
  assert.match(lede, /A Snowflake ID is a 64-bit integer that packs a timestamp, a worker \(machine\) ID and a sequence number/);
  assert.match(lede, /An epoch is the start time the timestamp counts from/);
  assert.match(lede, /A worker ID is/);
  assert.match(lede, /A sequence number is/);
  assert.match(lede, /SQL \(Structured Query Language\)/);
  assert.match(lede, /UUID \(universally unique identifier\)/);
  assert.match(html, /clock_timestamp\(\)/);
  assert.match(html, /nextval\('snowflake_seq'\)/);
  assert.match(html, /CREATE PROCEDURE next_snowflake_id/);
  assert.match(html, /createSnowflakeGenerator/);
  assert.match(html, /href="\/en\/learn\/sql\/snowflake-id\/#decoder"/);
  assert.match(html, /Can two servers generate the same Snowflake ID\?/);
  assert.match(html, /Is a Snowflake ID better than a UUID\?/);
  assert.doesNotMatch(html, /coming soon|not available yet|early access|waitlist|\bbeta\b/i);
  const snowflake = read('en/learn/sql/snowflake-id/index.html');
  const layout = snowflake.slice(snowflake.indexOf('id="layout"'), snowflake.indexOf('id="example"'));
  assert.match(layout, /href="\/en\/learn\/sql\/generate-snowflake-id\/"[^>]*>how to generate Snowflake IDs\s*</);
  const refs = snowflake.slice(snowflake.indexOf('id="references"'));
  assert.match(refs, /href="\/en\/learn\/sql\/generate-snowflake-id\/"[^>]*>How to generate Snowflake IDs\s*</);
  assert.match(read('en/learn/index.html'), /href="\/en\/learn\/sql\/generate-snowflake-id\/"[^>]*>How to generate Snowflake IDs\s*</);
  assert.match(read('en/learn/sql/index.html'), /href="\/en\/learn\/sql\/generate-snowflake-id\/"[^>]*>How to generate Snowflake IDs\s*</);
  assert.match(read('sitemap-0.xml'), /<loc>https:\/\/datatug\.app\/en\/learn\/sql\/generate-snowflake-id\/<\/loc>/);
});

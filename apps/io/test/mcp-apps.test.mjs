import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const read = (path) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), 'utf8');
const documents = Object.fromEntries(['en', 'ru'].map((locale) => [locale, read(`../src/content/docs/${locale}/docs/integrations/mcp.mdx`)]));
const commands = (source) => [...source.matchAll(/```bash\n([\s\S]*?)```/g)].map((match) => match[1]);

test('EN and RU publish the same plain and contributor-reference commands', () => {
  assert.deepEqual(commands(documents.en), commands(documents.ru));
  for (const source of Object.values(documents)) {
    for (const required of ['--allow-opaque-sql', 'opaqueQuery: true', 'DATATUG_DAEMON_DIR', 'DATATUG_MCP_TEST_BINARY', 'DATATUG_MCP_SOURCE_SHA', 'DATATUG_DEMO_REVISION', 'go mod download', 'GOPRIVATE=github.com/datatug/datatug-core', 'playwright install chromium', 'run test:browser', 'demo-project-1']) assert.ok(source.includes(required), required);
    assert.ok(source.includes('io.modelcontextprotocol/ui') && source.includes('text/html;profile=mcp-app'));
    assert.ok(source.includes('ui://datatug/query-explorer') && source.includes('_meta'));
    assert.ok(source.includes('AppBridge') && source.includes('ClientSession'));
    assert.doesNotMatch(source, /npm (?:run )?start\s*\n/);
  }
});

test('two privacy modes and the contributor-only support boundary are explicit in both languages', () => {
  assert.match(documents.en, /developer preview/);
  assert.match(documents.en, /authorized read\/build access to the private/);
  assert.match(documents.en, /Plain MCP[\s\S]*model-visible[\s\S]*Negotiated MCP Apps/);
  assert.match(documents.en, /host still[\s\S]*must be trusted/);
  assert.match(documents.en, /arguments[\s\S]*model supplied itself/);
  assert.match(documents.en, /ChatGPT cannot directly launch/);
  assert.match(documents.ru, /версия для разработчиков/);
  assert.match(documents.ru, /закрытой зависимости/);
  assert.match(documents.ru, /Обычный MCP[\s\S]*видимых[\s\S]*Согласованный MCP Apps/);
  assert.match(documents.ru, /клиент получает закрытые данные[\s\S]*нужно доверять/);
  assert.match(documents.ru, /сама модель[\s\S]*не скрываются/);
  assert.match(documents.ru, /ChatGPT не может[\s\S]*напрямую/);
});

const dist = new URL('../dist/', import.meta.url);
const built = existsSync(new URL('en/docs/integrations/mcp/index.html', dist));
for (const locale of ['en', 'ru']) test(`${locale} rendered MCP guide retains developer setup and protocol tokens`, { skip: built ? false : 'build datatug-io first' }, () => {
  const html = readFileSync(new URL(`${locale}/docs/integrations/mcp/index.html`, dist), 'utf8');
  for (const token of ['DATATUG_MCP_TEST_BINARY', 'DATATUG_DEMO_REVISION', 'text/html;profile=mcp-app', 'AppBridge', 'test:browser']) assert.ok(html.includes(token), token);
});

test('contributor recipe reuses a clean exact checkout and refuses moving or overwriting it', async () => {
  const { execFileSync, spawnSync } = await import('node:child_process');
  const { mkdtempSync, writeFileSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const root = mkdtempSync(join(tmpdir(), 'datatug-mcp-doc-checkout-'));
  const env = { ...process.env, GIT_AUTHOR_NAME: 'Documentation test', GIT_AUTHOR_EMAIL: 'docs@example.invalid', GIT_COMMITTER_NAME: 'Documentation test', GIT_COMMITTER_EMAIL: 'docs@example.invalid' };
  const git = (directory, ...args) => execFileSync('git', ['-C', directory, ...args], { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const recipe = commands(documents.en).find((block) => block.includes('prepare_checkout()'));
  assert.ok(recipe.startsWith('set -eu\n'), 'the whole setup aborts after any refused checkout or failed prerequisite');
  const fn = recipe.slice(recipe.indexOf('prepare_checkout()'), recipe.indexOf('\nprepare_checkout "$DATATUG_MCP_SOURCE_DIR"'));
  const run = (directory, remote, revision) => spawnSync('bash', ['-c', `${fn}\nprepare_checkout "$1" "$2" "$3"`, 'recipe', directory, remote, revision], { env, encoding: 'utf8' });
  try {
    const origin = join(root, 'origin');
    execFileSync('git', ['init', origin], { env, stdio: 'ignore' });
    writeFileSync(join(origin, 'fixture'), 'accepted\n');
    git(origin, 'add', 'fixture'); git(origin, 'commit', '-m', 'accepted');
    const accepted = git(origin, 'rev-parse', 'HEAD');
    const checkout = join(root, 'checkout');
    assert.equal(run(checkout, origin, accepted).status, 0, 'absent path clones exact revision');
    assert.equal(git(checkout, 'rev-parse', 'HEAD'), accepted);
    writeFileSync(join(origin, 'fixture'), 'new origin\n');
    git(origin, 'commit', '-am', 'next');
    const next = git(origin, 'rev-parse', 'HEAD');
    assert.equal(run(checkout, origin, accepted).status, 0, 'existing exact checkout is reused after fetch');
    assert.equal(git(checkout, 'rev-parse', 'HEAD'), accepted, 'fetch never moves existing HEAD');
    assert.equal(git(checkout, 'rev-parse', 'origin/HEAD'), next, 'origin was freshly fetched');
    assert.notEqual(run(checkout, origin, next).status, 0, 'another revision refuses to move existing checkout');
    assert.equal(git(checkout, 'rev-parse', 'HEAD'), accepted);
    writeFileSync(join(checkout, 'fixture'), 'preserve local work\n');
    assert.notEqual(run(checkout, origin, accepted).status, 0, 'dirty checkout refuses');
    assert.equal(readFileSync(join(checkout, 'fixture'), 'utf8'), 'preserve local work\n');
  } finally { rmSync(root, { recursive: true, force: true }); }
});

// These accepted identities distinguish the public binary source from the maintained harness.
test('published acceptance identities are exact and the recipe remains the executed bytes', () => {
  for (const source of Object.values(documents)) {
    for (const identity of ['v0.112.0', 'https://github.com/datatug/datatug/releases/tag/v0.112.0', '89d260fdfe00f3b0345adae451258443d2cd00a7', '1d28aed057ee4a5000c1d5d9ad3ec835304baf45', '08cc4d367e33cca82269bff54dc8a35b242e9937', 'bf688e927e1c9171d3ca9f59b7372a319384ce1af0fc9cc925ab10100d0b6b02']) assert.ok(source.includes(identity), identity);
    assert.doesNotMatch(source, /Draft release gate|Проверка выпуска ещё не завершена/);
    const recipe = commands(source).find((block) => block.includes('prepare_checkout()'));
    assert.equal(Buffer.byteLength(recipe), 1750);
    assert.equal(createHash('sha256').update(recipe).digest('hex'), 'a4f91f9ba88a7098acdd7ff765ea42fcab145af1d048200f54c4e88117537315');
  }
});

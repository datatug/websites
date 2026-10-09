/**
 * The old-link forwarder on the home page: released CLI versions wrote `https://datatug.app/#project=github.com/owner/repo/path`
 * and `https://datatug.app/#some-project-id` into users' README files, and those opened the app, which owned `/`. At `/` (exactly)
 * a fragment that names nothing on the page is forwarded to `/home` with the same fragment. These tests run the script the page
 * ships, in a sandbox, against a stand-in for the address and the document. (The real browser is tests/e2e/home.spec.ts.)
 */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import vm from 'node:vm';

const file = fileURLToPath(new URL('../../dist/en/index.html', import.meta.url));
const built = existsSync(file);
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const script = built ? readFileSync(file, 'utf8').match(/<script>(\s*\(function \(\) \{\s*var hash = location\.hash;[\s\S]*?)<\/script>/)?.[1] : '';

/** Run the page's script at `pathname` + `hash`, on a page whose element ids are `ids`; returns where it sent the visitor, or null. */
function run(pathname, hash, ids = ['explore', 'ask', 'capabilities']) {
  let replaced = null;
  const location = { pathname, hash, replace: (to) => (replaced = to) };
  const document = { getElementById: (id) => (ids.includes(id) ? {} : null) };
  vm.runInNewContext(script, { location, document, decodeURIComponent });
  return replaced;
}

test('the page ships the forwarder', opts, () => {
  assert.ok(script && script.includes("location.replace('/home' + hash)"));
});

test('at / a fragment that names nothing on the page goes to /home with the same fragment (the two forms the CLI wrote)', opts, () => {
  assert.equal(run('/', '#project=github.com/owner/repo/path'), '/home#project=github.com/owner/repo/path');
  assert.equal(run('/', '#some-project-id'), '/home#some-project-id');
  assert.equal(run('/', '#a%20b'), '/home#a%20b', 'the fragment is passed on as written');
  assert.equal(run('/', '#%E0%A4%A'), '/home#%E0%A4%A', 'a malformed escape names nothing here either');
});

test('a fragment that names a section of the page scrolls, it does not forward', opts, () => {
  for (const id of ['explore', 'ask', 'capabilities']) assert.equal(run('/', `#${id}`), null, id);
});

test('no fragment, an empty one, and any address other than / never forward (/en/#x, /ru/#x are the landing\'s own addresses)', opts, () => {
  assert.equal(run('/', ''), null);
  assert.equal(run('/', '#'), null);
  for (const path of ['/en/', '/ru/', '/en/404/', '/index.html', '/home', '/en', '//']) assert.equal(run(path, '#x'), null, path);
  assert.equal(run('/en/', '#project=github.com/owner/repo/path'), null);
});

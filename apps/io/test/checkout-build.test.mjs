import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build before testing');

test('production build redirects checkout without shipping payment/auth adapters', { skip: !built }, () => {
  const assets = readdirSync(join(dist, '_astro')).filter((file) => file.endsWith('.js'));
  const scripts = assets.map((file) => readFileSync(join(dist, '_astro', file), 'utf8')).join('\n');
  assert.doesNotMatch(scripts, /datatug-checkout-test-354fvnqbaa-ey\.a\.run\.app/);
  assert.match(scripts, /https:\/\/datatug\.app/);
  for (const fake of ['non-public-checkout-test-build', 'fixture-buyer', 'Simulate completed payment', 'cs_live_fixture', 'cs_test_fixture']) assert.equal(scripts.includes(fake), false, fake);
  assert.doesNotMatch(readFileSync(join(dist, 'subscribe', 'index.html'), 'utf8'), /Local fake checkout fixture/);
});

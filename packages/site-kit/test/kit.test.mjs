import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (...p) => readFileSync(join(root, ...p), 'utf8');

test('tokens: light is the default on :root and dark is declared twice identically', () => {
  const css = read('src', 'styles', 'tokens.css');
  assert.match(css, /:root \{\s*color-scheme: light;/);
  const attr = css.match(/:root\[data-theme='dark'\] \{([\s\S]*?)\n\}/)[1];
  const media = css.match(/:root:not\(\[data-theme='light'\]\) \{([\s\S]*?)\n  \}\n\}/)[1];
  const norm = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean).join('\n');
  assert.equal(norm(attr), norm(media), 'dark tokens drifted between the attribute and media-query blocks');
});

test('tokens: the @sneat/astro --color-* contract is fully mapped', () => {
  const css = read('src', 'styles', 'tokens.css');
  for (const name of ['bg', 'bg-2', 'bg-3', 'surface', 'soft', 'border', 'text', 'text-muted', 'text-faint', 'accent', 'accent-strong', 'accent-soft', 'accent-text', 'danger']) {
    assert.match(css, new RegExp(`--color-${name}:`), `missing --color-${name}`);
  }
});

test('features: every status is valid and every feature has a name in every kit locale', async () => {
  const { FEATURES, STATUSES } = await import('../src/features.ts');
  const { en, ru } = await import('../src/strings.ts');
  for (const [id, rec] of Object.entries(FEATURES)) {
    assert.ok(STATUSES.includes(rec.status), `${id}: bad status ${rec.status}`);
    assert.ok(en.features[id], `en missing name for ${id}`);
    assert.ok(ru.features[id], `ru missing name for ${id}`);
  }
});

test('provenance: every class has a glyph, strings and a colour token in both themes', async () => {
  const { PROVENANCE, PROVENANCE_GLYPH } = await import('../src/provenance.ts');
  const { en, ru } = await import('../src/strings.ts');
  const css = read('src', 'styles', 'tokens.css');
  for (const { id } of PROVENANCE) {
    assert.ok(PROVENANCE_GLYPH[id]);
    assert.ok(en.provenance[id] && ru.provenance[id]);
    assert.ok((css.match(new RegExp(`--dt-prov-${id}:`, 'g')) ?? []).length >= 3, `--dt-prov-${id} must be set for light and both dark blocks`);
  }
});

test('kitStrings falls back to English per key', async () => {
  const { kitStrings, en } = await import('../src/strings.ts');
  assert.equal(kitStrings('xx').status.available, en.status.available);
  assert.equal(kitStrings('ru').status.available, 'Доступно');
});

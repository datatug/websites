// Resize the original pricing paintings without changing their composition.
// Run from the repository root: node apps/io/scripts/optimise-pricing-paintings.mjs
import { createRequire } from 'node:module';
import { readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const appDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
function loadSharp() {
  try { return require('sharp'); } catch {}
  const store = join(appDir, '..', '..', 'node_modules', '.pnpm');
  const hit = readdirSync(store).filter((name) => name.startsWith('sharp@')).sort().pop();
  if (!hit) throw new Error('sharp not found: run pnpm install at the workspace root');
  return require(join(store, hit, 'node_modules', 'sharp'));
}
const sharp = loadSharp();

for (const name of ['pricing-shared-knowledge', 'pricing-active-users-harbor']) {
  const source = join(appDir, 'art', 'illustrations', `${name}.png`);
  for (const width of [480, 960]) {
    const image = sharp(source).resize({ width, withoutEnlargement: true });
    for (const [format, options] of [['avif', { quality: 52, effort: 6 }], ['webp', { quality: 78, effort: 6 }]]) {
      const output = join(appDir, 'public', 'illustrations', `${name}-${width}.${format}`);
      await image.clone()[format](options).toFile(output);
      console.log(`${name}-${width}.${format}: ${(statSync(output).size / 1024).toFixed(1)} KB`);
    }
  }
}

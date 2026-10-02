#!/usr/bin/env node
// Optimises the section artwork for delivery: every source PNG becomes AVIF and
// WebP at 800, 1280 and full width in public/img.
//
//   node scripts/make-images.mjs <dir-with-source-pngs> [name ...]
//
// The sources are the images generated from the prompts in ../image-prompts.md
// (they are large and are not checked in; the prompts are the reproducible
// source). Re-run after regenerating any image and commit the outputs.
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { basename, dirname, join } from 'node:path';

const src = process.argv[2];
if (!src) throw new Error('usage: make-images.mjs <dir-with-source-pngs> [name ...]');
const only = process.argv.slice(3);
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'img');
mkdirSync(out, { recursive: true });

const WIDTHS = [800, 1280, 1920];
for (const file of readdirSync(src).filter((f) => f.endsWith('.png'))) {
  const name = basename(file, '.png');
  if (only.length ? !only.includes(name) : name.startsWith('ref-')) continue;
  const meta = await sharp(join(src, file)).metadata();
  for (const w of WIDTHS) {
    const width = Math.min(w, meta.width);
    const img = sharp(join(src, file)).resize({ width });
    await img.clone().webp({ quality: w === 1920 ? 80 : 76, effort: 6 }).toFile(join(out, `${name}-${w}.webp`));
    await img.clone().avif({ quality: w === 1920 ? 58 : 54, effort: 6 }).toFile(join(out, `${name}-${w}.avif`));
  }
  console.log('wrote', name, `${meta.width}x${meta.height}`);
}

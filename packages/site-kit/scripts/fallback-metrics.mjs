#!/usr/bin/env node
/**
 * Derives the size-adjust / ascent / descent / line-gap overrides of the
 * "Manrope Fallback" faces in src/styles/fonts.css, so that the system font shown
 * while Manrope 800 loads occupies the same space (no layout shift when it swaps).
 * One face per script: the average advance is measured over the page's own
 * display text (the headlines in the dictionaries), in Manrope 800 and in
 * Arial Bold, the face the fallback resolves to on most systems.
 *
 *   node scripts/fallback-metrics.mjs <arial-bold.ttf> <en-text-file> <ru-text-file>
 *
 * Re-run it when the headline copy changes substantially or the font does; the
 * result is pasted into fonts.css (it is not a build step: it needs a system font).
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const fontkit = require('fontkit');

const [arial, enFile, ruFile] = process.argv.slice(2);
const manrope = (s) => fontkit.openSync(new URL(`../node_modules/@fontsource/manrope/files/manrope-${s}-800-normal.woff2`, import.meta.url).pathname);
const fa = fontkit.openSync(arial);

const avg = (font, text) => {
  let sum = 0, n = 0;
  for (const ch of text) {
    if (/\s/.test(ch)) continue;
    const g = font.glyphForCodePoint(ch.codePointAt(0));
    if (g && g.id !== 0) (sum += g.advanceWidth), n++;
  }
  return sum / n / font.unitsPerEm;
};
const report = (name, font, text) => {
  const sizeAdjust = avg(font, text) / avg(fa, text);
  const o = (v, f) => (v / f.unitsPerEm / sizeAdjust) * 100;
  console.log(`${name}: size-adjust ${(sizeAdjust * 100).toFixed(2)}%; ascent-override ${o(font.ascent, font).toFixed(2)}%; descent-override ${o(-font.descent, font).toFixed(2)}%; line-gap-override ${o(font.lineGap, font).toFixed(2)}%`);
};
report('latin   ', manrope('latin'), readFileSync(enFile, 'utf8'));
report('cyrillic', manrope('cyrillic'), (readFileSync(ruFile, 'utf8').match(/[Ѐ-ӿ]/g) ?? []).join(''));
console.log('(Arial Bold reference: unitsPerEm', fa.unitsPerEm, 'ascent', fa.ascent, 'descent', fa.descent, 'lineGap', fa.lineGap + ')');

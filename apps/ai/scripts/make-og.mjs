#!/usr/bin/env node
// Generates the social cards (public/og/<locale>.png): the painted hero, the
// headline and the real top five, in the site's own headline font (Manrope 800;
// the rest is the system font, as on the site).
//
// Every word comes from the dictionaries (`og` in src/i18n/locales/*.ts, plus the
// kit strings for the chart) and every number from the recorded demo run, so the
// card cannot drift from the page and a new locale gets its card by re-running
// this. Not part of the build: run `pnpm og` and commit the PNGs whenever the
// headline, the palette or the hero artwork changes.
import { chromium } from '@playwright/test';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { LOCALES } from '../locales.mjs';
import { kitStrings, countryName } from '@datatug/site-kit/strings';
import { byPerMillion, perMillion } from '@datatug/site-kit/demo';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public', 'og');
mkdirSync(out, { recursive: true });

const kit = createRequire(join(root, '..', '..', 'packages', 'site-kit', 'package.json'));
const manropeDir = dirname(kit.resolve('@fontsource/manrope/package.json'));
const fontCss = (file) => pathToFileURL(join(manropeDir, file)).href;
const dataUri = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const art = dataUri(join(root, 'public', 'img', 'p-hero-dawn-1920.webp'), 'image/webp');
const mark = dataUri(join(root, '..', '..', 'packages', 'site-kit', 'src', 'assets', 'datatug-mark.webp'), 'image/webp');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const top = byPerMillion().slice(0, 5);
const max = perMillion(top[0]);

const html = async (locale) => {
  const og = (await import(`../src/i18n/locales/${locale}.ts`))[locale].og;
  const k = kitStrings(locale);
  const nf = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8">
<link rel="stylesheet" href="${fontCss('latin-800.css')}"><link rel="stylesheet" href="${fontCss('cyrillic-800.css')}">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #fff; color: #102047; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; position: relative; }
  .art { position: absolute; right: -40px; top: -20px; width: 1010px; height: 568px; background: url(${art}) center / cover; -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 40%), linear-gradient(180deg, #000 80%, transparent 100%); -webkit-mask-composite: source-in; mask-image: linear-gradient(90deg, transparent 0%, #000 40%), linear-gradient(180deg, #000 80%, transparent 100%); mask-composite: intersect; }
  .brand { position: absolute; left: 64px; top: 52px; display: flex; align-items: center; gap: 14px; font: 800 32px/1 'Manrope'; letter-spacing: -0.04em; }
  .brand img { height: 46px; }
  .brand b { color: #0865e9; }
  .col { position: absolute; left: 64px; top: 138px; bottom: 36px; width: 690px; display: flex; flex-direction: column; }
  h1 { font: 800 64px/1.06 'Manrope'; letter-spacing: -0.06em; white-space: nowrap; }
  h1 span { display: block; background: linear-gradient(96deg, #0865e9, #1a9dff 55%, #19c4ee); -webkit-background-clip: text; color: transparent; padding-bottom: 6px; }
  p.sub { margin-top: 18px; width: 640px; font-size: 22px; line-height: 1.35; color: #47597c; }
  .card { margin-top: auto; width: 470px; padding: 18px 24px 16px; border-radius: 20px; background: linear-gradient(150deg, #0b2f86, #06164a); color: #fff; box-shadow: 0 30px 60px -30px rgba(8, 60, 190, 0.8); }
  .card h2 { font: 800 19px/1.2 'Manrope'; letter-spacing: -0.02em; margin-bottom: 10px; }
  .row { display: grid; grid-template-columns: 150px 1fr 44px; align-items: center; gap: 12px; font-size: 16px; margin-top: 5px; }
  .row i { display: block; height: 12px; border-radius: 4px; background: linear-gradient(90deg, #4d93ff, #4fdcff); }
  .row b { text-align: right; font-weight: 700; }
</style></head><body>
  <div class="art"></div>
  <div class="brand"><img src="${mark}" alt=""><span>DataTug<b>.ai</b></span></div>
  <div class="col">
  <h1>${esc(og.lines[0])}<span>${esc(og.lines[1])}</span></h1>
  <p class="sub">${esc(og.sub)}</p>
  <div class="card"><h2>${esc(k.ask.answer.title)}</h2>
    ${top.map((r) => `<div class="row"><span>${esc(countryName(locale, r))}</span><i style="width:${(perMillion(r) / max) * 100}%"></i><b>${nf.format(perMillion(r))}</b></div>`).join('')}
  </div>
  </div>
</body></html>`;
};

const tmp = mkdtempSync(join(tmpdir(), 'datatug-og-'));
const browser = await chromium.launch();
// `pnpm og` renders every locale; `pnpm og en ru` only the ones named (the committed cards are en and ru).
const only = process.argv.slice(2);
for (const locale of only.length ? LOCALES.filter((l) => only.includes(l)) : LOCALES) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  // A real file, so the page may load the font files next to their stylesheets.
  const file = join(tmp, `${locale}.html`);
  writeFileSync(file, await html(locale));
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // Long headlines (Russian) shrink to fit their column instead of wrapping.
  await page.evaluate(() => {
    const h = document.querySelector('h1');
    for (let size = 64; size > 40 && h.scrollWidth > h.clientWidth; size -= 1) h.style.fontSize = `${size}px`;
  });
  await page.screenshot({ path: join(out, `${locale}.png`), type: 'png' });
  await page.close();
  console.log('wrote', join(out, `${locale}.png`));
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });

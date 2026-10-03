// Visual QA helper: full-page screenshots of a running site, both locales, four widths, both themes.
// Point it at the BUILT site (`pnpm serve:edge`), not the dev server, so what you look at is what ships.
//   node scripts/screenshots.mjs <outDir> [--url http://localhost:4331] [--paths /,/ru/] [--widths 390,768,1280,1600] [--themes light,dark] [--slice 1100]
// Exits non-zero if a page shows an error overlay, logs a console error or scrolls sideways,
// so a broken render can never be mistaken for a design.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { LOCALES, DEFAULT_LOCALE } from '../locales.mjs';

const args = process.argv.slice(2);
const out = args[0];
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const base = opt('url', 'http://localhost:4331');
const paths = opt('paths', '/,/ru/').split(',');
const widths = opt('widths', '390,768,1280,1600').split(',').map(Number);
const themes = opt('themes', 'light,dark').split(',');
const slice = Number(opt('slice', '0'));
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
for (const path of paths) {
  for (const width of widths) {
    for (const theme of themes) {
      const ctx = await browser.newContext({ viewport: { width, height: width < 700 ? 844 : 900 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
      await page.goto(base + path, { waitUntil: 'networkidle' });
      // scroll through so lazy islands mount and fonts settle
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += 700) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await page.waitForTimeout(60);
      }
      // below-the-fold illustrations are lazy: make sure they are in the picture
      await page.evaluate(async () => { const imgs = [...document.images]; imgs.forEach((i) => (i.loading = 'eager')); await Promise.all(imgs.map((i) => i.decode().catch(() => {}))); });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForSelector('[data-grid-ready="true"]', { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(600);
      // en, ru, en-skills, ru-skills: the locale first, then the page
      const segs = path.split('/').filter(Boolean);
      const name = `${[LOCALES.includes(segs[0]) ? '' : DEFAULT_LOCALE, ...segs].filter(Boolean).join('-')}-${width}-${theme}`;
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      const overlay = await page.evaluate(() => !!document.querySelector('vite-error-overlay') || /An error occurred|Could not import|Internal server error/.test(document.title + (document.body?.innerText ?? '').slice(0, 400)));
      console.log(name, 'height', total, 'overflowX', overflow);
      if (overlay || errors.length || overflow > 0) {
        console.error('FAIL', name, overlay ? 'error overlay' : '', overflow > 0 ? `horizontal overflow ${overflow}px` : '', errors.join(' | '));
        process.exitCode = 1;
        await ctx.close();
        continue;
      }
      if (slice > 0) {
        for (let i = 0, y = 0; y < total; i++, y += slice) {
          await page.screenshot({ path: `${out}/${name}-${String(i).padStart(2, '0')}.png`, fullPage: true, clip: { x: 0, y, width, height: Math.min(slice, total - y) } });
        }
      } else {
        await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
      }
      await ctx.close();
    }
  }
}
await browser.close();

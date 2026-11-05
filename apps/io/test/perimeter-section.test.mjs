/**
 * The Perimeter section on datatug.io's home pages (founder 2026-11-04: "Perimeter is a key and killer feature of DataTug. It should be on
 * homepages of all DataTug websites (.app, .ai, .io) as a dedicated section"): the kit's PerimeterSection, right after the three ways in,
 * in every locale; the film by id behind a plain link (nothing from YouTube before a click); in development; the poster served here.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { LOCALES } from '../src/i18n/locale.ts';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const FILM = 'N_fNJ_aqU5k';
const AGENTS = 'zzQGBU-f_54';
const home = (l) => readFileSync(join(dist, l === 'en' ? '' : l, 'index.html'), 'utf8');

test('the Perimeter section: after the three ways in on every home page, the two films behind plain links, two up, in development, English marked', opts, () => {
  assert.ok(existsSync(join(dist, 'illustrations', 'perimeter-vision-poster-1280-r5.webp')), 'the poster is served');
  assert.ok(existsSync(join(dist, 'illustrations', 'perimeter-ai-agents-poster-1280.webp')), 'the AI-agents poster is served');
  assert.ok(!existsSync(join(dist, 'illustrations', 'perimeter-vision-poster-1280.webp')), 'the old poster is gone');
  for (const l of LOCALES) {
    const html = home(l);
    const ids = [...html.matchAll(/<section[^>]* id="([a-z-]+)"/g)].map((m) => m[1]);
    assert.equal(ids[ids.indexOf('interfaces') + 1], 'perimeter', `${l}: right after the three ways in`);
    const section = html.match(/<section id="perimeter"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, `${l}: the section`);
    assert.match(section, /data-perimeter="io"/, l);
    assert.match(section, new RegExp(`<a class="video-thumb[^"]*" href="https://youtu\\.be/${FILM}"[^>]*data-youtube-id="${FILM}"`), `${l}: the film`);
    assert.match(section, /src="\/illustrations\/perimeter-vision-poster-1280-r5\.webp"/, `${l}: the poster`);
    assert.match(section, new RegExp(`<a class="video-thumb[^"]*" href="https://youtu\\.be/${AGENTS}"[^>]*data-youtube-id="${AGENTS}"`), `${l}: the AI-agents film`);
    assert.match(section, /src="\/illustrations\/perimeter-ai-agents-poster-1280\.webp"/, `${l}: the AI-agents poster`);
    assert.match(section, /data-status="in-development"[^>]*data-feature="perimeter"/, `${l}: in development, from the kit's registry`);
    assert.doesNotMatch(section, /In development|В разработке/, `${l}: the chip never says "In development" (founder 2026-11-05)`);
    assert.match(section, /href="https:\/\/datatug\.app\/en\/videos\/"/, `${l}: the videos page`);
    assert.doesNotMatch(html, /<iframe[^>]*youtube|<script[^>]*youtube|<img[^>]*(youtube|ytimg)/, `${l}: nothing from YouTube before a click`);
    assert.equal(/hreflang="en"/.test(section), l !== 'en', `${l}: the English mark on the videos link`);
  }
});

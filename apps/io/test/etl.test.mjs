// The ETL landing of this site (founder 2026-12-03): built in English and Russian only, honest about what is in development, cross-linked
// to the other sites' ETL pages and to OpenFlange's. Reads the build output (dist/); `pnpm build` first.
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { ETL_LOCALES, ETL_PLACES, ETL_SOURCES, OPENFLANGE, etlCopyLinks, etlPath, etlPlaceHref, etlRich, etlShared, etlUrl } from '@datatug/site-kit/etl';
import { FEATURES } from '@datatug/site-kit/features';
import { etlPageCopy } from '../src/i18n/etl-page.ts';
import { LOCALES as ALL_LOCALES } from '../src/i18n/locale.ts';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const SITE = 'io';
/** The built file of the landing in a language. */
const FILE = (l) => `${l}/etl/index.html`;
const OTHER_LOCALES = ALL_LOCALES.filter((l) => !ETL_LOCALES.includes(l));

const read = (p) => readFileSync(join(dist, p), 'utf8');
const pages = built ? Object.fromEntries(ETL_LOCALES.map((l) => [l, read(FILE(l))])) : {};
const status = (html, feature) => html.match(new RegExp(`data-status="([a-z-]+)" data-feature="${feature}"`))?.[1];
const body = (html) => html.match(/<div class="dt-etl"[\s\S]*?<section class="dt-etl__section dt-etl__closing"[\s\S]*?<\/section>\s*<\/div>/)?.[0] ?? '';
const visible = (html) => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ');

test('the ETL landing: English and Russian only, each with its own canonical address and a two-language hreflang cluster', opts, () => {
  for (const [l, html] of Object.entries(pages)) {
    assert.match(html, new RegExp(`<html lang="${l}"`), l);
    assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]), [etlUrl(SITE, l)], l);
    const cluster = [...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => `${m[1]} ${m[2]}`).sort();
    assert.deepEqual(cluster, [`en ${etlUrl(SITE, 'en')}`, `ru ${etlUrl(SITE, 'ru')}`, `x-default ${etlUrl(SITE, 'en')}`], l);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${l}: one h1`);
    assert.ok(html.includes(etlPageCopy[l].title) && html.includes(etlPageCopy[l].accent), `${l}: the headline`);
    for (const section of etlPageCopy[l].sections) assert.match(html, new RegExp(`<section[^>]*id="${section.id}"`), `${l}: section ${section.id}`);
  }
  for (const l of OTHER_LOCALES) assert.ok(!existsSync(join(dist, FILE(l))), `${l}: no ETL page is built in a language it was not written in`);
});

test('the ETL landing never offers a version that does not exist: the language switcher lists English and Russian', opts, () => {
  for (const [l, html] of Object.entries(pages)) {
    const other = l === 'en' ? 'ru' : 'en';
    assert.ok(html.includes(`href="${etlPath(SITE, other)}"`), `${l}: the switcher opens the page in ${other}`);
    for (const code of OTHER_LOCALES) assert.ok(!new RegExp(`href="/${code}/(?:etl/)?"`).test(html), `${l}: no link to /${code}/`);
  }
});

test('the ETL landing is honest about where it stands: every status is the registry\'s, the diagram is marked as a sketch, and nothing is pictured as a product', opts, () => {
  assert.equal(FEATURES['etl-pipelines'].status, 'available', 'released in DataTug CLI v0.162.0');
  assert.equal(FEATURES['pipeline-designer'].status, 'in-development');
  for (const [l, html] of Object.entries(pages)) {
    const b = body(html);
    assert.ok(b, `${l}: the landing's body`);
    assert.equal(status(b, 'etl-pipelines'), 'available', `${l}: the runner`);
    assert.equal(status(b, 'pipeline-designer'), 'in-development', `${l}: the designer`);
    for (const chip of b.match(/<span class="dt-status dt-status--[^>]*>/g) ?? []) assert.match(chip, /data-feature="[a-z-]+"/, `${l}: a status written by hand: ${chip}`);
    assert.ok(b.includes(`<span class="dt-etl__sketch">${etlShared(l).sketch}</span>`), `${l}: the design-sketch mark`);
    assert.equal((b.match(/<svg[^>]*role="img"[^>]*aria-labelledby=/g) ?? []).length, 2, `${l}: the wide and the narrow drawing, each named and described`);
    assert.ok(!/<img\b/.test(b) && !/<script\b/.test(b), `${l}: no image and no script`);
  }
});

test('the ETL landing links the other five pages of the ecosystem and marks its own card', opts, () => {
  for (const [l, html] of Object.entries(pages)) {
    for (const place of ETL_PLACES) {
      if (place === SITE) assert.match(html, new RegExp(`<div class="dt-etl__place dt-etl__place--here" aria-current="page" data-etl-place="${place}">`), `${l}: own card`);
      else assert.ok(html.includes(`<a class="dt-etl__place" href="${etlPlaceHref(place, l)}" data-etl-place="${place}">`), `${l}: ${place}`);
    }
  }
});

test('the Russian ETL landing is Russian: every prose string of its copy has Cyrillic, and none of the English copy is on it', opts, () => {
  const prose = (copy) => {
    const out = [];
    const walk = (v, key) => {
      if (typeof v === 'string') { if (!['code', 'codeLabel', 'href', 'feature', 'kind', 'id', 'phase'].includes(key)) out.push(v); }
      else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
      else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k);
    };
    walk(copy);
    return out;
  };
  for (const s of prose(etlPageCopy.ru)) assert.match(s, /[А-Яа-яЁё]/, s);
  const text = visible(pages.ru);
  for (const s of prose(etlPageCopy.en)) {
    const plain = etlRich(s).map((p) => p.text).join('');
    if (plain.length > 20) assert.ok(!text.includes(plain), `English on the Russian page: ${plain}`);
  }
});

test('datatug.io\'s angle: the pipeline commands are shown as released in v0.162.0, with the flags they need, and the footer links the landing', opts, () => {
  for (const [l, html] of Object.entries(pages)) {
    const b = body(html);
    // the commands sit in the section whose heading carries the registry's chip; they were run as printed with DataTug CLI v0.162.0
    const files = b.match(/<section[^>]*id="etl-files"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.equal(status(files, 'etl-pipelines'), 'available', `${l}: the files-and-commands section carries the runner's status`);
    assert.ok(files.includes('datatug pipeline run customer-revenue --project .'), `${l}: the command as v0.162.0 runs it (singular; --project is required)`);
    // the commands run as printed only without access policies and without personal-data columns (review of #271): the page says so
    assert.match(b, l === 'ru' ? /без политик доступа[\s\S]*--as agent --role agent/ : /no access policies[\s\S]*--as agent --role agent/, `${l}: the precondition and the demo's --as/--role`);
    assert.match(b, /openflange-go v0\.0\.1/, `${l}: DataTug v0.162.0 embeds the v0.0.1 engine`);
    assert.ok(!b.includes('datatug pipelines '), `${l}: no plural alias`);
    assert.ok(!b.replace(files, '').includes('datatug pipeline validate'), `${l}: the commands are shown once, in their section`);
    assert.ok(!/environment: dev/.test(files), `${l}: the pipeline shown is the one that was run`);
    assert.ok(html.includes(`href="${ETL_SOURCES.cliRelease}"`) && html.includes(`href="${ETL_SOURCES.cliPr}"`), `${l}: the release and its pull request`);
    // the open tool: its pre-release, an example that passes on a plain machine, and never the whole ./examples
    assert.ok(html.includes(`href="${OPENFLANGE.goRelease}"`) && b.includes('openflange test ./openflange-go/examples/email') && !/openflange test \.\/examples\b/.test(b), `${l}: the tool and its example`);
    assert.doesNotMatch(b, /no release|выпусков пока нет|openflange 0\.1\.0/i, `${l}: the tool has a release, v0.0.2`);
    assert.ok(html.includes(`href="/${l}/install/"`) && html.includes(`href="/${l}/apps/cli/backup-migrate/"`), `${l}: what works today is linked`);
    for (const href of etlCopyLinks(etlPageCopy[l])) {
      if (href.startsWith('/')) assert.ok(existsSync(join(dist, href, 'index.html')), `${l}: ${href} is a built page`);
      else assert.match(href, /^(https:\/\/|#)/, `${l}: ${href}`);
    }
    assert.ok(read(`${l}/install/index.html`).includes(`<a href="/${l}/etl/">ETL</a>`), `${l}: the footer links the landing`);
    const header = read(`${l}/install/index.html`).match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
    assert.equal((header.match(new RegExp(`<a href="/${l}/etl/"[^>]*>ETL</a>`, 'g')) ?? []).length, 2, `${l}: the header's navigation and its mobile menu link the landing`);
    assert.match(read(`${l}/etl/index.html`).match(/<nav class="nav"[\s\S]*?<\/nav>/)?.[0] ?? '', new RegExp(`<a href="/${l}/etl/" class="active">ETL</a>`), `${l}: on the landing its item is the active one`);
  }
  assert.ok(!read('de/install/index.html').includes('/etl/'), 'a language without the landing has no header or footer link to it');
});

/**
 * The CLI command pages (/apps/cli/compare/, /apps/cli/backup-migrate/) and the "Powerful commands" section:
 * they exist in both languages, print only commands and output that sit in src/data/cli-examples.ts (which holds
 * real captured runs), link to pages that exist, and make no claim the runs did not support.
 * Reads dist/: `pnpm build` first (skipped locally when absent, a failure in CI).
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { CHECKED_WITH, SNIPPETS, code, shownOutput } from '@datatug/site-kit/cli-examples';
import { SEQUENCES } from '@datatug/site-kit/cli-snippets';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const page = (...p) => readFileSync(join(dist, ...p, 'index.html'), 'utf8');
const decode = (s) => s.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const text = (html) => decode(html);

for (const l of ['en', 'ru']) {
  test(`${l}: the compare page prints its recorded commands and output, verbatim and in order`, opts, () => {
    const t = text(page(l, 'apps', 'cli', 'compare'));
    let at = 0;
    for (const id of SEQUENCES.compare) {
      for (const block of [code(id), ...(id === 'compare-setup' ? [] : [shownOutput(id)])]) {
        const i = t.indexOf(block, at);
        assert.ok(i >= 0, `${l}: ${id}: block starting "${block.slice(0, 40)}" is missing or out of order`);
        at = i + block.length;
      }
    }
    assert.ok(t.includes(CHECKED_WITH.version) && t.includes(CHECKED_WITH.date));
  });

  test(`${l}: the backup page prints its recorded commands and output, verbatim and in the recorded order (every file a step needs is made by an earlier one)`, opts, () => {
    const t = text(page(l, 'apps', 'cli', 'backup-migrate'));
    let at = 0;
    for (const id of SEQUENCES.backup) {
      for (const block of [code(id), ...(id === 'copy-setup' ? [] : [shownOutput(id)])]) {
        const i = t.indexOf(block, at);
        assert.ok(i >= 0, `${l}: ${id}: block starting "${block.slice(0, 40)}" is missing or out of order`);
        at = i + block.length;
      }
    }
    // the refusal comes after the successful first copy, and names the table the command named
    assert.ok(t.indexOf('copied 6 rows') < t.indexOf('target table "Categories" already contains 3 row(s)'));
    assert.doesNotMatch(t, /target table "Shippers"/);
  });

  test(`${l}: the CLI page promotes both commands and links to their pages; no invented commands remain`, opts, () => {
    const html = page(l, 'apps', 'cli');
    assert.match(html, /id="powerful-commands"/);
    assert.ok(html.includes(`href="/${l}/apps/cli/compare/"`));
    assert.ok(html.includes(`href="/${l}/apps/cli/backup-migrate/"`));
    assert.ok(html.includes(`href="/${l}/ai/skills/"`));
    assert.doesNotMatch(text(html), /--sql|datatug diff|datatug schema|cannot drift/, 'the page must not show commands the CLI does not have');
    // datatug snapshot is still planned, and says so
    assert.match(html, /planned-badge/);
  });

  test(`${l}: the command pages link back, to the reference and to the install page, and every internal link resolves`, opts, () => {
    for (const slug of ['compare', 'backup-migrate']) {
      const html = page(l, 'apps', 'cli', slug);
      assert.ok(html.includes(`href="/${l}/apps/cli/"`), 'back link');
      assert.ok(html.includes(`href="/${l}/docs/reference/cli/#datatug-${slug === 'compare' ? 'compare' : 'db'}"`), 'reference link');
      for (const [, href] of html.matchAll(/href="(\/[^"#]*)(?:#[^"]*)?"/g)) {
        if (/\.(css|svg|png|ico|js|xml|txt)$/.test(href) || href.startsWith('/_astro') || href.startsWith('/pagefind')) continue;
        const p = href.split('?')[0];
        assert.ok(existsSync(join(dist, p, 'index.html')) || existsSync(join(dist, p)), `${slug}: ${href} does not resolve in dist/`);
      }
    }
  });

  test(`${l}: the reference documents both commands under the anchors the pages link to`, opts, () => {
    const html = page(l, 'docs', 'reference', 'cli');
    assert.match(html, /id="datatug-compare"/);
    assert.match(html, /id="datatug-db"/);
  });
}

test('the Russian pages are Russian prose', opts, () => {
  for (const slug of ['compare', 'backup-migrate']) {
    const t = text(page('ru', 'apps', 'cli', slug));
    assert.match(t, /Какую задачу|Какие задачи/);
    assert.match(t, /[А-Яа-я]{20,}/);
  }
});

test('the examples carry no secrets and no hosted or private database: only the public sample and a local file URL', () => {
  const all = Object.values(SNIPPETS).join('\n');
  assert.doesNotMatch(all, /postgres:\/\/|neon\.tech|password|token|secret/i);
});

test('the sitemap and llms.txt list the two pages', () => {
  const sm = readFileSync(join(root, 'public', 'sitemap.xml'), 'utf8');
  const llms = readFileSync(join(root, 'public', 'llms.txt'), 'utf8');
  for (const slug of ['compare', 'backup-migrate']) {
    for (const l of ['en', 'ru']) assert.ok(sm.includes(`https://datatug.io/${l}/apps/cli/${slug}/`), `${l} ${slug}`);
    assert.ok(llms.includes(`https://datatug.io/en/apps/cli/${slug}/`));
  }
});

test('the back-up claim is qualified wherever it is made: tables without date columns, today', opts, () => {
  for (const [l, re] of [['en', /without date columns/], ['ru', /без столбцов с датами/]]) {
    assert.match(text(page(l, 'apps', 'cli')), re, `${l}: CLI page card`);
    assert.match(text(page(l, 'apps', 'cli', 'backup-migrate')), re, `${l}: backup page`);
    assert.match(page(l, 'apps', 'cli', 'backup-migrate').match(/<h1>[\s\S]*?<\/h1>/)[0], re, `${l}: backup page h1`);
  }
});

test('the compare page states the date rule correctly: Northwind plain dates work, Chinook date-times are refused', opts, () => {
  assert.doesNotMatch(text(page('en', 'apps', 'cli', 'compare')), /Northwind has no such columns/);
  assert.match(text(page('en', 'apps', 'cli', 'compare')), /1962-02-18 00:00:00/);
  assert.match(text(page('en', 'apps', 'cli', 'compare')), /incompatible DALgo types/);
});

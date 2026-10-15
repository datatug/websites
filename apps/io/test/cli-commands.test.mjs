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
import * as ex from '@datatug/site-kit/cli-examples';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const page = (...p) => readFileSync(join(dist, ...p, 'index.html'), 'utf8');
const decode = (s) => s.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const text = (html) => decode(html);

for (const l of ['en', 'ru']) {
  test(`${l}: the compare page prints the captured commands and output, verbatim`, opts, () => {
    const t = text(page(l, 'apps', 'cli', 'compare'));
    for (const block of [ex.COMPARE_SETUP, ex.COMPARE_RUN, ex.COMPARE_OUTPUT, ex.COMPARE_JSON_RUN, ex.COMPARE_JSON_OUTPUT]) assert.ok(t.includes(block), `${l}: missing block starting ${block.slice(0, 40)}`);
    assert.ok(t.includes(ex.CHECKED_WITH.version) && t.includes(ex.CHECKED_WITH.date));
  });

  test(`${l}: the backup page prints the captured commands and output, verbatim`, opts, () => {
    const t = text(page(l, 'apps', 'cli', 'backup-migrate'));
    for (const block of [ex.COPY_SETUP, ex.COPY_BACKUP, ex.COPY_BACKUP_OUTPUT, ex.COPY_VERIFY, ex.COPY_VERIFY_OUTPUT, ex.EXPORT_RUN, ex.EXPORT_OUTPUT, ex.RESTORE_RUN, ex.RESTORE_OUTPUT, ex.COPY_PARTIAL, ex.COPY_REFUSAL_OUTPUT]) assert.ok(t.includes(block), `${l}: missing block starting ${block.slice(0, 40)}`);
  });

  test(`${l}: the CLI page promotes both commands and links to their pages; no invented commands remain`, opts, () => {
    const html = page(l, 'apps', 'cli');
    assert.match(html, /id="powerful-commands"/);
    assert.ok(html.includes(`href="/${l}/apps/cli/compare/"`));
    assert.ok(html.includes(`href="/${l}/apps/cli/backup-migrate/"`));
    assert.ok(html.includes(`href="/${l}/ai/skills/"`));
    assert.doesNotMatch(text(html), /--sql|datatug diff|datatug schema/, 'the page must not show commands the CLI does not have');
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
  const all = Object.values(ex).filter((v) => typeof v === 'string').join('\n');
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

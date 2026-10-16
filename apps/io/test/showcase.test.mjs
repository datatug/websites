import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { SHOWCASE_BOARD_PATH, showcaseBoardUrl } from '../src/lib/showcase.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');

test('full and tutorial use the same saved board and only tutorial adds a mode', () => {
  const full = showcaseBoardUrl('https://datatug.app');
  const tutorial = showcaseBoardUrl('https://datatug.app', 'tutorial');
  assert.equal(full, `https://datatug.app${SHOWCASE_BOARD_PATH}`);
  assert.equal(tutorial, `${full}?mode=tutorial`);
  assert.equal(new URL(tutorial).pathname, new URL(full).pathname);
  assert.throws(() => showcaseBoardUrl('https://datatug.app', 'unknown'), /Unknown showcase mode/);
});

for (const locale of ['en', 'ru']) {
  const pagePath = join(dist, locale, 'showcase', 'index.html');
  test(`${locale} showcase exposes the browser-session terms and gates app links with the launch switch`, { skip: !existsSync(pagePath) && 'build first' }, () => {
    const html = readFileSync(pagePath, 'utf8');
    assert.match(html, /showcase-choice__card/);
    assert.match(html, /role="group" aria-label="[^"]+"/);
    assert.match(html, /showcase-session/);
    const live = html.includes('data-showcase-live="true"');
    const boardLinks = html.match(/<a class="showcase-button/g) ?? [];
    assert.equal(boardLinks.length, live ? 2 : 0);
    if (live) {
      assert.match(html, /mode=tutorial/);
      assert.match(html, /\/board\/showcase/);
    } else {
      assert.doesNotMatch(html, /href="https:\/\/datatug\.app\/project\/.*\/board\/showcase/);
    }
  });
}

test('Russian illustration labels are localized alongside the surrounding story', { skip: !existsSync(join(dist, 'ru', 'showcase', 'index.html')) && 'build first' }, () => {
  const html = readFileSync(join(dist, 'ru', 'showcase', 'index.html'), 'utf8');
  assert.match(html, /<small>Заказы<\/small><strong>830<\/strong>/);
  assert.match(html, /<small>Набор данных<\/small><strong>Заказы<\/strong>/);
  assert.match(html, /Northwind \/ Заказы/);
});

for (const locale of ['en', 'ru']) {
  const pagePath = join(dist, locale === 'en' ? '' : 'ru', 'index.html');
  test(`${locale} home links to the showcase page`, { skip: !existsSync(pagePath) && 'build first' }, () => {
    const html = readFileSync(pagePath, 'utf8');
    assert.match(html, new RegExp(`href="/${locale}/showcase/"`));
  });
}

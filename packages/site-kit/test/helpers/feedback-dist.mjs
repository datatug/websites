import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';
import { FEEDBACK } from '../../src/feedback/sites.mjs';

/** Shared output contract; callers select their real pages and deliberate non-widget routes. */
export function feedbackBuildTests({ dist: distUrl, expectedPages, excludedPages = [] }) {
  const dist = fileURLToPath(distUrl);
  const built = existsSync(join(dist, 'index.html'));
  if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
  const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
  const read = (file) => readFileSync(join(dist, file), 'utf8');
  const files = (dir = dist) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory()
    ? files(join(dir, e.name)) : [relative(dist, join(dir, e.name)).split('\\').join('/')]);
  const pages = () => files().filter((file) => file.endsWith('.html') && !file.startsWith('pagefind/'));

  test('every public page has one deferred feedback widget with explicit routing, locale and appearance', opts, () => {
    for (const file of expectedPages) assert.ok(pages().includes(file), `${file} is covered`);
    for (const file of pages()) {
      const html = read(file);
      if (excludedPages.includes(file)) {
        assert.doesNotMatch(html, /improveit\.now\/widget\.js|data-feedback-launcher/, `${file}: intentionally outside the feedback shell`);
        continue;
      }
      const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="https:\/\/improveit\.now\/widget\.js"[^>]*><\/script>/g)];
      assert.equal(scripts.length, 1, `${file}: exactly one widget`);
      const script = scripts[0][0];
      const russian = /<html\b[^>]*lang="ru"/.test(html);
      for (const [name, value] of Object.entries({
        space: FEEDBACK.space, app: FEEDBACK.app, screen: 'landing',
        lang: russian ? 'ru' : 'en', position: 'right', launcher: 'hidden',
      })) assert.ok(script.includes(`data-${name}="${value}"`), `${file}: ${name}`);
      assert.match(script, /\sdefer(?:\s|>)/, file);
      assert.doesNotMatch(script, /data-color=/, `${file}: launcher follows host theme`);
      assert.match(script, /data-label="[^"]+"/, file);
      assert.doesNotMatch(script, /data-(?:url|path|query|user|email|diagnostics|context)=/, file);
      assert.match(html, /<button\b[^>]*data-feedback-launcher[^>]*aria-haspopup="dialog"[^>]*hidden/, file);
      assert.match(html, /data-feedback-page-end aria-hidden="true" hidden/, `${file}: page-end reserve`);
      assert.doesNotMatch(html, /<iframe\b[^>]*improveit\.now/, `${file}: form loads on demand`);
    }
  });

  test('supported Russian form and English fallback keep localized launcher labels', opts, () => {
    assert.match(read('ru/index.html'), /data-label="Предложить улучшение"/);
    assert.match(read('de/index.html'), /data-lang="en" data-label="Verbesserung vorschlagen"/);
    assert.match(read('ja/index.html'), /data-lang="en" data-label="改善を提案"/);
  });
}

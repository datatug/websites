import assert from 'node:assert/strict';
import test from 'node:test';
import {existsSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {LOCALES} from '../src/i18n/locale.ts';
import {techStackCopy} from '@datatug/site-kit/tech-stack-copy';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const built = existsSync(join(dist, 'en/about/tech-stack/index.html'));

test('every supported language has a rendered tech stack page and self canonical', {skip: !built}, () => {
  assert.deepEqual(Object.keys(techStackCopy).sort(), [...LOCALES].sort());
  const sitemap = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
  for (const locale of LOCALES) {
    const path = `${locale}/about/tech-stack/index.html`;
    const html = readFileSync(join(dist, path), 'utf8');
    const url = `https://datatug.io/${locale}/about/tech-stack/`;
    assert.match(html, /"@type":"AboutPage"/, path);
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`), path);
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), path);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, path);
    assert.ok(html.includes(`href="/${locale}/about/tech-stack/"`), `${path}: footer link`);
  }
});

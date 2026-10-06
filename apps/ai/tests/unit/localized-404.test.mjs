import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkLocalized404 } from '../../scripts/check-localized-404.mjs';

const missingPage = '<!doctype html><html lang="ru"><body>Такой страницы здесь нет.</body></html>';
const securityHeaders = { 'x-content-type-options': 'nosniff', 'content-security-policy': "frame-ancestors 'none'", 'strict-transport-security': 'max-age=31536000', 'x-robots-tag': 'noindex' };
const response = (status, body, headers = securityHeaders) => ({ status, text: async () => body, headers: new Headers(headers) });

test('localized 404 checks the requested path, status, locale, and response body', async () => {
  let requested;
  await checkLocalized404(async (url) => {
    requested = url.href;
    return response(404, missingPage);
  }, 'https://datatug.ai');
  assert.equal(requested, 'https://datatug.ai/ru/definitely-not-a-page/');
});

test('localized 404 rejects a successful fallback or incorrect status', async () => {
  for (const status of [200, 500]) {
    await assert.rejects(checkLocalized404(async () => response(status, missingPage), 'https://datatug.ai'), /want 404/);
  }
});

test('localized 404 rejects a generic English page and missing Russian text', async () => {
  await assert.rejects(checkLocalized404(async () => response(404, missingPage.replace('lang="ru"', 'lang="en"')), 'https://datatug.ai'), /lang="ru"/);
  await assert.rejects(checkLocalized404(async () => response(404, missingPage.replace('lang="ru"', 'data-lang="ru"')), 'https://datatug.ai'), /lang="ru"/);
  await assert.rejects(checkLocalized404(async () => response(404, missingPage.replace('Такой страницы здесь нет.', 'Not found.')), 'https://datatug.ai'), /localized 404 text/);
});

test('localized 404 rejects missing security headers and wrong indexing policy', async () => {
  const missingCsp = { ...securityHeaders, 'content-security-policy': '' };
  await assert.rejects(checkLocalized404(async () => response(404, missingPage, missingCsp), 'https://datatug.ai'), /frame policy/);
  const indexableHeaders = { ...securityHeaders };
  delete indexableHeaders['x-robots-tag'];
  await checkLocalized404(async () => response(404, missingPage, indexableHeaders), 'https://datatug.ai', { indexable: true });
  await assert.rejects(checkLocalized404(async () => response(404, missingPage), 'https://datatug.ai', { indexable: true }), /indexing policy/);
});

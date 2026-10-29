import assert from 'node:assert/strict';
import test from 'node:test';
import { isLocalizedMarketingPath, localeFromPath, localeHref, localePath, localizedHome } from '../src/i18n/locale.ts';

test('localized routes select the correct locale and equivalent page', () => {
  assert.equal(localeFromPath('/'), 'en');
  assert.equal(localeFromPath('/en/install/'), 'en');
  assert.equal(localeFromPath('/ru/'), 'ru');
  assert.equal(localeFromPath('/ru/docs/quickstart/'), 'ru');
  assert.equal(localePath('/', 'ru'), '/ru/');
  assert.equal(localePath('/ru/', 'en'), '/');
  assert.equal(localePath('/en/install/', 'ru'), '/ru/install/');
  assert.equal(localePath('/ru/install/', 'en'), '/en/install/');
  assert.equal(localePath('/install/', 'ru'), '/ru/install/');
  assert.equal(localePath('/apps/cli/', 'ru'), '/ru/apps/cli/');
  assert.equal(localePath('/ai/', 'ru'), '/ru/ai/');
  assert.equal(localePath('/en/ai/', 'ru'), '/ru/ai/');
  assert.equal(localePath('/ru/ai/', 'en'), '/en/ai/');
  assert.equal(localePath('/en/docs/quickstart/?tab=install#verify', 'ru'), '/ru/docs/quickstart/?tab=install#verify');
  assert.equal(localeHref('en', '/'), '/');
  assert.equal(localeHref('ru', '/'), '/ru/');
  assert.equal(localeHref('en', '/ru/install/'), '/en/install/');
  assert.equal(localeHref('ru', '/en/install/'), '/ru/install/');
  assert.equal(localizedHome('en'), '/');
  assert.equal(localizedHome('ru'), '/ru/');
});

test('language pairing is limited to the home and explicit language route roots', () => {
  for (const path of ['/', '/ru/', '/en/install/', '/ru/docs/quickstart/']) assert.equal(isLocalizedMarketingPath(path), true, path);
  for (const path of ['/subscribe/', '/pricing/return/', '/install/get-cli']) assert.equal(isLocalizedMarketingPath(path), false, path);
});

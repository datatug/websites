import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { kitStrings } from '../src/strings.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (...p) => readFileSync(join(root, ...p), 'utf8');

test('the banner wording is the shared contract, in English and Russian', () => {
  assert.deepEqual(kitStrings('en').analytics, {
    label: 'Analytics choice',
    text: "We'd like to use Google Analytics to count visits and see which pages help. It sets cookies only if you accept.",
    accept: 'Accept analytics',
    reject: 'Reject',
    privacy: 'Privacy notice',
    choices: 'Analytics choices',
  });
  const ru = kitStrings('ru').analytics;
  assert.equal(ru.text, 'Мы хотели бы использовать Google Analytics, чтобы считать посещения и понимать, какие страницы полезны. Cookie устанавливаются, только если вы согласитесь.');
  assert.equal(ru.accept, 'Разрешить аналитику');
  assert.equal(ru.reject, 'Отклонить');
  assert.equal(ru.privacy, 'Уведомление о конфиденциальности');
  assert.equal(ru.choices, 'Настройки аналитики');
});

test('privacy notice: section 6 carries the analytics wording, the anchor and the new date; the old "disabled" sentence is gone', () => {
  const src = read('src', 'components', 'pages', 'PrivacyBody.astro');
  assert.match(src, /<h2 id="analytics">6\. /);
  assert.match(src, /<strong>Effective 23 October 2026\.<\/strong>/);
  assert.doesNotMatch(src, /Optional browser Google Analytics, Firebase Analytics and PostHog capture\/session recording are disabled in the DataTug app for launch/);
  for (const sentence of [
    'Google Analytics, provided by Google Ireland Limited, runs on datatug.app, datatug.io and datatug.ai only if you choose "Accept analytics" in the analytics banner.',
    'Until you accept, no analytics script loads and no analytics cookie is set.',
    'Google Signals and advertising features are switched off. The legal basis is your consent.',
    'You can withdraw it at any time with "Analytics choices" in the site footer or the button below, which also deletes those cookies on that site.',
    'The button below withdraws your choice for datatug.app only; on datatug.io and datatug.ai use "Analytics choices" in that site\'s footer.',
    'We keep Google Analytics event data for no longer than 14 months.',
    'Firebase Analytics and PostHog session recording and automatic capture remain disabled in the DataTug app.',
    'This is a separate choice from Google Analytics: PostHog starts only after you choose "Accept analytics" in the DataTug app\'s own analytics banner, which names PostHog, and accepting Google Analytics on our websites never starts it.',
    'it never runs on checkout pages or on a local development copy (localhost)',
    'campaign parameters (such as <code>utm_source</code>) or ad click IDs (such as <code>gclid</code>)',
    'Planned, and sent only once those features exist:',
  ]) assert.ok(src.includes(sentence), sentence);
  assert.match(src, /<strong>Google Analytics<\/strong>.*Section 6 says/s, 'section 4 lists Google Analytics and points to section 6');
});

test('privacy notice: analytics data is listed in section 2, Google Analytics is named in section 8, and the stale "browser disable verified" evidence note is gone', () => {
  const src = read('src', 'components', 'pages', 'PrivacyBody.astro');
  const section = (from, to) => src.slice(src.indexOf(from), src.indexOf(to));
  assert.match(section('<h2>2. ', '<h2>3. '), /<strong>Analytics, only if you accept it:<\/strong>.*Google Analytics receives the page address without its query or fragment, the referring page's address without its query or fragment/s);
  const transfers = section('<h2>8. ', '<h2>9. ');
  assert.match(transfers, /Google Analytics is provided by Google Ireland Limited\./);
  assert.match(transfers, /Google LLC.s certification under the EU–US Data Privacy Framework/);
  assert.match(transfers, /data processing terms for Google Analytics/);
  // section 2 names the referrer and sends the reader to section 6 for details, so section 6 must list it too
  assert.match(section('<h2 id="analytics">6. ', '<h2>7. '), /receives the page address without its query or fragment, the address of the page you came from \(origin and path only\)/);
  assert.doesNotMatch(src, /Browser disable verified/);
  assert.doesNotMatch(src, /two-variable condition/);
});

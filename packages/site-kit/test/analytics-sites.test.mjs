import assert from 'node:assert/strict';
import test from 'node:test';
import { MEASUREMENT_IDS, analyticsCsp, keepConsentScriptExternal } from '../src/analytics/sites.mjs';

test("each site has the DataTug property's measurement ID, and datatug.ai has none yet", () => {
  assert.deepEqual(MEASUREMENT_IDS, { app: 'G-DESWRP39RY', io: 'G-KG408HDWJX', ai: null });
  // IDs that belong to other properties must never appear here
  for (const wrong of ['G-SNF2R7PDY7', 'G-TYBDTV738R', 'G-21GGQZL14J']) assert.ok(!Object.values(MEASUREMENT_IDS).includes(wrong));
});

test('the CSP additions are exactly the contract for a site with an ID, and nothing for a site without', () => {
  assert.deepEqual(analyticsCsp('G-DESWRP39RY'), {
    script: ['https://www.googletagmanager.com'],
    connect: ['https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://www.googletagmanager.com'],
    img: ['https://*.google-analytics.com', 'https://www.googletagmanager.com'],
  });
  assert.deepEqual(analyticsCsp(null), { script: [], connect: [], img: [] });
});

test('only the banner script is kept out of the HTML; every other asset keeps the default inline limit', () => {
  assert.equal(keepConsentScriptExternal('static/_astro/AnalyticsBanner.astro_astro_type_script_index_0_lang.B5nZqvWh.js'), false);
  assert.equal(keepConsentScriptExternal('static/_astro/Header.astro_astro_type_script_index_0_lang.js'), undefined);
});

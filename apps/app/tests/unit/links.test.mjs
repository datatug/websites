import assert from 'node:assert/strict';
import test from 'node:test';
import { LINKS, aiSite } from '../../src/links.ts';
import { APP_HOME_URL, APP_SIGN_IN_URL } from '@datatug/site-kit/ecosystem';

test('the app: sign-in and the start page are the kit\'s two constants, and "Get started" and "Open app" are the same address', () => {
  assert.equal(LINKS.signIn, 'https://datatug.app/login');
  assert.equal(LINKS.signIn, APP_SIGN_IN_URL);
  assert.equal(LINKS.getStarted, 'https://datatug.app/home');
  assert.equal(LINKS.getStarted, APP_HOME_URL);
  assert.equal(LINKS.openApp, APP_HOME_URL);
});

test('pages that stay on datatug.io for good, and pages that move here later, are full datatug.io addresses', () => {
  const stay = { docs: 'docs/', install: 'install/', cli: 'apps/cli/', ai: 'ai/', builtWith: 'built-with/' };
  const later = { pricing: 'pricing/', waysToUse: 'ways-to-use/', knowledgeGraph: 'knowledge-graph/', compare: 'compare/', terms: 'terms/', privacy: 'privacy/' };
  for (const [key, path] of [...Object.entries(stay), ...Object.entries(later)]) assert.equal(LINKS[key], `https://datatug.io/${path}`, key);
  assert.equal(LINKS.waysToUseUseCases, 'https://datatug.io/ways-to-use/#use-cases');
  assert.equal(LINKS.waysToUseIntegrations, 'https://datatug.io/ways-to-use/#integrations');
});

test('no destination is a path: on datatug.app a path the landing does not own is answered by the app, so it would never show as broken', () => {
  for (const [key, value] of Object.entries(LINKS)) assert.match(value, /^https:\/\//, key);
  assert.equal(aiSite('en'), 'https://datatug.ai/');
  assert.equal(aiSite('ru'), 'https://datatug.ai/ru/');
});

test('the plans and prices the pricing summary names are datatug.io\'s own module, not a copy of it', async () => {
  const mine = await import('../../src/data/pricing.mjs');
  const io = await import('../../../io/src/data/pricing.mjs');
  assert.equal(mine.PRICING, io.PRICING, 'one object: a price changed on datatug.io is changed here');
  assert.deepEqual(mine.PRICING.plans.map((p) => p.id), ['free', 'pro', 'business', 'enterprise']);
  const { readFileSync, readdirSync } = await import('node:fs');
  const src = readFileSync(new URL('../../src/data/pricing.mjs', import.meta.url), 'utf8');
  assert.match(src.replace(/^\/\/.*$/gm, ''), /^\s*export \{ PRICING \} from '\.\.\/\.\.\/\.\.\/io\/src\/data\/pricing\.mjs';\s*$/, 'a re-export and nothing else');
  assert.deepEqual(readdirSync(new URL('../../src/data/', import.meta.url)), ['pricing.mjs']);
});

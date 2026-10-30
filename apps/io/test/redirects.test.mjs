import assert from 'node:assert/strict';
import test from 'node:test';
import { DOORS, PRICING_URL } from '@datatug/site-kit/ecosystem';
import { SKILLS_MOVED_TO_AI, SKILLS_NEW_URL, STRUCTURAL_REDIRECTS, LOCALE_REDIRECTS, MOVED_REDIRECTS, INSTALL_REDIRECTS, TEMPORARY_REDIRECTS, redirectRules } from '../redirects.mjs';

const APP = DOORS.app;

test('retired marketing routes permanently redirect to their single-hop replacements', () => {
  assert.deepEqual(STRUCTURAL_REDIRECTS, [
    ['/apps', '/'], ['/apps/', '/'],
    ['/integrations', '/'], ['/integrations/', '/'],
    ['/knowledge-base', `${APP}/en/knowledge-graph/`], ['/knowledge-base/', `${APP}/en/knowledge-graph/`],
    ['/platform', '/'], ['/platform/', '/'],
  ]);
  assert.match(redirectRules(), /\/apps \/ 301/);
  assert.match(redirectRules(), /\/integrations\/ \/ 301/);
  assert.match(redirectRules(), /\/knowledge-base https:\/\/datatug\.app\/en\/knowledge-graph\/ 301/);
  assert.match(redirectRules(), /\/platform \/ 301/);
});

test('legacy marketing routes permanently redirect to their English locale while skills remain on DataTug.io', () => {
  assert.equal(SKILLS_MOVED_TO_AI, false);
  assert.equal(SKILLS_NEW_URL, 'https://datatug.ai/skills/');
  assert.deepEqual(LOCALE_REDIRECTS.slice(0, 2), [['/ai', '/en/ai/'], ['/ai/', '/en/ai/']]);
  assert.match(redirectRules(), /\/ai\/skills \/en\/ai\/skills\/ 301/);
  assert.doesNotMatch(redirectRules(), /\/ai\/skills https:\/\/datatug\.ai/);
});

test('permanent (301) redirects point moved and retired pages to datatug.app; temporary rules list is empty', () => {
  assert.equal(PRICING_URL, 'https://datatug.app/en/pricing/');
  assert.deepEqual(TEMPORARY_REDIRECTS, []);
  assert.deepEqual(MOVED_REDIRECTS, [
    ['/pricing', PRICING_URL], ['/pricing/', PRICING_URL],
    ['/compare', `${APP}/en/compare/`], ['/compare/', `${APP}/en/compare/`],
    ['/ways-to-use', `${APP}/en/ways-to-use/`], ['/ways-to-use/', `${APP}/en/ways-to-use/`],
    ['/knowledge-graph', `${APP}/en/knowledge-graph/`], ['/knowledge-graph/', `${APP}/en/knowledge-graph/`],
    ['/terms', `${APP}/en/terms/`], ['/terms/', `${APP}/en/terms/`],
    ['/privacy', `${APP}/en/privacy/`], ['/privacy/', `${APP}/en/privacy/`],
    ['/apps/web', `${APP}/`], ['/apps/web/', `${APP}/`],
    ['/apps/ios', `${APP}/`], ['/apps/ios/', `${APP}/`],
    ['/apps/android', `${APP}/`], ['/apps/android/', `${APP}/`],
  ]);
  const rules = redirectRules().trim().split('\n');
  assert.equal(rules.length, 47);
  assert.deepEqual(rules.map((r) => r.split(' ').pop()), Array(47).fill('301'));
  // nothing else is redirected under /pricing: the return address of a payment is a page of this site (a forward with a closed allowlist), not a redirect
  assert.ok(!rules.some((r) => /^\/(?:pricing\/return|subscribe)/.test(r)));
  assert.ok(rules.some((r) => r === '/docs/:splat /en/docs/:splat 301'), 'legacy docs paths keep their suffix when redirected');
});

test('the install scripts moved to datatug.app: datatug.io/install/get-cli and get-cli.ps1 are permanent (301) redirects to the canonical addresses', () => {
  assert.deepEqual(INSTALL_REDIRECTS, [
    ['/install/get-cli', 'https://datatug.app/install/get-cli'],
    ['/install/get-cli.ps1', 'https://datatug.app/install/get-cli.ps1'],
  ]);
  const rules = redirectRules().trim().split('\n');
  assert.ok(rules.includes('/install/get-cli https://datatug.app/install/get-cli 301'));
  assert.ok(rules.includes('/install/get-cli.ps1 https://datatug.app/install/get-cli.ps1 301'));
  // an absolute target on another host, never a path of this site (that would loop or serve a copy), and never a temporary status
  for (const [from, to] of INSTALL_REDIRECTS) assert.match(to, /^https:\/\/datatug\.app\/install\/get-cli(\.ps1)?$/, from);
  assert.ok(!rules.some((r) => /^\/install\/get-cli\S* \S+ (?!301$)/.test(r)));
});

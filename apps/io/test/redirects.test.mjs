import assert from 'node:assert/strict';
import test from 'node:test';
import { DOORS, PRICING_URL } from '@datatug/site-kit/ecosystem';
import { SKILLS_MOVED_TO_AI, SKILLS_NEW_URL, STRUCTURAL_REDIRECTS, TEMPORARY_REDIRECTS, redirectRules } from '../redirects.mjs';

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

test('the independent skills redirect remains gated on DataTug.ai indexability', () => {
  assert.equal(SKILLS_MOVED_TO_AI, false);
  assert.equal(SKILLS_NEW_URL, 'https://datatug.ai/skills/');
  assert.doesNotMatch(redirectRules(), /\/ai\/skills/);
  assert.match(redirectRules(true), /\/ai\/skills https:\/\/datatug\.ai\/skills\/ 301/);
});

test('temporary (302) redirects point moved and retired pages to datatug.app; permanent rules are 301', () => {
  assert.equal(PRICING_URL, 'https://datatug.app/en/pricing/');
  assert.deepEqual(TEMPORARY_REDIRECTS, [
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
  assert.equal(rules.length, 26);
  assert.deepEqual(rules.slice(0, 8).map((r) => r.split(' ').pop()), Array(8).fill('301'));
  assert.deepEqual(rules.slice(8).map((r) => r.split(' ').pop()), Array(18).fill('302'));
  // nothing else is redirected under /pricing: the return address of a payment is a page of this site (a forward with a closed allowlist), not a redirect
  assert.ok(!rules.some((r) => /^\/(?:pricing\/return|subscribe)/.test(r)));
  assert.ok(!rules.some((r) => /\*|:splat/.test(r)), 'no splat: a rule matches the exact path only');
});

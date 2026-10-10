import assert from 'node:assert/strict';
import test from 'node:test';
import { PRICING_URL } from '@datatug/site-kit/ecosystem';
import { SKILLS_MOVED_TO_AI, SKILLS_NEW_URL, STRUCTURAL_REDIRECTS, TEMPORARY_REDIRECTS, redirectRules } from '../redirects.mjs';

test('retired marketing routes permanently redirect to their replacements', () => {
  assert.deepEqual(STRUCTURAL_REDIRECTS, [
    ['/apps', '/ways-to-use/'], ['/apps/', '/ways-to-use/'],
    ['/integrations', '/ways-to-use/#integrations'], ['/integrations/', '/ways-to-use/#integrations'],
    ['/knowledge-base', '/knowledge-graph/'], ['/knowledge-base/', '/knowledge-graph/'],
    ['/platform', '/'], ['/platform/', '/'],
  ]);
  assert.match(redirectRules(), /\/apps \/ways-to-use\/ 301/);
  assert.match(redirectRules(), /\/integrations\/ \/ways-to-use\/#integrations 301/);
  assert.match(redirectRules(), /\/knowledge-base \/knowledge-graph\/ 301/);
  assert.match(redirectRules(), /\/platform \/ 301/);
});

test('the independent skills redirect remains gated on DataTug.ai indexability', () => {
  assert.equal(SKILLS_MOVED_TO_AI, false);
  assert.equal(SKILLS_NEW_URL, 'https://datatug.ai/skills/');
  assert.doesNotMatch(redirectRules(), /\/ai\/skills/);
  assert.match(redirectRules(true), /\/ai\/skills https:\/\/datatug\.ai\/skills\/ 301/);
});

test('the pricing page\'s old addresses are TEMPORARY (302) redirects to the kit\'s one address of the page on datatug.app; the permanent rules are unchanged', () => {
  assert.equal(PRICING_URL, 'https://datatug.app/en/pricing/');
  assert.deepEqual(TEMPORARY_REDIRECTS, [['/pricing', PRICING_URL], ['/pricing/', PRICING_URL]]);
  const rules = redirectRules().trim().split('\n');
  assert.equal(rules.length, 10);
  assert.deepEqual(rules.slice(0, 8).map((r) => r.split(' ').pop()), Array(8).fill('301'));
  assert.deepEqual(rules.slice(8), ['/pricing https://datatug.app/en/pricing/ 302', '/pricing/ https://datatug.app/en/pricing/ 302']);
  // nothing else is redirected under /pricing: the return address of a payment is a page of this site (a forward with a closed allowlist), not a redirect
  assert.ok(!rules.some((r) => /^\/(?:pricing\/return|subscribe)/.test(r)));
  assert.ok(!rules.some((r) => /\*|:splat/.test(r)), 'no splat: a rule matches the exact path only');
});

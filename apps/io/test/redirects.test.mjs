import assert from 'node:assert/strict';
import test from 'node:test';
import { SKILLS_MOVED_TO_AI, SKILLS_NEW_URL, STRUCTURAL_REDIRECTS, redirectRules } from '../redirects.mjs';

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

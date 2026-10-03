import assert from 'node:assert/strict';
import test from 'node:test';
import { SKILLS_MOVED_TO_AI, SKILLS_NEW_URL, redirectRules } from '../redirects.mjs';

test('the /ai/skills/ redirect is prepared and OFF: DataTug.ai is not indexable yet', () => {
  assert.equal(SKILLS_MOVED_TO_AI, false);
  assert.equal(redirectRules(), null);
  assert.equal(redirectRules(false), null);
});

test('switched on, it is a permanent redirect of the address with and without its trailing slash to datatug.ai/skills/', () => {
  assert.equal(SKILLS_NEW_URL, 'https://datatug.ai/skills/');
  assert.equal(redirectRules(true), '/ai/skills https://datatug.ai/skills/ 301\n/ai/skills/ https://datatug.ai/skills/ 301\n');
});

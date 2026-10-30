import assert from 'node:assert/strict';
import test from 'node:test';
import { headerBlocks } from '../../scripts/headers-file.mjs';

test('headerBlocks reads rules by path header, whatever their order and however many blank lines separate them', () => {
  const text = ['/install/*', '  Content-Type: text/plain', '  ! Content-Security-Policy', '', '', '/*', '  X-Frame-Options: DENY', '  X-Robots-Tag: noindex', '', '/static/*', '  Cache-Control: immutable', ''].join('\n');
  const blocks = headerBlocks(text);
  assert.deepEqual([...blocks.keys()], ['/install/*', '/*', '/static/*']);
  assert.deepEqual(blocks.get('/*'), ['X-Frame-Options: DENY', 'X-Robots-Tag: noindex']);
  assert.deepEqual(blocks.get('/install/*'), ['Content-Type: text/plain', '! Content-Security-Policy']);
});

test('headerBlocks does not take the first blank-line block for the /* rule, and a rule with no blank line before the next still ends', () => {
  const blocks = headerBlocks('/install/*\n  X-Robots-Tag: noindex, nofollow\n/*\n  X-Frame-Options: DENY\n');
  assert.deepEqual(blocks.get('/*'), ['X-Frame-Options: DENY']);
  assert.deepEqual(blocks.get('/install/*'), ['X-Robots-Tag: noindex, nofollow']);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { FEEDBACK } from '../src/feedback/sites.mjs';

test('DataTug public websites route feedback to the verified product with a stable landing screen', () => {
  assert.deepEqual(FEEDBACK, {
    space: 'ao58m', app: '6ab80540f38eed0c2824cda29c3fcd2d', screen: 'landing',
  });
  assert.ok(Object.isFrozen(FEEDBACK));
});

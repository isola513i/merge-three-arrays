import { test } from 'node:test';
import assert from 'node:assert/strict';
import { merge } from '../src/merge.ts';

test('merges interleaved arrays', () => {
  assert.deepEqual(merge([0, 3, 9], [8, 4, 1], [2, 4, 10]), [0, 1, 2, 3, 4, 4, 8, 9, 10]);
});
test('preserves repeated values across and within arrays', () => {
  assert.deepEqual(merge([0, 2, 2], [2, 2, 0], [0, 2, 2]), [0, 0, 0, 2, 2, 2, 2, 2, 2]);
});
test('handles all empty arrays', () => assert.deepEqual(merge([], [], []), []));
test('handles single nonempty inputs', () => {
  assert.deepEqual(merge([0, 1], [], []), [0, 1]);
  assert.deepEqual(merge([], [10, 6, 0], []), [0, 6, 10]);
  assert.deepEqual(merge([], [], [0, 7]), [0, 7]);
});
test('handles unequal lengths and exhausted inputs', () => {
  assert.deepEqual(merge([0], [100, 90, 80, 70], [1, 2, 3]), [0, 1, 2, 3, 70, 80, 90, 100]);
});
test('does not mutate any input', () => {
  const a = Object.freeze([1, 6]);
  const b = Object.freeze([7, 0]);
  const c = Object.freeze([3, 8]);
  assert.deepEqual(merge(a, b, c), [0, 1, 3, 6, 7, 8]);
  assert.deepEqual(a, [1, 6]);
  assert.deepEqual(b, [7, 0]);
  assert.deepEqual(c, [3, 8]);
});

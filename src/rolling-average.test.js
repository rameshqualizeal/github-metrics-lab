import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rollingAverage } from './rolling-average.js';

test('averages the trailing window', () => {
  assert.deepEqual(rollingAverage([2, 4, 6, 8, 10], 3), [2, 3, 4, 6, 8]);
});

test('a window of 1 returns the series unchanged', () => {
  assert.deepEqual(rollingAverage([5, 1, 9], 1), [5, 1, 9]);
});

test('skips missing values instead of counting them as zero', () => {
  assert.deepEqual(rollingAverage([4, null, 8, undefined, NaN, 6], 3), [4, 4, 6, 8, 8, 6]);
});

test('returns null when a window has no real values', () => {
  assert.deepEqual(rollingAverage([null, null, 3], 2), [null, null, 3]);
});

test('minPoints holds back early points until the window fills', () => {
  assert.deepEqual(rollingAverage([3, 6, 9, 12], 3, { minPoints: 3 }), [null, null, 6, 9]);
});

test('empty input gives empty output', () => {
  assert.deepEqual(rollingAverage([], 7), []);
});

test('rejects a bad window or minPoints', () => {
  assert.throws(() => rollingAverage([1], 0), RangeError);
  assert.throws(() => rollingAverage([1], 2.5), RangeError);
  assert.throws(() => rollingAverage([1], 3, { minPoints: 4 }), RangeError);
  assert.throws(() => rollingAverage([1], 3, { minPoints: 0 }), RangeError);
});

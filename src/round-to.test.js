import assert from 'node:assert/strict';
import { test } from 'node:test';
import { roundTo } from './round-to.js';

test('rounds to two decimals by default', () => {
  assert.equal(roundTo(12.3456), 12.35);
  assert.equal(roundTo(1.005), 1.01);
});

test('honours the number of decimals', () => {
  assert.equal(roundTo(12.3456, 0), 12);
  assert.equal(roundTo(12.3456, 3), 12.346);
});

test('missing input is null', () => {
  assert.equal(roundTo(null), null);
  assert.equal(roundTo(NaN), null);
});

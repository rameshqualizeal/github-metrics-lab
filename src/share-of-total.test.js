import assert from 'node:assert/strict';
import { test } from 'node:test';
import { shareOfTotal } from './share-of-total.js';

test('share in percent', () => {
  assert.equal(shareOfTotal(25, 100), 25);
  assert.equal(shareOfTotal(1, 4), 25);
});

test('a zero or missing total is null, never NaN or Infinity', () => {
  assert.equal(shareOfTotal(0, 0), null);
  assert.equal(shareOfTotal(5, 0), null);
  assert.equal(shareOfTotal(5, null), null);
  assert.equal(shareOfTotal(undefined, 10), null);
});

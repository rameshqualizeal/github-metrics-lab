import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clampValue } from './clamp-value.js';

test('values inside the range are unchanged', () => {
  assert.equal(clampValue(42, 0, 100), 42);
  assert.equal(clampValue(0, 0, 100), 0);
  assert.equal(clampValue(100, 0, 100), 100);
});

test('values outside the range stop at the nearest bound', () => {
  assert.equal(clampValue(-5, 0, 100), 0);
  assert.equal(clampValue(130, 0, 100), 100);
});

test('missing or non-numeric input is null', () => {
  assert.equal(clampValue(null, 0, 100), null);
  assert.equal(clampValue(undefined, 0, 100), null);
  assert.equal(clampValue(NaN, 0, 100), null);
});

test('bounds given the wrong way round are swapped', () => {
  assert.equal(clampValue(130, 100, 0), 100);
  assert.equal(clampValue(-5, 100, 0), 0);
  assert.equal(clampValue(42, 100, 0), 42);
});

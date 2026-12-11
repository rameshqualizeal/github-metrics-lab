import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sumByKey } from './sum-by-key.js';

test('adds values per group', () => {
  const rows = [
    { repo: 'web', merged: 3 },
    { repo: 'api', merged: 2 },
    { repo: 'web', merged: 4 },
  ];
  assert.deepEqual(sumByKey(rows, 'repo', 'merged'), { web: 7, api: 2 });
});

test('rows without a group or a number are skipped', () => {
  const rows = [{ repo: 'web', merged: 1 }, { merged: 5 }, { repo: 'api', merged: 'x' }];
  assert.deepEqual(sumByKey(rows, 'repo', 'merged'), { web: 1 });
});

test('empty or missing input gives no totals', () => {
  assert.deepEqual(sumByKey([], 'repo', 'merged'), {});
  assert.deepEqual(sumByKey(undefined, 'repo', 'merged'), {});
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { weeklyTotals } from './weekly-summary.js';

test('days are added up per Monday-to-Sunday week', () => {
  const points = [
    { date: '2026-12-07', value: 2 }, // Monday
    { date: '2026-12-13', value: 3 }, // Sunday, same week
    { date: '2026-12-14', value: 4 }, // next Monday
  ];
  assert.deepEqual(weeklyTotals(points), [{ week: '2026-12-07', total: 5 }, { week: '2026-12-14', total: 4 }]);
});

test('bad dates and values are skipped', () => {
  assert.deepEqual(weeklyTotals([{ date: 'x', value: 1 }, { date: '2026-12-08', value: 'n' }]), []);
});

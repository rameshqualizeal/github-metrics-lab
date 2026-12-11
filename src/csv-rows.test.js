import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toCsv } from './csv-rows.js';

test('every row is written, the last one included', () => {
  const csv = toCsv([{ repo: 'web', prs: 3 }, { repo: 'api', prs: 2 }], ['repo', 'prs']);
  assert.equal(csv, 'repo,prs\nweb,3\napi,2\n');
});

test('commas, quotes and missing values are handled', () => {
  assert.equal(toCsv([{ name: 'a, "b"', n: null }], ['name', 'n']), 'name,n\n"a, ""b""",\n');
});

test('no rows gives the header only', () => {
  assert.equal(toCsv([], ['repo']), 'repo\n');
});

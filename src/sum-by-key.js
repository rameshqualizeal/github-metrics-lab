/**
 * Totals a numeric field per group, e.g. merged PRs per repository.
 *
 * Plain JavaScript, no dependencies. Rows without a group or with a
 * non-numeric value are skipped instead of turning the total into NaN.
 */

/**
 * @param {Array<Record<string, unknown>>} rows
 * @param {string} groupKey field that names the group
 * @param {string} valueKey numeric field to add up
 * @returns {Record<string, number>}
 */
export function sumByKey(rows, groupKey, valueKey) {
  const totals = {};
  for (const row of rows ?? []) {
    const group = row?.[groupKey];
    const value = row?.[valueKey];
    if (group === undefined || group === null || !Number.isFinite(value)) continue;
    totals[group] = (totals[group] ?? 0) + value;
  }
  return totals;
}

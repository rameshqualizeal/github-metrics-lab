/**
 * Adds daily metric points up into weeks (Monday to Sunday, UTC) for trend charts.
 *
 * Plain JavaScript, no dependencies. Points without a valid date or a numeric
 * value are skipped.
 */

/** Monday of the point's week, as YYYY-MM-DD (UTC). */
const weekStart = (date) => {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
};

/**
 * @param {Array<{ date: string, value: number }>} points dates as YYYY-MM-DD
 * @returns {Array<{ week: string, total: number }>} oldest week first
 */
export function weeklyTotals(points) {
  const totals = new Map();
  for (const p of points ?? []) {
    const week = weekStart(p?.date);
    if (!week || !Number.isFinite(p.value)) continue;
    totals.set(week, (totals.get(week) ?? 0) + p.value);
  }
  return [...totals].sort(([a], [b]) => a.localeCompare(b)).map(([week, total]) => ({ week, total }));
}

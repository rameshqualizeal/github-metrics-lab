/**
 * Keeps a metric value inside a range, e.g. a percentage tile between 0 and 100.
 *
 * Plain JavaScript, no dependencies. Returns null for missing or non-numeric
 * input so a tile can show "n/a" instead of a wrong number.
 */

/**
 * @param {number | null | undefined} value
 * @param {number} min lower bound (inclusive)
 * @param {number} max upper bound (inclusive); swapped with min when smaller
 * @returns {number | null}
 */
export function clampValue(value, min, max) {
  if (!Number.isFinite(value)) return null;
  const [low, high] = min <= max ? [min, max] : [max, min];
  return Math.min(Math.max(value, low), high);
}

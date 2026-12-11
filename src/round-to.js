/**
 * Rounds a metric value to a fixed number of decimals for display ("12.35").
 *
 * Plain JavaScript, no dependencies. Uses exponent notation so values such as
 * 1.005 round up as people expect, and returns null for missing input.
 */

/**
 * @param {number | null | undefined} value
 * @param {number} [decimals=2] whole number of decimals, 0 or more
 * @returns {number | null}
 */
export function roundTo(value, decimals = 2) {
  if (!Number.isFinite(value)) return null;
  const places = Math.max(0, Math.trunc(decimals));
  return Number(`${Math.round(Number(`${value}e${places}`))}e-${places}`);
}

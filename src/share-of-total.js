/**
 * A part's share of a total, in percent, for tiles such as "AI-authored 42%".
 *
 * Plain JavaScript, no dependencies. A zero or missing total gives null instead
 * of NaN or Infinity, so the tile can show "n/a".
 */

/**
 * @param {number | null | undefined} part
 * @param {number | null | undefined} total
 * @returns {number | null}
 */
export function shareOfTotal(part, total) {
  if (!Number.isFinite(part) || !Number.isFinite(total) || total === 0) return null;
  return (part / total) * 100;
}

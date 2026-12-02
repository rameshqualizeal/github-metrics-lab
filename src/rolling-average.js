/**
 * Trailing rolling average for metric trend lines ("7-day average").
 *
 * Plain JavaScript, no dependencies. Smooths a daily series so a single busy
 * or quiet day does not dominate the chart. Missing values (null, undefined,
 * NaN) are skipped rather than counted as zero, so a gap in ingestion does not
 * drag the line down.
 */

/**
 * @param {Array<number | null | undefined>} values series in time order
 * @param {number} window number of points to average, including the current one
 * @param {{ minPoints?: number }} [options] fewest real values a window needs
 *   before it produces a number (defaults to 1)
 * @returns {Array<number | null>} one entry per input; null when a window has
 *   fewer than `minPoints` real values
 */
export function rollingAverage(values, window, { minPoints = 1 } = {}) {
  if (!Number.isInteger(window) || window < 1) {
    throw new RangeError(`window must be a positive integer, got ${window}`);
  }
  if (!Number.isInteger(minPoints) || minPoints < 1 || minPoints > window) {
    throw new RangeError(`minPoints must be between 1 and ${window}, got ${minPoints}`);
  }

  const out = [];
  let sum = 0;
  let count = 0;
  for (let i = 0; i < values.length; i += 1) {
    if (Number.isFinite(values[i])) {
      sum += values[i];
      count += 1;
    }
    const dropped = values[i - window];
    if (i >= window && Number.isFinite(dropped)) {
      sum -= dropped;
      count -= 1;
    }
    out.push(count >= minPoints ? sum / count : null);
  }
  return out;
}

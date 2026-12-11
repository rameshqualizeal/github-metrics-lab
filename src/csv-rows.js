/**
 * Turns metric rows into CSV text for the export button.
 *
 * Plain JavaScript, no dependencies. Every row, the last one included, ends with
 * a newline, and values with commas, quotes or line breaks are quoted.
 */

const cell = (value) => {
  if (value === null || value === undefined) return '';
  const text = String(value);
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

/**
 * @param {Array<Record<string, unknown>>} rows
 * @param {string[]} columns column order, also used as the header
 * @returns {string}
 */
export function toCsv(rows, columns) {
  const lines = [columns.map(cell).join(',')];
  for (const row of rows ?? []) lines.push(columns.map((c) => cell(row?.[c])).join(','));
  return `${lines.join('\n')}\n`;
}

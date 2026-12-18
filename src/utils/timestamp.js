/**
 * Parse a timestamp or date string into a Date.
 * Numeric input is treated as seconds or milliseconds:
 * explicit `unit` wins; otherwise 10-digit values are seconds, longer ones ms.
 */
export function parseTimestamp(value, unit = "auto") {
  const input = String(value).trim();
  if (!input) return null;

  if (/^-?\d+(\.\d+)?$/.test(input)) {
    const numeric = Number(input);
    let ms;
    if (unit === "s") ms = numeric * 1000;
    else if (unit === "ms") ms = numeric;
    else ms = input.replace(/^-/, "").split(".")[0].length <= 10 ? numeric * 1000 : numeric;
    const date = new Date(ms);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  const date = new Date(input);
  return Number.isNaN(date.getTime()) ? null : date;
}

const RELATIVE_UNITS = [
  ["year", 31_536_000_000],
  ["month", 2_592_000_000],
  ["day", 86_400_000],
  ["hour", 3_600_000],
  ["minute", 60_000],
  ["second", 1000],
];

export function formatRelative(date, now = Date.now()) {
  const diff = date.getTime() - now;
  const abs = Math.abs(diff);
  const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  for (const [unit, ms] of RELATIVE_UNITS) {
    if (abs >= ms || unit === "second") {
      return formatter.format(Math.round(diff / ms), unit);
    }
  }
  return "";
}

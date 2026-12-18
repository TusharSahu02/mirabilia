const SMART_QUOTES = {
  "“": '"',
  "”": '"',
  "„": '"',
  "‟": '"',
  "«": '"',
  "»": '"',
  "‘": "'",
  "’": "'",
  "‚": "'",
  "‛": "'",
  "′": "'",
  "″": '"',
};

const SORTERS = {
  az: (a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }),
  za: (a, b) => b.localeCompare(a, undefined, { sensitivity: "base" }),
  natural: (a, b) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }),
  length: (a, b) => a.length - b.length || a.localeCompare(b),
};

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Clean text line by line. Steps run in this fixed order:
 * whitespace → line numbers → empty lines → duplicates → content → order.
 */
export function cleanText(text, options = {}) {
  let lines = String(text).replace(/\r\n?/g, "\n").split("\n");

  if (options.collapseSpaces) {
    lines = lines.map((line) => line.replace(/[ \t]+/g, " "));
  }
  if (options.trimLines) {
    lines = lines.map((line) => line.trim());
  }
  if (options.removeLineNumbers) {
    lines = lines.map((line) => line.replace(/^\d+\s*[.):\-]\s+/, ""));
  }
  if (options.removeEmptyLines) {
    lines = lines.filter((line) => line.trim() !== "");
  }
  if (options.dedupeIgnoreCase) {
    const seen = new Set();
    lines = lines.filter((line) => {
      const key = line.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  } else if (options.dedupeLines) {
    const seen = new Set();
    lines = lines.filter((line) => {
      const key = line.trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  if (options.removeUrls) {
    lines = lines.map((line) => line.replace(/\b(?:https?:\/\/|www\.)[^\s<>"')]+/gi, ""));
  }
  if (options.removeEmails) {
    lines = lines.map((line) => line.replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, ""));
  }
  if (options.stripHtml) {
    lines = lines.map((line) => line.replace(/<[^>]*>/g, ""));
  }
  if (options.smartQuotes) {
    lines = lines.map((line) =>
      line.replace(/[“”„‟«»‘’‚‛′″]/g, (char) => SMART_QUOTES[char]),
    );
  }

  const sorter = SORTERS[options.sort];
  if (sorter) lines = [...lines].sort(sorter);
  if (options.reverse) lines = [...lines].reverse();
  if (options.shuffle) lines = shuffle(lines);

  return lines.join("\n");
}

export function textStats(text) {
  const value = String(text);
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;
  return {
    chars: value.length,
    words,
    lines: value ? value.split("\n").length : 0,
  };
}

// ponytail: regex extraction is a heuristic, not a full parser.
function collect(text, regex, group = 0, prefix = "") {
  return [...text.matchAll(regex)].map((match) => ({
    value: prefix + match[group],
    index: match.index + (match[0].length - match[0].trimStart().length),
  }));
}

const EXTRACTORS = {
  urls: (text) =>
    collect(text, /\b(?:https?:\/\/|www\.)[^\s<>"')]+/gi).map((item) => ({
      ...item,
      value: item.value.replace(/[.,;:!?]+$/, ""),
    })),
  emails: (text) => collect(text, /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g),
  hashtags: (text) => collect(text, /(^|\s)#([\p{L}\p{N}_]+)/gu, 2, "#"),
  mentions: (text) => collect(text, /(^|\s)@([\w.]+)/g, 2, "@"),
  numbers: (text) => collect(text, /-?\d+(?:\.\d+)?/g),
  phones: (text) =>
    collect(
      text,
      /(?:\+\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)[\s.-]?)?\d{3,5}(?:[\s.-]\d{2,5}){1,2}/g,
    ),
};

export const EXTRACT_TYPES = [
  { id: "urls", label: "URLs" },
  { id: "emails", label: "Email addresses" },
  { id: "hashtags", label: "Hashtags" },
  { id: "mentions", label: "@mentions" },
  { id: "numbers", label: "Numbers" },
  { id: "phones", label: "Phone numbers" },
];

export const SORT_OPTIONS = [
  { id: "", label: "None" },
  { id: "az", label: "A → Z" },
  { id: "za", label: "Z → A" },
  { id: "natural", label: "Natural (2 before 10)" },
  { id: "length", label: "By length" },
];

/**
 * Pull selected match types out of text, in the order they appear.
 */
export function extractText(text, types = [], { unique = false } = {}) {
  const value = String(text);
  const found = [];
  for (const type of types) {
    const extractor = EXTRACTORS[type];
    if (extractor) found.push(...extractor(value));
  }
  found.sort((a, b) => a.index - b.index);

  let values = found.map((item) => item.value);
  if (unique) values = [...new Set(values)];
  return values.join("\n");
}

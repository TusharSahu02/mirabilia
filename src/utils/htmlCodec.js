const NAMED_ENTITIES = {
  amp: "&",
  apos: "'",
  copy: "©",
  gt: ">",
  hellip: "…",
  laquo: "«",
  ldquo: "“",
  lsquo: "‘",
  lt: "<",
  mdash: "—",
  nbsp: "\u00a0",
  ndash: "–",
  quot: '"',
  raquo: "»",
  rdquo: "”",
  reg: "®",
  rsquo: "’",
  trade: "™",
};

export function encodeHtml(value, { encodeNonAscii = false, useHex = false } = {}) {
  return Array.from(String(value), (character) => {
    const codePoint = character.codePointAt(0);

    if (character === "&") return "&amp;";
    if (character === "<") return "&lt;";
    if (character === ">") return "&gt;";
    if (character === '"') return "&quot;";
    if (character === "'") return "&#39;";

    if (encodeNonAscii && codePoint > 0x7f) {
      return useHex
        ? `&#x${codePoint.toString(16).toUpperCase()};`
        : `&#${codePoint};`;
    }

    return character;
  }).join("");
}

export function decodeHtml(value) {
  const source = String(value);

  // Let the browser's HTML parser handle the complete named-entity table.
  // A detached textarea decodes character references without rendering markup.
  if (typeof document !== "undefined") {
    const textarea = document.createElement("textarea");
    textarea.innerHTML = source;
    return textarea.value;
  }

  return source.replace(
    /&(#(?:x[\da-f]{1,6}|\d{1,7})|[a-z][a-z\d]{1,31});/gi,
    (entity, body) => {
      if (body[0] !== "#") {
        return NAMED_ENTITIES[body.toLowerCase()] ?? entity;
      }

      const isHex = body[1]?.toLowerCase() === "x";
      const digits = body.slice(isHex ? 2 : 1);
      const codePoint = Number.parseInt(digits, isHex ? 16 : 10);

      if (
        !Number.isInteger(codePoint) ||
        codePoint <= 0 ||
        codePoint > 0x10ffff ||
        (codePoint >= 0xd800 && codePoint <= 0xdfff)
      ) {
        return "\uFFFD";
      }

      try {
        return String.fromCodePoint(codePoint);
      } catch {
        return "\uFFFD";
      }
    },
  );
}

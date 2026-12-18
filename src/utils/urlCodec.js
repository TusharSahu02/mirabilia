export function encodeUrl(value, mode = "component") {
  switch (mode) {
    case "component":
      return encodeURIComponent(value);
    case "uri":
      return encodeURI(value);
    case "form":
      return new URLSearchParams([["value", value]]).toString().slice(6);
    default:
      throw new TypeError("Unknown URL encoding mode.");
  }
}

export function decodeUrl(value, { treatPlusAsSpace = false } = {}) {
  // Leave ordinary, unencoded text untouched instead of treating it as an error.
  if (!value.includes("%") && !(treatPlusAsSpace && value.includes("+"))) {
    return value;
  }

  // In form encoding, + represents a space; otherwise it remains a literal plus.
  const input = treatPlusAsSpace ? value.replace(/\+/g, " ") : value;
  return decodeURIComponent(input);
}

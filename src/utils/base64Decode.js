const DATA_URL_PATTERN = /^data:([^,]*);base64,/i;

export function decodeBase64(input) {
  if (typeof input !== "string") {
    throw new TypeError("Base64 input must be a string.");
  }

  let source = input.trim();
  let mimeType = "application/octet-stream";
  let isDataUrl = false;
  const dataUrlMatch = source.match(DATA_URL_PATTERN);

  if (dataUrlMatch) {
    isDataUrl = true;
    const metadata = dataUrlMatch[1].split(";");
    mimeType = metadata[0] || mimeType;
    source = source.slice(dataUrlMatch[0].length);
  }

  const normalized = source
    .replace(/[\\t\\n\\f\\r ]/g, "")
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  if (!normalized) {
    throw new Error("Paste a Base64 value to decode.");
  }
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
    throw new Error("Input contains characters that are not valid Base64.");
  }

  const firstPadding = normalized.indexOf("=");
  if (firstPadding !== -1 && normalized.length % 4 !== 0) {
    throw new Error("Base64 padding is invalid.");
  }

  const unpadded = normalized.replace(/=+$/, "");
  if (unpadded.length % 4 === 1) {
    throw new Error(
      "Base64 length is invalid. Check that the input is complete.",
    );
  }

  const padded = unpadded + "=".repeat((4 - (unpadded.length % 4)) % 4);
  let binary;
  try {
    binary = atob(padded);
  } catch {
    throw new Error(
      "Unable to decode this Base64 value. Check its padding and contents.",
    );
  }

  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return { bytes, mimeType, isDataUrl };
}

export function decodeBase64Text(bytes) {
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

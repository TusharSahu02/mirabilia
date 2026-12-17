const DATA_URL_PATTERN = /^data:([^,]*);base64,/i;

export function detectDecodedFileType(bytes, declaredMimeType = "application/octet-stream") {
  const starts = (...values) => values.every((value, index) => bytes[index] === value);
  const ascii = (offset, length) => String.fromCharCode(...bytes.subarray(offset, offset + length));

  if (starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return { mimeType: "image/png", extension: "png" };
  if (starts(0xff, 0xd8, 0xff)) return { mimeType: "image/jpeg", extension: "jpg" };
  if (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a") return { mimeType: "image/gif", extension: "gif" };
  if (ascii(0, 4) === "%PDF") return { mimeType: "application/pdf", extension: "pdf" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") return { mimeType: "image/webp", extension: "webp" };
  if (ascii(0, 4) === "PK\x03\x04" || ascii(0, 4) === "PK\x05\x06" || ascii(0, 4) === "PK\x07\x08") return { mimeType: "application/zip", extension: "zip" };
  if (ascii(0, 3) === "ID3" || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0)) return { mimeType: "audio/mpeg", extension: "mp3" };
  if (ascii(0, 4) === "OggS") return { mimeType: "audio/ogg", extension: "ogg" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WAVE") return { mimeType: "audio/wav", extension: "wav" };
  if (bytes.length >= 12 && ascii(4, 4) === "ftyp") return { mimeType: "video/mp4", extension: "mp4" };

  const mimeExtensions = {
    "text/plain": "txt", "text/html": "html", "text/css": "css", "text/csv": "csv",
    "application/json": "json", "application/xml": "xml", "image/svg+xml": "svg",
    "application/pdf": "pdf", "application/zip": "zip", "image/png": "png",
    "image/jpeg": "jpg", "image/gif": "gif", "image/webp": "webp",
  };
  if (declaredMimeType && declaredMimeType !== "application/octet-stream") {
    return { mimeType: declaredMimeType, extension: mimeExtensions[declaredMimeType] || declaredMimeType.split("/")[1]?.split("+")[0] || "bin" };
  }
  try {
    new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return { mimeType: "text/plain;charset=utf-8", extension: "txt" };
  } catch {
    return { mimeType: "application/octet-stream", extension: "bin" };
  }
}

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

  const compact = source.replace(/\s+/g, "");
  const usesStandardAlphabet = /[+/]/.test(compact);
  const usesUrlAlphabet = /[-_]/.test(compact);
  if (usesStandardAlphabet && usesUrlAlphabet) {
    throw new Error("Use either standard Base64 or Base64URL characters, not a mixture.");
  }
  const normalized = compact.replace(/-/g, "+").replace(/_/g, "/");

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
    throw new Error("Base64 length is invalid. Check that the input is complete.");
  }

  const padded = unpadded + "=".repeat((4 - (unpadded.length % 4)) % 4);
  let binary;
  try {
    binary = atob(padded);
  } catch {
    throw new Error("Unable to decode this Base64 value. Check its padding and contents.");
  }

  if (btoa(binary).replace(/=+$/, "") !== unpadded) {
    throw new Error("Base64 padding bits are invalid. Check that the input is complete.");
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
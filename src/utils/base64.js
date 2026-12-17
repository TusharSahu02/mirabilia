// Encode byte arrays in bounded chunks so large files do not create a single
// enormous argument list for String.fromCharCode or block the UI for too long.
const YIELD_BYTES = 1024 * 1024 - 1; // divisible by three (no mid-stream padding)
const BINARY_CHUNK_BYTES = 0x6000; // divisible by three and safe for apply/spread limits

export async function bytesToBase64(bytes, onProgress) {
  const parts = [];
  const total = bytes.length;

  for (let offset = 0; offset < total; offset += YIELD_BYTES) {
    const end = Math.min(offset + YIELD_BYTES, total);

    for (let cursor = offset; cursor < end; cursor += BINARY_CHUNK_BYTES) {
      const chunkEnd = Math.min(cursor + BINARY_CHUNK_BYTES, end);
      let binary = "";
      for (let index = cursor; index < chunkEnd; index += 1) {
        binary += String.fromCharCode(bytes[index]);
      }
      parts.push(btoa(binary));
    }

    onProgress?.(end, total);
    if (end < total) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  return parts.join("");
}

export const DEFAULT_ALPHABET =
  "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";

/**
 * URL-safe random ID. Rejection sampling keeps the distribution unbiased
 * for any alphabet size. Duplicate alphabet characters are ignored.
 */
export function nanoid(size = 21, alphabet = DEFAULT_ALPHABET) {
  const chars = [...new Set(alphabet)];
  if (!chars.length || size <= 0) return "";
  const limit = 256 - (256 % chars.length);
  let id = "";
  while (id.length < size) {
    const bytes = crypto.getRandomValues(new Uint8Array(size));
    for (const byte of bytes) {
      if (byte >= limit) continue;
      id += chars[byte % chars.length];
      if (id.length === size) break;
    }
  }
  return id;
}

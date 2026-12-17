import assert from "node:assert/strict";
import test from "node:test";
import { bytesToBase64 } from "../src/utils/base64.js";

test("encodes empty and short byte sequences correctly", async () => {
  for (const values of [[], [0], [0, 1], [0, 1, 2], [255, 254, 253, 252]]) {
    const bytes = Uint8Array.from(values);
    assert.equal(
      await bytesToBase64(bytes),
      Buffer.from(bytes).toString("base64"),
    );
  }
});

test("encodes UTF-8 text including emoji and non-Latin characters", async () => {
  const text = "Mirabilia — नमस्ते — こんにちは — مرحباً — 😀🧡";
  const bytes = new TextEncoder().encode(text);
  const encoded = await bytesToBase64(bytes);
  assert.equal(encoded, Buffer.from(text, "utf8").toString("base64"));
  assert.equal(Buffer.from(encoded, "base64").toString("utf8"), text);
});

test("keeps chunk boundaries valid for large inputs", async () => {
  for (const size of [24576, 24577, 1048574, 1048575, 1048576, 2097153]) {
    const bytes = new Uint8Array(size);
    for (let index = 0; index < size; index += 1) {
      bytes[index] = (index * 31 + 17) % 256;
    }
    const encoded = await bytesToBase64(bytes);
    assert.equal(
      encoded,
      Buffer.from(bytes).toString("base64"),
      `mismatch at ${size} bytes`,
    );
  }
});

test("reports incremental progress for multi-chunk input", async () => {
  const bytes = new Uint8Array(2 * 1024 * 1024);
  const progress = [];
  await bytesToBase64(bytes, (done, total) => progress.push([done, total]));
  assert.equal(progress.at(-1)[0], bytes.length);
  assert.ok(progress.length > 1);
});

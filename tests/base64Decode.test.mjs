import test from "node:test";
import assert from "node:assert/strict";
import { decodeBase64, decodeBase64Text } from "../src/utils/base64Decode.js";

test("decodes UTF-8 text including emoji and non-Latin characters", () => {
  const input = btoa(unescape(encodeURIComponent("Hello 🌍 नमस्ते café")));
  const result = decodeBase64(input);
  assert.equal(decodeBase64Text(result.bytes), "Hello 🌍 नमस्ते café");
  assert.equal(result.isDataUrl, false);
});

test("accepts whitespace and missing padding", () => {
  const result = decodeBase64(" SGV s bG8 ");
  assert.equal(decodeBase64Text(result.bytes), "Hello");
  assert.equal(decodeBase64Text(decodeBase64("SGVsbG8").bytes), "Hello");
});

test("supports Base64URL characters", () => {
  const result = decodeBase64("-_8");
  assert.deepEqual([...result.bytes], [251, 255]);
});

test("extracts MIME type from a data URL", () => {
  const result = decodeBase64("data:text/plain;charset=utf-8;base64,SGVsbG8=");
  assert.equal(result.mimeType, "text/plain");
  assert.equal(result.isDataUrl, true);
  assert.equal(decodeBase64Text(result.bytes), "Hello");
});

test("decodes arbitrary binary bytes", () => {
  const result = decodeBase64("AP+A/w==");
  assert.deepEqual([...result.bytes], [0, 255, 128, 255]);
  assert.throws(() => decodeBase64Text(result.bytes), TypeError);
});

test("rejects invalid alphabet and impossible lengths", () => {
  assert.throws(() => decodeBase64("SGVsbG8!"), /not valid Base64/);
  assert.throws(() => decodeBase64("A"), /length is invalid/);
  assert.throws(() => decodeBase64("SG=V"), /not valid Base64/);
});

test("rejects malformed padding", () => {
  assert.throws(() => decodeBase64("SGVsbG8==="), /not valid Base64/);
  assert.throws(() => decodeBase64("SGVsbG8=="), /padding is invalid/);
});

test("rejects empty input", () => {
  assert.throws(() => decodeBase64("  "), /Paste a Base64 value/);
});

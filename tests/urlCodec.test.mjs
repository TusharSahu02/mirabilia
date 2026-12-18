import test from "node:test";
import assert from "node:assert/strict";
import { decodeUrl, encodeUrl } from "../src/utils/urlCodec.js";

test("component mode encodes reserved characters and Unicode", () => {
  const value = "Hello world! & React + JavaScript / नमस्ते 😀";
  assert.equal(encodeUrl(value, "component"), "Hello%20world!%20%26%20React%20%2B%20JavaScript%20%2F%20%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%20%F0%9F%98%80");
  assert.equal(decodeUrl(encodeUrl(value, "component"), "component"), value);
});

test("full URI mode preserves URI syntax characters", () => {
  const value = "https://example.com/a path?q=hello world&x=1#section";
  const encoded = encodeUrl(value, "uri");
  assert.equal(encoded, "https://example.com/a%20path?q=hello%20world&x=1#section");
  assert.equal(decodeUrl(encoded, "uri"), value);
});

test("form encoding uses plus for spaces and escapes literal plus signs", () => {
  const value = "a b+c&d=e";
  assert.equal(encodeUrl(value, "form"), "a+b%2Bc%26d%3De");
  assert.equal(decodeUrl("a+b%2Bc%26d%3De", { treatPlusAsSpace: true }), value);
});

test("form mode handles empty values and Unicode", () => {
  assert.equal(encodeUrl("", "form"), "");
  const value = "नमस्ते 😀";
  assert.equal(decodeUrl(encodeUrl(value, "form"), { treatPlusAsSpace: true }), value);
});

test("decoder leaves ordinary plain text unchanged", () => {
  assert.equal(decodeUrl("Hello, this is plain text!"), "Hello, this is plain text!");
  assert.equal(decodeUrl("https://example.com/path?q=hello"), "https://example.com/path?q=hello");
});

test("decoder preserves plus by default and optionally treats it as a space", () => {
  assert.equal(decodeUrl("hello%20world"), "hello world");
  assert.equal(decodeUrl("hello+world"), "hello+world");
  assert.equal(decodeUrl("hello+world", { treatPlusAsSpace: true }), "hello world");
  assert.equal(decodeUrl("a%2Bb", { treatPlusAsSpace: true }), "a+b");
});

test("decoding rejects malformed percent escapes", () => {
  assert.throws(() => decodeUrl("%E0%A4%A"), URIError);
  assert.throws(() => decodeUrl("hello%2"), URIError);
});

test("unknown encoding modes are rejected", () => {
  assert.throws(() => encodeUrl("test", "unknown"), TypeError);
});

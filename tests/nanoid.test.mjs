import test from "node:test";
import assert from "node:assert/strict";
import { nanoid } from "../src/utils/nanoid.js";

test("nanoid default length and URL-safe charset", () => {
  const id = nanoid();
  assert.equal(id.length, 21);
  assert.match(id, /^[A-Za-z0-9_-]+$/);
});

test("nanoid honors custom size and alphabet", () => {
  const id = nanoid(40, "abc");
  assert.equal(id.length, 40);
  assert.match(id, /^[abc]+$/);
});

test("nanoid dedupes alphabet and handles empty input", () => {
  assert.match(nanoid(10, "aabb"), /^[ab]+$/);
  assert.equal(nanoid(0), "");
  assert.equal(nanoid(5, ""), "");
});

test("nanoid is unique across calls", () => {
  const ids = new Set(Array.from({ length: 500 }, () => nanoid()));
  assert.equal(ids.size, 500);
});

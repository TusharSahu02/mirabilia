import test from "node:test";
import assert from "node:assert/strict";
import { formatRelative, parseTimestamp } from "../src/utils/timestamp.js";

test("parseTimestamp reads ISO date strings", () => {
  assert.equal(parseTimestamp("2024-01-02T03:04:05Z").toISOString(), "2024-01-02T03:04:05.000Z");
});

test("parseTimestamp treats 10-digit numbers as seconds by default", () => {
  assert.equal(parseTimestamp("1700000000").toISOString(), "2023-11-14T22:13:20.000Z");
});

test("parseTimestamp treats longer numbers as milliseconds by default", () => {
  assert.equal(parseTimestamp("1700000000000").toISOString(), "2023-11-14T22:13:20.000Z");
});

test("parseTimestamp honors an explicit unit", () => {
  assert.equal(parseTimestamp("1700000000", "ms").getTime(), 1_700_000_000);
  assert.equal(parseTimestamp("1700000000000", "s").getTime(), 1_700_000_000_000_000);
});

test("parseTimestamp rejects empty and invalid input", () => {
  assert.equal(parseTimestamp(""), null);
  assert.equal(parseTimestamp("not a date"), null);
});

test("formatRelative describes past and future dates", () => {
  const now = Date.parse("2024-01-01T12:00:00Z");
  assert.equal(formatRelative(new Date(now - 90_000), now), "1 minute ago");
  assert.equal(formatRelative(new Date(now + 3 * 86_400_000), now), "in 3 days");
  assert.equal(formatRelative(new Date(now), now), "now");
});

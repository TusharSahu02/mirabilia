import test from "node:test";
import assert from "node:assert/strict";
import { countText, formatDuration } from "../src/utils/wordCount.js";

test("countText counts words, characters, bytes and lines", () => {
  const stats = countText("one two\nthree");
  assert.equal(stats.words, 3);
  assert.equal(stats.chars, 13);
  assert.equal(stats.charsNoSpaces, 11);
  assert.equal(stats.bytes, 13);
  assert.equal(stats.lines, 2);
});

test("countText counts sentences and paragraphs", () => {
  const stats = countText("First one. Second one!\n\nNew paragraph?");
  assert.equal(stats.sentences, 3);
  assert.equal(stats.paragraphs, 2);
});

test("countText reports unique, average and longest words", () => {
  const stats = countText("Apple apple, banana!");
  assert.equal(stats.uniqueWords, 2);
  assert.equal(stats.longestWord, "banana");
  assert.ok(Math.abs(stats.avgWordLength - 16 / 3) < 1e-9);
  assert.equal(stats.avgSentenceLength, 3);
});

test("countText lists frequent words without stop words", () => {
  const stats = countText("the cat cat dog and the dog cat");
  assert.deepEqual(stats.frequentWords, [
    { word: "cat", count: 3 },
    { word: "dog", count: 2 },
  ]);
});

test("countText honors the reading speed and clamps it", () => {
  assert.equal(countText("a b c d", { readingSpeed: 100 }).readingMinutes, 0.04);
  assert.equal(countText("a b", { readingSpeed: 0 }).readingMinutes, 2 / 238);
});

test("countText segments CJK text when Intl.Segmenter exists", { skip: typeof Intl.Segmenter !== "function" }, () => {
  assert.ok(countText("你好世界").words >= 2);
});

test("countText handles empty input", () => {
  const stats = countText("");
  assert.equal(stats.words, 0);
  assert.equal(stats.chars, 0);
  assert.equal(stats.bytes, 0);
  assert.equal(stats.sentences, 0);
  assert.equal(stats.uniqueWords, 0);
  assert.equal(stats.longestWord, "");
  assert.deepEqual(stats.frequentWords, []);
});

test("formatDuration renders seconds and minutes", () => {
  assert.equal(formatDuration(0.5), "30s");
  assert.equal(formatDuration(1), "1m");
  assert.equal(formatDuration(1.5), "1m 30s");
});

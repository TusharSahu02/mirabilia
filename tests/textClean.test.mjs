import test from "node:test";
import assert from "node:assert/strict";
import { cleanText, extractText, textStats } from "../src/utils/textClean.js";

test("cleanText normalizes line endings by default", () => {
  assert.equal(cleanText("a\r\nb\rc"), "a\nb\nc");
});

test("cleanText collapses spaces and trims lines", () => {
  assert.equal(
    cleanText("  a   b \n\tc  ", { collapseSpaces: true, trimLines: true }),
    "a b\nc",
  );
});

test("cleanText removes empty lines", () => {
  assert.equal(cleanText("a\n\n  \nb", { removeEmptyLines: true }), "a\nb");
});

test("cleanText dedupes exactly, or ignoring case when asked", () => {
  assert.equal(cleanText("A\nb\na\nA", { dedupeLines: true }), "A\nb\na");
  assert.equal(
    cleanText("A\nb\na\nB", { dedupeIgnoreCase: true }),
    "A\nb",
  );
});

test("cleanText strips leading line numbers", () => {
  assert.equal(
    cleanText("1. first\n2) second\n10 - third", { removeLineNumbers: true }),
    "first\nsecond\nthird",
  );
});

test("cleanText sorts and can reverse", () => {
  assert.equal(cleanText("b\nA\nc", { sort: "az" }), "A\nb\nc");
  assert.equal(cleanText("b\nA\nc", { sort: "az", reverse: true }), "c\nb\nA");
  assert.equal(cleanText("10\n2\n1", { sort: "natural" }), "1\n2\n10");
  assert.equal(cleanText("bbb\na\ncc", { sort: "length" }), "a\ncc\nbbb");
});

test("cleanText shuffle keeps every line", () => {
  const source = "a\nb\nc\nd\ne";
  const shuffled = cleanText(source, { shuffle: true });
  assert.deepEqual(shuffled.split("\n").sort(), source.split("\n").sort());
});

test("cleanText removes content types and straightens quotes", () => {
  assert.equal(
    cleanText("see https://a.dev and mail a@b.co", {
      removeUrls: true,
      removeEmails: true,
    }).trim(),
    "see  and mail",
  );
  assert.equal(cleanText("<p>Hi <b>there</b></p>", { stripHtml: true }), "Hi there");
  assert.equal(cleanText("“Hi” ‘there’", { smartQuotes: true }), "\"Hi\" 'there'");
});

test("extractText pulls matches in appearance order", () => {
  assert.equal(
    extractText("mail a@b.co then https://x.dev", ["emails", "urls"]),
    "a@b.co\nhttps://x.dev",
  );
});

test("extractText handles hashtags, mentions, numbers and phones", () => {
  assert.equal(
    extractText("#one @two +91 98765 43210", ["hashtags", "mentions", "phones"]),
    "#one\n@two\n+91 98765 43210",
  );
  assert.equal(extractText("1 and 2.5", ["numbers"]), "1\n2.5");
});

test("extractText can return unique values only", () => {
  assert.equal(
    extractText("a@b.co a@b.co", ["emails"], { unique: true }),
    "a@b.co",
  );
  assert.equal(extractText("a@b.co a@b.co", ["emails"]), "a@b.co\na@b.co");
});

test("textStats counts characters, words and lines", () => {
  assert.deepEqual(textStats("one two\nthree"), { chars: 13, words: 3, lines: 2 });
  assert.deepEqual(textStats(""), { chars: 0, words: 0, lines: 0 });
});

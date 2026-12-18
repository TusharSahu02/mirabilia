import test from "node:test";
import assert from "node:assert/strict";
import { decodeHtml, encodeHtml } from "../src/utils/htmlCodec.js";

test("encodes HTML special characters", () => {
  assert.equal(encodeHtml(`Tom & "Jerry" <tag> 'quoted'`), "Tom &amp; &quot;Jerry&quot; &lt;tag&gt; &#39;quoted&#39;");
});

test("does not double encode existing entity-looking text", () => {
  assert.equal(encodeHtml("&amp;"), "&amp;amp;");
});

test("encodes non-ASCII characters as decimal entities", () => {
  assert.equal(encodeHtml("café 😀", { encodeNonAscii: true }), "caf&#233; &#128512;");
});

test("encodes non-ASCII characters as hexadecimal entities", () => {
  assert.equal(encodeHtml("café 😀", { encodeNonAscii: true, useHex: true }), "caf&#xE9; &#x1F600;");
});

test("decodes common named entities", () => {
  assert.equal(decodeHtml("&lt;div&gt;Tom &amp; Jerry&nbsp;&copy;&lt;/div&gt;"), "<div>Tom & Jerry\u00a0©</div>");
});

test("decodes decimal and hexadecimal numeric entities", () => {
  assert.equal(decodeHtml("&#233; &#x1F600;"), "é 😀");
});

test("preserves unknown entities and malformed sequences", () => {
  assert.equal(decodeHtml("&unknown; &amp &;"), "&unknown; &amp &;");
});

test("replaces invalid Unicode code points safely", () => {
  assert.equal(decodeHtml("&#0; &#xD800; &#x110000;"), "\uFFFD \uFFFD \uFFFD");
});

test("handles empty input", () => {
  assert.equal(encodeHtml(""), "");
  assert.equal(decodeHtml(""), "");
});

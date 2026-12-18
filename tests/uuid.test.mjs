import test from "node:test";
import assert from "node:assert/strict";
import { uuidv4, uuidv7 } from "../src/utils/uuid.js";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

test("uuidv4 has version 4 and RFC variant", () => {
  assert.match(uuidv4(), UUID_RE);
  assert.equal(uuidv4()[14], "4");
});

test("uuidv7 has version 7, RFC variant and sorts by timestamp", () => {
  const early = uuidv7(1000);
  const late = uuidv7(2000);
  assert.match(early, UUID_RE);
  assert.equal(early[14], "7");
  assert.ok(early < late, "v7 must sort by timestamp");
});

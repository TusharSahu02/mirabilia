import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

function loadCatalog() {
  const code = fs.readFileSync("src/data/toolsCatalog.js", "utf8");
  const transformed =
    code
      .replace(/export\s+const\s+/g, "const ")
      .replace(/export\s+function\s+/g, "function ") +
    "\nmodule.exports = { CATEGORIES, TOOLS, TOOL_MAP, CATEGORY_MAP, TOTAL_TOOLS_COUNT, getToolsByCategory, formatBytes };";
  const sandbox = { module: { exports: {} }, exports: {} };
  vm.createContext(sandbox);
  vm.runInContext(transformed, sandbox, { timeout: 2000 });
  return sandbox.module.exports;
}

const catalog = loadCatalog();
assert.equal(catalog.TOOLS.length, 553, "Expected 553 tools in TOOLS catalog");
assert.equal(
  catalog.TOTAL_TOOLS_COUNT,
  553,
  "Expected TOTAL_TOOLS_COUNT to match TOOLS catalog (553)",
);
assert.equal(catalog.CATEGORIES.length, 12, "Expected 12 categories");

const slugs = new Set();
for (const tool of catalog.TOOLS) {
  assert.ok(tool.slug && typeof tool.slug === "string", "Tool missing slug");
  assert.ok(!slugs.has(tool.slug), `Duplicate slug found: ${tool.slug}`);
  slugs.add(tool.slug);
  assert.ok(
    catalog.CATEGORY_MAP[tool.category],
    `Unknown category "${tool.category}" on ${tool.slug}`,
  );
  assert.ok(catalog.TOOL_MAP[tool.slug], `TOOL_MAP missing ${tool.slug}`);
}

assert.equal(catalog.formatBytes(0), "0 B");
assert.equal(catalog.formatBytes(1024), "1.0 KB");
assert.ok(
  catalog.getToolsByCategory("images").length > 0,
  "Expected image tools",
);

console.log(
  "Catalog & utility tests passed: 553 tools, 12 categories, unique slugs verified.",
);

// Checks that run before every deploy: `npm test` (uses Node's built-in test runner).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import path from "node:path";

const ANIMATIONS = "src/animations";
const front = (file) => readFileSync(file, "utf8").split("---")[1];

for (const name of readdirSync(ANIMATIONS)) {
  const fm = front(path.join(ANIMATIONS, name, "index.md"));
  if (!/status: live/.test(fm)) continue;

  test(`${name}: sketch exists, parses, and carries the copyright line`, () => {
    const sketch = fm.match(/sketch: (.+)/)[1].trim();
    const file = path.join("src", sketch);
    assert.ok(existsSync(file), `${file} is missing`);
    if (file.endsWith(".js")) execSync(`node --check ${file}`);
    const source = readFileSync(file, "utf8");
    assert.match(source, /Copyright \(c\) \d{4} Muhd Lai Razi Muhd Silmi\. MIT licence\./);
    assert.match(source, /AI assistance \(Claude\)/);
  });

  test(`${name}: has alt text for screen readers`, () => {
    assert.match(fm, /^alt: .{20,}/m);
  });
}

test("site loads nothing from other websites", () => {
  execSync("npx eleventy --quiet");
  const pages = execSync("find _site -name '*.html'").toString().trim().split("\n");
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    const external = [...html.matchAll(/<(?:script|link|img|iframe)[^>]+(?:src|href)="(https?:)?\/\/[^"]+"/g)];
    assert.deepEqual(external.map((m) => m[0]), [], `${page} loads an external resource`);
  }
});

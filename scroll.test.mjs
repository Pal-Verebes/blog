import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// site.js ships as a classic script (modules are refused over file://), so the
// test loads the file the pages load and takes the function out of it.
const currentIndex = new Function(`${readFileSync("site.js", "utf8")}\nreturn currentIndex;`)();

test("the section being read is the last heading above the reading line", () => {
  assert.equal(currentIndex([-800, -200, 310, 900], 140), 1);
});

test("before the first heading passes the line, the first section is marked", () => {
  assert.equal(currentIndex([400, 900, 1500], 140), 0);
});

test("scrolled past every heading, the last section is marked", () => {
  assert.equal(currentIndex([-2000, -1400, -600], 140), 2);
});

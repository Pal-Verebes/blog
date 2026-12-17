import { test } from "node:test";
import assert from "node:assert/strict";
import { page, index, toc } from "./site.mjs";

test("a page is English, titled, and its skip link reaches the main content", () => {
  const html = page("PAL & co", "<p>x</p>");
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>PAL &amp; co<\/title>/);
  assert.match(html, /href="#main"/);
  assert.match(html, /<main id="main">[\s\S]*<p>x<\/p>/);
});

test("the index links every post by its title, in the given order", () => {
  const html = index([{ file: "pal.html", title: "Process Autonomy Levels" }, { file: "xp-engine.html", title: "xp-engine" }]);
  assert.match(html, /<a href="pal.html">Process Autonomy Levels<\/a>[\s\S]*<a href="xp-engine.html">xp-engine<\/a>/);
});

test("the section index links each heading, and is left out when there is only one", () => {
  const nav = toc([{ id: "a", text: "A & B" }, { id: "b", text: "B" }]);
  assert.match(nav, /<nav class="toc" aria-label="Sections">/);
  assert.match(nav, /<a href="#a">A &amp; B<\/a>[\s\S]*<a href="#b">B<\/a>/);
  assert.equal(toc([{ id: "a", text: "A" }]), "");
});

test("a page puts the nav it is given before the body", () => {
  assert.match(page("T", "<p>x</p>", '<nav class="toc"></nav>\n'), /<main id="main">\n<nav class="toc"><\/nav>\n<p>x<\/p>/);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { render, titleOf, editCount, sections } from "./md.mjs";

test("a heading gets its level and an id to link to", () => {
  assert.equal(
    render("## PAL 3: Hookup culture"),
    '<section>\n<h2 id="pal-3-hookup-culture">PAL 3: Hookup culture</h2>\n</section>',
  );
});

test("lines of a paragraph join into one paragraph", () => {
  assert.equal(render("Grok brain.\nnuff said!"), "<p>Grok brain. nuff said!</p>");
});

test("a line right under a heading is its own paragraph", () => {
  assert.equal(render("## PAL 0\n(AI denial)"), '<section>\n<h2 id="pal-0">PAL 0</h2>\n<p>(AI denial)</p>\n</section>');
});

test("list items separated by blank lines stay one list", () => {
  assert.equal(render("- one\n\n- two\n\nafter"), "<ul>\n<li>one</li>\n<li>two</li>\n</ul>\n<p>after</p>");
});

test("an image line becomes a figure with its alt text", () => {
  assert.equal(
    render('![A "lion" & cub](img/pal-3.jpg)'),
    '<figure><img src="img/pal-3.jpg" alt="A &quot;lion&quot; &amp; cub" loading="lazy" decoding="async"></figure>',
  );
});

test("a quote line becomes a blockquote", () => {
  assert.equal(render("> **EDIT:** fix it"), "<blockquote><p><strong>EDIT:</strong> fix it</p></blockquote>");
});

test("text is escaped", () => {
  assert.equal(render("a <engine> & b"), "<p>a &lt;engine&gt; &amp; b</p>");
});

test("a bare URL is linked without its trailing period", () => {
  assert.equal(
    render("see https://github.com/obra/superpowers. ok"),
    '<p>see <a href="https://github.com/obra/superpowers">https://github.com/obra/superpowers</a>. ok</p>',
  );
});

test("a markdown link and inline code render", () => {
  assert.equal(render("[the post](xp-engine.html) and `x`"), '<p><a href="xp-engine.html">the post</a> and <code>x</code></p>');
});

test("the title is the first level-1 heading", () => {
  assert.equal(titleOf("## Before\n\n# Process Autonomy Levels\n"), "Process Autonomy Levels");
});

test("edit markers are counted", () => {
  assert.equal(editCount("> **EDIT:** a\n\ntext\n\n> **EDIT:** b"), 2);
});

test("the level-2 headings are listed with the ids they link to", () => {
  assert.deepEqual(sections("# Title\n\n## Before you read\n\ntext\n\n### Deeper\n\n## PAL 0: the Caveman"), [
    { id: "before-you-read", text: "Before you read" },
    { id: "pal-0-the-caveman", text: "PAL 0: the Caveman" },
  ]);
});

test("an image whose size is known reserves its space", () => {
  assert.equal(
    render("![a](img/pal-1.jpg)", { "img/pal-1.jpg": { width: 750, height: 500 } }),
    '<figure><img src="img/pal-1.jpg" alt="a" width="750" height="500" loading="lazy" decoding="async"></figure>',
  );
});

test("each level-2 heading starts a section, and the text before the first stays out of them", () => {
  assert.equal(
    render("# Title\n\nintro\n\n## One\n\na\n\n## Two\n\nb"),
    [
      '<h1 id="title">Title</h1>',
      "<p>intro</p>",
      "<section>",
      '<h2 id="one">One</h2>',
      "<p>a</p>",
      "</section>",
      "<section>",
      '<h2 id="two">Two</h2>',
      "<p>b</p>",
      "</section>",
    ].join("\n"),
  );
});

test("a note after a section's last line belongs to that section, not the next", () => {
  const html = render("## PAL 0\n\nnuff said!\n\n> remember\n\n## PAL 1\n\nco-op");
  assert.match(html, /<p>nuff said!<\/p>\n<blockquote><p>remember<\/p><\/blockquote>\n<\/section>/);
});

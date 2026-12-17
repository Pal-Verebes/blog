// Builds public/ from posts/: one page per post, the home page, the images and the style.
import { readFileSync, readdirSync, writeFileSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { render, titleOf, editCount, sections } from "./md.mjs";
import { page, index, toc } from "./site.mjs";
import { imageSize } from "./img.mjs";

// Every meme's size, so the HTML reserves its space and anchors land where they should.
const SIZES = Object.fromEntries(
  readdirSync("img")
    .map((f) => [`img/${f}`, imageSize(readFileSync(`img/${f}`))])
    .filter(([, size]) => size),
);

const POSTS = ["pal", "xp-engine"];
const DOMAIN = "palverebes.com";

rmSync("public", { recursive: true, force: true });
mkdirSync("public");
cpSync("img", "public/img", { recursive: true });
cpSync("style.css", "public/style.css");
cpSync("site.js", "public/site.js");
// The custom domain, emitted into the artifact: public/ is recreated on every
// build, so a CNAME that is not written here disappears.
writeFileSync("public/CNAME", `${DOMAIN}\n`);

const built = POSTS.map((name) => {
  const md = readFileSync(`posts/${name}.md`, "utf8");
  const edits = editCount(md);
  if (edits) console.warn(`posts/${name}.md: ${edits} EDIT markers left`);
  const html = page(titleOf(md) || name, `<article>\n${render(md, SIZES)}\n</article>`, toc(sections(md)));
  writeFileSync(`public/${name}.html`, html);
  return { file: `${name}.html`, title: titleOf(md) || name, edits };
});
writeFileSync("public/index.html", index(built));

if (process.env.CI && built.some((p) => p.edits)) {
  console.error("EDIT markers left: not publishing");
  process.exit(1);
}

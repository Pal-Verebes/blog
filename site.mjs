// The page around a post, and the home page listing the posts.
import { esc } from "./md.mjs";

const SITE = "Pal Verebes";

export function page(title, body, nav = "") {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>${esc(title)}</title>
<link rel="stylesheet" href="style.css">
${nav ? '<script src="site.js" defer></script>\n' : ""}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"><nav aria-label="Site"><a href="index.html">${SITE}</a></nav></header>
<main id="main">
${nav}${body}
</main>
<footer class="site"><a href="index.html">All posts</a></footer>
</body>
</html>
`;
}

export function toc(sections) {
  if (sections.length < 2) return "";
  const items = sections.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.text)}</a></li>`).join("\n");
  return `<nav class="toc" aria-label="Sections"><ul>\n${items}\n</ul></nav>\n`;
}

export function index(posts) {
  const items = posts.map((p) => `<li><a href="${esc(p.file)}">${esc(p.title)}</a></li>`).join("\n");
  return page(SITE, `<h1 class="kicker">Posts</h1>\n<ul class="posts">\n${items}\n</ul>`);
}

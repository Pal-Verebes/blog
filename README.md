# Blog

A static blog with no dependencies: Node's own modules build it, Node's own test runner tests it.

Posts are `posts/*.md`, memes and diagrams `img/`. `node build.mjs` writes the site to `public/` (gitignored); open `public/index.html` to preview it. `node --test` runs the tests.

- `md.mjs` — the markdown the posts use, as HTML: headings, paragraphs, lists, quotes, images, links, bold, italics, code.
- `site.mjs` — the page around a post, the section index, and the home page.
- `img.mjs` — an image's pixel size, read from its bytes, so a page reserves the space before it loads.
- `site.js` — ships to the browser: marks the section you are reading in the index.
- `style.css` — dark, every text colour at least 7:1 on the background; wide screens get three tracks.

Pushed to `master` on GitHub, `.github/workflows/pages.yml` tests, builds and publishes it with GitHub Pages. It refuses to publish while a post still holds an `> **EDIT:**` marker.

A new post: add its file to `posts/`, then its name to `POSTS` in `build.mjs`.

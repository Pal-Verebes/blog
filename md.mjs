// The markdown the posts use, as HTML: headings, paragraphs, lists, quotes, images, links, bold, italics, code.

const IMAGE = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;

export function esc(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function inline(text) {
  return esc(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/(^|[\s(])(https?:\/\/[^\s<]*[^\s<.,;:!?)])/g, '$1<a href="$2">$2</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function heading(line) {
  const level = line.indexOf(" ");
  const text = line.slice(level + 1);
  return `<h${level} id="${slug(text)}">${inline(text)}</h${level}>`;
}

function figure(line, sizes) {
  const [, alt, src] = line.match(IMAGE);
  const size = sizes[src];
  const space = size ? ` width="${size.width}" height="${size.height}"` : "";
  return `<figure><img src="${esc(src)}" alt="${esc(alt)}"${space} loading="lazy" decoding="async"></figure>`;
}

function kindOf(line) {
  if (!line) return "blank";
  if (/^#{1,6} /.test(line)) return "heading";
  if (IMAGE.test(line)) return "image";
  if (line.startsWith("- ")) return "list";
  if (line.startsWith(">")) return "quote";
  return "para";
}

// Each level-2 heading starts a section, so a margin note can belong to the
// section it sits in: beside it in the margin on a wide screen, after it on a
// narrow one, where there is no margin to put it in.
function sectioned(blocks) {
  const out = [];
  let open = false;
  for (const block of blocks) {
    if (block.startsWith("<h2")) {
      if (open) out.push("</section>");
      out.push("<section>");
      open = true;
    }
    out.push(block);
  }
  if (open) out.push("</section>");
  return out;
}

export function render(md, sizes = {}) {
  const out = [];
  const open = { para: [], quote: [], list: [] };
  const close = {
    para: (lines) => `<p>${inline(lines.join(" "))}</p>`,
    quote: (lines) => `<blockquote><p>${inline(lines.join(" "))}</p></blockquote>`,
    list: (items) => `<ul>\n${items.map((i) => `<li>${inline(i)}</li>`).join("\n")}\n</ul>`,
  };
  const flush = (kind) => {
    if (open[kind].length) out.push(close[kind](open[kind]));
    open[kind] = [];
  };
  for (const line of md.split("\n").map((l) => l.trim())) {
    const kind = kindOf(line);
    if (kind !== "para") flush("para");
    if (kind !== "quote") flush("quote");
    if (kind !== "list" && kind !== "blank") flush("list");
    if (kind === "heading") out.push(heading(line));
    if (kind === "image") out.push(figure(line, sizes));
    if (kind === "para") open.para.push(line);
    if (kind === "quote") open.quote.push(line.replace(/^>\s?/, ""));
    if (kind === "list") open.list.push(line.slice(2));
  }
  ["para", "quote", "list"].forEach(flush);
  return sectioned(out).join("\n");
}

export function sections(md) {
  return md
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => l.slice(3).trim())
    .map((text) => ({ id: slug(text), text }));
}

export function titleOf(md) {
  const line = md.split("\n").find((l) => l.startsWith("# "));
  return line ? line.slice(2).trim() : "";
}

export function editCount(md) {
  return md.split("\n").filter((l) => l.startsWith("> **EDIT:**")).length;
}

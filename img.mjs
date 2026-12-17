// The pixel size of a meme, read from its bytes, so a page reserves the space before it loads.

function jpeg(b) {
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = b[i + 1];
    // A frame header (SOF0..SOF15, less the four that are not frames) carries the size.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      i += 2;
      continue;
    }
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

function svg(text) {
  const tag = text.slice(text.indexOf("<svg"), text.indexOf(">", text.indexOf("<svg")) + 1);
  const attr = (name) => {
    const found = tag.match(new RegExp(`\\b${name}="([0-9.]+)(px)?"`));
    return found ? Math.round(Number(found[1])) : null;
  };
  const width = attr("width");
  const height = attr("height");
  if (width && height) return { width, height };
  const box = tag.match(/viewBox="([-\d.\s]+)"/);
  const side = box ? box[1].trim().split(/\s+/).map(Number) : [];
  return side.length === 4 ? { width: Math.round(side[2]), height: Math.round(side[3]) } : null;
}

export function imageSize(bytes) {
  const b = Buffer.from(bytes);
  if (b.length > 24 && b[0] === 0xff && b[1] === 0xd8) return jpeg(b);
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  const head = b.subarray(0, 1024).toString("utf8");
  if (head.includes("<svg")) return svg(head);
  return null;
}

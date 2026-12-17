import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { imageSize } from "./img.mjs";

test("a jpeg's size is read from its frame header", () => {
  assert.deepEqual(imageSize(readFileSync("img/pal-1.jpg")), { width: 750, height: 500 });
  assert.deepEqual(imageSize(readFileSync("img/pal-3.jpg")), { width: 650, height: 385 });
});

test("bytes that are no image at all have no size", () => {
  assert.equal(imageSize(Buffer.alloc(64)), null);
  assert.equal(imageSize(Buffer.from("not an image")), null);
});

test("an svg's size comes from its own width and height", () => {
  assert.deepEqual(imageSize(readFileSync("img/tdd.svg")), { width: 704, height: 490 });
});

test("an svg with only a viewBox still has a size", () => {
  assert.deepEqual(imageSize(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect/></svg>')), { width: 320, height: 240 });
});

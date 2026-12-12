import test from "node:test";
import assert from "node:assert/strict";
import { assets, assetById, assetOptions, designKey } from "../src/library.js";

test("one card per design preserves every saved color option", () => {
  assert.equal(new Set(assets.map(designKey)).size, assets.length);
  const options = assets.flatMap((card) => card.variants || [card]);
  assert.equal(options.length, assetOptions.length);
  assert.equal(new Set(options.map((item) => item.id)).size, options.length);
  for (const item of options) assert.equal(assetById.get(item.id), item);
  for (const card of assets.filter((item) => item.variants)) {
    assert.ok(card.variants.every((item) => item.color && designKey(item) === designKey(card)));
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { assets, assetById, creditedPhotos } from "../src/library.js";
import { addAsset } from "../src/decorations.js";
import collection from "../src/keepsake-assets.json" with { type: "json" };

test("Keepsake assets resolve locally and apply in the editor", () => {
  const credits = new Set(creditedPhotos.map((photo) => photo.url));
  assert.equal(new Set(assets.map((asset) => asset.id)).size, assets.length);
  for (const item of collection) {
    assert.equal(assetById.get(item.id), item);
    assert.ok(existsSync(new URL("../public" + item.url, import.meta.url)), item.url);
    const project = addAsset({}, item);
    if (item.usage === "background") assert.equal(project.background.assetId, item.id);
    else if (item.usage === "decoration") assert.equal(project.decorations[0].assetId, item.id);
    else {
      assert.equal(project.image, item.url);
      if (item.source === "Pinterest") assert.ok(credits.has(item.url));
    }
  }
});

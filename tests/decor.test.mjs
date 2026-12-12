import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { decorAssets, decorCategories } from "../src/assets-decor.js";
import { assets, assetById, assetCategories, creditedPhotos } from "../src/library.js";
import { addAsset } from "../src/decorations.js";

test("decor files, provenance and picker entries match", () => {
  const files = new Set(readdirSync("public/photos").filter(name => name.startsWith("decor-")));
  const hashes = new Set(), sources = new Set();
  for (const category of decorCategories) assert.ok(assetCategories.includes(category));
  for (const item of decorAssets) {
    assert.match(item.id, /^decor-[a-z0-9-]+$/);
    assert.equal(item.url, `/photos/${item.id}.jpg`);
    assert.ok(files.delete(item.id + ".jpg"));
    assert.ok(item.source && item.license && item.sourceUrl.startsWith("https://"));
    assert.ok(!sources.has(item.originalUrl));
    sources.add(item.originalUrl);
    const bytes = readFileSync("public" + item.url);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), item.sha256);
    assert.ok(!hashes.has(item.sha256));
    hashes.add(item.sha256);
    assert.ok(Math.max(item.width, item.height) >= 1200);
    assert.equal(assetById.get(item.id), item);
    assert.ok(assets.includes(item));
    const project = addAsset({}, item);
    if (item.usage === "background") assert.equal(project.background.assetId, item.id);
    else {
      assert.equal(project.image, item.url);
      assert.ok(creditedPhotos.some(photo => photo.url === item.url));
    }
  }
  assert.equal(files.size, 0);
});

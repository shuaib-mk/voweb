import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { assets, assetById, creditedPhotos } from "../src/library.js";
import { addAsset } from "../src/decorations.js";
import photos from "../src/assets-photography.json" with { type: "json" };

test("wedding photos are distinct, local, credited and selectable", () => {
  const gallery = new Set(assets);
  const hashes = new Set();
  const originals = new Set();
  for (const photo of photos) {
    assert.match(photo.id, /^photo-/);
    assert.equal(photo.kind, "Photography");
    assert.ok(gallery.has(photo));
    assert.equal(assetById.get(photo.id), photo);
    assert.equal(addAsset({}, photo).image, photo.url);
    assert.ok(Math.max(photo.width, photo.height) >= 1200);
    assert.ok(photo.source && photo.license);
    assert.match(photo.sourceUrl, /^https:\/\//);
    if (photo.source === "Pinterest") {
      assert.match(photo.originalUrl, /^https:\/\/i\.pinimg\.com\/originals\//);
      if (!photo.legacyId) assert.ok(creditedPhotos.includes(photo));
    }
    if (photo.legacyId) {
      assert.equal(assetById.get(photo.legacyId), photo);
      assert.equal(photo.url, `/photos/${photo.legacyId}.jpg`);
    }
    const file = readFileSync(new URL("../public" + photo.url, import.meta.url));
    hashes.add(createHash("sha256").update(file).digest("hex"));
    originals.add(photo.originalUrl);
  }
  assert.equal(hashes.size, photos.length);
  assert.equal(originals.size, photos.length);
});

test("legacy venue URLs still resolve for every existing template", () => {
  for (let n = 1; n <= 91; n++) {
    const id = "pinterest-venue-" + String(n).padStart(3, "0");
    const photo = assetById.get(id);
    assert.equal(photo.legacyId, id);
    assert.equal(photo.url, `/photos/${id}.jpg`);
  }
});

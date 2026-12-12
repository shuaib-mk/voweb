import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { templates, createProject, effectiveSectionVariant, normalizeLayoutProject, palettes, sections } from "../src/library.js";

test("design choices survive reopening without repeating covers or page arrangements", () => {
  const unique = new Map();
  function check(group, values, id) {
    const key = JSON.stringify([group, values]);
    assert.ok(!unique.has(key), group + " repeated by " + id + " and " + unique.get(key));
    unique.set(key, id);
  }
  const paths = new Set();
  const known = new Set(sections.map(s => s.id));
  for (const t of templates) {
    const p = normalizeLayoutProject(createProject(t));
    check("cover", [t.layout, p.image, p.font], t.id);
    check("gallery", p.gallery, t.id);
    check("template colors", p.palette, t.id);
    check("page", p.sections.slice(1).map(s => [s.kind, effectiveSectionVariant(s)]), t.id);
    assert.equal(new Set([p.image, ...p.gallery]).size, 4, t.id);
    for (const s of p.sections) {
      if (s.layoutId) assert.ok(known.has(s.layoutId), t.id + " lost " + s.layoutId);
      if (s.image) paths.add(s.image);
    }
    paths.add(p.image);
    p.gallery.forEach(path => paths.add(path));
  }
  for (const path of paths) assert.ok(existsSync("public" + path), path);
  for (const p of palettes) check("preset", p.colors, p.id);
});

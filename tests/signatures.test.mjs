import assert from "node:assert/strict";
import test from "node:test";
import { stat } from "node:fs/promises";
import { createServer } from "vite";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  catalog,
  createProject,
  normalizeLayoutProject,
  heroVariantLayouts,
  effectiveSectionVariant,
  templates,
} from "../src/library.js";
import { validProject } from "../src/validate.js";
import { signatures } from "../src/collections/index.js";

test("Signature covers and custom sections survive a saved project round trip", async () => {
  const designs = templates.filter((t) => t.suite);
  assert.equal(designs.length, 20);
  assert.equal(new Set(designs.map((t) => t.name)).size, 20);
  assert.equal(new Set(designs.map((t) => t.suite)).size, 5);
  const vite = await createServer({
    server: { middlewareMode: true, hmr: false },
    appType: "custom",
  });
  try {
    const { Wedding, heroFor } = await vite.ssrLoadModule("/src/Wedding.jsx");
    for (const t of designs) {
      assert.ok(catalog.Templates.includes(t));
      const p = normalizeLayoutProject(
        JSON.parse(JSON.stringify(createProject(t))),
      );
      assert.ok(validProject(p), t.name);
      assert.equal(heroFor(p), t.layout);
      assert.equal(
        heroVariantLayouts[effectiveSectionVariant(p.sections[0])],
        t.layout,
      );
      assert.equal(p.schedule, t.schedule);
      assert.equal(p.story, t.story);
      assert.ok(p.faq.includes(t.dressCode));
      for (const src of [p.image, ...p.gallery]) {
        assert.ok(
          (await stat(new URL("../public" + src, import.meta.url))).size > 0,
        );
      }
      p.couple = "Sam & Jo";
      const html = renderToStaticMarkup(
        React.createElement(Wedding, { project: p, preview: true }),
      );
      assert.ok(html.includes('data-suite="' + t.suite + '"'), t.name);
      assert.ok(html.includes('data-edition="' + t.edition + '"'));
      assert.ok(html.includes(signatures.get(t.layout).css));
      assert.ok(html.includes("<h1>Sam &amp; Jo</h1>"));
      assert.ok(html.includes('href="#rsvp"'));
      assert.equal((html.match(/<section /g) || []).length, 8);
    }
  } finally {
    await vite.close();
  }
});

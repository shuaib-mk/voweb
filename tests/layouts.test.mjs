import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import postcss from "postcss";
import { createServer } from "vite";
import { additionalLayouts, additionalLayoutCSS } from "../src/layout-recipes.js";
import { sections, sectionTypes, layoutNames, templates, createProject } from "../src/library.js";

test("1,140 new section choices have styles and render their real content", async () => {
  assert.equal(additionalLayouts.length, 60);
  assert.equal(new Set(additionalLayouts.map((x) => x.name)).size, 60);
  assert.equal(layoutNames.length, 80);
  assert.equal(sections.length, 1544);
  assert.equal(sections.length - 404, 1140);
  postcss.parse(additionalLayoutCSS);
  for (let variant = 20; variant < 80; variant++)
    assert.ok(additionalLayoutCSS.includes(`.wedding .w-section.v-${variant} .w-panel{`));
  for (const kind of sectionTypes.filter((kind) => kind !== "hero"))
    assert.equal(sections.filter((s) => s.kind === kind).length, 80);

  const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });
  try {
    const { Wedding } = await vite.ssrLoadModule("/src/Wedding.jsx");
    const project = createProject(templates[0]);
    project.sections = sectionTypes.filter((kind) => kind !== "hero").flatMap((kind) =>
      Array.from({ length: 60 }, (_, i) => ({
        id: `${kind}-${i}`,
        kind,
        variant: i + 20,
      })),
    );
    const html = renderToStaticMarkup(React.createElement(Wedding, { project, preview: true }));
    assert.equal((html.match(/data-layout-recipe="/g) || []).length, 1140);
    assert.equal((html.match(/data-rsvp-form/g) || []).length, 60);
    assert.equal((html.match(/class="w-story-photo"/g) || []).length, 60);
    for (const kind of sectionTypes.filter((name) => name !== "hero"))
      for (let variant = 20; variant < 80; variant++)
        assert.ok(
          html.includes(`class="w-section v-${variant}" data-layout-recipe="${variant}" id="${kind}"`),
          `${kind} variant ${variant} did not render`,
        );
  } finally {
    await vite.close();
  }
});

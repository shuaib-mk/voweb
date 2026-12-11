import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import postcss from "postcss";
import { createServer } from "vite";
import { additionalLayouts, additionalLayoutCSS } from "../src/layout-recipes.js";
import { sections, sectionTypes, layoutNames, templates, createProject, curatedLayouts, storedSectionChoice, effectiveSectionVariant, normalizeLayoutProject, pinUrl } from "../src/library.js";
import { validProject } from "../src/validate.js";

test("1,140 new section choices have styles and render their real content", async () => {
  assert.equal(additionalLayouts.length, 60);
  assert.equal(new Set(additionalLayouts.map((x) => x.name)).size, 60);
  assert.equal(layoutNames.length, 80);
  assert.equal(sections.length, 1568);
  assert.equal(sections.length - 404, 1164);
  postcss.parse(additionalLayoutCSS);
  for (let variant = 20; variant < 80; variant++)
    assert.ok(additionalLayoutCSS.includes(`.wedding .w-section.v-${variant} .w-panel{`));
  for (const kind of sectionTypes.filter((kind) => kind !== "hero"))
    assert.equal(sections.filter((s) => s.kind === kind).length, 80 + curatedLayouts.filter((s) => s.kind === kind).length);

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

test("all catalog layouts and templates remain valid for publishing", () => {
  for (const template of templates) assert.ok(validProject(createProject(template)), template.id);
  for (const choice of sections) {
    const project = createProject(templates[0]);
    const stored = storedSectionChoice(choice);
    project.sections.push({ ...stored, id: "test-choice" });
    assert.ok(validProject(project), choice.id);
    assert.equal(effectiveSectionVariant(stored), choice.variant, choice.id);
  }
  assert.equal(curatedLayouts.length, 24);
  assert.equal(pinUrl("https://www.pinterest.com/pin/1069604980229195841/?x=1"), "https://www.pinterest.com/pin/1069604980229195841/");
  assert.equal(pinUrl("https://evil.example/pin/1069604980229195841/"), "");
  const legacyDraft = createProject(templates[0]);
  legacyDraft.layout = "filmstrip";
  legacyDraft.sections[0].variant = 16;
  legacyDraft.sections.push({ id: "old-story", kind: "story", variant: 79 });
  const recovered = normalizeLayoutProject(legacyDraft);
  assert.ok(validProject(recovered));
  assert.equal(effectiveSectionVariant(recovered.sections[0]), 16);
  assert.equal(effectiveSectionVariant(recovered.sections.at(-1)), 79);
});

test("curated gallery embeds Pins and renders each content-specific layout", async () => {
  const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });
  try {
    const { Wedding } = await vite.ssrLoadModule("/src/Wedding.jsx");
    const project = createProject(templates[0]);
    project.sections.push(...curatedLayouts.map((choice) => ({ ...storedSectionChoice(choice), id: choice.id })));
    const html = renderToStaticMarkup(React.createElement(Wedding, { project, preview: true }));
    for (const choice of curatedLayouts) assert.ok(html.includes(`data-curated="${choice.variant}"`), choice.id);
    assert.equal((html.match(/data-pin-do="embedPin"/g) || []).length, 3);
    assert.equal((html.match(/assets\.pinterest\.com\/js\/pinit\.js/g) || []).length, 1);
    assert.ok(html.includes('id="rsvp"'));
    assert.ok(html.includes('id="faq"'));
  } finally { await vite.close(); }
});

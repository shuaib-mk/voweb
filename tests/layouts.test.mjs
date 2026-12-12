import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import postcss from "postcss";
import { createServer } from "vite";
import { additionalLayouts, additionalLayoutCSS } from "../src/layout-recipes.js";
import { sections, sectionTypes, heroLayouts, layoutNames, templates, palettes, fonts, createProject, curatedLayouts, storedSectionChoice, effectiveSectionVariant, normalizeLayoutProject, pinterestPhotos, assets } from "../src/library.js";
import { validProject } from "../src/validate.js";
import { stat } from "node:fs/promises";

test("1,140 new section choices have styles and render their real content", async () => {
  assert.equal(additionalLayouts.length, 60);
  assert.equal(new Set(additionalLayouts.map((x) => x.name)).size, 60);
  assert.equal(layoutNames.length, 80);
  assert.equal(sections.length, (sectionTypes.length - 1) * layoutNames.length + curatedLayouts.length + heroLayouts.length);
  assert.equal(sections.filter(s => s.kind === "hero").length, heroLayouts.length);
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

test("all catalog layouts and templates remain valid for publishing", async () => {
  const allIds = [...templates, ...sections, ...palettes, ...fonts, ...assets].map((item) => item.id);
  assert.equal(new Set(allIds).size, allIds.length, "catalog IDs must be unique across types");
  for (const template of templates) assert.ok(validProject(createProject(template)), template.id);
  for (const choice of sections) {
    const project = createProject(templates[0]);
    const stored = storedSectionChoice(choice);
    project.sections.push({ ...stored, id: "test-choice" });
    assert.ok(validProject(project), choice.id);
    assert.equal(effectiveSectionVariant(stored), choice.variant, choice.id);
  }
  assert.equal(curatedLayouts.length, 24);
  assert.equal(pinterestPhotos.filter((photo) => photo.source === "Pinterest").length, 7);
  for (const photo of pinterestPhotos) {
    assert.ok(assets.some((asset) => asset.id === photo.id), photo.id);
    assert.match(photo.url, /^\/photos\/pinterest-[a-z-]+\.jpg$/);
    if (photo.source === "Pinterest") assert.match(photo.originalUrl, /^https:\/\/i\.pinimg\.com\/(?:736x|1200x)\//);
    assert.ok((await stat(new URL(`../public${photo.url}`, import.meta.url))).size > 30_000);
    if (photo.source === "Pinterest") assert.match(photo.sourceUrl, /^https:\/\/www\.pinterest\.com\/pin\/\d+\/$/);
  }
  const legacyDraft = createProject(templates[0]);
  legacyDraft.layout = "filmstrip";
  legacyDraft.sections[0].variant = 16;
  legacyDraft.sections.push({ id: "old-story", kind: "story", variant: 79 });
  const recovered = normalizeLayoutProject(legacyDraft);
  assert.ok(validProject(recovered));
  assert.equal(effectiveSectionVariant(recovered.sections[0]), 16);
  assert.equal(effectiveSectionVariant(recovered.sections.at(-1)), 79);
  const savedCurated = createProject(templates[0]);
  savedCurated.sections.push({ id: "saved-gallery", kind: "gallery", variant: 0, layoutId: "curated-3" });
  const migrated = normalizeLayoutProject(savedCurated);
  assert.equal(migrated.sections.at(-1).layoutId, "section-curated-3");
  assert.equal(effectiveSectionVariant(migrated.sections.at(-1)), 83);
  assert.ok(validProject(migrated));
  savedCurated.sections.at(-1).layoutId = "curated-section-3";
  assert.equal(effectiveSectionVariant(normalizeLayoutProject(savedCurated).sections.at(-1)), 83);
});

test("curated layouts render Pinterest photographs with Pin credits", async () => {
  const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });
  try {
    const { Wedding } = await vite.ssrLoadModule("/src/Wedding.jsx");
    const project = createProject(templates[0]);
    project.sections.push(...curatedLayouts.map((choice) => ({ ...storedSectionChoice(choice), id: choice.id })));
    const html = renderToStaticMarkup(React.createElement(Wedding, { project, preview: true }));
    for (const choice of curatedLayouts) assert.ok(html.includes(`data-curated="${choice.variant}"`), choice.id);
    assert.ok(html.includes(`src="${pinterestPhotos[2].url}"`));
    assert.ok(html.includes(`src="${pinterestPhotos[3].url}"`));
    for (const photo of pinterestPhotos.filter((x) => x.source === "Pinterest")) assert.ok(html.includes(`href="${photo.sourceUrl}"`), photo.id);
    assert.ok(!html.includes('data-pin-do="embedPin"'));
    assert.ok(html.includes('id="rsvp"'));
    assert.ok(html.includes('id="faq"'));
  } finally { await vite.close(); }
});

test("new main collection hero layouts survive the merge", async () => {
  const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });
  try {
    const { Wedding } = await vite.ssrLoadModule("/src/Wedding.jsx");
    for (const layout of ["folio", "cinema", "chapel", "ribbon"]) {
      const template = templates.find((t) => t.id.startsWith("atelier-") && t.layout === layout);
      assert.ok(template, layout);
      const project = createProject(template);
      assert.equal(project.layout, layout);
      assert.ok(validProject(project));
      const html = renderToStaticMarkup(React.createElement(Wedding, { project, preview: true }));
      assert.ok(html.includes(`class="w-hero ${layout} designs-hero"`), layout);
      assert.ok(html.includes(`src="${project.image}"`), layout);
    }
  } finally { await vite.close(); }
});

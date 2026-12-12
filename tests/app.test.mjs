import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { DatabaseSync } from "node:sqlite";
import { readFile } from "node:fs/promises";
import { additionalLayouts, additionalLayoutCSS } from "../src/layout-recipes.js";
import {
  templates,
  sections,
  layoutNames,
  heroLayouts,
  heroVariantLayouts,
  palettes,
  fonts,
  assets,
  libraryCount,
  createProject,
  motifSvg,
} from "../src/library.js";
const base = "http://localhost:3000";
const slugs = [];
async function request(path, body, token) {
  return fetch(base + path, {
    method: body ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
}
test("catalog has complete, unique configurations and safe original art", () => {
  assert.ok(templates.length >= 572);
  assert.equal(sections.length, 1544 + heroLayouts.length);
  assert.equal(palettes.length, 240);
  assert.ok(fonts.length >= 151);
  assert.ok(assets.length >= 1408);
  assert.equal(libraryCount, templates.length + sections.length + palettes.length + fonts.length + assets.length);
  for (const list of [templates, sections, palettes, fonts, assets])
    assert.equal(new Set(list.map((x) => x.id)).size, list.length);
  for (const t of templates) {
    const p = createProject(t);
    assert.equal(p.sections.length, 8);
    assert.ok(p.sections.some((s) => s.kind === "rsvp"));
    assert.ok(fonts.some((f) => f.name === p.font));
  }
  assert.ok(!motifSvg(1, '" onload="alert(1)"').includes('onload="'));
});
test("all layout choices resolve to a working section and preserve old hero choices", () => {
  assert.equal(additionalLayouts.length, 60);
  assert.equal(new Set(additionalLayouts.map((layout) => layout.name)).size, 60);
  for (let variant = 20; variant < 80; variant++)
    assert.ok(additionalLayoutCSS.includes(`.wedding .w-section.v-${variant} .w-panel`));
  assert.deepEqual(heroVariantLayouts.slice(0, 8), [
    "botanical", "split", "editorial", "royal",
    "minimal", "classic", "arch", "coastal",
  ]);
  assert.equal(new Set(heroLayouts).size, heroLayouts.length);
  for (const kind of new Set(sections.map((s) => s.kind))) {
    const choices = sections.filter((s) => s.kind === kind);
    assert.equal(choices.length, kind === "hero" ? heroLayouts.length : layoutNames.length + (choices.some((s) => s.curated) ? 3 : 0));
    assert.deepEqual(choices.filter((s) => !s.curated).map((s) => s.variant), choices.filter((s) => !s.curated).map((_, i) => i));
    if (kind === "hero")
      for (const choice of choices) assert.equal(choice.heroLayout, heroVariantLayouts[choice.variant]);
  }
});
test("publishing protects owner keys and RSVPs while guests can respond", async () => {
  const slug = "test-api-" + Date.now();
  slugs.push(slug);
  const p = createProject(templates[0]);
  p.token = "must-never-be-public";
  assert.equal(
    (
      await request("/api/sites", {
        slug: "test-invalid",
        project: { couple: "Test" },
      })
    ).status,
    400,
  );
  let r = await request("/api/sites", { slug, project: p });
  assert.equal(r.status, 200);
  const owner = await r.json();
  assert.ok(owner.token);
  const site = await (await request("/api/sites/" + slug)).json();
  assert.equal(site.token, undefined);
  assert.equal(site.couple, p.couple);
  r = await request("/api/sites", { slug, project: p });
  assert.equal(r.status, 409);
  r = await request(
    "/api/sites",
    { slug, project: { ...p, couple: "Updated & Together" } },
    owner.token,
  );
  assert.equal(r.status, 200);
  assert.equal(
    (await (await request("/api/sites/" + slug)).json()).couple,
    "Updated & Together",
  );
  r = await request("/api/sites/" + slug + "/rsvp", {
    name: "Test Guest",
    email: "guest@example.com",
    attendance: "yes",
    guests: 2,
    dietary: "Vegetarian",
  });
  assert.equal(r.status, 201);
  assert.equal((await request("/api/sites/" + slug + "/rsvps")).status, 401);
  assert.equal(
    (await request("/api/sites/" + slug + "/rsvps", null, "wrong")).status,
    401,
  );
  const responses = await (
    await request("/api/sites/" + slug + "/rsvps", null, owner.token)
  ).json();
  assert.equal(responses.length, 1);
  assert.equal(responses[0].guests, 2);
  assert.equal(
    (
      await request("/api/sites/" + slug + "/rsvp", {
        name: "Invalid",
        email: "bad",
        attendance: "yes",
        guests: 999,
        dietary: "",
      })
    ).status,
    400,
  );
});
test(
  "couple can discover, customize, export, publish, and collect an RSVP",
  async () => {
    const browser = await chromium.launch({
      executablePath: "/usr/bin/chromium",
      headless: true,
      args: ["--no-sandbox"],
    });
    try {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(base);
      await page
        .getByRole("heading", { name: "Your love. Your story. Your website." })
        .waitFor();
      await page.getByLabel("Next photo").click();
      await page.getByRole("button", { name: /Midnight Cinema/ }).first().click();
      await page.getByRole("button", { name: "Make this one yours" }).waitFor();
      await page.getByRole("button", { name: "Close dialog" }).click();
      await page.getByRole("button", { name: "Indian", exact: true }).click();
      assert.ok((await page.locator(".template-card").count()) >= 4);
      await page
        .getByRole("button", { name: "All styles", exact: true })
        .click();
      await page.getByRole("button", { name: "Indian", exact: true }).click();
      await page.getByLabel("Remove Indian filter").click();
      await page.getByLabel("Search library").fill("Olive &");
      assert.ok((await page.locator(".template-card").count()) >= 4);
      await page.getByLabel("Clear search").click();
      await page.getByLabel("Search library").fill("Olive & Ivory");
      await page
        .getByRole("button", { name: "Save Olive & Ivory", exact: true })
        .click();
      assert.equal(
        await page
          .getByRole("button", { name: "Unsave Olive & Ivory", exact: true })
          .count(),
        1,
      );
      await page
        .getByRole("button", { name: "Preview Olive & Ivory", exact: true })
        .click();
      await page.getByRole("button", { name: "Make this one yours" }).click();
      await page.getByLabel("Your names").fill("Jamie & Morgan");
      await page
        .getByLabel("Contact email for guests")
        .fill("couple@example.com");
      assert.equal(
        await page.locator(".canvas-document h1").innerText(),
        "Jamie & Morgan",
      );
      await page.reload();
      await page.getByRole("button", { name: /My websites/ }).click();
      await page.getByRole("button", { name: "Edit website" }).click();
      assert.equal(
        await page.getByLabel("Your names").inputValue(),
        "Jamie & Morgan",
      );
      await page.getByLabel("Hide editing tools").click();
      assert.ok(await page.locator(".editor-panel").isHidden());
      await page.getByLabel("Jump to section").selectOption("2");
      await page.waitForFunction(() => {
        const section = document.querySelectorAll(".canvas-document .wedding > section")[2];
        const toolbar = document.querySelector(".canvas-toolbar");
        return Math.abs(section.getBoundingClientRect().top - toolbar.getBoundingClientRect().bottom) < 4;
      }, null, { timeout: 5000 });
      await page.getByLabel("Show editing tools").click();
      assert.equal(await page.getByLabel("Your names").inputValue(), "Jamie & Morgan");
      assert.equal(await page.locator(".editor-fields").evaluate(el => getComputedStyle(el).animationName), "none");
      await page.getByRole("button", { name: "Sections", exact: true }).click();
      await page.getByRole("button", { name: /Add a section/ }).click();
      await page.getByLabel("Search resources").fill("registry");
      await page.locator(".picker-card").first().click();
      assert.equal(await page.locator(".canvas-document #registry").count(), 1);
      await page
        .getByRole("button", { name: "Move registry up", exact: true })
        .click();
      const ordering = await page
        .locator(".canvas-document>.wedding>section")
        .evaluateAll((x) => x.map((y) => y.id));
      assert.equal(ordering.at(-2), "registry");
      await page.getByRole("button", { name: "Design", exact: true }).click();
      await page.getByRole("button", { name: "Explore 240" }).click();
      await page.getByLabel("Search resources").fill("Ocean blue");
      await page.locator(".picker-card").first().click();
      await page.getByRole("button", { name: `Explore ${fonts.length}` }).click();
      await page.getByLabel("Search resources").fill("Playfair");
      await page.locator(".picker-card").click();
      await page.getByRole("button", { name: `Explore ${fonts.length}` }).click();
      await page.getByLabel("Search resources").fill("MonteCarlo");
      await page.locator(".picker-card").click();
      await page.getByRole("button", { name: "Mobile canvas" }).click();
      assert.equal(
        await page
          .locator(".canvas-document")
          .evaluate((el) => Math.round(el.getBoundingClientRect().width)),
        375,
      );
      const downloadEvent = page.waitForEvent("download");
      await page.getByRole("button", { name: "Export", exact: true }).click();
      const download = await downloadEvent;
      const html = await readFile(await download.path(), "utf8");
      assert.ok(html.includes("Jamie &amp; Morgan"));
      assert.ok(html.includes("data:image/jpeg;base64"));
      assert.ok(!html.includes('src="/photos/'));
      await page
        .getByRole("button", { name: "Publish website", exact: true })
        .click();
      const slug = "test-ui-" + Date.now();
      slugs.push(slug);
      await page.getByLabel("Website address").fill(slug);
      await page.getByRole("button", { name: "Publish my website" }).click();
      await page.getByText("Your website is ready.", { exact: true }).waitFor();
      await page.getByRole("button", { name: "Close dialog" }).click();
      const guest = await context.newPage();
      await guest.goto(base + "/w/" + slug);
      await guest.getByRole("heading", { name: "Jamie & Morgan" }).waitFor();
      await guest.waitForFunction(() =>
        ["MonteCarlo", "Libre Caslon Text"].every(name =>
          [...document.fonts].some(face => face.family.includes(name) && face.status === "loaded")
        )
      );
      assert.match(await guest.locator(".wedding").evaluate(el => getComputedStyle(el).fontFamily), /Libre Caslon Text/);
      await guest.getByLabel("Your full name").fill("A Happy Guest");
      await guest.getByLabel("Email address").fill("happy@example.com");
      await guest.getByLabel("Number of guests").fill("2");
      await guest.getByRole("button", { name: "Send my RSVP" }).click();
      await guest
        .getByRole("heading", { name: "Thank you for letting us know." })
        .waitFor();
      await page.getByRole("button", { name: "RSVPs", exact: true }).click();
      await page.getByText("A Happy Guest", { exact: false }).waitFor();
      assert.equal(
        await page.locator(".rsvp-stats b").first().innerText(),
        "2",
      );
      assert.deepEqual(errors, []);
      await page.screenshot({
        path: "/workspace/voweb/editor.png",
        fullPage: true,
      });
      await context.close();
    } finally {
      await browser.close();
    }
  },
  { timeout: 120000 },
);
test("mobile library and editor fit a narrow screen", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
    });
    await page.goto(base);
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .locator(".sidebar")
      .getByRole("button", { name: "Typography" })
      .click();
    await page.getByLabel("Search library").fill("Amiri");
    assert.equal(await page.locator(".catalog-card").count(), 1);
    await page
      .getByRole("button", { name: "Preview Amiri", exact: true })
      .click();
    await page.getByRole("button", { name: "Use in my website" }).click();
    await page.getByLabel("Your names").fill("Mobile & Love");
    assert.equal(
      await page.locator(".canvas-document h1").innerText(),
      "Mobile & Love",
    );
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
  } finally {
    await browser.close();
  }
});
test("asset picker shows cutouts and groups colorways by design", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.goto(base + "/#assets");
    await page.locator(".asset-grid .catalog-card").first().waitFor();
    const first = page.locator(".asset-grid .catalog-card img").first();
    assert.match(await first.getAttribute("src"), /^\/cutouts\/commons-.*\.png$/);
    assert.ok(await first.evaluate((img) => img.complete && img.naturalWidth > 0));
    await page.getByLabel("Search library").fill("Eucalyptus sprig");
    assert.equal(await page.locator(".asset-grid .catalog-card").count(), 1);
    assert.equal(await page.locator(".asset-variants button").count(), 12);
    const before = await first.getAttribute("src");
    await page.locator(".asset-variants button").nth(1).click();
    assert.notEqual(await first.getAttribute("src"), before);
  } finally {
    await browser.close();
  }
});
test.after(() => {
  const db = new DatabaseSync("data/voweb.sqlite");
  for (const slug of slugs) {
    db.prepare("DELETE FROM rsvps WHERE slug=?").run(slug);
    db.prepare("DELETE FROM sites WHERE slug=?").run(slug);
  }
  db.close();
});

test("Signature collection supports editing, switching covers and guest pages", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.setDefaultTimeout(8000);
    await page.goto(base);
    await page.getByRole("button", { name: "Signature", exact: true }).click();
    await page.getByText("A little more inspiration").click();
    assert.equal(await page.locator(".suite-sample").count(), 20);
    await page.getByLabel("Preview Pichola in Bloom").click();
    await page.getByRole("button", { name: "Make this one yours" }).click();
    await page.getByLabel("Your names").fill("Asha & Jay");
    await page.getByRole("button", { name: "Design", exact: true }).click();
    const layout = page.getByLabel("Hero layout", { exact: true });
    await layout.selectOption("split");
    await page.locator(".w-hero.split").waitFor();
    await layout.selectOption({ label: "Blue Majolica" });
    await page.locator('.wedding[data-suite="riviera"]').waitFor();
    assert.equal(await page.locator(".wedding h1").innerText(), "Asha & Jay");
    const project = await page.evaluate(() => JSON.parse(localStorage.getItem("voweb-projects"))[0]);
    const slug = "test-signature-" + Date.now();
    slugs.push(slug);
    assert.equal((await request("/api/sites", { slug, project })).status, 200);
    await page.goto(base + "/w/" + slug);
    await page.locator('.wedding[data-suite="riviera"] .suite-hero').waitFor();
    assert.equal(await page.locator(".wedding h1").innerText(), "Asha & Jay");
    assert.equal(await page.locator(".wedding #rsvp").count(), 1);
  } finally {
    await browser.close();
  }
});

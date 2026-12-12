import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { pairings, slug } from "../src/typography.js";
import { catalog, createProject, fonts, templates } from "../src/library.js";
import { validProject } from "../src/validate.js";

test("all type pairs have local fonts, licenses and valid saved selections", async () => {
  const project = createProject(templates[0]);
  assert.equal(new Set(fonts.map((f) => f.name)).size, fonts.length);
  for (const pair of pairings) {
    assert.ok(catalog.Typography.includes(pair));
    assert.ok(validProject({ ...project, font: pair.name }), pair.name);
    assert.ok(pairings.some((f) => f.name === pair.body));
    const path = "public/fonts/" + slug(pair.name);
    const css = await readFile(path + ".css", "utf8");
    assert.ok(css.includes("'" + pair.name + "'"));
    assert.ok(css.includes("/fonts/" + slug(pair.name) + ".woff2"));
    assert.equal(
      (await readFile(path + ".woff2")).toString("ascii", 0, 4),
      "wOF2",
    );
    assert.ok((await readFile(path + ".license.txt")).length > 100);
  }
});

import arches from "./decor-arches.json" with { type: "json" };
import cakes from "./decor-cakes.json" with { type: "json" };
import rings from "./decor-rings.json" with { type: "json" };
import textures from "./decor-texture.json" with { type: "json" };

const collections = [arches, cakes, rings, textures];
export const decorCategories = collections.map(([first]) => first.kind);

// Mix the collections so a gallery search shows the range on the first page.
export const decorAssets = [];
for (let row = 0; row < Math.max(...collections.map(group => group.length)); row++) {
  for (const group of collections) {
    const item = group[row];
    if (!item) continue;
    const background = item.usage === "background";
    decorAssets.push({
      ...item,
      kind: background ? "Backgrounds" : item.kind,
      style: background ? item.kind : "Photography",
      tags: [...item.tags, "decor collection"],
    });
  }
}

export const decorCredits = decorAssets.filter(item => !item.usage).map(item => ({
  ...item,
  name: [item.name, item.author, item.license].filter(Boolean).join(" · "),
}));

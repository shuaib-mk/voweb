import * as palace from "./palace.js";
import * as riviera from "./riviera.js";
import * as noir from "./noir.js";
import * as garden from "./garden.js";
import * as alpine from "./alpine.js";

// This order is part of saved hero layout IDs. Append new entries at the end.
const families = { palace, riviera, noir, garden, alpine };
export const signatures = new Map(
  Object.entries(families).flatMap(([suite, collection]) =>
    collection.designs.map((design, index) => [
      design.id,
      {
        ...design,
        suite,
        edition: index + 1,
        css: collection.css,
      },
    ]),
  ),
);
export const sampleCSS = Object.values(families)
  .map((f) => f.css)
  .join("\n");
const orders = {
  palace: "story schedule venue gallery countdown rsvp faq",
  riviera: "countdown venue story gallery schedule faq rsvp",
  noir: "gallery story schedule venue countdown rsvp faq",
  garden: "story gallery countdown schedule venue faq rsvp",
  alpine: "countdown story venue schedule gallery faq rsvp",
};
// Curated panels use the project's own photos instead of the example images.
const treatments = {
  story: [80, 82, 1, 81],
  gallery: [83, 84, 85, 0],
  countdown: [98, 99, 100, 0],
  schedule: [86, 87, 88, 3],
  venue: [92, 93, 94, 0],
  faq: [95, 96, 97, 0],
  rsvp: [89, 90, 91, 3],
};
export function buildSignatures(assets, sections) {
  const resolve = (id) => {
    const photo = assets.get(id);
    if (!photo?.url) throw new Error("Unresolved signature photograph: " + id);
    return photo.url;
  };
  return Array.from(signatures.values())
    .map(({ css, colors, image, gallery, ...design }) => {
      const { id: layout, suite, edition, name, style } = design;
      const id = "signature-" + layout;
      const kinds = ["hero", ...orders[suite].split(" ")];
      return {
        ...design,
        id,
        layout,
        variant: 0,
        decorations: [],
        palette: { id: id + "-palette", name, colors },
        image: resolve(image),
        gallery: gallery.map(resolve),
        tags: ["Signature", suite, style, design.location],
        sections: kinds.map((kind, index) => {
          const variant =
            index === 0 ? 0 : treatments[kind][(edition + index - 2) % 4];
          const section = {
            id: id + "-" + kind,
            kind,
            variant: variant > 7 ? 0 : variant,
          };
          if (variant > 7)
            section.layoutId = sections.find(
              (s) => s.kind === kind && s.variant === variant,
            ).id;
          return section;
        }),
      };
    })
    .sort((a, b) => a.edition - b.edition);
}

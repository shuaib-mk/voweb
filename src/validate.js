import { validDecorations } from "./decorations.js";
import { fontNames, sectionTypes } from "./library.js";
const fields = [
  "id",
  "templateId",
  "name",
  "couple",
  "date",
  "location",
  "tagline",
  "story",
  "email",
  "registry",
  "schedule",
  "faq",
  "travel",
  "accommodation",
  "menu",
  "ceremony",
  "dressCode",
  "party",
  "welcome",
  "quote",
  "thanks",
  "image",
];
const layouts = [
  "botanical",
  "royal",
  "minimal",
  "coastal",
  "editorial",
  "classic",
  "arch",
  "split",
  "poster", "ornate", "garland", "letter", "column", "panorama", "deco", "gallery-wall",
  "folio", "cinema", "chapel", "ribbon",
  "coverline", "diptych-cover", "terrace", "silver-screen", "notebook", "archive",
];
export function validProject(p) {
  return (
    !!p &&
    typeof p === "object" &&
    validDecorations(p) &&
    fields.every((k) => typeof p[k] === "string") &&
    p.couple.trim().length > 0 &&
    p.couple.length <= 200 &&
    /^\d{4}-\d{2}-\d{2}$/.test(p.date) &&
    !Number.isNaN(Date.parse(p.date)) &&
    fontNames.includes(p.font) &&
    layouts.includes(p.layout) &&
    Array.isArray(p.gallery) &&
    p.gallery.length <= 50 &&
    p.gallery.every((x) => typeof x === "string") &&
    Array.isArray(p.palette) &&
    p.palette.length === 4 &&
    p.palette.every(
      (c) =>
        typeof c === "string" &&
        /^(#[a-f0-9]{3,8}|hsl\([0-9.]+ [0-9.]+% [0-9.]+%\))$/i.test(c),
    ) &&
    Array.isArray(p.sections) &&
    p.sections.length <= 100 &&
    p.sections.every(
      (s) =>
        s &&
        typeof s.id === "string" &&
        sectionTypes.includes(s.kind) &&
        Number.isInteger(s.variant) &&
        s.variant >= 0 &&
        s.variant <= 7 &&
        (!s.heroLayout || layouts.includes(s.heroLayout)) &&
        (!s.title || typeof s.title === "string") &&
        (!s.text || typeof s.text === "string"),
    ) &&
    (p.motif === undefined ||
      (Number.isInteger(p.motif) && p.motif >= 0 && p.motif < 480))
  );
}

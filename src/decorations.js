import { assetById } from "./library.js";
export const positions = [
  "bottom-left",
  "bottom-right",
  "top-left",
  "top-right",
  "top-center",
  "bottom-center",
  "frame",
];
export const isArtwork = (item) => !!item?.usage;
export function addAsset(project, item) {
  const p = { ...project, updatedAt: Date.now() };
  if (item.usage === "background")
    p.background = { assetId: item.id, scope: "all", opacity: 0.3, size: 280 };
  else if (item.usage === "decoration") {
    p.decorations = [
      ...(p.decorations || []),
      {
        id: crypto.randomUUID(),
        assetId: item.id,
        scope: "hero",
        position:
          item.kind === "Frames & borders"
            ? "frame"
            : item.kind === "Bows & ribbons"
              ? "top-center"
              : "bottom-left",
        size: item.kind === "Frames & borders" ? 90 : 32,
        opacity: 1,
        rotation: 0,
        flip: false,
      },
    ];
  } else if (item.url) p.image = item.url;
  else p.motif = item.index;
  return p;
}
export function validDecorations(p) {
  const finite = (x, a, b) => Number.isFinite(x) && x >= a && x <= b;
  const validScope = (s) =>
    s === "all" ||
    (typeof s === "string" && p.sections.some((x) => x.kind === s));
  return (
    (p.decorations === undefined ||
      (Array.isArray(p.decorations) &&
        p.decorations.length <= 20 &&
        p.decorations.every(
          (d) =>
            d &&
            typeof d.id === "string" &&
            assetById.get(d.assetId)?.usage === "decoration" &&
            validScope(d.scope) &&
            positions.includes(d.position) &&
            finite(d.size, 10, 100) &&
            finite(d.opacity, 0, 1) &&
            finite(d.rotation, -180, 180) &&
            typeof d.flip === "boolean",
        ))) &&
    (!p.background ||
      (assetById.get(p.background.assetId)?.usage === "background" &&
        validScope(p.background.scope) &&
        finite(p.background.opacity, 0, 1) &&
        finite(p.background.size, 80, 800)))
  );
}

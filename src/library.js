import studioAssets from "./studio-assets.json" with { type: "json" };
import commonsArt from "./commons-art.json" with { type: "json" };
import approvedCutouts from "./approved-cutouts.json" with { type: "json" };
import existingCutouts from "./existing-cutouts.json" with { type: "json" };
import { additionalLayouts } from "./layout-recipes.js";
export const assetUrl = (path) => path;
export const photo = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
export const photos = [
  ["photo-1519741497674-611481863552", "A celebration under the trees"],
  ["photo-1511285560929-80b456fea0bc", "A moment together"],
  ["photo-1519225421980-715cb0215aed", "Garden wedding details"],
  ["photo-1591604466107-ec97de577aff", "Wedding flowers"],
  ["photo-1511795409834-ef04bbd61622", "An evening to remember"],
  ["photo-1464366400600-7168b8af9bc3", "The reception"],
  ["photo-1583939003579-730e3918a45a", "A garden celebration"],
  ["photo-1523438885200-e635ba2c371e", "Together forever"],
  ["photo-1544078751-58fee2d8a03b", "A beautiful beginning"],
  ["photo-1478146896981-b80fe463b330", "Wedding table"],
  ["photo-1515934751635-c81c6bc9a2d8", "The wedding day"],
  ["photo-1529636798458-92182e662485", "Our forever"],
].map(([id, name], i) => ({
  id: `photo-${i}`,
  name,
  url: assetUrl(`/photos/photo-${i}.jpg`),
  originalUrl: photo(id),
  source: "Unsplash",
  sourceUrl: photo(id),
  kind: "Photography",
}));
export const pexelsPhotos = [
  1214566, 1024993, 169198, 265722, 1444442, 2959192, 2253870, 931796,
].map((id, i) => ({
  id: `pexels-${id}`,
  name: [
    "Golden hour vows",
    "The little details",
    "White roses",
    "Wedding rings",
    "Celebration",
    "Floral romance",
    "Forever together",
    "A joyful day",
  ][i],
  url: assetUrl(`/photos/pexels-${id}.jpg`),
  originalUrl: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`,
  source: "Pexels",
  sourceUrl: `https://www.pexels.com/photo/${id}/`,
  kind: "Photography",
}));
// Full photographs selected from Pinterest for layouts and the photo picker.
// Keep a link to the specific Pin with each image used on a wedding page.
export const pinterestPhotos = [
  ["pinterest-couple", "A quiet wedding portrait", "048b36de929782f4a218687ea3f0edaf", "830210512565349833", "1200x"],
  ["pinterest-lilies", "White lilies on silk", "5f4c1535665a49cb5fcadd28d211e663", "51861833204443204", "736x"],
  ["pinterest-bouquet", "Bridal bouquet in hand", "a3f516a4a66fc845a94907378efa87d1", "717268678202909436", "736x"],
  ["pinterest-reception", "Candlelit reception table", "e32b61f0853415c5cb402fab68bc96f9", "65794844550970410", "1200x"],
  ["pinterest-blue-reception", "Blue floral reception", "c6fb457d0968983c80b2e7e8ce41bdae", "723109283980380839", "736x"],
  ["pinterest-veil", "A kiss beneath the veil", "4d96b75e5baec8659950dea5cae8bf0b", "525091637828887854", "736x"],
  ["pinterest-motion", "Running into forever", "39042670352b971ef18c11c3b13b288a", "1101482021414220816", "1200x"],
].map(([id, name, imageId, pinId, size]) => ({
  id, name,
  url: `/photos/${id}.jpg`,
  originalUrl: `https://i.pinimg.com/${size}/${imageId.slice(0, 2)}/${imageId.slice(2, 4)}/${imageId.slice(4, 6)}/${imageId}.jpg`,
  source: "Pinterest",
  sourceUrl: `https://www.pinterest.com/pin/${pinId}/`,
  kind: "Photography",
}));
export const fontNames = [
  "Cormorant Garamond",
  "Playfair Display",
  "Lora",
  "DM Sans",
  "Bodoni Moda",
  "Libre Baskerville",
  "Italiana",
  "Gloock",
  "EB Garamond",
  "Prata",
  "Cinzel",
  "Marcellus",
  "Jost",
  "Montserrat",
  "Poppins",
  "Raleway",
  "Inter",
  "Nunito",
  "Quicksand",
  "Manrope",
  "Karla",
  "Work Sans",
  "Outfit",
  "Josefin Sans",
  "Rubik",
  "Urbanist",
  "Figtree",
  "Sora",
  "Mulish",
  "Cabin",
  "Barlow",
  "Albert Sans",
  "Archivo",
  "Asap",
  "Bitter",
  "Cardo",
  "Spectral",
  "Crimson Text",
  "Old Standard TT",
  "Alegreya",
  "Merriweather",
  "Noto Serif",
  "Noto Sans",
  "PT Serif",
  "PT Sans",
  "Vollkorn",
  "Sorts Mill Goudy",
  "Gentium Book Plus",
  "DM Serif Display",
  "DM Serif Text",
  "Yeseva One",
  "Forum",
  "Bellefair",
  "Parisienne",
  "Great Vibes",
  "Allura",
  "Sacramento",
  "Dancing Script",
  "Tangerine",
  "Alex Brush",
  "Caveat",
  "Satisfy",
  "Courgette",
  "Yellowtail",
  "Cookie",
  "Petit Formal Script",
  "Rouge Script",
  "Pinyon Script",
  "Mrs Saint Delafield",
  "WindSong",
  "Nanum Myeongjo",
  "Noto Serif Devanagari",
  "Noto Sans Devanagari",
  "Noto Serif Bengali",
  "Noto Serif Tamil",
  "Noto Serif Telugu",
  "Noto Serif Gujarati",
  "Noto Nastaliq Urdu",
  "Noto Serif Hebrew",
  "Amiri",
];
export const fonts = fontNames.map((name, i) => ({
  id: `font-${i}`,
  name,
  kind: i < 53 ? "Serif & sans" : i < 70 ? "Script" : "World languages",
}));
export const colorFamilies = [
  ["Olive & ivory", 78, 20],
  ["Sage garden", 105, 18],
  ["Terracotta", 17, 45],
  ["Rosewater", 345, 35],
  ["Ocean blue", 205, 38],
  ["Champagne", 39, 37],
  ["Marigold", 38, 70],
  ["Burgundy", 348, 42],
  ["Lavender", 270, 28],
  ["Forest", 145, 25],
  ["Midnight", 223, 28],
  ["Dusty blue", 210, 25],
  ["Peach", 24, 60],
  ["Lilac", 280, 33],
  ["Emerald", 161, 46],
  ["Ruby", 358, 55],
  ["Sandstone", 30, 24],
  ["Coral", 9, 61],
  ["Indigo", 246, 35],
  ["Mustard", 46, 58],
  ["Mauve", 315, 20],
  ["Pistachio", 85, 28],
  ["Slate", 209, 12],
  ["Mocha", 24, 22],
];
export const palettes = colorFamilies.flatMap(([name, h, s], i) =>
  Array.from({ length: 10 }, (_, j) => ({
    id: `palette-${i}-${j}`,
    name: `${name} ${["Dawn", "Soft", "Bloom", "Dusk", "Air", "Earth", "Glow", "Mist", "Velvet", "Classic"][j]}`,
    colors: [
      `hsl(${h} ${s}% ${25 + j * 3}%)`,
      `hsl(${h} ${s + 8}% ${66 + j * 2}%)`,
      `hsl(${(h + 25) % 360} ${s}% ${83 + j}%)`,
      `hsl(${h} ${Math.max(12, s - 8)}% ${96 - j * 0.4}%)`,
    ],
  })),
);
export const styleDefinitions = [
  [
    "Garden",
    "Olive & Ivory",
    "Botanical romance, naturally.",
    "Olivia & James",
    0,
    0,
    "botanical",
  ],
  [
    "Indian",
    "The Royal Affair",
    "A celebration rich in tradition.",
    "Aanya & Arjun",
    6,
    60,
    "royal",
  ],
  [
    "Minimalist",
    "Simply Us",
    "Less, but full of meaning.",
    "Emma & Oliver",
    1,
    160,
    "minimal",
  ],
  [
    "Beach",
    "Salt & Soul",
    "Meet us where the sea meets the sky.",
    "Isla & Noah",
    7,
    40,
    "coastal",
  ],
  [
    "Royal",
    "Palace Letters",
    "A love story fit for forever.",
    "Amelia & Henry",
    4,
    70,
    "royal",
  ],
  [
    "Modern",
    "Modern Romance",
    "For a love all your own.",
    "Alex & Jordan",
    10,
    100,
    "editorial",
  ],
  [
    "Traditional",
    "Timeless Vows",
    "Some things are forever.",
    "Charlotte & William",
    8,
    50,
    "classic",
  ],
  [
    "Bohemian",
    "Wild at Heart",
    "A little wild. A lot of love.",
    "Sage & River",
    6,
    20,
    "arch",
  ],
  [
    "Rustic",
    "Fields of Gold",
    "Rooted in love.",
    "Hazel & Finn",
    2,
    230,
    "botanical",
  ],
  [
    "Romantic",
    "Blush Notes",
    "Every day, I choose you.",
    "Sophie & Luca",
    3,
    30,
    "classic",
  ],
  [
    "Destination",
    "Somewhere Together",
    "The adventure begins with us.",
    "Mia & Leo",
    7,
    120,
    "coastal",
  ],
  [
    "Vintage",
    "Love, Always",
    "A beautiful kind of timeless.",
    "Evelyn & Theo",
    11,
    200,
    "arch",
  ],
  [
    "Whimsical",
    "Daydream Believers",
    "A little magic, a lifetime of us.",
    "Poppy & Kit",
    2,
    80,
    "botanical",
  ],
  [
    "Celestial",
    "Written in the Stars",
    "In every universe, you.",
    "Luna & Orion",
    0,
    180,
    "royal",
  ],
  [
    "City",
    "After Hours",
    "Our kind of city love.",
    "Charlie & Sam",
    10,
    220,
    "editorial",
  ],
  [
    "Cultural",
    "Woven Together",
    "Two stories. One beautiful beginning.",
    "Zara & Amir",
    4,
    150,
    "classic",
  ],
];
styleDefinitions.push(
  ["Persian", "Moonlit Jasmine", "Love beneath a thousand stars.", "Layla & Reza", 3, 180, "ornate"],
  ["South Asian", "Marigold Promise", "A joyful beginning, together.", "Meera & Kabir", 6, 60, "garland"],
  ["Muslim", "Saffron & Silk", "With love and blessings.", "Amina & Yusuf", 4, 140, "ornate"],
  ["Jewish", "Under the Chuppah", "A lifetime of dancing starts here.", "Leah & Daniel", 0, 50, "column"],
  ["Christian", "Grace & Joy", "Faith, hope, and forever.", "Grace & Matthew", 8, 80, "letter"],
  ["African", "Golden Gathering", "Rooted in love and community.", "Nia & Kofi", 10, 190, "poster"],
  ["East Asian", "Silk & Spring", "A beautiful new chapter.", "Yuna & Min", 3, 130, "column"],
  ["Desert", "Sunset Vows", "Where the sky turns gold.", "Aria & Eli", 7, 20, "poster"],
  ["Mountain", "Pine & Promise", "Forever, from here to the horizon.", "Rowan & Avery", 0, 90, "panorama"],
  ["Tropical", "Palm & Petal", "Our favorite adventure is us.", "Maya & Kai", 7, 160, "panorama"],
  ["Cottagecore", "The Little Garden", "Gather where love grows.", "Flora & Theo", 2, 10, "garland"],
  ["Art Deco", "Golden Hour", "A night made for forever.", "Rae & Jules", 10, 50, "deco"],
  ["Dark Academia", "The Last Page", "Our story continues.", "Iris & Adrian", 11, 100, "letter"],
  ["Fairytale", "Once Upon Us", "A little magic, a lot of love.", "Ella & Finn", 0, 30, "ornate"],
  ["Gothic", "Velvet Vows", "Love beyond the ordinary.", "Raven & Ash", 4, 70, "deco"],
  ["Retro", "Cherry on Top", "A love that feels like sunshine.", "Daisy & Max", 2, 170, "poster"],
);
const editionNames = ["Original", "Daylight", "Evening", "Keepsake", "Dawn", "Midnight", "Bloom", "Velvet", "Pearl", "Rose", "Golden", "Storybook", "Meadow", "Moonlight", "Summer", "Winter", "Heirloom", "Celebration"];
export const heroLayouts = ["botanical", "royal", "minimal", "coastal", "editorial", "classic", "arch", "split", "poster", "ornate", "garland", "letter", "column", "panorama", "deco", "gallery-wall", "filmstrip", "vignette", "album", "ribbon", "chapel", "sunset", "polaroid", "modernist"];
export const heroVariantLayouts = ["botanical", "split", "editorial", "royal", "minimal", "classic", "arch", "coastal", ...heroLayouts.filter((name) => !["botanical", "split", "editorial", "royal", "minimal", "classic", "arch", "coastal"].includes(name))];
export const templates = Array.from({ length: editionNames.length }, (_, v) =>
  styleDefinitions.map(
    ([style, name, tagline, couple, img, pal, layout], i) => ({
      id: `template-${i}-${v}`,
      name: v ? `${name} · ${editionNames[v]}` : name,
      style,
      tagline,
      couple,
      image: photos[(img + v) % photos.length].url,
      palette: palettes[(pal + v * 2) % palettes.length],
      font: fontNames[([0, 10, 6, 8, 4, 3, 1, 2, 12, 13, 5, 11, 7, 9, 22, 34][i % 16] + v * 2) % fontNames.length],
      layout: v === 0 ? layout : heroLayouts[(i + v * 3) % heroLayouts.length],
      variant: v,
      decorations: [{id:`template-decor-${i}-${v}`,assetId:`studio-${[0,18,24,28,50,51,52,62,64,67,68,69][(i+v)%12]}-${v%12}`,scope:"hero",position:v%2?"bottom-left":"top-right",size:25+(v%4)*6,opacity:.82,rotation:0,flip:false}],
      sections: [
        "hero",
        "story",
        "countdown",
        "schedule",
        "venue",
        "gallery",
        "rsvp",
        "faq",
      ].map((kind, k) => ({
        id: `${kind}-${v}`,
        kind,
        variant: (i + v + k) % 8,
      })),
      tags: [
        style,
        v === 2 ? "Evening" : v === 1 ? "Light" : "Romantic",
        layout,
      ],
    }),
  ),
).flat();
export const sectionTypes = [
  "hero",
  "story",
  "gallery",
  "schedule",
  "rsvp",
  "countdown",
  "venue",
  "registry",
  "travel",
  "accommodation",
  "faq",
  "wedding-party",
  "dress-code",
  "welcome",
  "quote",
  "contact",
  "menu",
  "ceremony",
  "thank-you",
  "footer",
];
export const layoutNames = [
  "Centered",
  "Split",
  "Editorial",
  "Framed",
  "Minimal",
  "Cards",
  "Soft arch",
  "Full bleed",
  "Timeline",
  "Mosaic",
  "Double border",
  "Side note",
  "Postcard",
  "Ribbon",
  "Two columns",
  "Inset",
  "Scalloped",
  "Portrait",
  "Spotlight",
  "Ruled",
  ...additionalLayouts.map((layout) => layout.name),
];
// Each entry has a content-specific composition, reviewed separately from the recipe grid.
export const curatedLayouts = [
  ["story", "Opening letter"], ["story", "Chapter divider"], ["story", "Portrait memoir"],
  ["gallery", "Wedding photo journal"], ["gallery", "Film contact sheet"], ["gallery", "Gallery diptych"],
  ["schedule", "Ceremony program"], ["schedule", "Evening timeline"], ["schedule", "Numbered agenda"],
  ["rsvp", "Invitation card"], ["rsvp", "Response slip"], ["rsvp", "Formal reply"],
  ["venue", "Destination feature"], ["venue", "Location postcard"], ["venue", "Arrival guide"],
  ["faq", "Guest notes"], ["faq", "Question index"], ["faq", "Open details"],
  ["countdown", "Save the date"], ["countdown", "Timepiece"], ["countdown", "Date window"],
  ["footer", "Colophon"], ["footer", "Final note"], ["footer", "Closing ribbon"],
].map(([kind, name], index) => ({
  id: `curated-${index}`, name: `${kind.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())} · ${name}`,
  kind, layout: name, variant: 80 + index, curated: true,
  ...([0, 1, 2].includes(index) ? { image: pinterestPhotos[[0, 6, 5][index]].url } : {}),
  ...(index === 3 ? { images: [0, 1, 2, 3].map((i) => pinterestPhotos[i].url) } : {}),
  ...(index === 4 ? { images: pinterestPhotos.map((photo) => photo.url) } : {}),
  ...(index === 5 ? { images: [pinterestPhotos[5].url, pinterestPhotos[6].url] } : {}),
  ...([12, 13].includes(index) ? { image: pinterestPhotos[index === 12 ? 4 : 3].url } : {}),
}));
export const sections = sectionTypes.flatMap((kind) =>
  (kind === "hero" ? heroVariantLayouts.map((name) => name.replaceAll("-", " ")) : layoutNames).map((layout, variant) => ({
    id: `${kind}-${variant}`,
    name: `${kind.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())} · ${layout}`,
    kind,
    variant,
    layout,
    ...(kind === "hero" ? { heroLayout: heroVariantLayouts[variant] } : {}),
  })),
).concat(curatedLayouts);
export function storedSectionChoice(item) {
  const { id, kind, variant } = item;
  return {
    id: item.id,
    kind,
    variant: variant <= 7 ? variant : 0,
    ...(variant > 7 ? { layoutId: id } : {}),
    ...(kind === "hero" ? { heroLayout: heroVariantLayouts[variant] && variant < 8 ? heroVariantLayouts[variant] : "botanical" } : {}),
    ...(item.image ? { image: item.image } : {}),
    ...(item.images ? { images: item.images } : {}),
  };
}
export function effectiveSectionVariant(section) {
  const choice = section.layoutId && sections.find((x) => x.id === section.layoutId && x.kind === section.kind);
  return choice ? choice.variant : section.variant;
}
export function normalizeLayoutProject(project) {
  const savedHero = project.layout;
  return {
    ...project,
    layout: heroLayouts.slice(0, 16).includes(project.layout) ? project.layout : "botanical",
    sections: (project.sections || []).map((section) => {
      const next = { ...section };
      if (next.kind === "hero" && !next.layoutId && !next.heroLayout && heroVariantLayouts.indexOf(savedHero) >= 16) {
        next.layoutId = `hero-${heroVariantLayouts.indexOf(savedHero)}`;
      }
      if (next.variant > 7) {
        next.layoutId ||= `${next.kind}-${next.variant}`;
        next.variant = 0;
      }
      if (next.kind === "hero" && next.heroLayout && !heroLayouts.slice(0, 16).includes(next.heroLayout)) {
        next.layoutId ||= `hero-${heroVariantLayouts.indexOf(next.heroLayout)}`;
        next.heroLayout = "botanical";
      }
      return next;
    }),
  };
}
export const motifNames = [
  "Petal",
  "Botanical",
  "Sunburst",
  "Arch",
  "Constellation",
  "Wave",
  "Diamond",
  "Ring",
  "Daisy",
  "Fan",
  "Scallop",
  "Grid",
  "Confetti",
  "Heart",
  "Laurel",
  "Paisley",
  "Lotus",
  "Bow",
  "Sparkle",
  "Leaf",
];
export function motifSvg(index, color = "#70795c") {
  color = String(color).replace(/[<>"'&]/g, "");
  const kind = index % 20,
    seed = Math.floor(index / 20);
  const stroke = `stroke="${color}" stroke-width="1.4" fill="none"`;
  let shapes = "";
  if (kind === 13)
    shapes = '<path d="M50 78C-10 39 26 9 50 34C74 9 110 39 50 78Z"/>';
  else if (kind === 3)
    shapes =
      '<path d="M20 90V42a30 30 0 0 1 60 0v48M28 90V43a22 22 0 0 1 44 0v47M12 90h76"/>';
  else if (kind === 7)
    shapes =
      '<circle cx="40" cy="54" r="24"/><circle cx="61" cy="54" r="24"/><path d="m48 25 9-12 9 12"/>';
  else if (kind === 17)
    shapes =
      '<path d="M50 48C-10-15 0 90 50 48C110-15 100 90 50 48L30 90M50 48l20 42"/><circle cx="50" cy="48" r="5"/>';
  else if ([1, 14, 19].includes(kind)) {
    shapes = '<path d="M49 92Q62 45 43 10"/>';
    for (let n = 0; n < 6; n++)
      shapes += `<ellipse cx="${n % 2 ? 58 : 38}" cy="${20 + n * 11}" rx="${10 + (seed % 4)}" ry="4" transform="rotate(${n % 2 ? -40 : 40} ${n % 2 ? 58 : 38} ${20 + n * 11})"/>`;
  } else if (kind === 5) {
    for (let n = 0; n < 6; n++)
      shapes += `<path d="M5 ${20 + n * 12}q22-20 45 0t45 0"/>`;
  } else if (kind === 11) {
    for (let n = 0; n < 6; n++)
      shapes += `<path d="M${10 + n * 16} 10v80M10 ${10 + n * 16}h80"/>`;
  } else if (kind === 6)
    shapes = '<path d="M50 8 88 50 50 92 12 50ZM50 8v84M12 50h76"/>';
  else if ([4, 12, 18].includes(kind)) {
    for (let n = 0; n < 7; n++) {
      const x = 12 + ((n * 37 + seed * 7) % 75),
        y = 12 + ((n * 23 + seed * 3) % 75);
      shapes += `<path d="M${x - 5} ${y}h10M${x} ${y - 5}v10"/>`;
    }
  } else {
    const count = 5 + (kind % 8);
    for (let n = 0; n < count; n++)
      shapes += `<ellipse cx="50" cy="29" rx="${6 + (kind % 7) + (seed % 3)}" ry="${17 + (seed % 5)}" transform="rotate(${(n * 360) / count} 50 50)"/>`;
    shapes += '<circle cx="50" cy="50" r="7"/>';
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g ${stroke} transform="rotate(${seed * 7} 50 50)">${shapes}</g></svg>`;
}
const originalAssets = colorFamilies
  .flatMap(([family, h, s], j) =>
    motifNames.map((name, i) => ({
      id: `asset-${j}-${i}`,
      name: `${family} ${name}`,
      kind: "Illustrations",
      index: j * 20 + i,
      color: `hsl(${h} ${s}% 38%)`,
      source: "Voweb original",
      sourceUrl: null,
    })),
  )
  .concat(photos, pexelsPhotos, pinterestPhotos);
export const assets = [
  ...commonsArt
    .filter((a) => approvedCutouts.includes(a.id) || existingCutouts.includes(a.id))
    .map((a) => ({
      ...a,
      kind: a.kind === "Floral archive" ? "Flowers" : "Cute details",
      style: a.kind === "Floral archive" ? "Vintage botanicals" : undefined,
      url: approvedCutouts.includes(a.id)
        ? `/cutouts/${a.id}.png`
        : `/previews/${a.url.split("/").at(-1)}`,
      format: "PNG",
      transparent: true,
    })),
  ...studioAssets
    .filter((a) => a.kind !== "Vintage botanicals")
    .map((a) => ({ ...a, url: assetUrl(a.url) })),
  ...originalAssets,
];
// Existing websites may reference an archive image removed from the picker.
// Keep those references resolvable without offering the scan as a new decoration.
export const assetById = new Map([
  ...commonsArt.map((a) => [a.id, { ...a, url: `/previews/${a.url.split("/").at(-1)}` }]),
  ...studioAssets.map((a) => [a.id, { ...a, url: assetUrl(a.url) }]),
  ...assets.map((a) => [a.id, a]),
]);
export const studioCount = assets.filter((a) => a.usage === "decoration").length;
export const assetCategories = [
  "Flowers",
  "Bouquets",
  "Cute details",
  "Bows & ribbons",
  "Greenery",
  "Frames & borders",
  "Patterns",
  "Backgrounds",
  "Vintage botanicals",
  "Photography",
  "Illustrations",
];
const romanceNames = [
  "Petal Poetry",
  "Something Blue",
  "Love Letters",
  "Meadow Muse",
  "Chérie",
  "Ribbon & Rose",
  "The Secret Garden",
  "The Bow Edit",
];
const romanceDecor = [
  "garden-watercolor-wreath",
  "studio-7-2",
  "redoute-bouquet-cutout",
  "studio-19-5",
  "studio-24-0",
  "studio-18-1",
  "studio-29-7",
  "studio-25-0",
];
const romanceBackground = [
  "studio-46-0",
  "studio-36-2",
  "studio-46-8",
  "studio-45-5",
  "studio-39-0",
  "studio-48-1",
  "studio-44-7",
  "studio-37-0",
];
const romancePalettes = [
  ["#855b68", "#cba4b1", "#f5dfe6", "#fff9fa"],
  ["#49677d", "#a2c1d6", "#ddebf2", "#f8fbff"],
  ["#74564c", "#c3a688", "#f1e6d3", "#fdfaf2"],
  ["#70744e", "#b5bd8b", "#f5edc9", "#fffdf3"],
  ["#914e65", "#d3a3b5", "#f6e0e8", "#fff7fa"],
  ["#835c68", "#b88b9a", "#f3dfe5", "#fff9fa"],
  ["#596a4c", "#a3b692", "#e3ead7", "#fbfcf6"],
  ["#995e73", "#d4a6b5", "#f6e1e9", "#fff9fb"],
];
templates.unshift(
  ...romanceNames.map((name, i) => ({
    ...structuredClone(templates[i % templates.length]),
    id: "romance-" + i,
    name,
    style: i === 3 || i === 6 ? "Garden" : i === 2 ? "Vintage" : "Romantic",
    tagline: [
      "Love, in full bloom.",
      "A little blue. A lifetime of you.",
      "To the one I love, always.",
      "Wildflowers and forever.",
      "Mon amour, pour toujours.",
      "Tied together, beautifully.",
      "Meet me where the flowers grow.",
      "Wrapped up in love.",
    ][i],
    layout: i === 0 ? "minimal" : i % 2 ? "arch" : "classic",
    palette: { id: "romance-palette-" + i, name, colors: romancePalettes[i] },
    font: [
      "Cormorant Garamond",
      "Lora",
      "Libre Baskerville",
      "Italiana",
      "Pinyon Script",
      "Cormorant Garamond",
      "Gloock",
      "Parisienne",
    ][i],
    decorations: [
      {
        id: "romance-decor-" + i,
        assetId: romanceDecor[i],
        scope: "hero",
        position: i === 0 ? "frame" : i === 4 ? "top-center" : "bottom-left",
        size: i === 0 ? 90 : i === 4 ? 28 : 38,
        opacity: i === 0 ? 0.65 : 1,
        rotation: 0,
        flip: false,
      },
    ],
    background: {
      assetId: romanceBackground[i],
      scope: "all",
      opacity: 0.22,
      size: 280,
    },
    tags: ["Romantic", "Floral", "New collection"],
  })),
);
export const catalog = {
  Templates: templates,
  Sections: sections,
  "Color palettes": palettes,
  Typography: fonts,
  "Photos & assets": assets,
};
export const libraryCount = Object.values(catalog).reduce(
  (n, v) => n + v.length,
  0,
);
export function createProject(template) {
  return {
    id: crypto.randomUUID(),
    templateId: template.id,
    name: template.name,
    couple: template.couple,
    decorations: structuredClone(template.decorations || []),
    background: template.background
      ? structuredClone(template.background)
      : null,
    date: "2027-06-21",
    location: "Villa Balbiano, Lake Como",
    tagline: template.tagline,
    story:
      "It started with a hello, became our favorite adventure, and led us here. We cannot wait to celebrate this next chapter with our favorite people.",
    email: "",
    registry: "",
    schedule:
      "3:00 PM | The ceremony\n4:30 PM | Cocktails & conversation\n6:00 PM | Dinner under the stars\n8:00 PM | Dance the night away",
    faq: "What should I wear? | Garden party formal. Wear something you feel wonderful in.\nCan I bring a plus one? | Please refer to the names on your invitation.\nWhen should I RSVP? | Please let us know one month before the wedding.",
    travel:
      "The nearest airport is Milan Malpensa. We recommend booking your transport in advance.",
    accommodation:
      "Stay close to the celebration. Contact us for our favorite nearby hotels and guest houses.",
    menu: "A seasonal feast, thoughtfully prepared. Please share dietary requirements with your RSVP.",
    ceremony: "Join us as we exchange vows, surrounded by the people we love.",
    dressCode: "Garden party formal",
    party: "Our favorite people, standing by our side.",
    welcome:
      "We are so happy you are here. This is where you will find all the little details for our big day.",
    quote: "All along, there was some invisible string tying you to me.",
    thanks: "Thank you for being part of our forever.",
    image: template.image,
    gallery: [photos[1].url, photos[2].url, photos[8].url],
    palette: template.palette.colors,
    font: template.font,
    layout: heroLayouts.slice(0, 16).includes(template.layout) ? template.layout : "botanical",
    sections: structuredClone(template.sections).map((section) => section.kind === "hero" && !heroLayouts.slice(0, 16).includes(template.layout)
      ? { ...section, layoutId: `hero-${heroVariantLayouts.indexOf(template.layout)}` }
      : section),
    updatedAt: Date.now(),
  };
}

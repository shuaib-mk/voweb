import studioAssets from "./studio-assets.json" with { type: "json" };
import commonsArt from "./commons-art.json" with { type: "json" };
import approvedCutouts from "./approved-cutouts.json" with { type: "json" };
import existingCutouts from "./existing-cutouts.json" with { type: "json" };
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
// Discovered on Unsplash's Pinterest board; downloaded from the original
// Unsplash page under its free photo license, not from Pinterest's CDN.
export const pinterestPhotos = [{
  id: "pinterest-unsplash-floral",
  name: "Soft pastel flowers — Planet Volumes",
  url: assetUrl("/photos/pinterest-unsplash-floral.jpg"),
  originalUrl: photo("photo-1782240930962-fed13d7f53a9"),
  source: "Unsplash",
  sourceUrl: "https://unsplash.com/photos/abstract-blurred-flowers-in-soft-pastel-colors-vT4PzlxQsPg",
  pinterestUrl: "https://www.pinterest.com/pin/526147168990916245/",
  kind: "Photography",
}];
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
const heroLayouts = ["botanical", "royal", "minimal", "coastal", "editorial", "classic", "arch", "split", "poster", "ornate", "garland", "letter", "column", "panorama", "deco", "gallery-wall"];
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
];
export const sections = sectionTypes.flatMap((kind) =>
  layoutNames.map((layout, variant) => ({
    id: `${kind}-${variant}`,
    name: `${kind.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())} · ${layout}`,
    kind,
    variant,
    layout,
  })),
);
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
// Curated complete sites. Each entry uses the same renderer, editor and export path
// as the original templates, with a deliberately paired photograph and composition.
const curatedDesigns = [
  // name, style, tagline, couple, photograph, colors, type, hero, artwork
  ["The Orchard", "Garden", "A day to grow together.", "Clara & Elias", 0, ["#394d3b", "#a7b899", "#e5ebd9", "#fcfbf5"], "Cormorant Garamond", "botanical", "garden-watercolor-wreath"],
  ["Olive Grove", "Garden", "Under the trees, with you.", "Nina & Luca", 6, ["#384c40", "#b5bda0", "#ecebd9", "#fffdf8"], "Forum", "column", "studio-7-2"],
  ["Wild Fern", "Garden", "A little wild, always ours.", "Ivy & Rowan", 2, ["#304f43", "#98aa81", "#d9e3cf", "#f8f9f2"], "Cardo", "panorama", "studio-29-7"],
  ["White Peony", "Garden", "In full bloom, together.", "Ada & Finn", 14, ["#665b4f", "#d3c6ad", "#f2ede1", "#fffcf7"], "Bellefair", "garland", "redoute-bouquet-cutout"],
  ["The Editorial", "Modern", "Our favorite story starts here.", "Alex & Morgan", 10, ["#252827", "#a3aaa4", "#e4e7e1", "#fafaf6"], "Bodoni Moda", "editorial", null],
  ["Gallery No. 01", "Modern", "A love in every frame.", "Jamie & Taylor", 12, ["#30302e", "#b6b2aa", "#e8e4dd", "#ffffff"], "Gloock", "gallery-wall", null],
  ["The Modernist", "Minimalist", "Just us. And everyone we love.", "Mila & Theo", 8, ["#303938", "#9fb4af", "#e2e8e4", "#fdfdf9"], "Italiana", "split", null],
  ["Quiet Hours", "Minimalist", "Everything that matters, here.", "Ari & Sam", 7, ["#4b4a44", "#bbb8aa", "#eeece5", "#fffefa"], "DM Sans", "minimal", null],
  ["Ink & Ivory", "Minimalist", "The beginning of forever.", "Emma & Noah", 11, ["#24292c", "#aeb7b8", "#e9edeb", "#ffffff"], "Libre Baskerville", "letter", null],
  ["Soft Focus", "Romantic", "All roads led to you.", "Sophie & Leo", 17, ["#704d59", "#c3a0a8", "#f2dfe2", "#fff9f7"], "Cormorant Garamond", "arch", "studio-19-5"],
  ["Rosewater", "Romantic", "A thousand little moments.", "Ella & Henry", 9, ["#815f64", "#d4adb0", "#f5e5e3", "#fffaf8"], "Pinyon Script", "classic", "studio-18-1"],
  ["Blush & Bloom", "Romantic", "Together is our favorite place.", "Maya & Oliver", 3, ["#88596a", "#d8acbd", "#f5e2e9", "#fff9fa"], "Playfair Display", "ornate", "redoute-bouquet-cutout"],
  ["Love in Lavender", "Romantic", "Meet us where the light is.", "Lila & Ben", 2, ["#635a7c", "#b6aecb", "#e8e4f1", "#fcfaff"], "Lora", "garland", "studio-24-0"],
  ["Azure Coast", "Beach", "To the sea, and to you.", "Isla & Kai", 18, ["#24536a", "#8cb6c7", "#dcecf0", "#f9fcfb"], "Jost", "coastal", null],
  ["Sea Glass", "Beach", "Forever looks like this.", "Marina & Luca", 1, ["#315b58", "#9ec3b8", "#dcebe4", "#fcfcf7"], "Cormorant Garamond", "column", "studio-7-2"],
  ["The Riviera", "Destination", "One beautiful journey together.", "Cleo & Nico", 6, ["#315773", "#a2c5d5", "#e3eff3", "#fffdf7"], "Marcellus", "panorama", null],
  ["Sunlit Shore", "Destination", "Come away with us.", "Zoe & Max", 0, ["#6e6247", "#d3b98b", "#f3ead6", "#fffdf6"], "DM Serif Display", "split", "studio-7-2"],
  ["Terracotta Table", "Rustic", "Good food, good friends, great love.", "June & Miles", 13, ["#834b37", "#c79575", "#efddc8", "#fdf8ee"], "Alegreya", "poster", "studio-19-5"],
  ["Harvest Moon", "Rustic", "Gather here, stay awhile.", "Hazel & Cole", 9, ["#694b37", "#b89a69", "#e9dfc8", "#fcf8ef"], "Vollkorn", "letter", "studio-7-2"],
  ["Golden Meadow", "Bohemian", "For the love of a lifetime.", "Sage & River", 6, ["#726040", "#c7a86e", "#eee0bf", "#fffaf0"], "Caveat", "botanical", "studio-29-7"],
  ["Desert Light", "Desert", "Beneath the wide open sky.", "Aria & Eli", 8, ["#8a4a39", "#d39c77", "#f2ddc9", "#fff8f1"], "Prata", "panorama", null],
  ["Velvet Evening", "Gothic", "To love, and to the night.", "Raven & Ash", 4, ["#3a2731", "#9c6f7a", "#d8bec1", "#f9f2ef"], "Cinzel", "deco", "studio-24-0"],
  ["After Dark", "City", "Meet us after the lights come on.", "Charlie & Reese", 10, ["#242c3b", "#8595a4", "#d7dce2", "#f8f7f4"], "Bodoni Moda", "editorial", null],
  ["The Blue Hour", "City", "One night, all our people.", "Avery & Jordan", 11, ["#243851", "#7e99ae", "#dbe6ea", "#f9faf8"], "Marcellus", "gallery-wall", null],
  ["Champagne Club", "Art Deco", "A toast to everything ahead.", "Rae & Jules", 16, ["#473b2d", "#bea579", "#efe4cb", "#fffaf0"], "Italiana", "deco", "studio-24-0"],
  ["Heirloom", "Vintage", "A love for the ages.", "Evelyn & Theo", 8, ["#5c5149", "#b9a58e", "#e7dac8", "#faf6ed"], "Old Standard TT", "letter", "redoute-bouquet-cutout"],
  ["Pressed Flowers", "Vintage", "A little note from our hearts.", "Rose & Arthur", 3, ["#615c49", "#b7ad80", "#eae6ce", "#fffdf4"], "Sorts Mill Goudy", "classic", "garden-watercolor-wreath"],
  ["Marigold Morning", "South Asian", "Together, with every blessing.", "Meera & Kabir", 15, ["#78422e", "#e3a742", "#f8e3b9", "#fffbf1"], "Noto Serif Devanagari", "garland", "studio-18-1"],
  ["Jasmine Night", "Persian", "Under the same moon, always.", "Layla & Reza", 4, ["#344351", "#b4a47f", "#e9dfc9", "#faf8f1"], "Amiri", "ornate", "studio-24-0"],
  ["Silk Lantern", "East Asian", "A new chapter in spring.", "Yuna & Min", 3, ["#6c3d3d", "#c59489", "#ebd5c7", "#fffaf3"], "Nanum Myeongjo", "column", "studio-7-2"],
  ["Under the Stars", "Jewish", "For joy, for love, for life.", "Leah & Daniel", 0, ["#334860", "#99afc2", "#e0e7ea", "#fffdf7"], "Noto Serif Hebrew", "royal", "studio-24-0"],
  ["Golden Gathering", "African", "Our people, our joy, our day.", "Nia & Kofi", 19, ["#60402b", "#c7924b", "#efdab3", "#fff9ed"], "DM Serif Display", "poster", "studio-19-5"],
  ["Pine & Stone", "Mountain", "With you, anywhere.", "Rowan & Avery", 0, ["#334e49", "#93aaa0", "#dce7de", "#f9fbf6"], "Spectral", "panorama", "studio-29-7"],
  ["Citrus Garden", "Tropical", "A bright beginning.", "Maya & Kai", 2, ["#48634b", "#b5bc69", "#ebedc8", "#fffdf4"], "Yeseva One", "split", "studio-7-2"],
  ["Cherry Jubilee", "Retro", "Let the good times begin.", "Daisy & Max", 4, ["#9c3c48", "#e6a19a", "#f7d9ce", "#fffcf4"], "DM Serif Display", "poster", "studio-25-0"],
  ["Candlelit Chapel", "Traditional", "With all our love and gratitude.", "Grace & Matthew", 8, ["#4b4d3d", "#b8b69e", "#ebe8d9", "#fffdf7"], "Libre Baskerville", "royal", "studio-24-0"],
  ["The First Dance", "Whimsical", "The best part is you.", "Poppy & Kit", 1, ["#614b6c", "#c5a8c6", "#f1e2eb", "#fffafa"], "Dancing Script", "gallery-wall", "studio-18-1"],
  ["Moon & Mirth", "Celestial", "In every universe, together.", "Luna & Orion", 11, ["#343652", "#9b96b9", "#e3e1f0", "#fbfaff"], "Cinzel", "deco", "studio-24-0"],
  ["The Sunday Garden", "Cottagecore", "Come as you are, stay for cake.", "Flora & Theo", 9, ["#53634a", "#b4bf91", "#e9edcf", "#fffdf3"], "Alegreya", "botanical", "garden-watercolor-wreath"],
  ["Evergreen Promise", "Garden", "Always in our element.", "Fern & Ellis", 0, ["#263f36", "#8da997", "#d9e7d9", "#f8faf4"], "Cardo", "arch", "studio-29-7"],
];
const curatedEditions = [
  ["Original", null], ["Olive", 0], ["Champagne", 5],
  ["Midnight", 10], ["Rose", 3], ["Blue", 11],
  ["Burgundy", 7], ["Sand", 16], ["Emerald", 14],
  ["Lavender", 8], ["Terracotta", 2],
];
const curatedFonts = [
  "Cormorant Garamond", "Italiana", "Gloock", "Lora", "Marcellus",
  "Prata", "Cardo", "DM Serif Display", "Libre Baskerville", "Jost",
  "Playfair Display", "Bodoni Moda", "Forum", "Spectral", "Alegreya",
];
templates.unshift(...curatedEditions.flatMap(([edition, family], v) => curatedDesigns.map(([name, style, tagline, couple, image, colors, font, layout, artwork], i) => ({
  ...structuredClone(templates[(i + 8) % templates.length]),
  id: v ? `curated-${i}-${v}` : `curated-${i}`,
  name: v ? `${name} · ${edition}` : name,
  style,
  tagline,
  couple,
  image: [...photos, ...pexelsPhotos][v ? (image + v * 3) % 20 : image].url,
  palette: { id: `curated-palette-${i}-${v}`, name: `${name} ${edition}`, colors: v ? palettes[family * 10 + i % 10].colors : colors },
  font: v ? curatedFonts[(i + v * 3) % curatedFonts.length] : font,
  layout: v ? heroLayouts[(heroLayouts.indexOf(layout) + v * 3) % heroLayouts.length] : layout,
  variant: v,
  decorations: artwork ? [{ id: `curated-decor-${i}-${v}`, assetId: artwork, scope: "hero", position: (i + v) % 3 === 0 ? "top-right" : "bottom-left", size: (i + v) % 3 === 0 ? 32 : 25, opacity: .8, rotation: 0, flip: false }] : [],
  background: null,
  gallery: i % 5 === 3
    ? [pinterestPhotos[0].url, photos[(image + 1) % photos.length].url, pexelsPhotos[i % pexelsPhotos.length].url]
    : undefined,
  sections: ["hero", "story", "countdown", "schedule", "venue", "gallery", "rsvp", "faq"].map((kind, k) => ({
    id: `curated-${i}-${v}-${kind}`,
    kind,
    variant: [(i + v) % 8, (i + v + 2) % 8, (i + v + 4) % 8, (i + v + 1) % 8, (i + v + 5) % 8, (i + v + 3) % 8, (i + v + 6) % 8, (i + v + 7) % 8][k],
  })),
  tags: [style, "Curated collection", edition],
}))));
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
    gallery: template.gallery ? structuredClone(template.gallery) : [photos[1].url, photos[2].url, photos[8].url],
    palette: template.palette.colors,
    font: template.font,
    layout: template.layout,
    sections: structuredClone(template.sections),
    updatedAt: Date.now(),
  };
}

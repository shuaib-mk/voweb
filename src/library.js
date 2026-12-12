import { herbarium } from "./herbarium.js";
import extraPhotos from "./extra-photos.json" with { type: "json" };
import gardenFonts from "./garden-fonts.json" with { type: "json" };
import directions from "./directions.json" with { type: "json" };
import { pairings } from "./typography.js";
import studioAssets from "./studio-assets.json" with { type: "json" };
import commonsArt from "./commons-art.json" with { type: "json" };
import approvedCutouts from "./approved-cutouts.json" with { type: "json" };
import existingCutouts from "./existing-cutouts.json" with { type: "json" };
import { additionalLayouts } from "./layout-recipes.js";
import atelierAssets from "./atelier-assets.json" with { type: "json" };
import galleryAtelierPhotos from "./atelier-photos.json" with { type: "json" };
import keepsakeAssets from "./keepsake-assets.json" with { type: "json" };
import weddingPhotography from "./assets-photography.json" with { type: "json" };
import { studioDirections } from "./studio-collection.js";
import { newDesigns, newDesignPalettes } from "./next-designs.js";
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
})).concat([{
  id: "pinterest-unsplash-floral",
  name: "Soft pastel flowers — Planet Volumes",
  url: assetUrl("/photos/pinterest-unsplash-floral.jpg"),
  originalUrl: photo("photo-1782240930962-fed13d7f53a9"),
  source: "Unsplash",
  sourceUrl: "https://unsplash.com/photos/abstract-blurred-flowers-in-soft-pastel-colors-vT4PzlxQsPg",
  pinterestUrl: "https://www.pinterest.com/pin/526147168990916245/",
  kind: "Photography",
}]);
// Individually reviewed for the Atelier collection. The source pages are kept
// with each bundled image so the editor can show the original photo credit.
export const atelierPhotos = [
  ["pexels-30760098", "A colorful garden portrait", "Pexels", "https://www.pexels.com/photo/outdoor-wedding-portrait-with-vibrant-bouquet-30760098/"],
  ["pexels-14216341", "A couple in rose and blue", "Pexels", "https://www.pexels.com/photo/bride-and-groom-with-bouquet-in-park-14216341/"],
  ["pexels-35546930", "A quiet embrace in the garden", "Pexels", "https://www.pexels.com/photo/romantic-outdoor-wedding-portrait-of-a-couple-35546930/"],
  ["pexels-16866919", "Under the flowering arch", "Pexels", "https://www.pexels.com/photo/portrait-of-newlywed-couple-in-garden-16866919/"],
  ["pexels-34317963", "A classic garden portrait", "Pexels", "https://www.pexels.com/photo/elegant-outdoor-wedding-portrait-of-bride-and-groom-34317963/"],
  ["pexels-29768159", "Bride among the trees", "Pexels", "https://www.pexels.com/photo/elegant-outdoor-bridal-portrait-in-garden-setting-29768159/"],
  ["unsplash-monochrome", "A walk together in black and white", "Unsplash", "https://unsplash.com/photos/a-bride-and-groom-walking-together-in-black-and-white-rf2KU78yvgI", "photo-1780291116341-1eb2bfb8e6ba"],
  ["unsplash-marigold", "Henna and marigold details", "Unsplash", "https://unsplash.com/photos/couple-holding-hands-with-henna-and-marigold-flowers-N1KLW-J5IsY", "photo-1771992230867-6478af331c26"],
  ["unsplash-sunset", "A wedding at sunset", "Unsplash", "https://unsplash.com/photos/couple-in-wedding-attire-on-a-beach-at-sunset-ejUtbAi71_s", "photo-1768611259479-0f5ad277fa41"],
].map(([id, name, source, sourceUrl, unsplashId]) => ({
  id: `atelier-${id}`,
  name,
  source,
  sourceUrl,
  originalUrl: unsplashId ? photo(unsplashId) : `https://images.pexels.com/photos/${id.slice(7)}/pexels-photo-${id.slice(7)}.jpeg?auto=compress&cs=tinysrgb&w=1200`,
  url: assetUrl(`/photos/curated-${id.replace("unsplash-", "")}.jpg`),
  kind: "Photography",
}));
const originalFonts = [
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
  "Barlow Condensed",
  "Bebas Neue",
  "DM Mono",
  "Eczar",
  "Fraunces",
  "IBM Plex Sans",
  "Lato",
  "Oswald",
  "Roboto",
  "Space Grotesk",
];
export const fontNames = [...originalFonts, ...pairings.map(({ name }) => name), ...gardenFonts.map(([name]) => name)];
export const fonts = originalFonts.map((name, i) => ({
  id: `font-${i}`,
  name,
  kind: i < 53 ? "Serif & sans" : i < 70 ? "Script" : i < 80 ? "World languages" : "Modern & display",
})).concat(pairings, gardenFonts.map(([name, kind, slug]) => ({
  id: `garden-font-${slug}`,
  name,
  kind,
  source: "Google Fonts",
  sourceUrl: `https://github.com/google/fonts/tree/main/ofl/${slug}`,
  license: "SIL Open Font License 1.1",
  licenseUrl: `/fonts/licenses/extra-${slug}.txt`,
})));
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
// Companion hues follow colorFamilies: e.g. olive with clay, ocean with sand.
const companionHues = [21, 348, 167, 108, 36, 212, 348, 38, 87, 31, 43, 13,
  187, 153, 39, 169, 198, 191, 31, 211, 151, 17, 32, 107];
// The four roles are ink, accent, wash and paper. Keep the ink dark enough
// for text on both surfaces even when the family is a bright yellow.
const paletteEditions = [
  ["Dawn", 22, 68, 92, 98, "warm"],
  ["Soft", 25, 76, 94, 97, "tone"],
  ["Bloom", 20, 58, 91, 99, "pair"],
  ["Dusk", 14, 56, 87, 95, "cool"],
  ["Air", 23, 80, 96, 100, "cool"],
  ["Earth", 19, 46, 89, 96, "warm"],
  ["Glow", 17, 63, 93, 98, "gold"],
  ["Mist", 24, 71, 90, 96, "cool"],
  ["Velvet", 12, 43, 86, 97, "pair"],
  ["Classic", 18, 65, 95, 99, "tone"],
];
export const palettes = colorFamilies.flatMap(([name, h, s], i) =>
  paletteEditions.map(([edition, ink, accent, wash, paper, mode], j) => {
    const secondary = { warm: 23, cool: 211, pair: companionHues[i], gold: 42, tone: h }[mode];
    return {
      id: `palette-${i}-${j}`,
      name: `${name} ${edition}`,
      colors: [
        `hsl(${h} ${Math.min(s, 36)}% ${ink}%)`,
        `hsl(${secondary} ${mode === "gold" ? 56 : s + 8}% ${accent}%)`,
        `hsl(${h} ${s}% ${wash}%)`,
        `hsl(${secondary} ${Math.max(12, s - 8)}% ${paper}%)`,
      ],
    };
  }),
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
export const heroLayouts = ["botanical", "royal", "minimal", "coastal", "editorial", "classic", "arch", "split", "poster", "ornate", "garland", "letter", "column", "panorama", "deco", "gallery-wall", "filmstrip", "vignette", "album", "ribbon", "chapel", "sunset", "polaroid", "modernist", "folio", "cinema", "coverline", "diptych-cover", "terrace", "silver-screen", "notebook", "archive"];
export const heroVariantLayouts = ["botanical", "split", "editorial", "royal", "minimal", "classic", "arch", "coastal", ...heroLayouts.filter((name) => !["botanical", "split", "editorial", "royal", "minimal", "classic", "arch", "coastal"].includes(name))];
const directlyValidHeroLayouts = new Set([...heroLayouts.slice(0, 16), "folio", "cinema", "chapel", "ribbon", "coverline", "diptych-cover", "terrace", "silver-screen", "notebook", "archive"]);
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
      font: fontNames[([0, 10, 6, 8, 4, 3, 1, 2, 12, 13, 5, 11, 7, 9, 22, 34][i % 16] + v * 2) % originalFonts.length],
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
  id: `section-curated-${index}`, name: `${kind.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())} · ${name}`,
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
    ...(kind === "hero" ? { heroLayout: directlyValidHeroLayouts.has(heroVariantLayouts[variant]) ? heroVariantLayouts[variant] : "botanical" } : {}),
    ...(item.image ? { image: item.image } : {}),
    ...(item.images ? { images: item.images } : {}),
  };
}
export function effectiveSectionVariant(section) {
  const layoutId = section.layoutId?.replace(/^(?:curated|curated-section)-(\d+)$/, "section-curated-$1");
  const choice = layoutId && sections.find((x) => x.id === layoutId && x.kind === section.kind);
  return choice ? choice.variant : section.variant;
}
export function normalizeLayoutProject(project) {
  const savedHero = project.layout;
  return {
    ...project,
    layout: directlyValidHeroLayouts.has(project.layout) ? project.layout : "botanical",
    sections: (project.sections || []).map((section) => {
      const next = { ...section };
      if (/^(?:curated|curated-section)-\d+$/.test(next.layoutId || "")) {
        next.layoutId = next.layoutId.replace(/^(?:curated-section|curated)-(\d+)$/, "section-curated-$1");
      }
      if (next.kind === "hero" && !next.layoutId && !next.heroLayout && !directlyValidHeroLayouts.has(savedHero) && heroVariantLayouts.indexOf(savedHero) >= 16) {
        next.layoutId = `hero-${heroVariantLayouts.indexOf(savedHero)}`;
      }
      if (next.variant > 7) {
        next.layoutId ||= next.variant >= 80
          ? sections.find((item) => item.kind === next.kind && item.variant === next.variant)?.id
          : `${next.kind}-${next.variant}`;
        next.variant = 0;
      }
      if (next.kind === "hero" && next.heroLayout && !directlyValidHeroLayouts.has(next.heroLayout)) {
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
  .concat(photos, pexelsPhotos, pinterestPhotos, atelierPhotos);
// Keep legacy IDs usable for saved sites and template lookups.
const venueAliases = new Map(weddingPhotography
  .filter((item) => item.legacyId)
  .map((item) => [item.legacyId, item]));
const atelierColors = [
  "#975d73", "#527564", "#46526f", "#906435", "#6b5c85", "#3e777c",
  "#955b4e", "#8d577a", "#64724b", "#424a50", "#a66862", "#68475f",
];

export function designKey({ id }) {
  return id.replace(/^studio-(\d+)-\d+$/, "studio-$1")
    .replace(/^asset-\d+-(\d+)$/, "motif-$1")
    .replace(/^atelier-collection-\d+-/, "atelier-design-");
}

export const assetOptions = [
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
  ...atelierAssets.map((asset) => {
    const palette = /^atelier-collection-(\d+)-/.exec(asset.id);
    return palette ? { ...asset, color: atelierColors[Number(palette[1])] } : asset;
  }),
  ...galleryAtelierPhotos,
  ...weddingPhotography,
  ...extraPhotos,
  ...herbarium,
  ...originalAssets,
  ...keepsakeAssets.filter((item) => item.source !== "Pinterest"),
];
const designs = new Map();
for (const option of assetOptions) {
  const key = designKey(option);
  if (!designs.has(key)) designs.set(key, []);
  designs.get(key).push(option);
}
export const assets = Array.from(designs.values(), (options) =>
  options.length === 1 ? options[0] : { ...options[0], variants: options },
);

// Existing websites may reference an archive image removed from the picker.
// Keep those references resolvable without offering the scan as a new decoration.
export const assetById = new Map([
  ...commonsArt.map((a) => [a.id, { ...a, url: `/previews/${a.url.split("/").at(-1)}` }]),
  ...studioAssets.map((a) => [a.id, { ...a, url: assetUrl(a.url) }]),
  ...keepsakeAssets.map((item) => [item.id, item]),
  ...venueAliases,
  ...assetOptions.map((a) => [a.id, a]),
]);
// Template defaults rely on the original pinterestPhotos order and length.
export const creditedPhotos = [
  ...pinterestPhotos,
  ...keepsakeAssets.filter((item) => item.source === "Pinterest"),
  // Wedding resolves legacy venue credits separately by filename.
  ...weddingPhotography.filter((item) => !item.legacyId && item.source === "Pinterest"),
];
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
// A small, art-directed collection: each photograph, crop-friendly composition,
// palette, font, setting and gallery pairing is chosen individually. No editions.
const atelierDesigns = [
  { name: "The Contact Sheet", style: "Modern", layout: "folio", couple: "Mara & Jules", tagline: "Every frame led us here.", image: "atelier-unsplash-monochrome", gallery: ["photo-8", "photo-10", "atelier-pexels-35546930"], colors: ["#252525", "#aaa7a1", "#e6e3db", "#faf9f5"], font: "Bodoni Moda", location: "New York, New York", story: "A thousand photographs, and still our favorite moment is the one we share with you." },
  { name: "Garden Folio", style: "Garden", layout: "folio", couple: "Elise & Theo", tagline: "Our little corner of the world.", image: "atelier-pexels-16866919", gallery: ["photo-2", "atelier-pexels-29768159", "photo-3"], colors: ["#415541", "#9daf91", "#e1e8d5", "#fbfbf4"], font: "Cormorant Garamond", location: "The Garden House, Bath", story: "We met among friends, fell in love on long walks, and found a place to bring everyone together." },
  { name: "Sunday Edition", style: "Traditional", layout: "folio", couple: "June & Arthur", tagline: "A day for all our people.", image: "photo-3", gallery: ["photo-2", "atelier-pexels-34317963", "photo-10"], colors: ["#58483c", "#c3aa91", "#ece3d5", "#fffdf8"], font: "Libre Baskerville", location: "The Conservatory, London", story: "We cannot imagine this chapter without the people who made our story possible. Please celebrate with us." },
  { name: "Coastal Journal", style: "Beach", layout: "folio", couple: "Nora & Finn", tagline: "Meet us at the water's edge.", image: "atelier-unsplash-sunset", gallery: ["pexels-1024993", "photo-8", "photo-9"], colors: ["#2c5364", "#8eafbb", "#d9e8e9", "#fbfcf8"], font: "Spectral", location: "Praia da Marinha, Portugal", story: "The sea has always felt like home to us. We are bringing our favorite people there for one unforgettable evening." },
  { name: "The Rose Index", style: "Romantic", layout: "folio", couple: "Ada & Remy", tagline: "A love, in every detail.", image: "atelier-pexels-29768159", gallery: ["photo-10", "pinterest-unsplash-floral", "photo-11"], colors: ["#714f56", "#c7a2aa", "#f0dfe2", "#fffaf8"], font: "Gloock", location: "Rosewood Garden, Charleston", story: "Some stories begin quietly and grow into a whole beautiful life. We hope you will be part of ours." },
  { name: "The Marigold Note", style: "South Asian", layout: "folio", couple: "Anika & Dev", tagline: "A celebration of us, and everyone before us.", image: "atelier-pexels-14216341", gallery: ["atelier-unsplash-marigold", "photo-4", "atelier-pexels-30760098"], colors: ["#703d46", "#d6a450", "#f5e4c5", "#fffaf3"], font: "Noto Serif Devanagari", location: "The Grand Palace, Jaipur", story: "With our families beside us, we invite you into a bright new chapter full of music, blessings and joy." },

  { name: "Midnight Cinema", style: "City", layout: "cinema", couple: "Alex & Kit", tagline: "One night. A lifetime of stories.", image: "photo-0", gallery: ["atelier-unsplash-monochrome", "photo-4", "photo-10"], colors: ["#1e252c", "#8595a0", "#d8dee0", "#f8f7f4"], font: "Italiana", location: "The Glasshouse, New York", story: "From late trains to long conversations, the city brought us together. Now it is bringing all of you." },
  { name: "Golden Tide", style: "Destination", layout: "cinema", couple: "Sienna & Luca", tagline: "The sun sets; our story begins.", image: "atelier-unsplash-sunset", gallery: ["pexels-1024993", "photo-8", "photo-9"], colors: ["#4a3b37", "#d0a27d", "#f0dfc8", "#fff8ef"], font: "Prata", location: "The Algarve, Portugal", story: "We have chased the sun together. This time, we would love you to join us at the shore." },
  { name: "The Night Garden", style: "Garden", layout: "cinema", couple: "Iris & Adrian", tagline: "After the stars come out.", image: "atelier-pexels-35546930", gallery: ["photo-6", "photo-2", "photo-10"], colors: ["#263b31", "#8fa38d", "#d8e0d3", "#f7f9f2"], font: "Cormorant Garamond", location: "Avery Gardens, Sussex", story: "A garden in the evening, music in the air and everyone we love in one place. We cannot wait." },
  { name: "Blue Hour Story", style: "Beach", layout: "cinema", couple: "Mila & Sam", tagline: "Where the day meets forever.", image: "pexels-931796", gallery: ["photo-8", "pexels-1024993", "atelier-unsplash-sunset"], colors: ["#263b53", "#91a8b9", "#dce6e8", "#f8faf9"], font: "Marcellus", location: "Skye, Scotland", story: "There is a certain blue light before nightfall. We chose it for the beginning of our next chapter." },
  { name: "The Last Light", style: "Mountain", layout: "cinema", couple: "Rowan & Ellis", tagline: "The view is better with you.", image: "photo-9", gallery: ["photo-3", "photo-8", "atelier-unsplash-monochrome"], colors: ["#343d3a", "#9baea8", "#e1e8df", "#fafaf6"], font: "Cardo", location: "The Highlands, Scotland", story: "We have taken the long way around together. We hope you will meet us at the top." },
  { name: "Noir & Roses", style: "Gothic", layout: "cinema", couple: "Raven & Ash", tagline: "Forever, after dark.", image: "photo-0", gallery: ["photo-10", "atelier-unsplash-monochrome", "photo-6"], colors: ["#30232a", "#a77883", "#dec6cb", "#faf3f1"], font: "Cinzel", location: "The Old Hall, Edinburgh", story: "A candlelit room, a table set for our favorite people, and a night we will remember always." },

  { name: "Wisteria Chapel", style: "Garden", layout: "chapel", couple: "Lily & James", tagline: "With all our hearts.", image: "atelier-pexels-16866919", gallery: ["photo-2", "atelier-pexels-29768159", "photo-10"], colors: ["#4d5945", "#afbd9c", "#e9ecd9", "#fffdf7"], font: "Bellefair", location: "Wisteria Hall, Oxfordshire", story: "Beneath the flowering trees, we will make a promise and celebrate the people who brought us here." },
  { name: "Pearl Promise", style: "Traditional", layout: "chapel", couple: "Clara & Henry", tagline: "A promise, made together.", image: "photo-11", gallery: ["photo-10", "atelier-pexels-34317963", "photo-2"], colors: ["#545349", "#c6bfa9", "#eee9dd", "#fffef9"], font: "Old Standard TT", location: "St. Mary's Garden, York", story: "The most meaningful things in life are shared. We would be honored to share this day with you." },
  { name: "The Little Pavilion", style: "Cottagecore", layout: "chapel", couple: "Flora & Theo", tagline: "Gather where the flowers grow.", image: "photo-7", gallery: ["photo-3", "photo-2", "pinterest-unsplash-floral"], colors: ["#596245", "#bbc69e", "#e9edcf", "#fffdf3"], font: "Alegreya", location: "The Garden Pavilion, Kent", story: "We have found our place in the garden. Bring your dancing shoes and stay for cake." },
  { name: "White Silk", style: "Royal", layout: "chapel", couple: "Amelia & William", tagline: "An invitation from our hearts.", image: "atelier-pexels-34317963", gallery: ["photo-10", "photo-2", "atelier-pexels-16866919"], colors: ["#5a4d3d", "#c4ab82", "#f0e7d4", "#fffdf7"], font: "Forum", location: "The Orangery, Hampshire", story: "Please join our families for a ceremony, a feast and a beautiful evening together." },
  { name: "Blessing in Bloom", style: "South Asian", layout: "chapel", couple: "Meera & Kabir", tagline: "Together, with your blessings.", image: "atelier-pexels-14216341", gallery: ["atelier-unsplash-marigold", "atelier-pexels-30760098", "photo-4"], colors: ["#773e4a", "#d5a85b", "#f4e2c7", "#fffaf2"], font: "Noto Serif Devanagari", location: "The Rose Garden, Jaipur", story: "Our two families are coming together. We would love to celebrate this new beginning with you." },
  { name: "Olive Ceremony", style: "Minimalist", layout: "chapel", couple: "Olivia & Noah", tagline: "A simple, beautiful yes.", image: "photo-3", gallery: ["photo-2", "photo-11", "atelier-pexels-16866919"], colors: ["#45534b", "#aebaaa", "#e7ebe2", "#fbfcf8"], font: "Libre Baskerville", location: "Olive House, Tuscany", story: "A small ceremony, a long table, and the people who mean the world to us. You are invited." },

  { name: "Summer Ribbon", style: "Whimsical", layout: "ribbon", couple: "Daisy & Max", tagline: "The happiest day, tied with a bow.", image: "atelier-pexels-30760098", gallery: ["photo-4", "photo-10", "pinterest-unsplash-floral"], colors: ["#655349", "#ddab88", "#f6e5d8", "#fffbf6"], font: "Yeseva One", location: "Palm House, Miami", story: "We are gathering for color, good company and one very big celebration. Please come as you are." },
  { name: "Gathered Bloom", style: "Romantic", layout: "ribbon", couple: "Rose & Matteo", tagline: "All the flowers, all the love.", image: "photo-10", gallery: ["atelier-pexels-29768159", "pinterest-unsplash-floral", "photo-3"], colors: ["#704d58", "#cfadb8", "#f3e0e7", "#fff9fa"], font: "Playfair Display", location: "Villa Fiora, Lake Como", story: "We have loved every little moment on the way here. This is the one we want to share with you." },
  { name: "The Linen Table", style: "Rustic", layout: "ribbon", couple: "Hazel & Finn", tagline: "A seat saved just for you.", image: "photo-2", gallery: ["photo-4", "photo-3", "atelier-pexels-16866919"], colors: ["#5d5949", "#bdb294", "#e9e3d0", "#fffdf5"], font: "Sorts Mill Goudy", location: "The Farmhouse, Cotswolds", story: "Good food tastes better together. Come for the vows and stay around the table with us." },
  { name: "Soft Season", style: "Minimalist", layout: "ribbon", couple: "Ari & Jordan", tagline: "A quiet moment, a full heart.", image: "atelier-pexels-29768159", gallery: ["photo-11", "photo-10", "atelier-pexels-16866919"], colors: ["#4e5750", "#b3c0b4", "#e8ebe3", "#fcfcf8"], font: "Italiana", location: "The Glasshouse, Melbourne", story: "We have kept our favorite moments simple. This one will be the best because you are there." },
  { name: "The Spring Edit", style: "Garden", layout: "ribbon", couple: "Ivy & Cole", tagline: "A new chapter among the trees.", image: "atelier-pexels-35546930", gallery: ["photo-3", "photo-2", "atelier-pexels-16866919"], colors: ["#3e4d41", "#9fb19a", "#e1eadc", "#fafbf6"], font: "Cormorant Garamond", location: "The Secret Garden, Vancouver", story: "We found each other in a season of change. Join us for the beginning of this one." },
  { name: "Henna & Marigold", style: "Indian", layout: "ribbon", couple: "Aanya & Arjun", tagline: "A day painted with joy.", image: "atelier-unsplash-marigold", gallery: ["atelier-pexels-14216341", "photo-4", "atelier-pexels-30760098"], colors: ["#784730", "#dfad56", "#f5e2b8", "#fffaf0"], font: "Noto Serif Devanagari", location: "The Courtyard, Udaipur", story: "We invite you to share our family's joy, from the first song to the last dance." },
];
const atelierPhotoById = new Map([...photos, ...pexelsPhotos, ...pinterestPhotos, ...atelierPhotos].map((image) => [image.id, image]));
const atelierSections = {
  folio: ["hero", "story", "gallery", "schedule", "venue", "countdown", "rsvp", "faq"],
  cinema: ["hero", "countdown", "story", "schedule", "gallery", "venue", "rsvp", "faq"],
  chapel: ["hero", "story", "schedule", "venue", "gallery", "countdown", "rsvp", "faq"],
  ribbon: ["hero", "story", "gallery", "venue", "schedule", "countdown", "rsvp", "faq"],
};
templates.unshift(...atelierDesigns.map((design, i) => ({
  id: `atelier-${i}`,
  name: design.name,
  style: design.style,
  tagline: design.tagline,
  couple: design.couple,
  image: atelierPhotoById.get(design.image).url,
  gallery: design.gallery.map((id) => atelierPhotoById.get(id).url),
  location: design.location,
  story: design.story,
  palette: { id: `atelier-palette-${i}`, name: design.name, colors: design.colors },
  font: design.font,
  layout: design.layout,
  variant: 0,
  decorations: [],
  sections: atelierSections[design.layout].map((kind, k) => ({ id: `atelier-${i}-${kind}`, kind, variant: [0, 4, 1, 3, 2, 5, 0, 4][k] })),
  tags: [design.style, "Atelier collection", design.layout],
})));
// Each direction has its own typography, image, copy and four-color palette.
// These ten compositions change the hierarchy and image treatment in the live
// wedding page as well as its gallery thumbnail, rather than recoloring a card.
const studioCompositions = [
  ["Folio", "folio", [0, 4, 1, 3, 2, 5, 0, 4]],
  ["Cinema", "cinema", [0, 7, 0, 1, 7, 4, 0, 1]],
  ["Chapel", "chapel", [0, 3, 3, 4, 6, 2, 0, 4]],
  ["Ribbon", "ribbon", [0, 1, 6, 2, 1, 5, 0, 6]],
  ["Poster", "poster", [0, 7, 2, 7, 4, 0, 0, 2]],
  ["Invitation", "letter", [0, 4, 3, 2, 4, 5, 0, 4]],
  ["Diptych", "column", [0, 1, 1, 3, 1, 6, 0, 3]],
  ["Panorama", "panorama", [0, 7, 2, 6, 7, 4, 0, 6]],
  ["Deco", "deco", [0, 3, 7, 7, 3, 2, 0, 7]],
  ["Gallery", "gallery-wall", [0, 6, 6, 1, 2, 3, 0, 6]],
];
const studioPhotoPartners = {
  Garden: ["photo-2", "atelier-pexels-16866919", "pinterest-unsplash-floral"],
  Romantic: ["photo-10", "atelier-pexels-29768159", "pinterest-unsplash-floral"],
  Indian: ["atelier-unsplash-marigold", "atelier-pexels-14216341", "photo-4"],
  "South Asian": ["atelier-unsplash-marigold", "atelier-pexels-14216341", "photo-4"],
  Beach: ["atelier-unsplash-sunset", "pexels-931796", "pexels-1024993"],
  Coastal: ["atelier-unsplash-sunset", "pexels-931796", "pexels-1024993"],
  Destination: ["atelier-unsplash-sunset", "pexels-1024993", "photo-8"],
  Gothic: ["atelier-unsplash-monochrome", "photo-0", "photo-4"],
  Minimalist: ["atelier-unsplash-monochrome", "photo-11", "atelier-pexels-29768159"],
};
const studioDefaultPartners = ["atelier-pexels-35546930", "photo-10", "photo-3"];
templates.splice(atelierDesigns.length, 0, ...studioDirections.flatMap((direction, i) => {
  const [name, style, hero, font, ...rest] = direction;
  const colors = rest.slice(0, 4);
  const [couple, tagline, location] = rest.slice(4);
  const photosForDirection = [...new Set([hero, ...(studioPhotoPartners[style] || studioDefaultPartners)])];
  return studioCompositions.map(([composition, layout, variants], j) => {
    const id = `studio-template-${i}-${j}`;
    const heroId = photosForDirection[j % photosForDirection.length];
    const galleryIds = photosForDirection.filter((photoId) => photoId !== heroId).slice(0, 3);
    if (galleryIds.length < 3) galleryIds.push(heroId);
    return {
      id,
      name: `${name} · ${composition}`,
      style,
      tagline,
      couple,
      image: atelierPhotoById.get(heroId).url,
      gallery: galleryIds.map((photoId) => atelierPhotoById.get(photoId).url),
      location,
      story: `We are gathering at ${location} to begin a new chapter with the people we love most. Please join us for the ceremony and celebration.`,
      palette: { id: `${id}-palette`, name, colors },
      font,
      layout,
      variant: 0,
      decorations: [],
      sections: ["hero", "story", "gallery", "schedule", "venue", "countdown", "rsvp", "faq"]
        .map((kind, k) => ({ id: `${id}-${kind}`, kind, variant: variants[k] })),
      tags: [style, "Studio collection", composition],
    };
  });
}));
const editorialSectionOrder = {
  "coverline": ["hero", "story", "gallery", "schedule", "venue", "countdown", "rsvp", "faq"],
  "diptych-cover": ["hero", "gallery", "story", "schedule", "venue", "countdown", "rsvp", "faq"],
  "terrace": ["hero", "story", "venue", "schedule", "gallery", "countdown", "rsvp", "faq"],
  "silver-screen": ["hero", "countdown", "story", "schedule", "gallery", "venue", "rsvp", "faq"],
  "notebook": ["hero", "story", "gallery", "venue", "schedule", "countdown", "rsvp", "faq"],
  "archive": ["hero", "gallery", "story", "schedule", "venue", "countdown", "rsvp", "faq"],
};
templates.unshift(...newDesigns.map(([name, style, layout, couple, tagline, imageId, galleryIds, paletteId, font, location, story], i) => {
  const id = `editorial-design-${i}`;
  const resolvePhoto = (photoId) => {
    const asset = assetById.get(photoId);
    if (!asset?.url) throw new Error(`Missing photograph ${photoId} in ${name}`);
    return asset.url;
  };
  return {
    id, name, style, layout, couple, tagline, location, story,
    image: resolvePhoto(imageId),
    gallery: galleryIds.map(resolvePhoto),
    palette: { id: `${id}-palette`, name, colors: newDesignPalettes[paletteId] },
    font, variant: 0, decorations: [],
    sections: editorialSectionOrder[layout].map((kind, k) => ({
      id: `${id}-${kind}`, kind, variant: [0, 1, 6, 3, 2, 5, 0, 4][k],
    })),
    tags: [style, "Editorial collection", layout],
  };
}));
// The photo key is independent of asset ordering. Append to preserve existing assignments.
const photoKey = [
  "atelier-unsplash-1769812344081-92b3e2ac39c0",
  "atelier-unsplash-1769812344259-73877d0c7bc4",
  "atelier-unsplash-1775126964424-913480443772",
  "atelier-unsplash-1783818413128-c3e27b013457",
  "atelier-pexels-35629390",
  "atelier-pexels-20417780",
  "atelier-pexels-28450665",
  "atelier-pexels-16601930",
  "atelier-pexels-31847831",
  "atelier-pexels-32995140",
  "photo-0",
  "photo-1",
  "photo-2",
  "photo-3",
  "photo-4",
  "photo-5",
  "photo-6",
  "photo-7",
  "photo-8",
  "photo-9",
  "photo-10",
  "photo-11",
  "pexels-1214566",
  "pexels-1024993",
  "pexels-169198",
  "pexels-265722",
  "pexels-1444442",
  "pexels-2959192",
  "pexels-2253870",
  "pexels-931796",
  "pinterest-couple",
  "pinterest-lilies",
  "pinterest-bouquet",
  "pinterest-reception",
  "pinterest-blue-reception",
  "pinterest-veil",
  "pinterest-motion",
  "pinterest-unsplash-floral",
  "atelier-pexels-30760098",
  "atelier-pexels-14216341",
  "atelier-pexels-35546930",
  "atelier-pexels-16866919",
  "atelier-pexels-34317963",
  "atelier-pexels-29768159",
  "atelier-unsplash-monochrome",
  "atelier-unsplash-marigold",
  "atelier-unsplash-sunset"
];
const sectionKey = { S: "story", G: "gallery", D: "schedule", V: "venue", C: "countdown", F: "faq", R: "rsvp" };
const choices = new Map(sections.map(choice => [choice.kind + choice.variant, choice]));
const photoAt = index => assetById.get(photoKey[index]).url;

// directions.json holds one editable record per stable template ID:
// cover, three gallery frames, Pinterest venue number, type, four colors,
// reading order, seven matching section choices, finishing detail.
for (const template of templates) {
  const [cover, portrait, detail, setting, venue, font, colors, order, ...variants] = directions[template.id];
  template.finish = variants.pop();
  template.image = photoAt(cover);
  template.gallery = [portrait, detail, setting].map(photoAt);
  template.font = font;
  template.palette = { ...template.palette, colors: colors.split(" ").map(hex => "#" + hex) };
  if (template.id.startsWith("template-21-")) {
    template.name = template.name.replace("Golden Gathering", "The Palm Courtyard");
  }
  const originals = new Map(template.sections.map(s => [s.kind, s]));
  template.sections = [originals.get("hero"), ...Array.from(order, (letter, i) => {
    const kind = sectionKey[letter];
    const choice = choices.get(kind + variants[i]);
    const section = { ...storedSectionChoice(choice), id: originals.get(kind).id };
    if (kind === "venue") section.image = assetById.get("pinterest-venue-" + String(venue).padStart(3, "0")).url;
    if (kind === "story") section.image = template.gallery[0];
    return section;
  })];
}
export const finishByTemplate = new Map(templates.map(t => [t.id, t.finish]));
export const catalog = {
  Templates: templates,
  Sections: sections,
  "Color palettes": palettes,
  Typography: [...pairings, ...fonts.filter((font) => !font.body)],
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
    location: template.location || "Villa Balbiano, Lake Como",
    tagline: template.tagline,
    story: template.story ||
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
    layout: directlyValidHeroLayouts.has(template.layout) ? template.layout : "botanical",
    sections: structuredClone(template.sections).map((section) => section.kind === "hero" && !directlyValidHeroLayouts.has(template.layout)
      ? { ...section, layoutId: `hero-${heroVariantLayouts.indexOf(template.layout)}` }
      : section),
    updatedAt: Date.now(),
  };
}

// The heading name is the persisted choice. Each new face has one recommended companion.
const featured = [
  ["Couture", "Display", "Bacasime Antique|Baskervville SC|Kalnia|GFS Didot|Bona Nova SC|Jacques Francois Shadow|Vidaloka|Antic Didone|Suranna|Tulpen One", "Geist"],
  ["Deco", "Display", "Fascinate Inline|Federo|Metamorphous|Ribeye Marrow|Megrim|Josefin Slab|Monoton|Nova Oval|Baumans|Fascinate", "Tenor Sans"],
  ["Manuscript", "Calligraphy", "Monsieur La Doulaise|Miss Fajardose|Herr Von Muellerhoff|Mr De Haviland|Mrs Sheppards|Ruthie|Bilbo Swash Caps|Arizonia|Stalemate|Aguafina Script", "Gelasio"],
  ["Handwritten", "Script", "Reenie Beanie|Homemade Apple|Shadows Into Light|Oooh Baby|Nothing You Could Do|La Belle Aurore|Cedarville Cursive|Zeyada|Gochi Hand|Just Another Hand", "Onest"],
  ["Heritage", "Serif", "UnifrakturMaguntia|UnifrakturCook|Pirata One|Grenze Gotisch|Germania One|MedievalSharp|Almendra|IM Fell English|IM Fell DW Pica|Uncial Antiqua", "Instrument Sans"],
  ["Retro", "Display", "Lobster|Pacifico|Shrikhand|Oleo Script|Berkshire Swash|Yesteryear|Grand Hotel|Lily Script One|Racing Sans One|Bungee", "Public Sans"],
  ["Botanical", "Display", "Fredericka the Great|Miltonian|Flavors|Love Light|Princess Sofia|Mystery Quest|Emilys Candy|Sail|Spirax|Cherry Swash", "Hanken Grotesk"],
  ["Poster", "Display", "Bowlby One SC|Six Caps|Big Shoulders Display|Bungee Shade|Staatliches|Alfa Slab One|Ultra|Fjalla One|Fugaz One|Notable", "Newsreader"],
  ["Studio", "Sans", "Syncopate|Michroma|Orbitron|Space Mono|Major Mono Display|Chakra Petch|Dosis|Comfortaa|Advent Pro|Gruppo", "Instrument Serif"],
  ["Playful", "Display", "Modak|Bagel Fat One|DynaPuff|Fredoka|Chewy|Coiny|Titan One|Baloo 2|Bree Serif|Caprasimo", "Geist"],

];
// Show contrasting specimens side by side when browsing all styles.
const collections = [
  ...featured[0][2].split("|").flatMap((_, index) =>
    featured.map(([style, kind, names, body]) => [style, kind, names.split("|")[index], body]),
  ),
  [
    "Classic",
    "Serif",
    "Instrument Serif|Libre Caslon Text|Baskervville|Castoro|Cormorant Infant|Cormorant Upright|Lustria|Oranienbaum|Alice",
    "Instrument Sans|Hanken Grotesk|Public Sans",
  ],
  [
    "Modern",
    "Serif",
    "Newsreader|Crimson Pro|Faustina|Gelasio|Brygada 1918|Petrona|Source Serif 4",
    "Geist|Onest|Plus Jakarta Sans",
  ],
  [
    "Romantic",
    "Script",
    "MonteCarlo|Imperial Script|Carattere|Ephesis|Bonheur Royale|Gwendolyn|Italianno|Corinthia|Ms Madi|Birthstone|Whisper",
    "Libre Caslon Text|Lustria|Instrument Sans|Newsreader",
  ],
  [
    "Romantic",
    "Calligraphy",
    "Ballet|Fleur De Leah|Lavishly Yours|Mea Culpa|Passions Conflict|Qwitcher Grypen|The Nautigal",
    "Hanken Grotesk|Castoro|Public Sans",
  ],
  [
    "Classic",
    "Display",
    "Bodoni Moda SC|Cinzel Decorative|Viaoda Libre|Belleza|Poiret One|Elsie",
    "Wix Madefor Text|Onest|Geist",
  ],
  [
    "Bold",
    "Display",
    "Abril Fatface|Limelight|Rozha One|Unbounded|Anton|Righteous|Syne|Bricolage Grotesque",
    "Public Sans|Source Serif 4|Instrument Sans",
  ],
  [
    "Minimal",
    "Sans",
    "Tenor Sans|Instrument Sans|Hanken Grotesk|Geist|Public Sans|Wix Madefor Text|Onest",
    "Newsreader|Crimson Pro|Gelasio",
  ],
  [
    "Modern",
    "Sans",
    "Commissioner|Epilogue|Lexend|Plus Jakarta Sans|Red Hat Display|Schibsted Grotesk",
    "Baskervville|Source Serif 4|Faustina",
  ],
];
export const slug = (name) => name.toLowerCase().replaceAll(" ", "-");
// Balance the same couple name across narrow lettering and wide display faces.
const specimenScale = new Map([
  [0.65, "Bungee Shade|Ultra|Notable|Syncopate|Michroma|Major Mono Display"],
  [0.77, "Metamorphous|Ribeye Marrow|Monoton|Uncial Antiqua|Bungee|Bowlby One SC|Alfa Slab One|Orbitron|Space Mono"],
  [1.2, "Herr Von Muellerhoff|Mr De Haviland|Stalemate|Aguafina Script|Grand Hotel|Big Shoulders Display"],
  [1.35, "Tulpen One|Just Another Hand|Six Caps"],
].flatMap(([scale, names]) => names.split("|").map(name => [name, scale])));

export const pairings = collections.flatMap(([style, kind, names, bodies]) => {
  const companions = bodies.split("|");
  return names.split("|").map((name, i) => {
    const body = companions[i % companions.length];
    const script = ["Script", "Calligraphy"].includes(kind);
    const wide = [
      "Unbounded",
      "Cinzel Decorative",
      "Bodoni Moda SC",
      "Limelight",
    ].includes(name);
    const scale = wide
      ? 0.78
      : ["Qwitcher Grypen", "Passions Conflict", "Corinthia"].includes(name)
        ? 1.18
        : script
          ? 1.06
          : style === "Bold" || kind === "Sans"
            ? 0.9
            : 1;
    return {
      name,
      body,
      style,
      kind,
      id: "pair-" + slug(name),
      tags: [body, "pairing"],
      script,
      scale: specimenScale.get(name) ?? scale,
      leading:
        kind === "Calligraphy" ? 1.46 : script ? 1.32 : wide ? 1.2 : 1.14,
      tracking: script
        ? "normal"
        : kind === "Sans"
          ? "-.035em"
          : style === "Bold"
            ? "-.015em"
            : ".005em",
    };
  });
});
export const byHeading = new Map(pairings.map((pair) => [pair.name, pair]));
export const moods = [...new Set(pairings.map((pair) => pair.style))];

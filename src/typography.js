// The heading name is the persisted choice. Each new face has one recommended companion.
const collections = [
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
      scale,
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

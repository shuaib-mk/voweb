const blooms = ["Primrose", "Cosmos", "Dahlia", "Zinnia", "Aster", "Marigold", "Anemone", "Daisy", "Plumeria", "Clematis", "Lotus", "Gazania", "Poppy", "Camellia", "Magnolia", "Peony", "Hibiscus", "Buttercup", "Jasmine", "Gerbera", "Cornflower", "Chrysanthemum", "Calendula", "Sakura", "Violet", "Forget-me-not", "Lupine", "Periwinkle", "Phlox", "Hellebore", "Dogwood", "Orchid", "Ranunculus", "Passionflower", "Bluebell", "Bellflower", "Sunflower", "Edelweiss", "Daffodil", "Gardenia"];
const arrangements = ["Bloom", "Twin sprig", "Garden stem", "Three stems", "Sheaf", "Cascade", "Meadow", "Half wreath", "Laurel", "Circle", "Oval", "Arch", "Diamond", "Square", "Heart", "Corner", "Double corner", "Swag", "Divider", "Flourish", "Crown", "Starburst", "Pendant", "Medallion", "Bower"];

const categories = [
  "Flowers", "Flowers", "Flowers", "Bouquets", "Bouquets",
  "Flowers", "Flowers", "Greenery", "Greenery", "Frames & borders",
  "Frames & borders", "Frames & borders", "Frames & borders", "Frames & borders", "Cute details",
  "Frames & borders", "Frames & borders", "Flowers", "Frames & borders", "Frames & borders",
  "Cute details", "Cute details", "Cute details", "Cute details", "Frames & borders",
];

export const herbarium = arrangements.flatMap((arrangement, form) =>
  blooms.map((bloom, flower) => {
    const id = `herbarium-${flower}-${form}`;
    return {
      id,
      name: `${bloom} · ${arrangement}`,
      kind: categories[form],
      format: "SVG",
      url: `/artwork/${id}.svg`,
      usage: "decoration",
      transparent: true,
      source: "Everafter Herbarium",
      license: "Original artwork, free to use in Everafter websites",
      tags: ["herbarium", "botanical", "floral", "flower", bloom, arrangement],
    };
  }),
);

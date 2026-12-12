// Noir — four original invitations composed around monochrome photography.
export const designs = [
  {
    id: "noir-night-train",
    name: "The Night Train",
    style: "Modern",
    couple: "Inès & Roman",
    tagline: "Meet us beneath the station clock.",
    story:
      "We met on the last train out of Paris. Roman shared his headphones, Inès shared a paper bag of cherries, and we both missed our stop. Years later, we still take the long way home.",
    location: "Quai de la Gare, Paris",
    font: "Instrument Serif",
    image: "atelier-unsplash-monochrome",
    gallery: [
      "atelier-pexels-35629390",
      "atelier-unsplash-1775126964424-913480443772",
      "photo-0",
    ],
    colors: ["#fdf8ee", "#968f86", "#35322f", "#171614"],
    schedule:
      "5:00 PM | Vows beside the Seine\n6:00 PM | Champagne on the terrace\n8:00 PM | Supper by candlelight\n10:00 PM | Dancing until the last train",
    dressCode: "Black tie, with a touch of silver",
  },
  {
    id: "noir-sunday-matinee",
    name: "Sunday Matinée",
    style: "Modern",
    couple: "Nell & August",
    tagline: "An afternoon in the old picture house.",
    story:
      "On our second date a storm knocked out the power halfway through the film. We spent the walk back inventing different endings. We’re getting married in that same cinema, and we’ve saved you a seat.",
    location: "The Picture House, London",
    font: "Bodoni Moda",
    image: "pexels-2253870",
    gallery: [
      "pexels-2959192",
      "atelier-pexels-28450665",
      "atelier-pexels-20417780",
    ],
    colors: ["#201b19", "#a09992", "#e8e1d7", "#fffdf7"],
    schedule:
      "2:30 PM | The doors open\n3:00 PM | Ceremony on the stage\n4:00 PM | A short film and drinks in the foyer\n6:00 PM | Dinner with the band",
    dressCode: "Afternoon cocktail attire",
  },
  {
    id: "noir-pacific-negative",
    name: "Pacific Negative",
    style: "Modern",
    couple: "Clio & Jude",
    tagline: "On the quiet side of the Pacific.",
    story:
      "Jude’s first photograph of Clio was a blur of wind and hair on the Oregon coast. We keep it on our fridge, next to the map we used that weekend. This summer we’re going back with everyone we love.",
    location: "Cannon Beach, Oregon",
    font: "Tenor Sans",
    image: "photo-8",
    gallery: [
      "pexels-931796",
      "atelier-pexels-16601930",
      "atelier-pexels-31847831",
    ],
    colors: ["#e9edee", "#858c90", "#353b40", "#171c20"],
    schedule:
      "3:30 PM | Gather at the lodge\n4:00 PM | Vows above the beach\n5:00 PM | Portraits on the sand\n6:00 PM | A long dinner overlooking the water",
    dressCode: "Coastal formal, warm layers and shoes for sand",
  },
  {
    id: "noir-sculpture-garden",
    name: "The Sculpture Garden",
    style: "Modern",
    couple: "Alma & Sol",
    tagline: "An evening among the marble and cypress.",
    story:
      "We both signed up for the same Saturday drawing class and spent most of it sketching each other. The museum garden became our favorite place to sit with a pencil, a coffee and nowhere else to be.",
    location: "Villa delle Arti, Florence",
    font: "Italiana",
    image: "atelier-pexels-34317963",
    gallery: [
      "atelier-pexels-29768159",
      "atelier-pexels-16866919",
      "atelier-pexels-16601930",
    ],
    colors: ["#272924", "#aaa99e", "#e0dfd7", "#f4f3ed"],
    schedule:
      "4:30 PM | Welcome in the courtyard\n5:00 PM | Ceremony in the sculpture garden\n6:00 PM | Aperitivo in the loggia\n7:30 PM | Dinner beneath the cypress trees",
    dressCode: "Formal garden attire",
  },
];

export const css = `
[data-suite="noir"] .suite-hero {
  --noir-rule:color-mix(in srgb,currentColor 38%,transparent);
  position:relative; isolation:isolate; display:grid; align-items:center;
  min-height:clamp(520px,67cqi,960px); padding:0; overflow:hidden;
  background:var(--paper); color:var(--ink); text-align:left;
}
[data-suite="noir"] .suite-hero .hero-content{
  box-sizing:border-box; z-index:2; min-width:0; max-width:none; margin:0; position:relative;
}
[data-suite="noir"] .suite-hero :is(.hero-img,.hero-secondary){
  display:block; position:absolute; margin:0; padding:0; border-radius:0; object-fit:cover;
  filter:grayscale(1) contrast(1.08); max-width:none; pointer-events:none;
}
[data-suite="noir"] .suite-hero .hero-img{inset:0 0 0 auto; width:53%; height:100%}
[data-suite="noir"] .suite-hero .hero-secondary{display:none}
[data-suite="noir"] .suite-hero .hero-content :is(h1,h3){
  margin:2.3cqi 0; font:400 8.4cqi/1.05 var(--font),Georgia,serif;
  color:inherit; letter-spacing:-.04em; text-wrap:balance; overflow-wrap:anywhere;
}
[data-suite="noir"] .suite-hero .hero-content p{
  font-size:clamp(15px,1.45cqi,23px); line-height:1.45; margin:2cqi 0;
  color:inherit; overflow-wrap:anywhere; max-width:none;
}
[data-suite="noir"] .suite-hero .hero-content .eyebrow{
  display:block; font:500 clamp(10px,.94cqi,15px)/1.7 Arial,sans-serif;
  text-transform:uppercase; letter-spacing:.18em; color:inherit; overflow-wrap:anywhere;
}
[data-suite="noir"] .suite-hero br{display:none}
[data-suite="noir"] .suite-hero .w-button{
  border:1px solid currentColor; background:transparent; padding:14px 22px;
  margin-top:24px; color:inherit!important; border-radius:0; font:500 11px/1.45 Arial,sans-serif;
  text-transform:uppercase; letter-spacing:.14em;
}
[data-suite="noir"] .suite-hero .w-button:is(:hover,:focus-visible){background:var(--ink);color:var(--paper)!important}
[data-suite="noir"] .w-gallery img{filter:grayscale(1);border-radius:0}
[data-suite="noir"] .w-nav{letter-spacing:.12em}
[data-suite="noir"] .w-section .w-panel {border-radius:0}
[data-suite="noir"] .w-section h2:before{content:"";display:block;width:44px;height:1px;background:currentColor;margin:0 auto 22px}
[data-suite="noir"] .w-section.v-1 h2:before {margin-left:0}

/* Night Train — opening credits across a silver-gelatin print. */
[data-suite="noir"][data-edition="1"] .suite-hero{
  display:flex; justify-content:flex-start; align-items:flex-end; padding:8% 6%;
  min-height:clamp(560px,72cqi,970px); color:#fffaf2; background:#141414;
}
[data-suite="noir"][data-edition="1"] .suite-hero .hero-img{width:100%;object-position:52% 42%}
[data-suite="noir"][data-edition="1"] .suite-hero:after{
  content:""; position:absolute; inset:0; pointer-events:none;
  background:linear-gradient(20deg,#000f 0%,#000b 31%,#0001 76%),linear-gradient(90deg,#0005,transparent);
}
[data-suite="noir"][data-edition="1"] .suite-hero .hero-content{width:100%;border-top:1px solid var(--noir-rule);padding-top:2cqi}
[data-suite="noir"][data-edition="1"] .suite-hero .hero-content :is(h1,h3){font-size:13.8cqi;margin:1.6cqi 0;letter-spacing:-.03em}
[data-suite="noir"][data-edition="1"] .suite-hero .hero-content p{font-style:italic}
[data-suite="noir"][data-edition="1"] .suite-hero .w-button:is(:hover,:focus-visible){background:#fff;color:#181818!important}

/* Matinée — a gallery wall with an overlapping detail print. */
[data-suite="noir"][data-edition="2"] .suite-hero{grid-template-columns:45% 55%;justify-content:stretch}
[data-suite="noir"][data-edition="2"] .suite-hero .hero-content{padding:12% 10% 12% 13%}
[data-suite="noir"][data-edition="2"] .suite-hero .hero-img{inset:6% 4% auto auto;width:49%;height:88%}
[data-suite="noir"][data-edition="2"] .suite-hero .hero-secondary{
 display:block;bottom:9%;left:41%;width:15%;height:22%;inset-block-start:auto;
 border:.75cqi solid var(--paper);box-sizing:border-box;box-shadow:0 1.5cqi 4cqi #13131330;
}
[data-suite="noir"][data-edition="2"] .suite-hero .hero-content :is(h1,h3){font-size:7.65cqi;letter-spacing:-.065em}
[data-suite="noir"][data-edition="2"] .suite-hero p{padding-top:2.5cqi;border-top:1px solid var(--noir-rule)}

/* Pacific Negative — a panoramic double exposure above the title. */
[data-suite="noir"][data-edition="3"] .suite-hero{
 display:block; text-align:center; min-height:0; padding:42% 5% 6%;
}
[data-suite="noir"][data-edition="3"] .suite-hero .hero-img{inset:0 auto auto 0;width:66.5%;height:38cqi;object-position:50% 65%}
[data-suite="noir"][data-edition="3"] .suite-hero .hero-secondary{display:block;inset:0 0 auto auto;width:33%;height:38cqi;object-position:52% 54%}
[data-suite="noir"][data-edition="3"] .suite-hero .hero-content :is(h1,h3){text-transform:uppercase;letter-spacing:.02em;font-size:9.3cqi}
[data-suite="noir"][data-edition="3"] .suite-hero p{margin:1.25cqi 0 2cqi}
[data-suite="noir"][data-edition="3"] .w-gallery{gap:4px}

/* Sculpture Garden — a portrait in a passe-partout with a fine keyline. */
[data-suite="noir"][data-edition="4"] .suite-hero{
  grid-template-columns:48% 52%;justify-content:stretch;outline:1px solid var(--noir-rule);outline-offset:-2cqi;
}
[data-suite="noir"][data-edition="4"] .suite-hero .hero-img{
 inset:10% auto auto 7%;width:39%;height:80%;border-radius:50%;object-position:47% center;
}
[data-suite="noir"][data-edition="4"] .suite-hero .hero-content{grid-column:2;text-align:center;padding:12% 11% 12% 6%}
[data-suite="noir"][data-edition="4"] .suite-hero .hero-content :is(h1,h3){font-size:8.55cqi;line-height:1.1}
[data-suite="noir"][data-edition="4"] .suite-hero .hero-content p{max-width:22em;margin:2cqi auto}
[data-suite="noir"][data-edition="4"] .suite-hero .eyebrow:first-child:after{content:"✳";display:block;font-size:2.2cqi;margin-top:2cqi}

/* Compact invitation compositions, including the editor's phone-width canvas. */
@container (max-width: 660px) {
 [data-suite="noir"] .suite-hero .hero-content :is(h1,h3){margin:4cqi 0;line-height:1.08}
 [data-suite="noir"] .suite-hero .hero-content p{margin:4cqi auto}
 [data-suite="noir"][data-edition="1"] .suite-hero{padding:12% 7%;min-height:clamp(520px,148cqi,730px)}
 [data-suite="noir"][data-edition="1"] .suite-hero .hero-content{padding-top:5cqi}
 [data-suite="noir"][data-edition="1"] .suite-hero:after{background:linear-gradient(0deg,#000e,#0009 48%,transparent 90%)}
 [data-suite="noir"][data-edition="2"] .suite-hero,
 [data-suite="noir"][data-edition="4"] .suite-hero{display:block;min-height:0;text-align:center}
 [data-suite="noir"][data-edition="2"] .suite-hero .hero-img{inset:5cqi auto auto 5%;width:80%;height:66cqi}
 [data-suite="noir"][data-edition="2"] .suite-hero .hero-secondary{inset:34cqi 5% auto auto;width:33%;height:41cqi;border-width:1.4cqi}
 [data-suite="noir"][data-edition="2"] .suite-hero .hero-content{padding:80cqi 7% 10cqi}
 [data-suite="noir"][data-edition="2"] .suite-hero .hero-content :is(h1,h3){font-size:11.1cqi}
 [data-suite="noir"][data-edition="3"] .suite-hero{padding:83cqi 7% 10cqi}
 [data-suite="noir"][data-edition="3"] .suite-hero :is(.hero-img,.hero-secondary){height:75cqi}
 [data-suite="noir"][data-edition="3"] .suite-hero .hero-content :is(h1,h3){font-size:11cqi}
 [data-suite="noir"][data-edition="4"] .suite-hero .hero-img{inset:7cqi auto auto 21%;width:58%;height:69cqi}
 [data-suite="noir"][data-edition="4"] .suite-hero .hero-content{padding:80cqi 8% 10cqi}
 [data-suite="noir"][data-edition="4"] .suite-hero .hero-content :is(h1,h3){font-size:14cqi}
 [data-suite="noir"][data-edition="4"] .suite-hero .eyebrow:first-child:after{display:none}
}
.suite-sample[data-suite="noir"] .suite-hero{min-height:100%;box-sizing:border-box}
.suite-sample[data-suite="noir"] .suite-hero .hero-content .eyebrow{font-size:2.3cqi;letter-spacing:.12em;line-height:1.5}
.suite-sample[data-suite="noir"] .suite-hero .hero-content p{display:none}
.suite-sample[data-suite="noir"][data-edition="1"] .suite-hero{min-height:100%;height:100%;padding:7%}
.suite-sample[data-suite="noir"][data-edition="2"] .suite-hero .hero-content{padding:62cqi 5% 5cqi}
.suite-sample[data-suite="noir"][data-edition="2"] .suite-hero .hero-img{height:49cqi}
.suite-sample[data-suite="noir"][data-edition="2"] .suite-hero .hero-secondary{height:28cqi;top:29cqi}
.suite-sample[data-suite="noir"][data-edition="3"] .suite-hero{padding:58cqi 5% 5cqi}
.suite-sample[data-suite="noir"][data-edition="3"] .suite-hero :is(.hero-img,.hero-secondary){height:52cqi}
.suite-sample[data-suite="noir"][data-edition="4"] .suite-hero .hero-img{height:49cqi;width:42%;left:29%;top:5cqi}
.suite-sample[data-suite="noir"][data-edition="4"] .suite-hero .hero-content{padding:57cqi 5% 6cqi}
@media (prefers-reduced-motion:no-preference){
 [data-suite="noir"] .suite-hero .w-button{transition:color .25s, background-color .25s}
 [data-suite="noir"] .w-gallery img{transition:filter .65s ease}
 @media(hover:hover){[data-suite="noir"] .w-gallery img:hover{filter:grayscale(0)}}
}
`;

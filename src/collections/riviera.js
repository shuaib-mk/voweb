// Mediterranean coast. Each edition has its own composition and event sequence.
export const designs = [
  {
    id: "riviera-majolica",
    name: "Blue Majolica",
    style: "Beach",
    couple: "Gia & Matteo",
    tagline: "A table for all of us, looking out to sea.",
    location: "Ravello, Amalfi Coast",
    font: "Instrument Serif",
    image: "atelier-unsplash-1783818413128-c3e27b013457",
    gallery: [
      "pinterest-venue-007",
      "pinterest-blue-reception",
      "pinterest-venue-052",
    ],
    colors: ["#183e68", "#90adbf", "#dde8eb", "#fffcf2"],
    story:
      "We stopped in Ravello to buy a single blue plate. The potter sent us up the hill to his sister’s kitchen, where we stayed until the last bus had gone. This June we’re taking the long way back, with all of you.",
    schedule:
      "4:30 PM | Meet at the garden gate\n5:00 PM | Terrace ceremony\n6:00 PM | Lemon spritzes and antipasti\n7:30 PM | Supper beneath the pergola\n10:00 PM | Dancing in the courtyard",
    dressCode: "Summer cocktail attire and shoes for stone steps",
  },
  {
    id: "riviera-apricot",
    name: "Apricot Hour",
    style: "Beach",
    couple: "Ari & Sacha",
    tagline: "Stay until the last pink light.",
    location: "Cassis, Provence",
    font: "Baskervville",
    image: "pinterest-venue-014",
    gallery: [
      "pinterest-venue-030",
      "pinterest-venue-023",
      "pinterest-venue-059",
    ],
    colors: ["#743729", "#d7a48c", "#f2d8bf", "#fff7ea"],
    story:
      "Our first summer in Cassis, we took the same walk down to the harbour every evening. Sacha kept a little notebook of the colours of the sky. On the last page, beside a stripe of apricot, Ari wrote a question.",
    schedule:
      "5:00 PM | Welcome drinks on the lawn\n5:45 PM | Vows by the water\n6:30 PM | Rosé and the first toast\n8:00 PM | Dinner at dusk\n10:30 PM | Vinyl on the terrace",
    dressCode: "Relaxed evening wear in warm summer colours",
  },
  {
    id: "riviera-notturno",
    name: "Notturno on the Water",
    style: "Beach",
    couple: "Eva & Luca",
    tagline: "From the last ferry to the first dance.",
    location: "Bellagio, Lake Como",
    font: "Oranienbaum",
    image: "pinterest-venue-024",
    gallery: [
      "pinterest-venue-081",
      "pinterest-venue-018",
      "pinterest-venue-074",
    ],
    colors: ["#f5e8cb", "#bca57c", "#263e4b", "#112630"],
    story:
      "We met on the late boat from Varenna. Eva had a pack of cards and Luca knew one very long game. By the time we reached Bellagio, we had arranged a rematch. We’ve been keeping score in a kitchen drawer ever since.",
    schedule:
      "4:00 PM | Boats depart from the pier\n4:45 PM | Vows at the villa\n5:30 PM | Aperitivo on the loggia\n7:00 PM | Candlelit dinner\n9:30 PM | Jazz beside the lake",
    dressCode: "Black tie optional, with a light layer for the boat home",
  },
  {
    id: "riviera-olive",
    name: "Olive Island",
    style: "Beach",
    couple: "Nina & Milo",
    tagline: "Bring your favourite people and a little time.",
    location: "Hvar, Croatia",
    font: "Tenor Sans",
    image: "pinterest-venue-044",
    gallery: [
      "pinterest-venue-085",
      "pinterest-venue-037",
      "pinterest-venue-084",
    ],
    colors: ["#324538", "#a4ae92", "#e5e6d6", "#f7f5e9"],
    story:
      "We borrowed two bicycles and followed a road through the olive groves until it ended at a tiny cove. On the ride home we decided that if we ever got married, we would come back to this island and show everyone the way.",
    schedule:
      "3:30 PM | Shuttles from the harbour\n4:15 PM | Ceremony in the olive grove\n5:00 PM | Local wines and small plates\n7:00 PM | A long island supper\n9:00 PM | Music under the trees",
    dressCode: "Linen, light fabrics and flats for the garden path",
  },
];

export const css = `
[data-suite="riviera"] .suite-hero {
  position:relative; isolation:isolate; display:grid; align-items:center;
  grid-template-columns:minmax(0,1fr); min-height:clamp(540px,59cqi,910px);
  padding:5cqi; overflow:hidden; text-align:center; color:var(--ink); background:var(--paper);
}
[data-suite="riviera"] .suite-hero>.hero-content {position:relative;z-index:2;min-width:0;max-width:none;width:100%}
[data-suite="riviera"] .suite-hero>:is(.hero-img,.hero-secondary) {
  display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0
}
[data-suite="riviera"] .suite-hero>.hero-secondary {display:none}
[data-suite="riviera"] .suite-hero .hero-content :is(h1,h3) {
  font-family:var(--font),Georgia,serif;font-weight:400;line-height:1.12;letter-spacing:-.02em;
  font-size:clamp(42px,7.3cqi,114px);text-wrap:balance;overflow-wrap:anywhere;margin:.27em 0
}
[data-suite="riviera"] .suite-hero .hero-content p {
  font-size:clamp(15px,1.55cqi,25px);line-height:1.5;max-width:34ch;margin:1em auto;text-wrap:balance
}
[data-suite="riviera"] .suite-hero .eyebrow {
  display:block;color:inherit;font:500 clamp(10px,.92cqi,14px)/1.8 "DM Sans",sans-serif;
  text-transform:uppercase;letter-spacing:.19em;overflow-wrap:anywhere
}
[data-suite="riviera"] .suite-hero br {display:none}
[data-suite="riviera"] .suite-hero .w-button {border-radius:100px;letter-spacing:.04em;margin-top:2em;padding:1em 2em}
[data-suite="riviera"] .w-section h2:after {
  content:"";display:block;width:48px;height:7px;margin:18px auto 0;
  background:radial-gradient(ellipse at top,transparent 45%,currentColor 47% 56%,transparent 58%) 0 0/12px 8px repeat-x
}
[data-suite="riviera"] .w-nav {border-bottom:1px solid var(--soft);flex-wrap:wrap}
[data-suite="riviera"] .w-nav div {flex-wrap:wrap}

/* A ceramic border around a sea-facing window. */
[data-suite="riviera"][data-edition="1"] .suite-hero {
  grid-template-columns:48% 52%;padding:6cqi 7cqi;
  --tile:radial-gradient(circle at center,var(--paper) 8%,transparent 10%),
    repeating-conic-gradient(from 22.5deg,var(--ink) 0 12.5%,var(--blush) 0 25%);
}
[data-suite="riviera"][data-edition="1"] .suite-hero:before {
  content:"";position:absolute;inset:1.4cqi;pointer-events:none;
  background:var(--tile);background-size:2.7cqi 2.7cqi;
  padding:2.7cqi;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  mask-composite:exclude
}
[data-suite="riviera"][data-edition="1"] .suite-hero>.hero-img:where(:not(.hero-secondary)) {
  inset:12% 8% 12% auto;width:40%;height:76%;border-radius:50% 50% 0 0 / 39% 39% 0 0;
  outline:1px solid var(--ink);outline-offset:.6cqi
}
[data-suite="riviera"][data-edition="1"] .hero-content {padding-inline:1cqi 2cqi}
[data-suite="riviera"][data-edition="1"] .hero-content:before {
  content:"";display:block;width:6cqi;aspect-ratio:1;margin:0 auto 2cqi;border-radius:50%;
  background:radial-gradient(circle,var(--ink) 28%,var(--paper) 30% 37%,transparent 39%),
    repeating-conic-gradient(var(--ink) 0 4deg,transparent 4deg 15deg)
}

/* A sunset photograph edged in apricot, with a cream invitation panel. */
[data-suite="riviera"][data-edition="2"] .suite-hero {align-items:end;padding:0 6cqi 4cqi;background:var(--blush)}
[data-suite="riviera"][data-edition="2"] .suite-hero>.hero-img:where(:not(.hero-secondary)) {height:75%;object-position:50% 48%}
[data-suite="riviera"][data-edition="2"] .hero-content {
  margin:27cqi auto 0;padding:3.4cqi 4cqi;width:80%;background:var(--paper);
  border:1px solid var(--soft);outline:1px solid var(--soft);outline-offset:-.75cqi
}
[data-suite="riviera"][data-edition="2"] .hero-content :is(h1,h3) {font-size:clamp(38px,6cqi,94px)}
[data-suite="riviera"][data-edition="2"] .hero-content p{font-style:italic}

/* Two frames from a lakeside evening. */
[data-suite="riviera"][data-edition="3"] .suite-hero {padding:6cqi;align-items:end;text-align:left}
[data-suite="riviera"][data-edition="3"] .suite-hero>.hero-img:where(:not(.hero-secondary)) {width:49%;left:auto;height:84%;top:8%;right:5%}
[data-suite="riviera"][data-edition="3"] .suite-hero>.hero-secondary {
  display:block;top:9%;left:6%;width:19%;height:29%;border:1px solid var(--soft);padding:.45cqi;background:var(--paper)
}
[data-suite="riviera"][data-edition="3"] .hero-content {width:44%;padding-right:3%;margin-top:21cqi}
[data-suite="riviera"][data-edition="3"] .hero-content p {margin-inline:0}
[data-suite="riviera"][data-edition="3"] .hero-content :is(h1,h3){color:var(--ink);font-size:clamp(40px,8cqi,125px)}

/* Two offset prints on olive stationery. */
[data-suite="riviera"][data-edition="4"] .suite-hero {padding:7cqi;background:linear-gradient(90deg,var(--blush) 38%,var(--paper) 38%)}
[data-suite="riviera"][data-edition="4"] .suite-hero>.hero-img:where(:not(.hero-secondary)) {width:37%;height:72%;inset:10% auto auto 5%;border:.8cqi solid var(--paper);rotate:-4deg}
[data-suite="riviera"][data-edition="4"] .suite-hero>.hero-secondary {display:block;width:19%;height:38%;inset:auto auto 9% 29%;rotate:7deg;border:.65cqi solid var(--paper)}
[data-suite="riviera"][data-edition="4"] .hero-content {width:49%;margin-left:auto;padding-left:4%}
[data-suite="riviera"][data-edition="4"] .hero-content :is(h1,h3){font-size:clamp(36px,5.8cqi,96px)}
[data-suite="riviera"][data-edition="4"] .hero-content:before {content:"";width:10cqi;height:1px;background:var(--ink);display:block;margin:0 auto 3cqi}

@container (max-width:680px) {
  .wedding[data-suite="riviera"][data-edition] .suite-hero {display:block;min-height:0;padding:9cqi;text-align:center}
  .wedding[data-suite="riviera"][data-edition] .suite-hero>.hero-content {margin:0;width:100%;padding:0}
  .wedding[data-suite="riviera"][data-edition] .suite-hero .hero-content :is(h1,h3){font-size:clamp(35px,10cqi,64px)}
  .wedding[data-suite="riviera"][data-edition] .suite-hero>.hero-img:where(:not(.hero-secondary)) {position:relative;inset:auto;margin:0 auto;width:100%;height:70cqi}
  .wedding[data-suite="riviera"][data-edition] .suite-hero>.hero-content {margin-bottom:7cqi}
  .wedding[data-suite="riviera"][data-edition="2"] .suite-hero {display:flex;flex-direction:column-reverse;padding:0 5cqi 6cqi}
  .wedding[data-suite="riviera"][data-edition="2"] .suite-hero>.hero-content {margin:-10cqi 0 0;padding:8cqi 5cqi;width:92%}
  .wedding[data-suite="riviera"][data-edition="2"] .suite-hero>.hero-img:where(:not(.hero-secondary)) {width:100cqi;height:75cqi;margin-inline:-5cqi}
  .wedding[data-suite="riviera"][data-edition="3"] .suite-hero>.hero-secondary {display:none}
  .wedding[data-suite="riviera"][data-edition="3"] .hero-content p{margin-inline:auto}
  .wedding[data-suite="riviera"][data-edition="4"] .suite-hero {background:linear-gradient(var(--paper) 66%,var(--blush) 66%);padding-bottom:17cqi}
  .wedding[data-suite="riviera"][data-edition="4"] .suite-hero>.hero-secondary {width:38%;height:40cqi;inset:auto 5% 4% auto}
}

.suite-sample[data-suite="riviera"][data-edition] .suite-hero {min-height:100%;height:100%;padding:6cqi}
.suite-sample[data-suite="riviera"] .suite-hero .hero-content h3 {font-size:8.5cqi;line-height:1.08}
.suite-sample[data-suite="riviera"] .suite-hero .hero-content p {font-size:3.1cqi;line-height:1.3}
.suite-sample[data-suite="riviera"] .suite-hero .eyebrow {font-size:1.95cqi;letter-spacing:.1em}
.suite-sample[data-suite="riviera"][data-edition="2"] .suite-hero .hero-content {width:96%;margin-top:0;padding:5cqi 2cqi}
.suite-sample[data-suite="riviera"][data-edition="2"] .hero-content h3{font-size:7cqi}
.suite-sample[data-suite="riviera"][data-edition="3"] .suite-hero>.hero-secondary {height:21%;top:6%;width:26%}
.suite-sample[data-suite="riviera"][data-edition="3"] .hero-content {margin-top:0}

@media (prefers-reduced-motion:no-preference){
  @keyframes riviera-expose {from{opacity:0;translate:0 1.5cqi}}
  [data-suite="riviera"] .suite-hero>.hero-img:where(:not(.hero-secondary)) {animation:riviera-expose .8s ease-out backwards}
  [data-suite="riviera"] .suite-hero>.hero-content {animation:riviera-expose .7s .1s ease-out backwards}
}
`;

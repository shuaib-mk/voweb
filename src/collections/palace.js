// The four settings follow a celebration from the lake at dawn to a starlit courtyard.
export const designs = [
  {
    id: "palace-pichola",
    name: "Pichola in Bloom",
    style: "Indian",
    couple: "Diya & Rohan",
    tagline: "Meet us by the lake as the lamps come on.",
    story:
      "We were both waiting for the last boat across Lake Pichola. Rohan had a camera with a dead battery and Diya had a sketchbook. We still have the drawing of the white palace she made that evening, with two very small figures on the shore.",
    location: "Lake Pichola, Udaipur",
    font: "Cormorant Upright",
    image: "atelier-unsplash-marigold",
    gallery: ["pinterest-venue-044", "photo-4", "pinterest-venue-072"],
    colors: ["#782132", "#bf8d52", "#f3d8cd", "#fff7eb"],
    schedule:
      "3:30 PM | Chai on the terrace\n5:00 PM | Baraat at the courtyard gate\n6:00 PM | Pheras overlooking the lake\n8:00 PM | Dinner by lamplight",
    dressCode: "Festive attire in rose, saffron or cream",
  },
  {
    id: "palace-gulabi",
    name: "Gulabi Courtyard",
    style: "Indian",
    couple: "Noor & Zain",
    tagline: "With our families, in the heart of the Pink City.",
    story:
      "Our mothers met at a block printing class in Jaipur. By the end of that summer we were carrying their bolts of fabric through the bazaar together. The first pattern they made is stitched into the lining of our wedding clothes.",
    location: "The Rose Courtyard, Jaipur",
    font: "Oranienbaum",
    image: "pinterest-venue-060",
    gallery: [
      "atelier-pexels-35629390",
      "pinterest-venue-030",
      "pinterest-venue-045",
    ],
    colors: ["#452135", "#ad7e4d", "#e9b8aa", "#fff0e8"],
    schedule:
      "4:00 PM | Rose sherbet in the courtyard\n5:00 PM | Nikah\n6:30 PM | Family portraits by the fountain\n8:00 PM | Dinner and live ghazals",
    dressCode: "Formal Indian attire with a touch of gold",
  },
  {
    id: "palace-kesar",
    name: "Kesar at Dusk",
    style: "Indian",
    couple: "Tara & Dev",
    tagline: "A little music, a long table and the whole desert sky.",
    story:
      "A flat tyre gave us an extra hour in the dunes outside Jaisalmer. We shared the last of our oranges and watched the sandstone walls change from yellow to pink. Three years later, Dev took the same road with a ring in his pocket.",
    location: "The Sandstone Terrace, Jaisalmer",
    font: "Viaoda Libre",
    image: "pinterest-venue-087",
    gallery: [
      "pinterest-venue-023",
      "pinterest-venue-059",
      "atelier-unsplash-marigold",
    ],
    colors: ["#63301c", "#b38437", "#f7ddb1", "#fff7e5"],
    schedule:
      "4:30 PM | Welcome tea at the haveli\n5:30 PM | Procession to the terrace\n6:30 PM | Sunset ceremony\n8:30 PM | Rajasthani thali and folk music",
    dressCode: "Indian occasion wear and flat shoes for the sand",
  },
  {
    id: "palace-neel",
    name: "Neel Mahal",
    style: "Indian",
    couple: "Ira & Kavi",
    tagline: "Tonight, the Blue City is ours to dance in.",
    story:
      "Kavi lent Ira his headphones on the train to Jodhpur. They argued about the opening song, then spent the rest of the journey making a playlist together. It has grown to six hundred songs. You will hear the first one when we walk in.",
    location: "The Mirror Court, Jodhpur",
    font: "Baskervville",
    image: "pinterest-venue-074",
    gallery: [
      "atelier-pexels-20417780",
      "pinterest-venue-058",
      "pexels-1444442",
    ],
    colors: ["#f9ebce", "#d8b477", "#273c5a", "#101e38"],
    schedule:
      "4:00 PM | Welcome in the old court\n5:00 PM | Wedding ceremony\n7:00 PM | A rooftop toast\n8:00 PM | Dinner and dancing under the stars",
    dressCode: "Evening attire in jewel tones",
  },
];

// A small engraved lotus with two folded outer petals, drawn for this collection.
const lotus =
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 70" fill="none" stroke="black" stroke-width="1.8" stroke-linejoin="round">
 <path d="M80 56Q54 33 80 4Q106 33 80 56ZM80 56Q48 55 45 16Q62 20 69 33M80 56Q112 55 115 16Q98 20 91 33M80 56Q45 63 28 35Q42 34 52 39M80 56Q115 63 132 35Q118 34 108 39M80 17V56M0 56H48M112 56H160M71 62L80 68L89 62"/>
 <circle cx="58" cy="14" r="2"/><circle cx="102" cy="14" r="2"/>
</svg>`);

export const css = `
[data-suite="palace"]{
  --palace-lotus:url("data:image/svg+xml,${lotus}");
  --palace-line:color-mix(in srgb,var(--soft) 65%,var(--ink));
  --palace-wash:color-mix(in srgb,var(--paper) 75%,var(--blush));
}
[data-suite="palace"] .suite-hero{
  position:relative;isolation:isolate;overflow:hidden;box-sizing:border-box;display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;
  gap:6cqi;min-height:clamp(520px,65cqi,870px);padding:7cqi 8cqi;
  color:var(--ink);text-align:center;background:radial-gradient(ellipse at center,var(--paper) 30%,var(--palace-wash));
}
[data-suite="palace"] .suite-hero:before{
  content:"";position:absolute;inset:2cqi;border:1px solid var(--palace-line);
  outline:1px solid var(--soft);outline-offset:.5cqi;pointer-events:none;
  background:radial-gradient(circle at 0 0,transparent 2.4cqi,var(--palace-line) 2.5cqi,transparent 2.7cqi) left top/50% 50%,
  radial-gradient(circle at 100% 0,transparent 2.4cqi,var(--palace-line) 2.5cqi,transparent 2.7cqi) right top/50% 50%,
  radial-gradient(circle at 0 100%,transparent 2.4cqi,var(--palace-line) 2.5cqi,transparent 2.7cqi) left bottom/50% 50%,
  radial-gradient(circle at 100% 100%,transparent 2.4cqi,var(--palace-line) 2.5cqi,transparent 2.7cqi) right bottom/50% 50%;
  background-repeat:no-repeat;
}
[data-suite="palace"] .suite-hero .hero-content{position:relative;grid-area:1/2;justify-self:center;width:100%;min-width:0;padding:0;z-index:1}
[data-suite="palace"] .suite-hero .hero-content:before,
.wedding[data-suite="palace"] .w-section .w-panel>h2:before{
  content:"";display:block;background:var(--palace-line);width:clamp(55px,9cqi,118px);aspect-ratio:16/7;
  margin:0 auto clamp(12px,2cqi,28px);mask:var(--palace-lotus) center/contain no-repeat;
}
[data-suite="palace"] .suite-hero .hero-content :is(h1,h3){
  font:400 clamp(36px,6.5cqi,99px)/1.12 var(--font),Georgia,serif;
  text-wrap:balance;overflow-wrap:anywhere;color:inherit;letter-spacing:-.025em;margin:2.2cqi 0;
}
[data-suite="palace"] .suite-hero .hero-content p{font:italic clamp(16px,1.8cqi,24px)/1.45 Georgia,serif;margin:1cqi auto 2.4cqi;max-width:30ch;text-wrap:balance}
[data-suite="palace"] .suite-hero .eyebrow{display:inline-block;max-width:100%;font:500 clamp(10px,1.02cqi,14px)/1.8 sans-serif;letter-spacing:.16em;text-transform:uppercase;text-wrap:balance;color:inherit;overflow-wrap:anywhere}
[data-suite="palace"] .suite-hero .w-button,.wedding[data-suite="palace"] .w-form .w-button{border-radius:0;outline:1px solid var(--soft);outline-offset:3px;letter-spacing:.11em;text-transform:uppercase;padding:14px 23px;font-size:11px}
[data-suite="palace"] .suite-hero .hero-img{
  grid-area:1/1;display:block;width:100%;height:clamp(370px,47cqi,680px);margin:0;
  object-fit:cover;border-radius:50% 50% 4px 4px / 39% 39% 4px 4px;
  border:clamp(2px,.5cqi,9px) solid var(--paper);outline:1px solid var(--palace-line);box-shadow:0 0 0 1cqi var(--blush),0 0 0 calc(1cqi + 1px) var(--soft);
}
[data-suite="palace"] .suite-hero .hero-secondary{display:none}
[data-suite="palace"][data-edition="2"] .suite-hero{grid-template-columns:1.16fr 1fr;background:linear-gradient(90deg,var(--paper) 60%,var(--blush) 60%)}
[data-suite="palace"][data-edition="2"] .suite-hero .hero-content{grid-area:1/1}
[data-suite="palace"][data-edition="2"] .suite-hero .hero-img{grid-area:1/2;border-radius:50%}
[data-suite="palace"][data-edition="3"] .suite-hero{display:flex;flex-direction:column-reverse;justify-content:center;gap:3cqi;background:var(--paper)}
[data-suite="palace"][data-edition="3"] .suite-hero .hero-img{height:clamp(205px,28cqi,430px);width:88%;border-radius:48% 48% 0 0 / 50% 50% 0 0}
[data-suite="palace"][data-edition="3"] .suite-hero .hero-content{max-width:90%}
[data-suite="palace"][data-edition="3"] .suite-hero .hero-content:before{display:none}
[data-suite="palace"][data-edition="3"] .suite-hero .hero-content :is(h1,h3){margin:1cqi auto}
[data-suite="palace"][data-edition="4"] .suite-hero{display:flex;justify-content:center;padding:8cqi;background:var(--blush)}
[data-suite="palace"][data-edition="4"] .suite-hero .hero-img{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:0;box-shadow:none;z-index:-1}
[data-suite="palace"][data-edition="4"] .suite-hero .hero-content{width:min(65%,680px);background:var(--paper);padding:5cqi 4cqi;border-radius:50% 50% 0 0 / 28% 28% 0 0;outline:1px solid var(--soft);outline-offset:-1cqi}
.wedding[data-suite="palace"] .w-nav{border-bottom:1px solid var(--soft);letter-spacing:.08em}
.wedding[data-suite="palace"] .w-section .w-panel>h2:before{width:55px;margin:0 0 18px}
.wedding[data-suite="palace"] .w-section:not(.v-1) .w-panel>h2:before{margin-inline:auto}
.wedding[data-suite="palace"] .w-event{border-color:var(--soft)}
.wedding[data-suite="palace"] .w-gallery img:nth-child(2){border-radius:50% 50% 0 0 / 32% 32% 0 0}
@container (max-width:680px){
  .wedding[data-suite="palace"] .suite-hero{display:flex;flex-direction:column-reverse;gap:8cqi;padding:11cqi 8cqi;min-height:0}
  .wedding[data-suite="palace"] .suite-hero .hero-img{width:68%;height:62cqi}
  .wedding[data-suite="palace"][data-edition="2"] .suite-hero{background:linear-gradient(var(--blush) 20%,var(--paper) 20%)}
  .wedding[data-suite="palace"][data-edition="3"] .suite-hero .hero-img{height:46cqi;width:96%}
  .wedding[data-suite="palace"][data-edition="4"] .suite-hero{padding:24cqi 7cqi}
  .wedding[data-suite="palace"][data-edition="4"] .suite-hero .hero-content{width:100%;padding:16cqi 5cqi 10cqi}
  .wedding[data-suite="palace"] .suite-hero .hero-content :is(h1,h3){font-size:clamp(34px,11cqi,65px);margin:5cqi 0}
  .wedding[data-suite="palace"] .suite-hero .hero-content p{margin-bottom:5cqi}
}
.suite-sample[data-suite="palace"] .suite-hero{display:flex;flex-direction:column-reverse;justify-content:center;gap:5cqi;padding:7cqi;min-height:100%;height:100%}
.suite-sample[data-suite="palace"] .suite-hero .hero-img{height:51%;width:61%;min-height:0;flex-shrink:1}
.suite-sample[data-suite="palace"] .suite-hero .hero-content{flex:none}
.suite-sample[data-suite="palace"] .suite-hero .hero-content:before{width:14cqi;margin-bottom:1cqi}
.suite-sample[data-suite="palace"] .suite-hero .hero-content :is(h1,h3){font-size:9cqi;margin:1.5cqi 0}
.suite-sample[data-suite="palace"] .suite-hero .hero-content p{display:none}
.suite-sample[data-suite="palace"] .suite-hero .eyebrow{font-size:2.35cqi;display:block;line-height:1.4}
.suite-sample[data-suite="palace"][data-edition="2"] .suite-hero{background:linear-gradient(var(--blush) 26%,var(--paper) 26%)}
.suite-sample[data-suite="palace"][data-edition="3"] .suite-hero .hero-img{width:96%;height:57%}
.suite-sample[data-suite="palace"][data-edition="4"] .suite-hero .hero-content{width:86%;padding:12cqi 4cqi 9cqi}
[data-suite="palace"][data-edition="4"] .suite-hero .hero-img{width:100%;height:100%}
@media(prefers-reduced-motion:no-preference){
  .wedding[data-suite="palace"] .suite-hero .hero-content:before{animation:palace-lotus-in .82s ease-out both}
  @keyframes palace-lotus-in{from{opacity:0;transform:translateY(6px) scale(.92)}}
}
`;

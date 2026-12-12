// Public-domain botanical plates are part of the site's Commons cutout library.
export const designs = [
  {
    id: "garden-briar-post",
    name: "Briar Post",
    style: "Garden",
    couple: "Lou & Henry",
    tagline: "A garden gate, a little music, and all of you.",
    story:
      "Every Saturday for a year, Henry brought a paper bag of pastries to the bench by the rose garden. One morning there were three things in the bag. Two almond croissants and a little green box.",
    location: "The Rose Walk, Bath",
    font: "MonteCarlo",
    image: "atelier-pexels-34317963",
    gallery: ["atelier-pexels-35629390", "atelier-pexels-16866919", "photo-2"],
    colors: ["#6f2f3e", "#c49688", "#efd5ce", "#fff9ed"],
    schedule:
      "2:30 PM | Lemonade by the sundial\n3:00 PM | Vows on the rose walk\n4:00 PM | A string quartet and afternoon tea\n6:30 PM | Supper in the glasshouse\n8:30 PM | Dancing on the terrace",
    dressCode: "Summer formal, with shoes for the lawn",
  },
  {
    id: "garden-fern-house",
    name: "Fern House",
    style: "Garden",
    couple: "Dev & Inez",
    tagline: "Meet us where the paths cross.",
    story:
      "We met at the last stop on the hillside bus. Dev had a camera, Inez had a map, and neither of us could find the trailhead. We made it as far as a tea shop that day. We still go back for the cardamom buns.",
    location: "Fern House, Coonoor",
    font: "Cormorant Upright",
    image: "atelier-pexels-31847831",
    gallery: [
      "atelier-pexels-14216341",
      "atelier-pexels-28450665",
      "atelier-pexels-20417780",
    ],
    colors: ["#284636", "#a5aa76", "#e2e6cd", "#f9f8e9"],
    schedule:
      "3:00 PM | Tea on the veranda\n4:00 PM | Ceremony beneath the pergola\n5:30 PM | Photographs along the fern path\n7:00 PM | Long-table dinner\n9:00 PM | The first dance",
    dressCode: "Garden party attire with a light layer for the evening",
  },
  {
    id: "garden-lilac-hours",
    name: "Lilac Hours",
    style: "Garden",
    couple: "Nina & Jo",
    tagline: "An afternoon to keep, pressed between pages.",
    story:
      "Our first conversation was about a note left in a secondhand book. We spent years tucking notes of our own into each other’s novels. The shortest one was Jo’s, written on the back of a library slip. It said, “Marry me?”",
    location: "The Orchard, Hudson Valley",
    font: "Instrument Serif",
    image: "atelier-pexels-16866919",
    gallery: [
      "pexels-2959192",
      "atelier-pexels-35546930",
      "atelier-pexels-28450665",
    ],
    colors: ["#493650", "#b8a1b7", "#e5dced", "#fcf8f4"],
    schedule:
      "3:15 PM | Cider at the garden entrance\n4:00 PM | Ceremony in the orchard\n5:00 PM | Portraits and lawn games\n6:30 PM | Dinner in the old barn\n8:00 PM | Cake and dancing",
    dressCode: "Cocktail attire in soft colors",
  },
  {
    id: "garden-evening-primrose",
    name: "Evening Primrose",
    style: "Garden",
    couple: "Cleo & Ellis",
    tagline: "Just before the last light leaves the lake.",
    story:
      "On our first holiday together, we hired a rowing boat and spent the whole afternoon drifting around the same little bay. Five summers later, we came back with a picnic and a question we both wanted to ask.",
    location: "Villa sul Lago, Lake Garda",
    font: "Italianno",
    image: "pinterest-venue-011",
    gallery: ["photo-3", "photo-2", "atelier-pexels-20417780"],
    colors: ["#f7e8c4", "#c7a063", "#483c2e", "#232e29"],
    schedule:
      "4:30 PM | Aperitivo by the water\n5:30 PM | Lakeside vows\n6:15 PM | A toast on the steps\n7:30 PM | Dinner by candlelight\n10:00 PM | Jazz in the courtyard",
    dressCode: "Evening formal, with a shawl for the lake breeze",
  },
];

export const css = `
[data-suite="garden"] {
  --plate:url("/cutouts/commons-25169612.png");
  --edge:color-mix(in srgb,var(--ink) 32%,transparent);
  --ring:1px solid var(--edge);
}
[data-suite="garden"][data-edition="2"]{--plate:url("/cutouts/commons-19584942.png")}
[data-suite="garden"][data-edition="3"]{--plate:url("/cutouts/commons-19584940.png")}
[data-suite="garden"][data-edition="4"]{--plate:url("/cutouts/commons-90196534.png")}
[data-suite="garden"] .suite-hero{
  display:flex;position:relative;isolation:isolate;overflow:hidden;
  box-sizing:border-box;align-items:center;justify-content:center;flex-direction:column;
  min-height:clamp(520px,61cqi,860px);padding:clamp(40px,5cqi,90px) 9%;
  background:var(--paper);color:var(--ink);text-align:center;
  outline:var(--ring);outline-offset:-1.65cqi;
}
[data-suite="garden"] .suite-hero:before,[data-suite="garden"] .suite-hero:after{
  content:"";position:absolute;inset:auto auto -8% -5%;width:32%;height:76%;
  background:var(--plate) no-repeat center bottom/contain;rotate:15deg;pointer-events:none;
}
[data-suite="garden"] .suite-hero:after{inset:-9% -5% auto auto;rotate:195deg}
[data-suite="garden"] .suite-hero .hero-content{position:relative;z-index:1;width:78%;max-width:850px;min-width:0;overflow-wrap:anywhere}
[data-suite="garden"] .suite-hero .hero-content :is(h1,h3){
  color:inherit;font:400 clamp(48px,8cqi,118px)/1.19 var(--font),Georgia,serif;
  margin:.16em 0;letter-spacing:normal;text-transform:none;text-wrap:balance;overflow-wrap:anywhere
}
[data-suite="garden"] .suite-hero .eyebrow{
  display:block;font:500 clamp(10px,.88cqi,13px)/1.65 Arial,sans-serif;
  color:inherit;letter-spacing:.2em;text-transform:uppercase;text-wrap:balance
}
[data-suite="garden"] .suite-hero .hero-content p{margin:0 auto 1.45em;max-width:34ch;font:italic clamp(16px,1.55cqi,24px)/1.45 Georgia,serif;text-wrap:balance}
[data-suite="garden"] .suite-hero br{display:none}
[data-suite="garden"] .suite-hero .w-button{border-radius:100px;letter-spacing:.06em;margin-top:24px;padding:13px 24px}
[data-suite="garden"] .suite-hero .hero-img{
  object-fit:cover;position:relative;order:-1;display:block;
  width:clamp(136px,17cqi,242px);aspect-ratio:4/5;height:auto;object-position:center 48%;
  outline:1px solid var(--soft);outline-offset:5px;border-radius:50%;margin:0 0 3cqi
}
[data-suite="garden"] .suite-hero .hero-secondary{display:none}
[data-suite="garden"][data-edition="2"] .suite-hero{
  display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:7%;padding:6% 8%;background:linear-gradient(90deg,var(--blush) 29%,var(--paper) 29%)
}
[data-suite="garden"][data-edition="2"] .suite-hero .hero-img{width:100%;margin:0;border-radius:50% 50% 3px 3px / 39% 39% 3px 3px;aspect-ratio:3/4}
[data-suite="garden"][data-edition="2"] .suite-hero .hero-content{width:100%}
[data-suite="garden"][data-edition="2"] .suite-hero .hero-content :is(h1,h3){font-size:clamp(44px,6.2cqi,90px);line-height:1.04;margin:.28em 0}
[data-suite="garden"][data-edition="2"] .suite-hero:before{z-index:1;width:24%;bottom:-5%;left:-2%;rotate:-14deg}
[data-suite="garden"][data-edition="2"] .suite-hero:after{width:16%;right:-4%;top:-9%}
[data-suite="garden"][data-edition="3"] .suite-hero{
  display:grid;grid-template-columns:22% 50% 22%;gap:3%;padding:7% 5%;
  background:radial-gradient(ellipse at center,var(--paper) 30%,var(--blush))
}
[data-suite="garden"][data-edition="3"] .suite-hero .hero-content{width:100%}
[data-suite="garden"][data-edition="3"] .suite-hero .hero-content :is(h1,h3){font-size:clamp(42px,7cqi,94px)}
[data-suite="garden"][data-edition="3"] .suite-hero :is(.hero-img,.hero-secondary){
  display:block;position:relative;object-fit:cover;aspect-ratio:4/5;width:100%;height:auto;
  border:6px solid var(--paper);border-radius:0;box-shadow:0 6px 18px #3d263226;
  outline:var(--ring);outline-offset:0;rotate:-7deg;align-self:start;margin:0
}
[data-suite="garden"][data-edition="3"] .suite-hero .hero-secondary{order:2;rotate:6deg;align-self:end}
[data-suite="garden"][data-edition="3"] .suite-hero:before{width:22%;bottom:-2%;left:1%;rotate:-12deg}
[data-suite="garden"][data-edition="3"] .suite-hero:after{width:22%;top:-4%;right:2%}
[data-suite="garden"][data-edition="4"] .suite-hero{padding:6%;min-height:clamp(600px,68cqi,940px)}
[data-suite="garden"][data-edition="4"] .suite-hero .hero-img{position:absolute;inset:0;width:100%;height:100%;border-radius:0;outline:none;z-index:-1;filter:brightness(.8)}
[data-suite="garden"][data-edition="4"] .suite-hero .hero-content{
  width:min(72%,710px);background:var(--paper);padding:clamp(76px,10cqi,135px) 5% clamp(42px,5cqi,76px);
  border-radius:50% 50% 0 0 / 24% 24% 0 0;outline:1px solid var(--soft);outline-offset:-10px
}
[data-suite="garden"][data-edition="4"] .suite-hero .hero-content:before{
  content:"";display:block;margin:0 auto 1.35em;width:clamp(60px,7cqi,105px);aspect-ratio:1;background:var(--plate) center/contain no-repeat
}
[data-suite="garden"][data-edition="4"] .suite-hero:before,[data-suite="garden"][data-edition="4"] .suite-hero:after{display:none}
.wedding[data-suite="garden"] .w-nav{border-bottom:var(--ring);background:var(--paper)}
.wedding[data-suite="garden"] .w-section{border-bottom:var(--ring)}
.wedding[data-suite="garden"] .w-section .w-panel h2:before{
  content:"";display:block;width:70px;aspect-ratio:1;margin:0 auto 16px;background:var(--plate) center/contain no-repeat
}
.wedding[data-suite="garden"] .w-section .w-button{border-radius:40px}
.wedding[data-suite="garden"] .w-form :is(input,select,textarea){border:var(--ring);background:var(--paper);color:var(--ink)}
@container (max-width:680px){
  .wedding[data-suite="garden"] .suite-hero{display:flex;flex-direction:column;padding:48px 7%;gap:0}
  .wedding[data-suite="garden"] .suite-hero .hero-content{width:94%}
  .wedding[data-suite="garden"] .suite-hero :is(.hero-img,.hero-secondary){width:43%;margin:0 auto 30px}
  .wedding[data-suite="garden"] .suite-hero :is(.eyebrow,p){max-width:80%;margin-inline:auto}
  .wedding[data-suite="garden"] .suite-hero:before,.wedding[data-suite="garden"] .suite-hero:after{width:26%;height:34%}
  .wedding[data-suite="garden"][data-edition="2"] .suite-hero{background:linear-gradient(var(--blush) 20%,var(--paper) 20%)}
  .wedding[data-suite="garden"][data-edition="3"] .suite-hero .hero-img{margin-left:15%}
  .wedding[data-suite="garden"][data-edition="3"] .suite-hero .hero-secondary{order:-1;position:absolute;top:58px;right:16%;width:36%;rotate:10deg}
  .wedding[data-suite="garden"][data-edition="4"] .suite-hero .hero-img{width:100%;margin:0}
}
.suite-sample[data-suite="garden"] .suite-hero{min-height:100%;height:100%;padding:6cqi;gap:3%}
.suite-sample[data-suite="garden"] .suite-hero .hero-content :is(h1,h3){font-size:min(11.4cqi,36px);line-height:1.14;margin:.2em 0}
.suite-sample[data-suite="garden"] .suite-hero .hero-content .eyebrow{font-size:2.35cqi;letter-spacing:.13em}
.suite-sample[data-suite="garden"] .suite-hero .hero-content p{font-size:3.4cqi;margin-bottom:1.9cqi}
.suite-sample[data-suite="garden"] .suite-hero .hero-img{width:min(30cqi,88px);margin-bottom:3cqi;outline-offset:1cqi}
.suite-sample[data-suite="garden"][data-edition="2"] .suite-hero .hero-img{width:100%;margin:0}
.suite-sample[data-suite="garden"][data-edition="2"] .suite-hero .hero-content h3{font-size:9.2cqi}
.suite-sample[data-suite="garden"][data-edition="3"] .suite-hero :is(.hero-img,.hero-secondary){width:100%;border-width:1cqi;outline-offset:0}
.suite-sample[data-suite="garden"][data-edition="4"] .suite-hero .hero-img{width:100%;margin:0}
.suite-sample[data-suite="garden"][data-edition="4"] .suite-hero .hero-content{padding:7cqi 4cqi 5cqi;width:77%;outline-offset:-1.5cqi}
.suite-sample[data-suite="garden"][data-edition="4"] .suite-hero .hero-content:before{width:11cqi;margin-bottom:2cqi}
[data-suite="garden"].suite-sample[data-edition="1"] .suite-hero .hero-content p{display:none}
@media(prefers-reduced-motion:no-preference){
  [data-suite="garden"] .suite-hero .w-button{transition:translate .35s,box-shadow .35s}
  [data-suite="garden"] .suite-hero .w-button:hover{translate:0 -3px;box-shadow:0 6px 15px #22190929}
}
`;

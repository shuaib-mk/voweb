// From a high pass to the lodge at dusk. Each edition pairs its own itinerary
// and photography with a different composition of the editable wedding hero.
export const designs = [
  {
    id: "alpine-switchbacks",
    name: "A Letter from the Pass",
    style: "Mountain",
    couple: "Maya & Ellis",
    tagline: "Take the long way with us.",
    story:
      "Ellis had packed a road atlas. Maya had packed twelve peaches and forgotten the tent. That first summer we slept in the back of a borrowed wagon, waking early enough to see the light turn the peaks pink. We’ve come back every June since. This time we’d like you to come too.",
    location: "Independence Pass, Colorado",
    font: "Instrument Serif",
    image: "photo-9",
    gallery: [
      "pinterest-venue-048",
      "atelier-pexels-16601930",
      "pinterest-venue-087",
    ],
    colors: ["#29392e", "#a5af9c", "#e0e4d8", "#faf7ed"],
    schedule:
      "2:30 PM | Meet at the lodge for the meadow shuttle\n3:30 PM | Vows overlooking the pass\n4:15 PM | Peach spritzes on the lawn\n6:00 PM | Supper and dancing at the lodge",
    dressCode: "Mountain garden party. Bring a light coat and shoes for grass.",
  },
  {
    id: "alpine-hemlock",
    name: "The Hemlock Clearing",
    style: "Mountain",
    couple: "Nora & Kit",
    tagline: "Meet us where the trail opens up.",
    story:
      "We were the last two people to sign up for a Saturday trail crew. Six hours of hauling branches gave us time to agree on three things. Rain makes the woods smell better, coffee belongs in a flask, and the next walk should be just us. A few hundred walks later, we found this clearing.",
    location: "Mount Hood, Oregon",
    font: "Newsreader",
    image: "atelier-pexels-32995140",
    gallery: [
      "pinterest-venue-071",
      "atelier-pexels-29768159",
      "pinterest-venue-063",
    ],
    colors: ["#173c32", "#8b9e8b", "#dce6df", "#f6f5e9"],
    schedule:
      "3:00 PM | Cider by the trailhead\n3:45 PM | Ceremony in the clearing\n5:00 PM | Long tables under the trees\n7:30 PM | First dance and blackberry pie",
    dressCode: "Woodland cocktail attire, with sturdy shoes and a warm layer.",
  },
  {
    id: "alpine-ferry",
    name: "The Last Ferry",
    style: "Mountain",
    couple: "Elena & Luca",
    tagline: "Across the water, beneath the Alps.",
    story:
      "We missed the last ferry on the night we met. Waiting for the first one gave us a moonlit walk along the shore, two cups of espresso at the bakery as it opened, and plans for the following weekend. We’re getting married beside that same stretch of water.",
    location: "Varenna, Lake Como",
    font: "Cormorant Infant",
    image: "pinterest-venue-017",
    gallery: ["pinterest-venue-024", "pinterest-venue-044", "photo-2"],
    colors: ["#203e53", "#98aeb6", "#dce7e9", "#faf9f2"],
    schedule:
      "3:30 PM | Lemon granita on the terrace\n4:00 PM | Vows by the water\n5:00 PM | A boat ride along the shore\n7:00 PM | Dinner in the orangery",
    dressCode: "Summer formal. A shawl or jacket is lovely for the boat ride.",
  },
  {
    id: "alpine-lantern",
    name: "Lantern House",
    style: "Mountain",
    couple: "June & Ari",
    tagline: "A table by the fire. A night in the hills.",
    story:
      "Every year our friends rent the same old lodge in the mountains. In the first year we sat at opposite ends of the table. By the third we were sharing a bench, and last summer Ari slipped a small velvet box beneath June’s napkin. We’ve booked the whole place for one more dinner.",
    location: "Stowe, Vermont",
    font: "Baskervville",
    image: "pinterest-venue-058",
    gallery: [
      "pinterest-venue-045",
      "atelier-unsplash-1775126964424-913480443772",
      "photo-0",
    ],
    colors: ["#492b20", "#bc9870", "#edddc9", "#fffaee"],
    schedule:
      "4:00 PM | Welcome drinks on the porch\n4:45 PM | Ceremony by the hearth\n6:00 PM | Family supper in the great hall\n8:00 PM | Fiddle music and dancing",
    dressCode: "Evening cocktail attire. Bring a wrap for the porch.",
  },
];

// A small hand-drawn ridge is a shared printer’s mark on the four invitations.
export const css = `
[data-suite="alpine"] {
 --ridge: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 35'%3E%3Cg stroke='black' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M1 30h10l21-16 9 6L58 3l18 17 10-10 22 20h11M24 30h72M56 11l-8 11 10-7 3 3 4-2 8 9M38 23l-6-3-7 5m58-6 3-3 8 8M50 34h20'/%3E%3Ccircle cx='72' cy='6' r='3.5'/%3E%3C/g%3E%3C/svg%3E");
}
[data-suite="alpine"] .suite-hero {
 position:relative; display:flex; align-items:center; justify-content:center;
 text-align:center; box-sizing:border-box; overflow:hidden; isolation:isolate;
 background:var(--paper); color:var(--ink); padding:7cqi 6cqi; min-height:clamp(520px,60cqi,870px);
}
[data-suite="alpine"] .suite-hero .hero-content {
 position:relative; z-index:1; width:100%; max-width:none; min-width:0; box-sizing:border-box;
 overflow-wrap:anywhere; text-wrap:balance; text-align:inherit;
}
[data-suite="alpine"] .suite-hero .hero-content:before,
[data-suite="alpine"] .w-footer:before {
 content:""; display:block; width:clamp(70px,10cqi,138px); aspect-ratio:120/35;
 background:currentColor; mask:var(--ridge) center/contain no-repeat; margin:0 auto clamp(15px,2.1cqi,32px);
}
[data-suite="alpine"] .suite-hero .hero-content :is(h1,h3) {
 color:inherit; font-family:var(--font),Georgia,serif; font-weight:400;
 font-size:clamp(42px,var(--alpine-size,7cqi),112px); line-height:1.06;
 margin:.32em 0; text-transform:none; letter-spacing:-.025em;
}
[data-suite="alpine"] .suite-hero .hero-content p {
 color:inherit; font:italic clamp(17px,1.8cqi,27px)/1.36 Georgia,serif;
 margin:0 auto clamp(16px,2cqi,36px); max-width:30ch;
}
[data-suite="alpine"] .suite-hero .hero-content .eyebrow {
 display:block; color:inherit; font:500 clamp(10px,.9cqi,14px)/1.8 Arial,sans-serif;
 letter-spacing:.18em; text-transform:uppercase;
}
[data-suite="alpine"] .suite-hero .hero-content br {display:none}
[data-suite="alpine"] .suite-hero .hero-content .w-button {
 margin-top:clamp(20px,3cqi,40px); padding:14px 21px; font-size:11px;
 letter-spacing:.12em; text-transform:uppercase; border-radius:1px;
}
[data-suite="alpine"] .suite-hero > :is(.hero-img,.hero-secondary) {
 position:absolute; display:block; object-fit:cover; object-position:center;
 margin:0; max-width:none; border:0; inset:0; height:100%; width:100%; z-index:0;
}
[data-suite="alpine"] .suite-hero > .hero-secondary {display:none}
[data-suite="alpine"] .w-section .w-event {
 align-items:baseline; padding-block:1.3em; border-bottom:1px solid color-mix(in srgb,currentColor 22%,transparent);
}
[data-suite="alpine"] .w-section .w-event > :first-child {font-variant-numeric:tabular-nums;letter-spacing:.06em;font-size:.83em}
[data-suite="alpine"] .w-footer {border-top:1px solid var(--soft)}
[data-suite="alpine"] .w-footer:before {width:66px;margin-bottom:16px}

/* A linen folio, with a portrait set into the right-hand page. */
[data-suite="alpine"][data-edition="1"] .suite-hero {
 --alpine-size:6.8cqi; padding-right:52%; outline:1px solid var(--soft); outline-offset:-1.6cqi;
}
[data-suite="alpine"][data-edition="1"] .suite-hero > .hero-img {
 inset:6% 4% auto auto; width:44%; height:88%; object-position:51% center;
 border-radius:50% 50% 0 0 / 38% 38% 0 0;
}
[data-suite="alpine"][data-edition="1"] .suite-hero .hero-content .eyebrow:first-child,
[data-suite="alpine"][data-edition="4"] .suite-hero .hero-content .eyebrow:first-child {display:none}

/* A forest clearing in cinemascope. */
[data-suite="alpine"][data-edition="2"] .suite-hero {
 --alpine-size:9.5cqi; color:#fffdf4; background:#11251c; min-height:clamp(540px,63cqi,930px);
}
[data-suite="alpine"][data-edition="2"] .suite-hero > .hero-img {opacity:.48;object-position:center 60%}
[data-suite="alpine"][data-edition="2"] .suite-hero:after {
 content:""; position:absolute; inset:2cqi; border:1px solid #fff6; z-index:1; pointer-events:none;
}
[data-suite="alpine"][data-edition="2"] .suite-hero .hero-content {
 text-shadow:0 1px 16px #061b14a8; max-width:86%;
}
[data-suite="alpine"][data-edition="2"] .suite-hero .w-button {
 color:#132c23!important; background:#f9f7ed; border-color:#f9f7ed; text-shadow:none;
}

/* Two lakeside windows flanking the invitation. */
[data-suite="alpine"][data-edition="3"] .suite-hero {
 --alpine-size:6.2cqi; padding-inline:27%; background:linear-gradient(to bottom,var(--paper) 70%,var(--blush));
}
[data-suite="alpine"][data-edition="3"] .suite-hero > :is(.hero-img,.hero-secondary) {
 display:block; width:21%; height:68%; inset:11% auto auto 3%;
 border-radius:48% 48% 0 0 / 26% 26% 0 0; outline:1px solid var(--soft); outline-offset:.55cqi;
}
[data-suite="alpine"][data-edition="3"] .suite-hero > .hero-secondary {inset:auto 3% 11% auto}
[data-suite="alpine"][data-edition="3"] .suite-hero .hero-content:after {
 content:""; display:block; margin:3cqi auto 0; width:35%; height:5px;
 border-block:1px solid currentColor; opacity:.55;
}

/* A letterpress lodge menu, with a framed photograph and small inset. */
[data-suite="alpine"][data-edition="4"] .suite-hero {
 --alpine-size:5.6cqi; color:var(--paper); background:var(--ink); padding-left:54%;
 outline:1px solid var(--soft); outline-offset:-1.8cqi;
}
[data-suite="alpine"][data-edition="4"] .suite-hero > .hero-img {
 width:40%; height:auto; aspect-ratio:1; inset:50% auto auto 6%; translate:0 -53%;
 outline:1px solid var(--soft); outline-offset:.65cqi;
}
[data-suite="alpine"][data-edition="4"] .suite-hero > .hero-secondary {
 display:block; width:15%; height:31%; inset:auto auto 9% 34%; rotate:6deg;
 border:.55cqi solid var(--paper); box-shadow:0 8px 20px #0004;
}
[data-suite="alpine"][data-edition="4"] .suite-hero .w-button {
 background:var(--paper); border-color:var(--paper); color:var(--ink)!important;
}
@container (max-width:690px) {
 .wedding[data-suite="alpine"] .suite-hero {padding:50px 9%; min-height:540px}
 .wedding[data-suite="alpine"]:is([data-edition="1"],[data-edition="4"]) .suite-hero {
   flex-direction:column; padding:35px 8% 46px; gap:28px; outline-offset:-10px;
 }
 .wedding[data-suite="alpine"]:is([data-edition="1"],[data-edition="4"]) .suite-hero > .hero-img {
   position:relative; order:-1; inset:auto; translate:none; width:85%; height:clamp(200px,56cqi,340px);
 }
 .wedding[data-suite="alpine"][data-edition="4"] .suite-hero > .hero-secondary {display:none}
 .wedding[data-suite="alpine"][data-edition="3"] .suite-hero {padding:calc(54cqi + 60px) 9% 44px}
 .wedding[data-suite="alpine"][data-edition="3"] .suite-hero > :is(.hero-img,.hero-secondary) {
   width:37%; height:54cqi; inset:24px auto auto 10%;
 }
 .wedding[data-suite="alpine"][data-edition="3"] .suite-hero > .hero-secondary {inset:24px 10% auto auto}
}
.suite-sample[data-suite="alpine"] .suite-hero {min-height:100%;height:100%;padding-block:5cqi}
.suite-sample[data-suite="alpine"] .suite-hero .hero-content :is(h1,h3) {font-size:calc(var(--alpine-size) * 1.35);margin:2cqi 0}
.suite-sample[data-suite="alpine"] .suite-hero .hero-content p {font-size:3.1cqi;margin:0 auto 3cqi}
.suite-sample[data-suite="alpine"] .suite-hero .hero-content .eyebrow {font-size:1.8cqi;letter-spacing:.08em}
.suite-sample[data-suite="alpine"] .suite-hero .hero-content:before {width:19cqi;margin-bottom:2cqi}
.suite-sample[data-suite="alpine"][data-edition="4"] .suite-hero > .hero-img {height:59%;aspect-ratio:auto}
@media(prefers-reduced-motion:no-preference) {
 [data-suite="alpine"] .suite-hero .hero-content {animation:alpine-arrive .72s cubic-bezier(.2,.74,.3,1) backwards}
 [data-suite="alpine"] .suite-hero .w-button {transition:translate .24s}
 [data-suite="alpine"] .suite-hero .w-button:hover {translate:0 -3px}
}
@keyframes alpine-arrive {from {opacity:0; translate:0 8px}}
`;

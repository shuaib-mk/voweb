// Each recipe is a composition plus a visual treatment. The same section data,
// controls and interactive content are retained for every choice.
export const compositions = [
  {
    name: "Left rail",
    root: "text-align:left",
    panel: "display:grid;grid-template-columns:minmax(150px,1fr) minmax(0,2fr);gap:10px 7%;align-items:start",
    eyebrow: "grid-column:1;grid-row:1",
    heading: "grid-column:1;grid-row:2;margin:0",
    content: "grid-column:2;margin-top:0",
    first: "grid-row:2",
    gallery: "grid-template-columns:2fr 1fr 1fr",
    storyPhoto: "width:70%;justify-self:end",
  },
  {
    name: "Right rail",
    root: "text-align:left",
    panel: "display:grid;grid-template-columns:minmax(0,2fr) minmax(150px,1fr);gap:10px 7%;align-items:start",
    eyebrow: "grid-column:2;grid-row:1",
    heading: "grid-column:2;grid-row:2;margin:0",
    content: "grid-column:1;margin-top:0",
    first: "grid-row:2",
    gallery: "grid-template-columns:1fr 1fr 2fr",
    storyPhoto: "width:70%;justify-self:start",
  },
  {
    name: "Layered paper",
    root: "padding-block:105px",
    panel: "max-width:980px;margin:auto;padding:65px 7%;background:var(--paper);color:var(--ink);box-shadow:15px 17px 0 var(--soft),0 26px 60px #0002",
    heading: "font-style:italic",
    gallery: "grid-template-columns:repeat(2,minmax(0,1fr))",
    storyPhoto: "width:65%;margin-inline:auto",
  },
  {
    name: "Museum label",
    root: "text-align:left",
    panel: "max-width:1100px;margin:auto;display:grid;grid-template-columns:105px minmax(0,1fr);gap:12px 5%;border-block:1px solid currentColor;padding-block:42px",
    eyebrow: "grid-column:1;grid-row:1;writing-mode:vertical-rl;transform:rotate(180deg);align-self:start",
    heading: "grid-column:2;grid-row:1;margin:0",
    content: "grid-column:2",
    gallery: "grid-template-columns:repeat(4,minmax(0,1fr))",
    storyPhoto: "grid-column:2;width:75%",
  },
  {
    name: "Banner title",
    root: "padding-top:55px",
    panel: "max-width:1100px;margin:auto",
    heading: "display:block;padding:20px 6%;background:var(--ink);color:var(--paper);margin:15px auto 38px",
    gallery: "grid-template-columns:repeat(4,minmax(0,1fr))",
    storyPhoto: "width:100%",
  },
  {
    name: "Wide canvas",
    root: "padding:80px 4%",
    panel: "max-width:1500px;margin:auto",
    heading: "font-size:clamp(50px,6vw,95px)",
    gallery: "grid-template-columns:repeat(5,minmax(0,1fr));gap:8px",
    schedule: "max-width:1200px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px",
    faq: "max-width:1200px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px",
    storyPhoto: "width:min(900px,100%);margin-inline:auto",
  },
  {
    name: "Corner frame",
    root: "margin:22px;border:1px solid var(--soft)",
    panel: "max-width:1100px;margin:auto;border:1px solid currentColor;outline:1px solid var(--soft);outline-offset:-14px;padding:65px 7%",
    heading: "font-style:italic",
    gallery: "grid-template-columns:repeat(3,minmax(0,1fr));gap:12px",
    storyPhoto: "width:60%;margin-inline:auto",
  },
  {
    name: "Two columns",
    root: "text-align:left",
    panel: "max-width:1080px;margin:auto;columns:2;column-gap:8%",
    eyebrow: "column-span:all",
    heading: "column-span:all;text-align:left;border-bottom:1px solid currentColor;padding-bottom:18px",
    gallery: "column-span:all;grid-template-columns:repeat(2,minmax(0,1fr))",
    schedule: "column-span:all",
    form: "column-span:all;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 22px",
    formButton: "grid-column:1/-1",
    faq: "column-span:all",
    storyPhoto: "column-span:all;width:80%;margin-inline:auto",
  },
  {
    name: "Oval salon",
    root: "margin:20px;border-radius:45% 45% 8% 8%;padding-top:110px",
    panel: "max-width:920px;margin:auto",
    heading: "font-style:italic",
    gallery: "grid-template-columns:repeat(2,minmax(0,1fr))",
    image: "border-radius:50% 50% 0 0",
    storyPhoto: "width:45%;margin-inline:auto",
  },
  {
    name: "Diagonal story",
    root: "background-image:linear-gradient(145deg,var(--blush) 0 48%,var(--paper) 48% 100%);text-align:left",
    panel: "max-width:980px;margin:auto;padding:45px 5%;transform:rotate(-1deg)",
    heading: "font-size:clamp(42px,5vw,76px)",
    gallery: "grid-template-columns:1fr 2fr 1fr",
    storyPhoto: "width:75%;margin-left:auto;transform:rotate(2deg)",
  },
  {
    name: "Tall poster",
    root: "max-width:960px;margin:26px auto;min-height:610px;display:flex;align-items:center;justify-content:center;border:1px solid currentColor",
    panel: "width:100%;padding:60px 6%",
    heading: "font-size:clamp(60px,7vw,108px);line-height:.95;text-transform:uppercase;letter-spacing:-.045em",
    gallery: "grid-template-columns:repeat(2,minmax(0,1fr))",
    storyPhoto: "width:55%;margin-inline:auto",
  },
  {
    name: "Inset window",
    root: "padding:65px 7%",
    panel: "max-width:1050px;margin:auto;border:18px solid var(--blush);outline:1px solid var(--ink);outline-offset:-28px;padding:65px 7%",
    gallery: "grid-template-columns:2fr 1fr 1fr",
    storyPhoto: "width:75%;margin-inline:auto",
  },
  {
    name: "Dotted path",
    root: "text-align:left",
    panel: "max-width:900px;margin:auto;border-left:2px dotted currentColor;padding-left:7%",
    heading: "font-style:italic",
    event: "border-left:2px solid currentColor;padding-left:24px;margin-left:12px",
    gallery: "grid-template-columns:repeat(3,minmax(0,1fr))",
    storyPhoto: "width:70%",
  },
  {
    name: "Collected cards",
    root: "text-align:left",
    panel: "max-width:1050px;margin:auto",
    heading: "text-align:center",
    content: "background:var(--paper);color:var(--ink);padding:24px;border:1px solid var(--soft);break-inside:avoid",
    gallery: "grid-template-columns:repeat(4,minmax(0,1fr));gap:12px",
    schedule: "max-width:1050px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px",
    event: "display:block;background:var(--paper);color:var(--ink);padding:24px;border:1px solid var(--soft)",
    faq: "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px",
    form: "background:var(--paper);color:var(--ink);padding:32px;border:1px solid var(--soft)",
    storyPhoto: "width:60%;margin-inline:auto",
  },
  {
    name: "Floating island",
    root: "padding-block:110px",
    panel: "max-width:980px;margin:auto;padding:65px 8%;background:var(--paper);color:var(--ink);border-radius:28px;box-shadow:0 30px 70px #0003",
    gallery: "grid-template-columns:repeat(3,minmax(0,1fr))",
    image: "border-radius:12px",
    storyPhoto: "width:70%;margin-inline:auto",
  },
];

export const treatments = [
  {
    name: "Botanical",
    root: "background:var(--blush);color:var(--ink)",
    panel: "border-radius:90px 90px 0 0",
    heading: "font-style:italic;letter-spacing:-.025em",
    image: "border-radius:110px 110px 0 0",
    event: "border-color:var(--soft)",
  },
  {
    name: "Editorial",
    root: "background:var(--paper);color:var(--ink)",
    panel: "border-radius:0",
    heading: "text-transform:uppercase;letter-spacing:.025em",
    image: "border-radius:0;filter:grayscale(1)",
    event: "border-color:var(--ink)",
  },
  {
    name: "Heirloom",
    root: "background:color-mix(in srgb,var(--blush) 55%,var(--paper));color:var(--ink)",
    panel: "border:4px double var(--soft);padding:65px 7%;border-radius:2px",
    heading: "font-style:italic;letter-spacing:.015em",
    image: "border:7px solid var(--paper);box-shadow:0 10px 24px #0002",
    event: "border-color:var(--soft)",
  },
  {
    name: "Evening",
    root: "background:var(--ink);color:var(--paper)",
    panel: "border:1px solid var(--soft);padding:65px 7%;border-radius:0",
    heading: "font-size:clamp(48px,5vw,82px);font-style:italic",
    image: "border:1px solid var(--soft);filter:saturate(.65)",
    event: "border-color:var(--soft)",
    button: "background:var(--paper);color:var(--ink)!important;border-color:var(--paper)",
  },
];

export const additionalLayouts = treatments.flatMap((treatment) =>
  compositions.map((composition) => ({
    name: `${treatment.name} · ${composition.name}`,
    composition,
    treatment,
  })),
);

// The explicit variant selector keeps old section variants untouched. These
// rules live in the Wedding style tag, including in downloaded HTML.
export const additionalLayoutCSS = additionalLayouts.map(({ composition: c, treatment: t }, i) => {
  const section = `.wedding .w-section.v-${20 + i}`;
  const rules = [
    [section, [t.root, c.root]],
    [`${section} .w-panel`, [t.panel, c.panel]],
    [`${section} .w-panel>.eyebrow`, [c.eyebrow]],
    [`${section} .w-panel>h2`, [t.heading, c.heading, t.name === "Evening" && c.name === "Banner title" ? "background:var(--paper);color:var(--ink)" : ""]],
    [`${section} .w-panel>:not(.eyebrow):not(h2)`, [c.content]],
    [`${section} .w-panel>:nth-child(3)`, [c.first]],
    [`${section} .w-gallery`, [c.gallery]],
    [`${section} .w-gallery img, ${section} .w-venue-photo`, [t.image, c.image]],
    [`${section} .w-schedule`, [c.schedule]],
    [`${section} .w-event`, [t.event, c.event]],
    [`${section} .w-form`, [c.form]],
    [`${section} .w-form button`, [c.formButton]],
    [`${section} .w-faq`, [c.faq]],
    [`${section} .w-button`, [t.button]],
    [`${section} .w-story-photo`, [c.storyPhoto]],
  ];
  return rules.filter(([, declarations]) => declarations.some(Boolean))
    .map(([selector, declarations]) => `${selector}{${declarations.filter(Boolean).join(";")}}`).join("\n");
}).join("\n") + `
.wedding .w-section[data-layout-recipe] .w-story-photo{max-width:100%;margin-block:24px;line-height:0}
.wedding .w-section[data-layout-recipe] .w-story-photo img{width:100%;height:clamp(220px,34vw,440px);object-fit:cover;display:block}
@media(max-width:700px){
  .wedding .w-section[data-layout-recipe]{margin-inline:0;padding:55px 6%;min-height:0;border-radius:0;display:block}
  .wedding .w-section[data-layout-recipe] .w-panel{display:block;columns:1;transform:none;padding:36px 6%;border-radius:12px;min-width:0}
  .wedding .w-section[data-layout-recipe] .w-panel>.eyebrow{writing-mode:horizontal-tb;transform:none}
  .wedding .w-section[data-layout-recipe] .w-panel>h2{font-size:clamp(34px,9vw,56px);margin:16px 0 24px}
  .wedding .w-section[data-layout-recipe] .w-gallery{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;min-width:0}
  .wedding .w-section[data-layout-recipe] .w-gallery img{height:200px}
  .wedding .w-section[data-layout-recipe] .w-schedule,
  .wedding .w-section[data-layout-recipe] .w-faq{display:block}
  .wedding .w-section[data-layout-recipe] .w-form{padding:20px;max-width:100%;display:block}
  .wedding .w-section[data-layout-recipe] .w-story-photo{width:100%;max-width:100%;height:auto;margin:22px 0;transform:none}
}`;

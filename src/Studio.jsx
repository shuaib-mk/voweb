import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { templates } from "./library.js";
import { useFont } from "./Wedding.jsx";
const scenes = [
  ["editorial-design-33", 67862910, "#772838"],
  ["atelier-6", 48780983, "#243f39"],
  ["atelier-2", 25169612, "#8c5031"],
]
  .map(([id, flower, ink]) => ({
    template: templates.find((item) => item.id === id),
    flower: "/cutouts/commons-" + flower + ".png",
    ink,
  }))
  .filter((scene) => scene.template);

export function Cover({ onPreview }) {
  const [index, setIndex] = useState(0);
  const { template, flower, ink } = scenes[index] || {
    ...scenes[0],
    template: templates[0],
  };
  useFont("MonteCarlo");

  const preview = () => onPreview(template);
  const touch = useRef(null);
  function swipe(event) {
    if (!touch.current) return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - touch.current.clientX;
    const dy = clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5))
      setIndex(
        (current) =>
          (current + (dx < 0 ? 1 : -1) + scenes.length) % scenes.length,
      );
  }
  return (
    <section
      className="suite"
      aria-label="Wedding inspiration"
      style={{ "--seal": ink }}
    >
      <div className="suite-copy">
        <span className="suite-label">The wedding website studio</span>
        <h1>
          Your love. Your story.
          <br />
          <em>Your website.</em>
        </h1>
        <p>
          Choose a design, make it yours and share every detail with your
          guests. Free from the first draft to “I do.”
        </p>
        <button
          className="primary"
          onClick={() =>
            document.getElementById("collection").scrollIntoView({
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            })
          }
        >
          Explore templates <ArrowRight size={17} />
        </button>
      </div>
      <div className="suite-stage">
        <button
          className="paper-stack"
          key={template.id}
          onTouchStart={(event) => {
            touch.current =
              event.touches.length === 1 ? event.touches[0] : null;
          }}
          onTouchEnd={swipe}
          onClick={preview}
          aria-label={"Preview featured design for " + template.couple}
        >
          <span className="print">
            <img src={template.image} alt="" fetchPriority="high" />
            <i>{template.couple}</i>
          </span>
          <span className="invite">
            <small>Wedding invitation</small>
            <img src={flower} alt="" />
            <strong>{template.couple}</strong>
            <span>{template.location}</span>
          </span>
          <span className="wax" aria-hidden="true">
            V
          </span>
        </button>
        <div className="suite-controls">
          <button
            aria-label="Previous photo"
            onClick={() =>
              setIndex((index + scenes.length - 1) % scenes.length)
            }
          >
            <ArrowLeft size={17} />
          </button>
          <button className="scene-link" aria-live="polite" onClick={preview}>
            <small>
              0{index + 1} / 0{scenes.length}
            </small>
            {template.name}
          </button>
          <button
            aria-label="Next photo"
            onClick={() => setIndex((index + 1) % scenes.length)}
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
export function FontPreview({ item, couple = "Mira & Leo" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "140px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useFont(visible ? item.name : null);
  return (
    <div className="specimen" ref={ref}>
      <small>{item.style || item.kind}</small>
      <span
        style={{
          fontFamily: `"${item.name}",serif`,
          letterSpacing: item.tracking,
          lineHeight: item.leading || 1.35,
          "--size": item.scale || 1,
        }}
      >
        {couple}
      </span>
      <div
        style={{ fontFamily: item.body ? `"${item.body}",serif` : undefined }}
      >
        Join us on 14 February
      </div>
      {item.body && <small>Body · {item.body}</small>}
    </div>
  );
}

const chapters = {
  "My websites": [
    "Your websites",
    "Continue editing or restore a backup. Drafts are saved in this browser.",
    48780983,
  ],
  Favorites: [
    "Your favorites",
    "Revisit the designs, colors and details you saved.",
    20967846,
  ],
  Sections: [
    "Inside the invitation",
    "Choose a layout for your story, schedule, guest replies and more.",
    19584948,
  ],
  "Color palettes": [
    "A palette for the day",
    "Choose a set of colors, then fine-tune each shade in the editor.",
    90196534,
  ],
  Typography: [
    "The lettering collection",
    "Pair a distinctive heading with an easy-to-read body font. Try your own names in the editor.",
    19584942,
  ],
  "Photos & assets": [
    "Finishing touches",
    "Browse wedding photography, floral illustrations and decorative details.",
    25169612,
  ],
};
export function Chapter({ page }) {
  const [title, description, flower] = chapters[page];
  return (
    <section className="chapter">
      <div>
        <span className="suite-label">Voweb　 /　 {page}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <img alt="" src={`/cutouts/commons-${flower}.png`} />
    </section>
  );
}

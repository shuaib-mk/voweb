import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { photos } from "./library.js";
import { useFont } from "./Wedding.jsx";
const scenes = [
  [8, "Coastal vows"],
  [0, "Afterglow"],
  [3, "Golden hour"],
];
export function Cover() {
  const [index, setIndex] = useState(0);
  const [photo, title] = scenes[index];
  return (
    <section className="cover" aria-label="Wedding inspiration">
      <img key={photo} src={photos[photo].url} alt="" fetchPriority="high" />
      <div className="cover-copy">
        <span>VOWEB　 /　 WEDDING WEBSITES</span>
        <h1>
          Your love. Your story. <br />
          <em>Your website.</em>
        </h1>
        <button
          className="primary"
          onClick={() =>
            document
              .getElementById("collection")
              .scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
          }
        >
          Explore templates <ArrowRight size={16} />
        </button>
      </div>
      <div className="frames">
        <span aria-live="polite">
          0{index + 1}　 /　 {title}
        </span>
        {[-1, 1].map((step) => (
          <button
            key={step}
            aria-label={step < 0 ? "Previous photo" : "Next photo"}
            onClick={() =>
              setIndex((index + step + scenes.length) % scenes.length)
            }
          >
            {step < 0 ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
          </button>
        ))}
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

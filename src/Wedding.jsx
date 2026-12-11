import React, { useState, useEffect } from "react";
import { assetById, motifSvg, pinUrl, effectiveSectionVariant } from "./library";
import layoutCSS from "./layouts.css?raw";
import curatedCSS from "./curated-layouts.css?raw";
import { additionalLayoutCSS } from "./layout-recipes.js";
export function useFont(font) {
  useEffect(() => {
    const id = "font-" + font.replaceAll(" ", "-");
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = "/fonts/" + font.toLowerCase().replaceAll(" ", "-") + ".css";
      document.head.appendChild(link);
    }
  }, [font]);
}
export function safeUrl(url) {
  return (/^\/(photos|artwork|previews)\/[a-z0-9-]+\.(jpg|jpeg|png|svg|webp)$/.test(url || "") ||
    /^\/api\/media\/uploads\/[a-z0-9][a-z0-9-]{2,59}\/[a-f0-9]{32}\.(jpg|png|webp|gif)$/.test(url || ""))
    ? url
    : /^(https?:\/\/|data:image\/(png|jpeg|webp|gif);base64,)/i.test(url || "")
      ? url
      : "";
}
export function dateLabel(date) {
  return new Date(date + "T12:00:00").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
export const weddingCSS = `
.wedding{--ink:#525d43;--soft:#d1d6c6;--paper:#f7f5ef;color:var(--ink);background:var(--paper);font-family:Arial,sans-serif;font-size:15px;line-height:1.7;min-height:100vh}.wedding *{box-sizing:border-box}.wedding h1,.wedding h2,.wedding h3,.wedding blockquote{font-family:var(--font),Georgia,serif;font-weight:400;line-height:1.1}.wedding h1{font-size:clamp(46px,7vw,100px);margin:20px 0}.wedding h2{font-size:clamp(34px,4vw,58px);margin:16px 0 28px}.wedding h3{font-size:27px}.wedding p{max-width:620px;margin:16px auto;white-space:pre-line}.wedding a{color:inherit}.wedding .eyebrow{font-size:10px;letter-spacing:3px;text-transform:uppercase}.w-nav{display:flex;justify-content:space-between;gap:20px;padding:26px 5%;border-bottom:1px solid color-mix(in srgb,var(--ink) 15%,transparent);font-size:11px;letter-spacing:1px}.w-nav div{display:flex;gap:24px}.w-nav a{text-decoration:none}.w-hero{min-height:660px;display:flex;align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden;padding:70px 8%;background-size:cover;background-position:center}.w-hero .hero-content{position:relative;z-index:1;max-width:800px}.w-hero.editorial,.w-hero.coastal{background-image:linear-gradient(#0002,#0006),var(--hero);color:white}.w-hero.split{display:grid;grid-template-columns:1fr 1fr;gap:50px}.w-hero.split .hero-img{width:100%;height:500px;object-fit:cover}.w-hero.arch .hero-img,.w-hero.botanical .hero-img{width:240px;height:300px;object-fit:cover;border-radius:160px 160px 0 0;display:block;margin:28px auto 0}.w-hero.royal{margin:20px;border:1px solid var(--ink);outline:1px solid var(--ink);outline-offset:-8px}.w-hero.classic .hero-img{height:260px;width:75%;object-fit:cover;margin-top:25px}.w-art{position:absolute;width:180px;opacity:.25;left:-30px;bottom:40px;transform:rotate(20deg)}.w-art.right{left:auto;right:-30px;top:10px;transform:rotate(190deg)}.w-button{display:inline-block;border:1px solid var(--ink);padding:13px 27px;background:var(--ink);color:var(--paper)!important;border-radius:2px;font:inherit;cursor:pointer;text-decoration:none;font-size:12px;margin-top:18px}.w-hero.editorial .w-button,.w-hero.coastal .w-button{background:white;color:#34382e!important;border-color:white}.w-section{padding:80px 9%;text-align:center;scroll-margin-top:20px}.w-section:nth-child(odd){background:color-mix(in srgb,var(--blush) 30%,var(--paper))}.w-section.v-1{text-align:left}.w-section.v-1 p{margin-left:0}.w-section.v-2{padding:100px 14%}.w-section.v-2 h2{font-size:clamp(45px,5vw,75px)}.w-section.v-3{margin:24px;border:1px solid var(--soft);padding:60px 9%}.w-section.v-4{background:var(--paper);padding:60px 18%}.w-section.v-5 .w-panel{background:var(--paper);border:1px solid var(--soft);padding:35px;border-radius:10px}.w-section.v-6{border-radius:200px 200px 0 0;margin:20px;padding-top:100px}.w-section.v-7{background:var(--ink);color:var(--paper)}.w-section.v-7 .w-button{border-color:var(--paper);color:var(--ink)!important;background:var(--paper)}.w-gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.w-gallery img{width:100%;height:300px;object-fit:cover}.v-1 .w-gallery{grid-template-columns:2fr 1fr 1fr}.v-6 .w-gallery img{border-radius:200px 200px 0 0}.w-schedule{max-width:650px;margin:auto}.w-event{display:grid;grid-template-columns:1fr 2fr;gap:20px;text-align:left;padding:24px 0;border-bottom:1px solid var(--soft)}.w-count{font-family:var(--font),serif;font-size:80px;line-height:1.1}.w-faq{max-width:700px;margin:auto;text-align:left}.w-faq details{padding:18px 0;border-bottom:1px solid var(--soft)}.w-faq summary{cursor:pointer;font-weight:600}.w-form{max-width:500px;text-align:left;margin:30px auto}.w-form label{display:block;margin:15px 0;font-size:13px}.w-form input,.w-form select,.w-form textarea{display:block;width:100%;padding:14px;margin-top:7px;border:1px solid var(--soft);border-radius:3px;background:var(--paper);color:var(--ink);font:inherit}.w-form button{width:100%}.w-footer{text-align:center;padding:45px 20px;font-size:12px}.w-footer small{display:block;opacity:.6;margin-top:10px}.wedding blockquote{font-size:42px;max-width:740px;margin:30px auto}.w-venue-photo{width:100%;height:330px;object-fit:cover;margin-bottom:24px}@media(max-width:600px){.w-nav div{gap:12px}.w-nav{font-size:9px}.w-hero{min-height:600px;padding:50px 8%}.w-hero.split{grid-template-columns:1fr}.w-hero.split .hero-img{height:300px}.w-gallery{grid-template-columns:1fr}.w-gallery img{height:320px}.w-section{padding:55px 7%}.w-section.v-4{padding:55px 10%}.w-event{grid-template-columns:1fr 2fr}}
.w-hero.poster{margin:28px;background:var(--blush);border:9px solid var(--paper);outline:1px solid var(--ink);outline-offset:-20px}.w-hero.poster h1{text-transform:uppercase;letter-spacing:-.07em;font-size:clamp(62px,9vw,150px)}.w-hero.poster .hero-img{width:170px;height:210px;object-fit:cover;transform:rotate(-6deg);box-shadow:12px 14px 0 var(--paper);margin:18px auto}
.w-hero.ornate{margin:18px;border:2px solid var(--ink);border-radius:48% 48% 0 0;outline:1px solid var(--ink);outline-offset:-12px;background:var(--blush)}.w-hero.ornate h1{font-style:italic}
.w-hero.garland{background:var(--paper);border-top:32px solid var(--blush);border-bottom:32px solid var(--blush)}.w-hero.garland .hero-img{height:220px;width:220px;border-radius:50%;object-fit:cover;margin:18px auto}.w-hero.garland h1{font-style:italic}
.w-hero.letter{max-width:950px;margin:35px auto;min-height:610px;background:var(--paper);border:1px solid var(--soft);box-shadow:0 20px 55px #0001}.w-hero.letter h1{font-size:clamp(45px,6vw,88px)}.w-hero.letter .hero-img{width:130px;height:130px;object-fit:cover;border-radius:50%;margin:24px auto}
.w-hero.column{display:grid;grid-template-columns:1fr 1fr;text-align:left;padding:0}.w-hero.column .hero-content{padding:10%}.w-hero.column .hero-img{width:100%;height:650px;object-fit:cover;grid-column:2;grid-row:1}.w-hero.column .hero-content{grid-column:1;grid-row:1}
.w-hero.panorama{min-height:700px;background:var(--ink);color:var(--paper);padding-bottom:210px}.w-hero.panorama .hero-img{position:absolute;bottom:0;left:0;width:100%;height:180px;object-fit:cover}.w-hero.panorama .w-button{background:var(--paper);color:var(--ink)!important}
.w-hero.deco{background:var(--ink);color:var(--paper);margin:20px;border:1px solid var(--soft);outline:8px double var(--soft);outline-offset:-24px}.w-hero.deco h1{text-transform:uppercase;letter-spacing:.09em;font-size:clamp(40px,6vw,90px)}.w-hero.deco .hero-img{width:190px;height:190px;object-fit:cover;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);margin:24px auto}.w-hero.deco .w-button{background:var(--paper);color:var(--ink)!important}
.w-hero.gallery-wall{background:var(--blush)}.w-hero.gallery-wall .hero-img{width:230px;height:250px;object-fit:cover;border:12px solid var(--paper);transform:rotate(4deg);box-shadow:0 18px 40px #0002;margin:25px auto}
@media(max-width:700px){.w-hero.column{display:flex;flex-direction:column}.w-hero.column .hero-img{height:260px}.w-hero.column .hero-content{padding:65px 8%}.w-hero.panorama{padding-bottom:160px}.w-hero.panorama .hero-img{height:145px}.w-hero.letter{margin:16px}.w-hero.ornate{border-radius:48% 48% 0 0}}

`;
function RSVP({ project, slug, preview }) {
  const [done, setDone] = useState(false),
    [error, setError] = useState(""),
    [sending, setSending] = useState(false);
  async function submit(e) {
    e.preventDefault();
    if (preview) {
      setError(
        "RSVP responses will be collected when your website is published.",
      );
      return;
    }
    setSending(true);
    setError("");
    const b = Object.fromEntries(new FormData(e.target));
    b.guests = Number(b.guests);
    try {
      const r = await fetch(`/api/sites/${slug}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(b),
      });
      const data = await r.json();
      if (!r.ok) throw Error(data.error);
      setDone(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  }
  return done ? (
    <div className="w-panel">
      <h3>Thank you for letting us know.</h3>
      <p>Your response has been saved with love.</p>
    </div>
  ) : (
    <form className="w-form" onSubmit={submit} data-rsvp-form>
      <label>
        Your full name
        <input name="name" required maxLength="120" autoComplete="name" />
      </label>
      <label>
        Email address
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Will you be joining us?
        <select name="attendance">
          <option value="yes">Joyfully accepts</option>
          <option value="no">Regretfully declines</option>
        </select>
      </label>
      <label>
        Number of guests
        <input
          name="guests"
          type="number"
          min="1"
          max="10"
          defaultValue="1"
          required
        />
      </label>
      <label>
        Dietary requirements
        <textarea
          name="dietary"
          maxLength="1000"
          placeholder="Anything we should know?"
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="w-button" disabled={sending}>
        {sending ? "Sending…" : "Send my RSVP"}
      </button>
    </form>
  );
}
function DecorLayer({ project: p, kind }) {
  const bg = p.background;
  const background = bg && assetById.get(bg.assetId);
  const url = (id) => p.artworkUrls?.[id] || assetById.get(id)?.url;
  return (
    <div className="w-decor-layer" aria-hidden="true">
      {background && (bg.scope === "all" || bg.scope === kind) && (
        <div
          className="w-pattern"
          style={{
            backgroundImage: `url("${url(bg.assetId)}")`,
            backgroundSize:
              background.kind === "Backgrounds" ? "cover" : `${bg.size}px`,
            opacity: bg.opacity,
          }}
        />
      )}
      {(p.decorations || [])
        .filter((d) => d.scope === "all" || d.scope === kind)
        .map((d) => (
          <div
            key={d.id}
            className={"w-decoration pos-" + d.position}
            style={{ width: d.size + "%", opacity: d.opacity }}
          >
            <img
              src={url(d.assetId)}
              alt=""
              style={{
                transform: `rotate(${d.rotation}deg) scaleX(${d.flip ? -1 : 1})`,
              }}
            />
          </div>
        ))}
    </div>
  );
}
export function Wedding({ project: p, slug, preview = false }) {
  const date = dateLabel(p.date),
    days = Math.max(
      0,
      Math.ceil((new Date(p.date + "T00:00:00") - Date.now()) / 86400000),
    );
  const artCredits = [...new Set([...(p.decorations || []).map((d) => d.assetId), p.background?.assetId].filter(Boolean))]
    .map((id) => assetById.get(id))
    .filter((asset) => asset?.license?.startsWith("CC BY"));
  const hasPins = p.sections.some((s) => s.kind === "gallery" && effectiveSectionVariant(s) === 83 && s.pins?.some(pinUrl));
  useEffect(() => {
    if (!hasPins) return;
    const script = document.querySelector('script[src="https://assets.pinterest.com/js/pinit.js"]');
    if (window.PinUtils) window.PinUtils.build();
    else if (script) script.addEventListener("load", () => window.PinUtils?.build(), { once: true });
    else {
      const next = document.createElement("script");
      next.src = "https://assets.pinterest.com/js/pinit.js";
      next.async = true;
      document.head.appendChild(next);
    }
  }, [hasPins, JSON.stringify(p.sections.filter((s) => s.pins).map((s) => s.pins))]);
  return (
    <div
      className="wedding"
      style={{
        "--ink": p.palette[0],
        "--soft": p.palette[1],
        "--blush": p.palette[2],
        "--paper": p.palette[3],
        "--font": `"${p.font}"`,
        "--hero": `url("${safeUrl(p.image)}")`,
      }}
    >
      <style>{weddingCSS + decorationCSS + layoutCSS + additionalLayoutCSS + curatedCSS}</style>
      <nav className="w-nav">
        <a href="#hero">{p.couple}</a>
        <div>
          {["story", "schedule", "venue", "rsvp"]
            .filter((k) => p.sections.some((s) => s.kind === k))
            .map((k) => (
              <a href={"#" + k} key={k}>
                {k === "rsvp"
                  ? "RSVP"
                  : k === "story"
                    ? "Our story"
                    : k[0].toUpperCase() + k.slice(1)}
              </a>
            ))}
        </div>
      </nav>
      {p.sections.map((s, i) => {
        const chosen = effectiveSectionVariant(s);
        const heroLayout = s.kind === "hero" && s.layoutId ? ["botanical", "split", "editorial", "royal", "minimal", "classic", "arch", "coastal", "poster", "ornate", "garland", "letter", "column", "panorama", "deco", "gallery-wall", "filmstrip", "vignette", "album", "ribbon", "chapel", "sunset", "polaroid", "modernist"][chosen] || s.heroLayout || p.layout : s.heroLayout || p.layout;
        if (s.kind === "hero")
          return (
            <section
              className={`w-hero ${heroLayout}`}
              key={s.id + "-" + i}
              id="hero"
            >
              <DecorLayer project={p} kind="hero" />
              <div
                className="w-art"
                dangerouslySetInnerHTML={{
                  __html: motifSvg(p.motif ?? 1, p.palette[0]),
                }}
              />
              <div
                className="w-art right"
                dangerouslySetInnerHTML={{
                  __html: motifSvg(p.motif ?? 1, p.palette[0]),
                }}
              />
              <div className="hero-content">
                <span className="eyebrow">
                  Together is a beautiful place to be
                </span>
                <h1>{p.couple}</h1>
                <p>{p.tagline}</p>
                <span className="eyebrow">
                  {date} · {p.location}
                </span>
                <br />
                {p.sections.some((x) => x.kind === "rsvp") && (
                  <a className="w-button" href="#rsvp">
                    We saved you a seat
                  </a>
                )}
                {["arch", "botanical", "classic", "poster", "garland", "letter", "deco", "gallery-wall", "vignette", "album", "ribbon", "chapel", "polaroid"].includes(heroLayout) && (
                  <img
                    className="hero-img"
                    src={safeUrl(p.image)}
                    alt={p.couple}
                  />
                )}
              </div>
              {["split", "column", "panorama", "filmstrip", "modernist"].includes(heroLayout) && (
                <img
                  className="hero-img"
                  src={safeUrl(p.image)}
                  alt={p.couple}
                />
              )}
            </section>
          );
        const titles = {
          story: "A little about our forever",
          gallery: "Our favorite moments",
          schedule: "The best day, together",
          rsvp: "Will you join us?",
          countdown: "Counting down to forever",
          venue: "Meet us here",
          registry: "Your presence is our present",
          travel: "Getting here",
          accommodation: "Make yourself at home",
          faq: "A few little details",
          "wedding-party": "Our people",
          "dress-code": "Dress for the occasion",
          welcome: "With open hearts",
          quote: "",
          contact: "A note away",
          menu: "At our table",
          ceremony: "Where forever begins",
          "thank-you": "With all our love",
          footer: "See you at the celebration",
        };
        return (
          <section
            className={`w-section v-${chosen}`}
            data-layout-recipe={chosen >= 20 && chosen < 80 ? chosen : undefined}
            data-curated={chosen >= 80 ? chosen : undefined}
            id={s.kind}
            key={s.id + "-" + i}
          >
            <DecorLayer project={p} kind={s.kind} />
            <div className="w-panel">
              <span className="eyebrow">{s.kind.replaceAll("-", " ")}</span>
              <h2>{s.title || titles[s.kind]}</h2>
              {s.text ? (
                <p>{s.text}</p>
              ) : (
                <>
                  {s.kind === "story" && <p>{p.story}</p>}
                  {s.kind === "gallery" && chosen === 83 && s.pins?.some(pinUrl) ? (
                    <div className="w-pin-gallery" aria-label="Pinterest inspiration">
                      {s.pins.map((url, j) => pinUrl(url) && <a key={j} data-pin-do="embedPin" href={pinUrl(url)}>View Pin {j + 1} on Pinterest</a>)}
                    </div>
                  ) : s.kind === "gallery" && (
                    <div className="w-gallery">
                      {p.gallery.map((url, j) => (
                        <img
                          src={safeUrl(url)}
                          alt={`A favorite moment ${j + 1}`}
                          key={j}
                          loading="lazy"
                        />
                      ))}
                    </div>
                  )}
                  {s.kind === "countdown" && (
                    <>
                      <div className="w-count">
                        {days.toString().padStart(2, "0")}
                      </div>
                      <span className="eyebrow">days until we say I do</span>
                    </>
                  )}
                  {s.kind === "schedule" && (
                    <div className="w-schedule">
                      {p.schedule
                        .split("\n")
                        .filter(Boolean)
                        .map((line, j) => (
                          <div className="w-event" key={j}>
                            <span>{line.split("|")[0]}</span>
                            <strong>
                              {line.split("|").slice(1).join("|")}
                            </strong>
                          </div>
                        ))}
                    </div>
                  )}
                  {s.kind === "venue" && (
                    <>
                      <img
                        src={safeUrl(p.image)}
                        className="w-venue-photo"
                        alt="Wedding celebration setting"
                        loading="lazy"
                      />
                      <h3>{p.location}</h3>
                      <p>{date}</p>
                      <a
                        className="w-button"
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.location)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Get directions ↗
                      </a>
                    </>
                  )}
                  {s.kind === "rsvp" && (
                    <>
                      <p>
                        We cannot wait to celebrate with you. Kindly let us know
                        if you can make it.
                      </p>
                      <RSVP project={p} slug={slug} preview={preview} />
                    </>
                  )}
                  {s.kind === "faq" && (
                    <div className="w-faq">
                      {p.faq
                        .split("\n")
                        .filter(Boolean)
                        .map((line, j) => (
                          <details key={j}>
                            <summary>{line.split("|")[0]}</summary>
                            <p>{line.split("|").slice(1).join("|")}</p>
                          </details>
                        ))}
                    </div>
                  )}
                  {s.kind === "registry" && (
                    <>
                      <p>
                        Celebrating with you means everything to us. If you
                        would like to give a gift, here is our wish list.
                      </p>
                      {safeUrl(p.registry) && (
                        <a
                          className="w-button"
                          href={safeUrl(p.registry)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Visit our registry ↗
                        </a>
                      )}
                    </>
                  )}
                  {s.kind === "contact" && (
                    <>
                      <p>Questions, happy thoughts, or a little hello?</p>
                      {p.email ? (
                        <a
                          className="w-button"
                          href={`mailto:${encodeURIComponent(p.email)}`}
                        >
                          Write to us
                        </a>
                      ) : (
                        <p>Please reach out to us directly.</p>
                      )}
                    </>
                  )}
                  {s.kind === "quote" && <blockquote>“{p.quote}”</blockquote>}
                  {[
                    "travel",
                    "accommodation",
                    "menu",
                    "ceremony",
                    "welcome",
                  ].includes(s.kind) && <p>{p[s.kind]}</p>}
                  {s.kind === "dress-code" && <p>{p.dressCode}</p>}
                  {s.kind === "wedding-party" && <p>{p.party}</p>}
                  {s.kind === "thank-you" && <p>{p.thanks}</p>}
                  {s.kind === "footer" && (
                    <p>
                      {p.couple} · {date}
                    </p>
                  )}
                </>
              )}
              {s.kind === "story" && chosen >= 20 && safeUrl(p.image) && (
                <figure className="w-story-photo">
                  <img src={safeUrl(p.image)} alt={`${p.couple} together`} loading="lazy" />
                </figure>
              )}
            </div>
          </section>
        );
      })}
      <footer className="w-footer">
        Made with love. Made with Voweb.
        <small>
          Photography: Unsplash & Pexels · Original artwork: Voweb
        </small>
        {artCredits.length > 0 && <details className="w-credits"><summary>Artwork credits</summary>{artCredits.map((asset) => <p key={asset.id}><a href={asset.sourceUrl} target="_blank" rel="noreferrer">{asset.name}</a> by {asset.author} · <a href={asset.licenseUrl} target="_blank" rel="noreferrer">{asset.license}</a></p>)}</details>}
      </footer>
      {hasPins && <script async src="https://assets.pinterest.com/js/pinit.js" />}
    </div>
  );
}

const decorationCSS = `.w-hero,.w-section{position:relative;isolation:isolate;overflow:hidden}.w-decor-layer{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}.w-pattern{position:absolute;inset:0;background-repeat:repeat}.w-decoration{position:absolute;max-width:100%;line-height:0}.w-decoration img{width:100%;height:auto;object-fit:contain}.pos-bottom-left{bottom:0;left:0}.pos-bottom-right{bottom:0;right:0}.pos-top-left{top:0;left:0}.pos-top-right{top:0;right:0}.pos-top-center{top:0;left:50%;translate:-50% 0}.pos-bottom-center{bottom:0;left:50%;translate:-50% 0}.pos-frame{left:50%;top:50%;translate:-50% -50%;height:92%}.pos-frame img{height:100%;object-fit:fill}.w-panel,.hero-content{position:relative;z-index:1}.w-hero:has(.w-decoration) .w-art{display:none}`;

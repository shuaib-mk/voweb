import React from "react";
import {
  Plus,
  ArrowRight,
  Sparkles,
  X,
  FlipHorizontal,
  Image as ImageIcon,
  Layers,
  Download,
  Flower2,
} from "lucide-react";
import { assets,assetUrl, assetById, assetCategories, studioCount } from "./library";
import { positions } from "./decorations";
export function AssetVisual({ item, className = "" }) {
  return (
    <div
      className={`asset-visual ${item.transparent ? "transparent-art" : ""} ${item.usage === "background" ? "background-art" : ""} ${!item.usage ? "photo-art" : ""} ${className}`}
    >
      <img src={item.url} alt={item.name} loading="lazy" />
      {item.usage && (
        <span className="asset-format">
          {item.format}
          {item.transparent ? " · Cutout" : ""}
        </span>
      )}
    </div>
  );
}
export function StudioBanner({ onExplore, compact = false }) {
  return (
    <section className={`studio-banner ${compact ? "compact" : ""}`}>
      <div className="studio-banner-copy">
        <span className="studio-new">
          <Sparkles size={12} /> THE ROMANCE COLLECTION · NEW
        </span>
        <h2>
          For the love of
          <br />
          <em>little lovely things.</em>
        </h2>
        <p>
          Flowers, ribbons, soft little details.
          <br />
          {studioCount} new ways to make it feel like you.
        </p>
        <button className="rose-button" onClick={onExplore}>
          Explore the collection <ArrowRight size={15} />
        </button>
        <span className="studio-fineprint">
          Free to fall in love with. Free to make your own.
        </span>
      </div>
      <div className="studio-moodboard" aria-hidden="true">
        <div className="mood-swatch swatch-one" />
        <div className="mood-swatch swatch-two" />
        <div className="mood-paper">
          <span>WITH ALL MY HEART</span>
          <strong>love, always</strong>
          <img src={assetUrl("/artwork/garden-watercolor-wreath.png")} alt="" />
        </div>
        <img
          className="mood-bouquet"
          src={assetUrl("/artwork/redoute-bouquet-cutout.png")}
          alt=""
        />
        <img className="mood-bow" src={assetUrl("/artwork/studio-24-0.svg")} alt="" />
        <span className="mood-note">a little touch of forever ♡</span>
      </div>
    </section>
  );
}
const categoryImages = [
  "studio-0-0",
  "redoute-bouquet-cutout",
  "studio-50-0",
  "studio-24-0",
  "studio-12-7",
  "garden-watercolor-wreath",
  "studio-36-0",
  "studio-47-3",
  "commons-20967846",
  "photo-0",
  "commons-98766861",
];
export function AssetCollections({ selected, onSelect }) {
  return (
    <div className="asset-collections">
      {assetCategories.slice(0, categoryImages.length).map((name, i) => {
        const asset = assetById.get(categoryImages[i]);
        return (
          <button
            key={name}
            className={selected === name ? "chosen" : ""}
            onClick={() => onSelect(selected === name ? "All styles" : name)}
          >
            <span>
              <img src={asset.url} alt="" loading="lazy" />
            </span>
            <strong>{name}</strong>
            <small>{assets.filter((a) => a.kind === name || a.style === name).length} pieces</small>
          </button>
        );
      })}
    </div>
  );
}
export function DecorEditor({ project: p, update, onBrowse }) {
  const change = (patch) => update({ ...p, ...patch, updatedAt: Date.now() });
  const edit = (id, patch) =>
    change({
      decorations: (p.decorations || []).map((d) =>
        d.id === id ? { ...d, ...patch } : d,
      ),
    });
  const scopes = [...new Set(["all", ...p.sections.map((s) => s.kind)])];
  const bg = p.background;
  return (
    <div className="decor-editor">
      <div className="editor-section-title">
        <span className="eyebrow">THE LITTLE THINGS ARE THE BIG THINGS</span>
        <h2>A little extra lovely.</h2>
        <p>
          Layer flowers, ribbons, and details wherever your story needs a little
          magic.
        </p>
      </div>
      <button
        className="rose-button full"
        onClick={() => onBrowse("All assets")}
      >
        <Plus size={15} /> Add a decoration
      </button>
      <div className="decor-tip">
        <Layers size={16} />
        <span>
          Artwork sits behind your words, so your story stays easy to read.
        </span>
      </div>
      <h4 className="field-heading">
        Your decorations <span>{p.decorations?.length || 0} / 20</span>
      </h4>
      {!(p.decorations || []).length && (
        <div className="decor-empty">
          <Flower2 size={30} />
          <p>
            A flower here. A ribbon there.
            <br />
            Make this little place your own.
          </p>
        </div>
      )}
      {(p.decorations || []).map((d) => {
        const item = assetById.get(d.assetId);
        if (!item) return null;
        return (
          <details className="decoration-card" key={d.id} open>
            <summary>
              <img src={item.url} alt="" />
              <span>
                {item.name.split(" · ")[0]}
                <small>{item.kind}</small>
              </span>
              <button
                className="icon-button"
                aria-label={`Remove decoration ${item.name}`}
                onClick={(e) => {
                  e.preventDefault();
                  change({
                    decorations: p.decorations.filter((x) => x.id !== d.id),
                  });
                }}
              >
                <X size={14} />
              </button>
            </summary>
            <div className="decoration-controls">
              <div className="decor-two-columns">
                <label className="field">
                  Show on
                  <select
                    aria-label={`Section for ${item.name}`}
                    value={d.scope}
                    onChange={(e) => edit(d.id, { scope: e.target.value })}
                  >
                    {scopes.map((s) => (
                      <option value={s} key={s}>
                        {s === "all" ? "Every section" : s.replaceAll("-", " ")}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  Position
                  <select
                    aria-label={`Position for ${item.name}`}
                    value={d.position}
                    onChange={(e) => edit(d.id, { position: e.target.value })}
                  >
                    {positions.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="range-field">
                Size <span>{d.size}%</span>
                <input
                  aria-label={`Size for ${item.name}`}
                  type="range"
                  min="10"
                  max="100"
                  value={d.size}
                  onChange={(e) => edit(d.id, { size: Number(e.target.value) })}
                />
              </label>
              <label className="range-field">
                Opacity <span>{Math.round(d.opacity * 100)}%</span>
                <input
                  aria-label={`Opacity for ${item.name}`}
                  type="range"
                  min="0"
                  max="100"
                  value={d.opacity * 100}
                  onChange={(e) =>
                    edit(d.id, { opacity: Number(e.target.value) / 100 })
                  }
                />
              </label>
              <label className="range-field">
                Rotation <span>{d.rotation}°</span>
                <input
                  aria-label={`Rotation for ${item.name}`}
                  type="range"
                  min="-180"
                  max="180"
                  value={d.rotation}
                  onChange={(e) =>
                    edit(d.id, { rotation: Number(e.target.value) })
                  }
                />
              </label>
              <button
                className={`secondary small full ${d.flip ? "is-flipped" : ""}`}
                onClick={() => edit(d.id, { flip: !d.flip })}
              >
                <FlipHorizontal size={14} />
                {d.flip ? "Flipped horizontally" : "Flip horizontally"}
              </button>
            </div>
          </details>
        );
      })}
      <h4 className="field-heading">
        Pattern & background{" "}
        <button onClick={() => onBrowse("Patterns")}>
          Browse <ArrowRight size={13} />
        </button>
      </h4>
      {bg && assetById.get(bg.assetId) ? (
        <div className="background-controls">
          <div className="background-current">
            <img src={assetById.get(bg.assetId).url} alt="" />
            <span>{assetById.get(bg.assetId).name}</span>
            <button
              className="icon-button"
              aria-label="Remove background"
              onClick={() => change({ background: null })}
            >
              <X size={15} />
            </button>
          </div>
          <label className="field">
            Show background on
            <select
              value={bg.scope}
              onChange={(e) =>
                change({ background: { ...bg, scope: e.target.value } })
              }
            >
              {scopes.map((s) => (
                <option value={s} key={s}>
                  {s === "all" ? "Every section" : s}
                </option>
              ))}
            </select>
          </label>
          <label className="range-field">
            Background opacity <span>{Math.round(bg.opacity * 100)}%</span>
            <input
              aria-label="Background opacity"
              type="range"
              min="0"
              max="100"
              value={bg.opacity * 100}
              onChange={(e) =>
                change({
                  background: { ...bg, opacity: Number(e.target.value) / 100 },
                })
              }
            />
          </label>
          <label className="range-field">
            Pattern scale <span>{bg.size}px</span>
            <input
              aria-label="Pattern scale"
              type="range"
              min="80"
              max="800"
              value={bg.size}
              onChange={(e) =>
                change({ background: { ...bg, size: Number(e.target.value) } })
              }
            />
          </label>
        </div>
      ) : (
        <button className="secondary full" onClick={() => onBrowse("Patterns")}>
          <ImageIcon size={15} /> Find your perfect background
        </button>
      )}
      <p className="decor-footer">
        Your artwork travels with your website, including HTML exports.
      </p>
    </div>
  );
}
export function AssetFilters({ value, onChange, filter, onFilter }) {
  return (
    <div className="asset-filter-extra">
      <span>
        <Flower2 size={14} /> A little something for every kind of lovely
      </span>
      <label>
        Show
        <select
          aria-label="Asset format"
          value={filter}
          onChange={(e) => onFilter(e.target.value)}
        >
          <option>All formats</option>
          <option>Transparent only</option>
          <option>SVG</option>
          <option>PNG</option>
          <option>JPG</option>
        </select>
      </label>
    </div>
  );
}

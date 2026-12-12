import React, { useState, useEffect, useMemo } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Check,
  CheckCheck,
  Plus,
  X,
  Search,
  Heart,
  LayoutGrid,
  Layers,
  Palette,
  Type,
  Image as ImageIcon,
  Globe,
  BookOpen,
  HelpCircle,
  Leaf,
  Sparkles,
  SlidersHorizontal,
  Monitor,
  Smartphone,
  Download,
  Eye,
  GripVertical,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  Copy,
  ExternalLink,
  Menu,
  Mail,
  CheckCircle2,
  Link as LinkIcon,
} from "lucide-react";
import {
  templates,
  sections,
  layoutNames,
  heroLayouts,
  heroVariantLayouts,
  palettes,
  fonts,
  assets,
  catalog,
  libraryCount,
  styleDefinitions,
  createProject,
  motifSvg,
  photos,
  pinterestPhotos,
  assetUrl,
  storedSectionChoice,
  effectiveSectionVariant,
  normalizeLayoutProject,
} from "./library";
import { Wedding, useFont, safeUrl, dateLabel } from "./Wedding";
import { additionalLayouts, compositions, treatments } from "./layout-recipes.js";
import "./styles.css";
import "./motion.css";
import { useMotionReveals } from "./motion.js";
import {
  AssetVisual,
  StudioBanner,
  AssetCollections,
  DecorEditor,
} from "./AssetStudio";
import { addAsset } from "./decorations";
import { assetCategories, assetById, studioCount } from "./library";
import { validProject } from "./validate";
import { normalizeProjectPhotos } from "./media";
const icons = {
  Templates: LayoutGrid,
  Sections: Layers,
  "Color palettes": Palette,
  Typography: Type,
  "Photos & assets": ImageIcon,
  "My websites": Globe,
  Favorites: Heart,
};
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};
function download(name, body, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([body], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function Logo() {
  return (
    <span className="logo">
      <span className="logo-mark">
        <Leaf size={25} strokeWidth={1.4} />
      </span>
      voweb<span className="logo-dot">.</span>
    </span>
  );
}
function Art({ index = 1, color = "#7a8466", className = "" }) {
  return (
    <span
      className={"art " + className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: motifSvg(index, color) }}
    />
  );
}
function TemplateThumb({ item, large = false }) {
  useFont(item.font);
  const style = {
    "--card-ink": item.palette.colors[0],
    "--card-bg": item.palette.colors[3],
    fontFamily: `"${item.font}",Georgia,serif`,
  };
  return (
    <div
      className={`template-thumb thumb-${item.layout} ${large ? "large" : ""}`}
      style={style}
    >
      <div className="thumb-nav">
        <span>
          {item.couple
            .split(" ")
            .filter((x) => x !== "&")
            .map((x) => x[0])
            .join(" & ")}
        </span>
        <span>OUR STORY　 THE DAY　 RSVP</span>
      </div>
      {["botanical", "royal", "minimal", "classic", "arch", "chapel"].includes(
        item.layout,
      ) ? (
        <>
          <Art
            index={item.layout === "royal" ? 15 : 1}
            className="thumb-art"
            color={item.palette.colors[0]}
          />
          <div className="thumb-content">
            <span className="thumb-kicker">WE’RE GETTING MARRIED</span>
            <h3>
              {item.couple.split(" & ")[0]} <i>&</i>{" "}
              {item.couple.split(" & ")[1]}
            </h3>
            <p>{item.tagline}</p>
            {item.layout !== "minimal" && (
              <img src={item.image} alt="" loading="lazy" />
            )}
            <span className="thumb-date">
              JUNE 21, 2027 ·{" "}
              {item.style === "Indian" ? "UDAIPUR, INDIA" : "TOGETHER, ALWAYS"}
            </span>
          </div>
          <Art
            index={item.layout === "royal" ? 15 : 1}
            className="thumb-art right"
            color={item.palette.colors[0]}
          />
        </>
      ) : (
        <>
          <img className="thumb-photo" src={item.image} alt="" loading="lazy" />
          {["diptych-cover", "archive"].includes(item.layout) && item.gallery?.[0] && (
            <img className="thumb-photo thumb-photo-secondary" src={item.gallery[0]} alt="" loading="lazy" />
          )}
          <div className="thumb-content">
            <span className="thumb-kicker">THE BEGINNING OF FOREVER</span>
            <h3>{item.couple}</h3>
            <p>{item.tagline}</p>
            <span className="thumb-date">21 . 06 . 2027</span>
          </div>
        </>
      )}
      {item.decorations?.map((d) => (
        <img
          key={d.id}
          className="thumb-decoration"
          src={assetById.get(d.assetId)?.url}
          alt=""
        />
      ))}
      <div className="thumb-bottom">A love like no other.</div>
    </div>
  );
}
function SectionThumb({ item }) {
  const recipe = item.variant >= 20 && item.kind !== "hero"
    ? additionalLayouts[item.variant - 20]
    : null;
  const sampleImages = item.images || (item.image ? [item.image] : photos.slice(0, 3).map((photo) => photo.url));
  return (
    <div className={`section-thumb s-${item.variant} ${item.heroLayout ? "hero-" + item.heroLayout : ""} ${recipe ? "recipe-" + compositions.indexOf(recipe.composition) + " tone-" + treatments.indexOf(recipe.treatment) : ""}`}>
      <span className="eyebrow">{item.layout}</span>
      <h3>
        {item.kind === "hero"
          ? "The beginning of forever"
          : item.kind === "rsvp"
            ? "Will you join us?"
            : item.kind.replaceAll("-", " ")}
      </h3>
      {["gallery", "venue", "story", "hero"].includes(item.kind) ? (
        <div className="section-images">
          {sampleImages.slice(0, item.variant % 2 ? 1 : 3).map((url, i) => (
            <img key={i} src={url} alt="" />
          ))}
        </div>
      ) : item.kind === "countdown" ? (
        <div className="demo-count">
          124 <span>days to forever</span>
        </div>
      ) : (
        <>
          <div className="s-line" />
          <div className="s-line short" />
          <div className="s-button" />
        </>
      )}
    </div>
  );
}
function App() {
  useMotionReveals();
  const [page, setPage] = useState(
      location.hash === "#assets" ? "Photos & assets" : "Templates",
    ),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState("All styles"),
    [sort, setSort] = useState("Featured"),
    [limit, setLimit] = useState(12),
    [favorites, setFavorites] = useState(() => read("voweb-favorites", read("everafter-favorites", []))),
    [projects, setProjects] = useState(() => read("voweb-projects", read("everafter-projects", [])).map((p) => normalizeLayoutProject(normalizeProjectPhotos(p)))),
    [editing, setEditing] = useState(null),
    [modal, setModal] = useState(null),
    [toast, setToast] = useState(""),
    [mobileNav, setMobileNav] = useState(false),
    [filterOpen, setFilterOpen] = useState(false),
    [layoutFilter, setLayoutFilter] = useState("All layouts"),
    [resource, setResource] = useState(null),
    [assetVariants, setAssetVariants] = useState({});
  useEffect(() => {
    try {
      localStorage.setItem("voweb-favorites", JSON.stringify(favorites));
      localStorage.setItem("voweb-projects", JSON.stringify(projects));
    } catch {
      setToast(
        "Your browser storage is full. Export your website to keep a copy.",
      );
    }
  }, [favorites, projects]);
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);
  useEffect(() => {
    setLimit(12);
  }, [page, category, query, sort, layoutFilter]);
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") {
        setModal(null);
        setResource(null);
        setMobileNav(false);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);
  function navigate(name) {
    window.scrollTo({ top: 0, behavior: "instant" });
    setPage(name);
    setQuery("");
    setCategory("All styles");
    setMobileNav(false);
    setLayoutFilter("All layouts");
  }
  function toggleFavorite(id) {
    setFavorites((p) =>
      p.includes(id) ? p.filter((x) => x !== id) : [...p, id],
    );
  }
  async function importProject(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      let p = JSON.parse(await file.text());
      p = normalizeLayoutProject(p);
      if (!validProject(p) || !templates.some((t) => t.id === p.templateId))
        throw Error("Please choose a Voweb project backup.");
      const restored = normalizeProjectPhotos({
        ...createProject(templates.find((t) => t.id === p.templateId)),
        ...p,
        id: p.id || crypto.randomUUID(),
        updatedAt: Date.now(),
      });
      setProjects((old) => [
        restored,
        ...old.filter((x) => x.id !== restored.id),
      ]);
      setEditing(restored);
      setToast("Your wedding project has been restored.");
    } catch {
      setToast("That file is not a valid Voweb project backup.");
    }
    e.target.value = "";
  }
  function start(template) {
    const p = createProject(template);
    setProjects((old) => [p, ...old]);
    setEditing(p);
    setModal(null);
    setToast("Your own little forever starts here.");
  }
  function updateProject(p) {
    setEditing(p);
    setProjects((old) => old.map((x) => (x.id === p.id ? p : x)));
  }
  function useResource(item, type) {
    let p = editing || projects[0];
    if (!p) {
      p = createProject(templates[0]);
      setProjects((old) => [p, ...old]);
    }
    p = structuredClone(p);
    if (type === "Sections")
      p.sections.push({ ...storedSectionChoice(item), id: crypto.randomUUID() });
    if (type === "Color palettes") p.palette = item.colors;
    if (type === "Typography") p.font = item.name;
    if (type === "Photos & assets") {
      p = addAsset(p, item);
    }
    p.updatedAt = Date.now();
    setProjects((old) => [p, ...old.filter((x) => x.id !== p.id)]);
    setEditing(p);
    setResource(null);
    setToast("Added to your website. Make it yours.");
  }
  const allEntries = Object.entries(catalog).flatMap(([type, list]) =>
    list.map((item) => ({ ...item, _type: type })),
  );
  let items =
    page === "Favorites"
      ? allEntries.filter((x) => favorites.includes(x.id))
      : page === "My websites"
        ? projects
        : (catalog[page] || []).map((x) => ({ ...x, _type: page }));
  items = items
    .filter((x) =>
      `${x.name} ${x.style || ""} ${x.kind || ""} ${x.couple || ""} ${x.tags?.join(" ") || ""}`
        .toLowerCase()
        .includes(query.toLowerCase()),
    )
    .filter(
      (x) =>
        category === "All styles" ||
        x.style === category ||
        x.kind === category,
    )
    .filter((x) => layoutFilter === "All layouts" || x.layout === layoutFilter);
  if (sort === "A–Z")
    items = [...items].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "Newest first") items = [...items].reverse();
  if (page === "Photos & assets") {
    const groups = new Map();
    for (const asset of items) {
      const studio = /^studio-(\d+)-\d+$/.exec(asset.id);
      const motif = /^asset-\d+-(\d+)$/.exec(asset.id);
      const key = studio ? `studio-${studio[1]}` : motif ? `motif-${motif[1]}` : asset.id;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(asset);
    }
    items = [...groups.entries()].map(([key, variants]) => {
      const selected = variants.find((variant) => variant.id === assetVariants[key]) || variants[0];
      return {
        ...selected,
        _groupKey: key,
        _variants: variants,
        _groupTitle: key.startsWith("studio-")
          ? selected.name.split(" · ")[0]
          : selected.name,
      };
    });
  }
  const tabs = Object.keys(catalog),
    isLibrary = tabs.includes(page) || page === "Favorites";
  if (editing)
    return (
      <>
        <Editor
          project={editing}
          update={updateProject}
          onClose={() => {
            setEditing(null);
            navigate("My websites");
          }}
          notify={setToast}
        />
        {toast && (
          <div className="toast" role="status">
            <CheckCircle2 size={18} />
            {toast}
          </div>
        )}
      </>
    );
  return (
    <div className="app">
      <aside className={`sidebar ${mobileNav ? "open" : ""}`}>
        <button
          className="brand-button"
          onClick={() => navigate("Templates")}
          aria-label="Voweb home"
        >
          <Logo />
        </button>
        <div className="sidebar-intro">YOUR FOREVER STARTS HERE</div>
        <nav>
          <span className="nav-label">CREATE & EXPLORE</span>
          {tabs.map((name) => {
            const Icon = icons[name];
            return (
              <button
                key={name}
                className={`nav-item ${page === name ? "active" : ""}`}
                onClick={() => navigate(name)}
              >
                <Icon size={18} />
                <span>{name}</span>
                {name === "Templates" && (
                  <span className="nav-count">{templates.length}</span>
                )}
              </button>
            );
          })}
          <div className="nav-divider" />
          <span className="nav-label">YOUR LITTLE CORNER</span>
          {["My websites", "Favorites"].map((name) => {
            const Icon = icons[name];
            return (
              <button
                key={name}
                className={`nav-item ${page === name ? "active" : ""}`}
                onClick={() => navigate(name)}
              >
                <Icon size={18} />
                <span>{name}</span>
                {name === "Favorites" && favorites.length > 0 && (
                  <span className="nav-count">{favorites.length}</span>
                )}
                {name === "My websites" && projects.length > 0 && (
                  <span className="nav-count">{projects.length}</span>
                )}
              </button>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="free-card">
            <span className="free-heart">
              <Heart size={18} />
            </span>
            <h4>
              Love is for everyone.
              <br />
              So is everything here.
            </h4>
            <p>
              No upgrades. No fine print.
              <br />
              Just your happily ever after.
            </p>
            <span>
              100% FREE, ALWAYS <Sparkles size={11} />
            </span>
          </div>
          <button
            className="help-link"
            onClick={() => setModal({ type: "help" })}
          >
            <HelpCircle size={17} /> A little help <ArrowUpRight size={14} />
          </button>
          <p className="sidebar-foot">
            Made for love, not profit. <Heart size={10} />
          </p>
        </div>
      </aside>
      {mobileNav && (
        <button
          className="nav-scrim"
          aria-label="Close navigation"
          onClick={() => setMobileNav(false)}
        />
      )}
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="mobile-menu icon-button"
              onClick={() => setMobileNav(true)}
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </button>
            <span>Design library</span>
            <ChevronRight size={13} />
            <strong>{page}</strong>
          </div>
          <div className="top-actions">
            <span className="free-badge">
              <span /> Everything is free
            </span>
            <button
              className="primary small"
              onClick={() => setModal({ type: "create" })}
            >
              Create your website <Plus size={15} />
            </button>
            <button
              className="avatar"
              onClick={() => navigate("My websites")}
              aria-label="Your websites"
            >
              Y
            </button>
          </div>
        </header>
        <main className="main-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">A LITTLE PLACE FOR YOUR FOREVER</div>
              <h1>
                {page === "Templates"
                  ? "Your love. Your story. Your website."
                  : page === "My websites"
                    ? "Your happily ever after, in progress."
                    : page === "Favorites"
                      ? "A collection close to your heart."
                      : page === "Sections"
                        ? "Little details. Endless possibilities."
                        : page === "Color palettes"
                          ? "Find your kind of color."
                          : page === "Typography"
                            ? "Words, beautifully dressed."
                            : "The finishing touches, all here."}
              </h1>
              <p>
                {page === "Templates"
                  ? "Start with something beautiful. Make it unmistakably you."
                  : page === "My websites"
                    ? "Pick up where you left off. Every little detail is saved on this browser."
                    : page === "Favorites"
                      ? "All the things you love, saved in one beautiful place."
                      : "Mix, match, and make it yours. Every design is yours to use, for free."}
              </p>
            </div>
            <Art index={2} color="#bcc6a8" className="tiny-flower" />
          </div>
          {page === "Templates" && (
            <section className="hero-banner">
              <div className="hero-copy">
                <span className="hero-label">
                  <span /> MADE FOR YOUR KIND OF LOVE
                </span>
                <h2>
                  A beautiful beginning.
                  <br />
                  <em>Without a price tag.</em>
                </h2>
                <p>
                  Thoughtfully designed wedding websites.
                  <br />
                  Every template. Every feature. Forever free.
                </p>
                <button
                  className="primary"
                  onClick={() =>
                    document
                      .getElementById("collection")
                      .scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  Find your perfect template <ArrowRight size={16} />
                </button>
                <div className="hero-proof">
                  <span className="mini-avatars">
                    <img src={photos[1].url} alt="" />
                    <img src={photos[7].url} alt="" />
                    <img src={photos[10].url} alt="" />
                  </span>
                  <span>For every couple. For every kind of forever.</span>
                </div>
              </div>
              <div className="hero-visual">
                <img
                  className="hero-bg"
                  src={photos[2].url}
                  alt="A romantic garden wedding table with flowers"
                />
                <div className="hero-shade" />
                <div className="hero-website">
                  <div className="hero-mini-nav">
                    O & J <span>OUR STORY　 THE DAY　 RSVP</span>
                  </div>
                  <Art index={1} className="hero-branch" />
                  <span className="eyebrow">THE BEGINNING OF FOREVER</span>
                  <h3>
                    Olivia <i>&</i> James
                  </h3>
                  <p>Some things are meant to be.</p>
                  <img
                    src={photos[1].url}
                    alt="A couple celebrating their wedding"
                  />
                  <span className="hero-mini-date">
                    JUNE 21, 2027 · LAKE COMO, ITALY
                  </span>
                  <span className="hero-mini-button">WE SAVED YOU A SEAT</span>
                </div>
                <div className="floating-note">
                  <span>♡</span> A website as lovely as your story.
                </div>
                <span className="hero-caption">
                  THE OLIVE & IVORY COLLECTION
                </span>
              </div>
            </section>
          )}
          {page === "Templates" && (
            <div className="library-stats motion-reveal">
              <span>
                <LayoutGrid size={15} />
                <b>{templates.length}</b> complete templates
              </span>
              <span>
                <Layers size={15} />
                <b>{sections.length}</b> flexible sections
              </span>
              <span>
                <Palette size={15} />
                <b>{libraryCount.toLocaleString()}</b> creative possibilities
              </span>
              <span>
                <Heart size={15} />
                <b>Zero</b> paywalls. Ever.
              </span>
            </div>
          )}
          {page === "Photos & assets" && (
            <>
              <StudioBanner
                onExplore={() =>
                  document
                    .getElementById("collection")
                    .scrollIntoView({ behavior: "smooth" })
                }
              />
              <AssetCollections selected={category} onSelect={setCategory} />
            </>
          )}
          {page === "Templates" && (
            <button
              className="studio-announcement"
              onClick={() => navigate("Photos & assets")}
            >
              ✿ New: {studioCount} floral artworks, bows & romantic backgrounds{" "}
              <ArrowRight size={15} />
            </button>
          )}
          {isLibrary && (
            <>
              <div className="library-tabs motion-reveal" id="collection" key={page}>
                {tabs.map((name) => {
                  const Icon = icons[name];
                  return (
                    <button
                      className={page === name ? "selected" : ""}
                      key={name}
                      onClick={() => navigate(name)}
                    >
                      <Icon size={16} />
                      {name}
                      <span>{catalog[name].length}</span>
                    </button>
                  );
                })}
              </div>
              <div className="collection-heading motion-reveal" key={page}>
                <h2>
                  {page === "Templates"
                    ? "Find the one."
                    : page === "Favorites"
                      ? "Your saved favorites"
                      : `Explore ${page.toLowerCase()}`}{" "}
                  <span>
                    {page === "Templates"
                      ? "A template for every kind of “I do”."
                      : `${items.length} beautiful ways to make it yours.`}
                  </span>
                </h2>
                <div className="collection-tools">
                  <label className="search">
                    <Search size={16} />
                    <input
                      aria-label="Search library"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={
                        page === "Templates"
                          ? "Search templates…"
                          : "Search the collection…"
                      }
                    />
                    {query && (
                      <button
                        onClick={() => setQuery("")}
                        aria-label="Clear search"
                      >
                        <X size={13} />
                      </button>
                    )}
                  </label>
                  <button
                    className={`filter-button ${filterOpen ? "on" : ""}`}
                    onClick={() => setFilterOpen(!filterOpen)}
                    aria-label="Filter layouts"
                  >
                    <SlidersHorizontal size={17} />
                  </button>
                </div>
              </div>
              <div className="filter-row">
                <div className="style-chips">
                  {(page === "Templates"
                    ? [
                        "All styles",
                        "Indian",
                        "Minimalist",
                        "Garden",
                        "Beach",
                        "Royal",
                        "Modern",
                        "Traditional",
                      ]
                    : page === "Sections"
                      ? [
                          "All styles",
                          "hero",
                          "story",
                          "gallery",
                          "rsvp",
                          "schedule",
                          "venue",
                        ]
                      : page === "Photos & assets"
                        ? ["All styles", ...assetCategories]
                        : ["All styles"]
                  ).map((name) => (
                    <button
                      key={name}
                      className={category === name ? "selected" : ""}
                      onClick={() => setCategory(name)}
                    >
                      {name === "All styles" && <Sparkles size={12} />}{" "}
                      {name.replaceAll("-", " ")}
                    </button>
                  ))}
                  {page === "Templates" && (
                    <select
                      aria-label="More wedding styles"
                      className="more-styles"
                      value={
                        [
                          "All styles",
                          "Indian",
                          "Minimalist",
                          "Garden",
                          "Beach",
                          "Royal",
                          "Modern",
                          "Traditional",
                        ].includes(category)
                          ? ""
                          : category
                      }
                      onChange={(e) =>
                        setCategory(e.target.value || "All styles")
                      }
                    >
                      <option value="">More +</option>
                      {styleDefinitions
                        .map((x) => x[0])
                        .filter(
                          (x) =>
                            ![
                              "Indian",
                              "Minimalist",
                              "Garden",
                              "Beach",
                              "Royal",
                              "Modern",
                              "Traditional",
                            ].includes(x),
                        )
                        .map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                    </select>
                  )}
                </div>
                <label className="sort-control">
                  <span>Sort by:</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    aria-label="Sort library"
                  >
                    <option>Featured</option>
                    <option>A–Z</option>
                    <option>Newest first</option>
                  </select>
                </label>
              </div>
              {filterOpen && (
                <div className="filter-panel">
                  <span>Layout</span>
                  <select
                    aria-label="Layout"
                    value={layoutFilter}
                    onChange={(e) => setLayoutFilter(e.target.value)}
                  >
                    <option>All layouts</option>
                    {[
                      ...new Set(
                        (catalog[page] || [])
                          .map((x) => x.layout)
                          .filter(Boolean),
                      ),
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                  <button
                    className="text-button"
                    onClick={() => {
                      setLayoutFilter("All layouts");
                      setCategory("All styles");
                      setQuery("");
                    }}
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </>
          )}
          {page === "My websites" ? (
            <>
              <label className="secondary upload-button">
                <Upload size={14} /> Restore a project
                <input
                  type="file"
                  accept="application/json,.json"
                  onChange={importProject}
                />
              </label>
              <div className="website-grid">
                <button
                  className="new-website"
                  onClick={() => setModal({ type: "create" })}
                >
                  <span>
                    <Plus size={28} />
                  </span>
                  <h3>A new beginning</h3>
                  <p>Create another beautiful wedding website</p>
                </button>
                {projects.map((p) => (
                  <article className="project-card motion-reveal" key={p.id}>
                    <TemplateThumb
                      item={{
                        ...templates.find((t) => t.id === p.templateId),
                        image: p.image,
                        couple: p.couple,
                        palette: { colors: p.palette },
                        font: p.font,
                        layout: p.layout,
                      }}
                    />
                    <div className="project-info">
                      <div>
                        <h3>{p.couple}</h3>
                        <p>
                          {p.slug
                            ? "Published on this server"
                            : "Draft · Saved on this browser"}
                        </p>
                      </div>
                      <button
                        className="primary small"
                        onClick={() => setEditing(p)}
                      >
                        Edit website <ArrowRight size={14} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <>
              <div
                key={page}
                className={`catalog-grid ${page === "Color palettes" ? "palette-grid" : page === "Typography" ? "font-grid" : page === "Photos & assets" ? "asset-grid" : ""}`}
              >
                {items.slice(0, limit).map((item, index) => {
                  const type = item._type || page;
                  return (
                    <article
                      className={`catalog-card motion-reveal ${type === "Templates" ? "template-card" : ""}`}
                      key={item.id}
                      style={{ "--motion-index": index }}
                    >
                      <div
                        className="card-image"
                        role="button"
                        tabIndex={0}
                        aria-label={`Preview ${item.name}`}
                        onClick={() =>
                          type === "Templates"
                            ? setModal({ type: "preview", template: item })
                            : setResource({ item, type })
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter")
                            type === "Templates"
                              ? setModal({ type: "preview", template: item })
                              : setResource({ item, type });
                        }}
                      >
                        {type === "Templates" ? (
                          <TemplateThumb item={item} />
                        ) : type === "Sections" ? (
                          <SectionThumb item={item} />
                        ) : type === "Color palettes" ? (
                          <div className="palette-preview">
                            {item.colors.map((c) => (
                              <div key={c} style={{ background: c }} />
                            ))}
                          </div>
                        ) : type === "Typography" ? (
                          <FontPreview item={item} />
                        ) : item.url ? (
                          <AssetVisual item={item} />
                        ) : (
                          <div className="asset-art">
                            <Art index={item.index} color={item.color} />
                          </div>
                        )}
                        {type === "Templates" &&
                          index < 2 &&
                          item.id.startsWith("curated-") &&
                          category === "All styles" &&
                          !query && (
                            <span
                              className={`card-badge ${index === 1 ? "warm" : ""}`}
                            >
                              {index === 0 ? (
                                <Sparkles size={11} />
                              ) : (
                                <Heart size={11} />
                              )}{" "}
                              {index === 0
                                ? "NEW COLLECTION"
                                : "CURATED DESIGN"}
                            </span>
                          )}
                        <button
                          className={`favorite-button ${favorites.includes(item.id) ? "saved" : ""}`}
                          aria-label={`${favorites.includes(item.id) ? "Unsave" : "Save"} ${item.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(item.id);
                          }}
                        >
                          <Heart
                            size={17}
                            fill={
                              favorites.includes(item.id)
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>
                        <div className="card-overlay">
                          <span>
                            {type === "Templates"
                              ? "Preview template"
                              : "Explore design"}{" "}
                            <ArrowUpRight size={17} />
                          </span>
                        </div>
                      </div>
                      {item._variants?.length > 1 && (
                        <div className="asset-variants" aria-label={`Colors for ${item._groupTitle}`}>
                          <span>{item._variants.length} colors</span>
                          <div>
                            {item._variants.map((variant) => (
                              <button
                                key={variant.id}
                                type="button"
                                className={variant.id === item.id ? "chosen" : ""}
                                style={{ backgroundColor: variant.color }}
                                title={variant.name}
                                aria-label={variant.name}
                                aria-pressed={variant.id === item.id}
                                onClick={() => setAssetVariants((old) => ({ ...old, [item._groupKey]: variant.id }))}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="card-meta">
                        <div>
                          <h3>
                            <button
                              onClick={() =>
                                type === "Templates"
                                  ? setModal({
                                      type: "preview",
                                      template: item,
                                    })
                                  : setResource({ item, type })
                              }
                            >
                              {item._groupTitle || item.name}
                            </button>
                          </h3>
                          <p>
                            {type === "Templates"
                              ? `${item.style} · ${item.layout[0].toUpperCase() + item.layout.slice(1)} · 8 sections`
                              : type === "Sections"
                                ? `${item.layout} layout · Fully customizable`
                                : type === "Typography"
                                  ? `Google Fonts · ${item.kind}`
                                  : type === "Photos & assets"
                                    ? item.source
                                    : "A little color, a lot of possibility"}
                          </p>
                        </div>
                        {type === "Templates" ? (
                          <div className="color-dots">
                            {item.palette.colors.slice(0, 3).map((c) => (
                              <span key={c} style={{ background: c }} />
                            ))}
                          </div>
                        ) : (
                          <span className="free-tag">Free</span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
              {!items.length && (
                <div className="empty-state motion-reveal">
                  <Search size={30} />
                  <h3>
                    {page === "Favorites"
                      ? "Your favorites are waiting to happen."
                      : "No perfect matches just yet."}
                  </h3>
                  <p>
                    {page === "Favorites"
                      ? "Tap the little heart on anything you love."
                      : "Try another search or explore a different wedding style."}
                  </p>
                  <button
                    className="secondary"
                    onClick={() => {
                      setQuery("");
                      setCategory("All styles");
                      setLayoutFilter("All layouts");
                      if (page === "Favorites") navigate("Templates");
                    }}
                  >
                    Explore the collection <ArrowRight size={15} />
                  </button>
                </div>
              )}
              {items.length > limit && (
                <div className="load-more">
                  <button
                    className="secondary"
                    onClick={() => setLimit((n) => n + 12)}
                  >
                    A little more inspiration <Plus size={16} />
                  </button>
                  <p>
                    Showing {Math.min(limit, items.length)} of {items.length}{" "}
                    {page.toLowerCase()}
                  </p>
                </div>
              )}
            </>
          )}
          <footer className="main-footer">
            <Logo />
            <p>For every love story. For everyone. Always free.</p>
            <button onClick={() => setModal({ type: "credits" })}>
              A note on our creative library <ArrowUpRight size={12} />
            </button>
          </footer>
        </main>
      </div>
      {modal && (
        <Modal onClose={() => setModal(null)} wide={modal.type === "preview"}>
          {modal.type === "preview" ? (
            <Preview
              template={modal.template}
              onUse={() => start(modal.template)}
            />
          ) : modal.type === "create" ? (
            <div className="start-modal">
              <Art index={7} />
              <span className="eyebrow">LET’S MAKE SOMETHING LOVELY</span>
              <h2>Your forever starts here.</h2>
              <p>
                A beautiful template is just the beginning. Every detail can
                become your own.
              </p>
              <div className="start-options">
                <button
                  onClick={() => {
                    setModal(null);
                    navigate("Templates");
                    document.querySelector(".main-shell").scrollTo?.(0, 0);
                  }}
                >
                  <LayoutGrid size={23} />
                  <strong>Start with a template</strong>
                  <span>{templates.length} complete designs, all yours.</span>
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => {
                    const t = {
                      ...templates[0],
                      name: "Our blank canvas",
                      sections: [{ id: "hero-0", kind: "hero", variant: 0 }],
                    };
                    start(t);
                  }}
                >
                  <Plus size={23} />
                  <strong>Start from a blank canvas</strong>
                  <span>Your story, built one section at a time.</span>
                  <ArrowRight size={18} />
                </button>
              </div>
              <small>
                <Check size={13} /> No signup. No credit card. No limits.
              </small>
            </div>
          ) : modal.type === "help" ? (
            <div className="info-modal">
              <span className="eyebrow">A LITTLE GUIDANCE</span>
              <h2>From “yes” to your website.</h2>
              {[
                [
                  "Find your starting point",
                  "Preview a template or start from a blank canvas. Every template includes a complete set of customizable sections.",
                ],
                [
                  "Make it unmistakably you",
                  "Edit your names, date, story, photos, and details. Reorder sections and choose from the entire design library. Changes save automatically on this browser.",
                ],
                [
                  "Share your celebration",
                  "Publish an address on this server and collect RSVPs, or download your website as an HTML file to host anywhere. Keep a backup of your project.",
                ],
                [
                  "Bring your people together",
                  "Open your published website’s RSVP tab in the editor to see and export guest responses.",
                ],
              ].map(([a, b], i) => (
                <div className="help-step" key={a}>
                  <span>{i + 1}</span>
                  <div>
                    <h3>{a}</h3>
                    <p>{b}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="info-modal">
              <span className="eyebrow">CREATED WITH CARE</span>
              <h2>A growing library, open to everyone.</h2>
              <p>
                Our {libraryCount.toLocaleString()} library items include{" "}
                {templates.length}
                template configurations across 32 wedding styles and {heroLayouts.length} hero layouts,
                {sections.length} sections across 20 content types and {layoutNames.length} section layouts, 240 palettes,
                80 Google Fonts, and {assets.length} photos and artworks including{" "}
                {studioCount} studio and sourced decorative pieces.
              </p>
              <p>
                Templates and illustrations are part of a reusable system:
                color, structure, typography and content can be mixed freely.
                New collections can be added without rebuilding the editor.
              </p>
              <p>
                Photography is served by Unsplash, Pexels, and Pinterest. Each photo in the
                library includes a source link. Fonts are served by Google
                Fonts. Original Voweb artwork is free to use in your wedding
                website.
              </p>
              <p>
                Pinterest photographs can be selected as cover images and link
                back to their original image source.
              </p>
            </div>
          )}
        </Modal>
      )}
      {resource && (
        <Modal onClose={() => setResource(null)}>
          <ResourcePreview
            resource={resource}
            onUse={() => useResource(resource.item, resource.type)}
          />
        </Modal>
      )}
      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}
function FontPreview({ item }) {
  useFont(item.name);
  return (
    <div
      className="font-preview"
      style={{ fontFamily: `"${item.name}",serif` }}
    >
      <span>Aa</span>
      <p>The beginning of forever.</p>
    </div>
  );
}
function Modal({ children, onClose, wide = false }) {
  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const el = document.activeElement;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const focus = [
          ...document
            .querySelector(".modal")
            .querySelectorAll('button,a,input,select,textarea,[tabindex="0"]'),
        ].filter((x) => !x.disabled);
        if (e.shiftKey && document.activeElement === focus[0]) {
          e.preventDefault();
          focus.at(-1)?.focus();
        } else if (!e.shiftKey && document.activeElement === focus.at(-1)) {
          e.preventDefault();
          focus[0]?.focus();
        }
      }
    };
    document.addEventListener("keydown", handler);
    document.querySelector(".modal-close")?.focus();
    return () => {
      document.body.style.overflow = before;
      document.removeEventListener("keydown", handler);
      el?.focus();
    };
  }, []);
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={`modal ${wide ? "wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Design details"
      >
        <button
          className="modal-close icon-button"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}
function Preview({ template, onUse }) {
  const [mobile, setMobile] = useState(false);
  const p = useMemo(() => createProject(template), [template]);
  useFont(p.font);
  return (
    <>
      <div className="preview-toolbar">
        <div>
          <span className="eyebrow">A BEAUTIFUL STARTING POINT</span>
          <h2>{template.name}</h2>
          <p>{template.style} · 8 customizable sections · Completely free</p>
        </div>
        <div className="preview-actions">
          <div className="device-toggle">
            <button
              className={!mobile ? "selected" : ""}
              onClick={() => setMobile(false)}
              aria-label="Desktop preview"
            >
              <Monitor size={18} />
            </button>
            <button
              className={mobile ? "selected" : ""}
              onClick={() => setMobile(true)}
              aria-label="Mobile preview"
            >
              <Smartphone size={18} />
            </button>
          </div>
          <button className="primary" onClick={onUse}>
            Make this one yours <ArrowRight size={16} />
          </button>
        </div>
      </div>
      <div className={`template-full-preview ${mobile ? "mobile" : ""}`}>
        <Wedding project={p} preview />
      </div>
    </>
  );
}
function ResourcePreview({ resource: { item, type }, onUse }) {
  return (
    <div className="resource-preview">
      <span className="eyebrow">{type} · ALWAYS FREE</span>
      <h2>{item.name}</h2>
      {type === "Sections" ? (
        <SectionThumb item={item} />
      ) : type === "Color palettes" ? (
        <div className="palette-preview">
          {item.colors.map((c) => (
            <div key={c} style={{ background: c }} />
          ))}
        </div>
      ) : type === "Typography" ? (
        <FontPreview item={item} />
      ) : item.url ? (
        <AssetVisual item={item} />
      ) : (
        <Art index={item.index} color={item.color} />
      )}
      <p>
        {type === "Sections"
          ? "Add this flexible layout to your website, then make every word your own."
          : type === "Typography"
            ? "Beautiful typography, freely available through Google Fonts."
            : type === "Color palettes"
              ? "A harmonious set of colors for your text, accents, and background."
              : item.source === "Pinterest"
                ? "Pinterest photograph. Its Pin is linked in the site's image credits."
                : `Source: ${item.source}. Free to use in your wedding website.`}
      </p>
      {item.author && (
        <p className="asset-credit">
          {item.author} · {item.license}
          {item.processing && (
            <>
              <br />
              {item.processing}
            </>
          )}
        </p>
      )}
      {item.url && (
        <a
          href={item.url}
          download={item.id + "." + (item.format || "jpg").toLowerCase()}
        >
          Download artwork <Download size={13} />
        </a>
      )}
      {item.sourceUrl && (
        <a href={item.sourceUrl} target="_blank" rel="noreferrer">
          View original source & credits <ExternalLink size={13} />
        </a>
      )}
      <button className="primary" onClick={onUse}>
        Use in my website <Plus size={16} />
      </button>
    </div>
  );
}
function Editor({ project: p, update, onClose, notify }) {
  const [tab, setTab] = useState("Details"),
    [pickerLimit, setPickerLimit] = useState(36),
    [mobile, setMobile] = useState(false),
    [picker, setPicker] = useState(null),
    [search, setSearch] = useState(""),
    [preview, setPreview] = useState(false),
    [publishing, setPublishing] = useState(false),
    [publishOpen, setPublishOpen] = useState(false),
    [slug, setSlug] = useState(
      p.slug ||
        p.couple
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/-$/, ""),
    ),
    [error, setError] = useState(""),
    [responses, setResponses] = useState(null),
    [responseError, setResponseError] = useState("");
  useFont(p.font);
  const change = (key, value) =>
    update({ ...p, [key]: value, updatedAt: Date.now() });
  const changeSection = (i, key, value) =>
    change(
      "sections",
      p.sections.map((s, n) =>
        n === i
          ? key === "variant"
            ? { ...s, image: undefined, images: undefined, ...storedSectionChoice(sections.find((item) => item.kind === s.kind && item.variant === value)), id: s.id, layoutId: value > 7 ? sections.find((item) => item.kind === s.kind && item.variant === value).id : undefined }
            : { ...s, [key]: value }
          : s,
      ),
    );
  const move = (i, d) => {
    const next = [...p.sections];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    change("sections", next);
  };
  function selectResource(item) {
    if (picker === "Sections")
      change("sections", [
        ...p.sections,
        { ...storedSectionChoice(item), id: crypto.randomUUID() },
      ]);
    if (picker === "Color palettes") change("palette", item.colors);
    if (picker === "Typography") change("font", item.name);
    if (picker === "Photos & assets") {
      update(addAsset(p, item));
      if (item.usage) setTab("Decor");
    }
    setPicker(null);
    notify("A lovely choice. Your design has been updated.");
  }
  async function uploadToB2(blob, siteSlug, token) {
    const signed = await fetch("/api/uploads/sign", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({
        slug: siteSlug,
        contentType: blob.type,
        size: blob.size,
      }),
    });
    const result = await signed.json();
    if (!signed.ok) throw Error(result.error);
    const sent = await fetch(result.uploadUrl, {
      method: "PUT",
      headers: { "Content-Type": blob.type },
      body: blob,
    });
    if (!sent.ok)
      throw Error("Photo upload failed. Check B2 CORS and bucket access.");
    return result.publicUrl;
  }
  async function upload(e, gallery = false) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (
      !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(
        file.type,
      ) ||
      file.size > 2 * 1024 * 1024
    ) {
      notify("Choose a JPG, PNG, WebP or GIF image under 2 MB.");
      return;
    }
    try {
      let url;
      if (p.slug && p.token) url = await uploadToB2(file, p.slug, p.token);
      else
        url = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(file);
        });
      change(
        gallery ? "gallery" : "image",
        gallery ? [...p.gallery, url] : url,
      );
      notify(
        p.slug
          ? "Photo uploaded to Backblaze B2."
          : "Photo added to your draft. It will move to B2 when you publish.",
      );
    } catch (error) {
      notify(error.message);
    } finally {
      e.target.value = "";
    }
  }
  async function publish(e) {
    e.preventDefault();
    setPublishing(true);
    setError("");
    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(p.token ? { Authorization: "Bearer " + p.token } : {}),
        },
        body: JSON.stringify({ project: p, slug }),
      });
      const data = await res.json();
      if (!res.ok) throw Error(data.error);
      const ownerToken = data.token || p.token;
      let published = {
        ...p,
        slug: data.slug,
        token: ownerToken,
        publishedAt: Date.now(),
      };
      if (
        published.image.startsWith("data:") ||
        published.gallery.some((url) => url.startsWith("data:"))
      ) {
        const transfer = async (url) =>
          url.startsWith("data:")
            ? uploadToB2(await (await fetch(url)).blob(), data.slug, ownerToken)
            : url;
        published.image = await transfer(published.image);
        published.gallery = await Promise.all(published.gallery.map(transfer));
        const saved = await fetch("/api/sites", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + ownerToken,
          },
          body: JSON.stringify({ project: published, slug: data.slug }),
        });
        if (!saved.ok)
          throw Error(
            "Website published, but photo transfer failed. Publish again after checking B2 settings.",
          );
      }
      update(published);
      notify("Your wedding website is published on this server.");
    } catch (e) {
      setError(e.message);
    } finally {
      setPublishing(false);
    }
  }
  async function loadResponses() {
    setResponses(null);
    setResponseError("");
    if (!p.slug) return;
    try {
      const res = await fetch(`/api/sites/${p.slug}/rsvps`, {
        headers: { Authorization: "Bearer " + p.token },
      });
      const data = await res.json();
      if (!res.ok) throw Error(data.error);
      setResponses(data);
    } catch (e) {
      setResponseError(e.message);
    }
  }
  useEffect(() => {
    if (tab === "RSVPs") loadResponses();
  }, [tab, p.slug]);
  async function exportHtml() {
    const { renderToStaticMarkup } = await import("react-dom/server");
    const portable = structuredClone(p);
    async function embed(url) {
      if (!url.startsWith("/photos/") && !url.startsWith("/artwork/") && !url.startsWith("/previews/") && !url.startsWith("/api/media/uploads/") && !url.startsWith("https://upload.wikimedia.org/"))
        return url;
      const r = await fetch(url);
      const blob = await r.blob();
      return await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(blob);
      });
    }
    portable.artworkUrls = Object.fromEntries(
      await Promise.all(
        [
          ...new Set(
            [
              ...(p.decorations || []).map((d) => d.assetId),
              p.background?.assetId,
            ].filter(Boolean),
          ),
        ].map(async (id) => [id, await embed(assetById.get(id).url)]),
      ),
    );
    portable.image = await embed(portable.image);
    portable.gallery = await Promise.all(portable.gallery.map(embed));
    const html = renderToStaticMarkup(<Wedding project={portable} preview />);
    const script = `document.querySelector('[data-rsvp-form]')?.addEventListener('submit',function(e){e.preventDefault();const f=new FormData(e.target);const email=${JSON.stringify(p.email).replaceAll("<", "\\u003c")};if(!email){alert('Please contact the couple directly to RSVP.');return;}const body=Array.from(f.entries()).map(([k,v])=>k+': '+v).join('\\n');location.href='mailto:'+encodeURIComponent(email)+'?subject=Wedding%20RSVP&body='+encodeURIComponent(body);});`;
    download(
      "our-wedding.html",
      `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Our wedding celebration</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(p.font)}&display=swap"><style>body{margin:0}</style></head><body>${html}<script>${script}</script></body></html>`,
      "text/html",
    );
    notify("Website downloaded. Exported RSVPs use your contact email.");
  }
  useEffect(() => {
    setPickerLimit(36);
  }, [picker, search]);
  const pickerItems = picker
    ? (catalog[picker] || []).filter((x) =>
        (x.name + " " + x.kind).toLowerCase().includes(search.toLowerCase()),
      )
    : [];
  return (
    <div className="editor">
      <header className="editor-header">
        <button className="back-button" onClick={onClose}>
          <ArrowLeft size={17} />
          <Logo />
        </button>
        <span className="editor-project-name">
          {p.couple}
          <small>
            <CheckCheck size={12} /> Autosaves on this browser
          </small>
        </span>
        <div className="editor-header-actions">
          <button className="secondary small" onClick={() => setPreview(true)}>
            <Eye size={15} />
            <span>Preview</span>
          </button>
          <button className="secondary small" onClick={exportHtml}>
            <Download size={15} />
            <span>Export</span>
          </button>
          <button
            className="primary small"
            onClick={() => setPublishOpen(true)}
          >
            {p.slug ? "Publish changes" : "Publish website"}{" "}
            <ArrowUpRight size={15} />
          </button>
        </div>
      </header>
      <div className="editor-body">
        <aside className="editor-panel">
          <div className="editor-tabs">
            {["Details", "Sections", "Design", "Decor", "RSVPs"].map((t) => (
              <button
                key={t}
                className={tab === t ? "selected" : ""}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="editor-fields" key={tab}>
            {tab === "Details" ? (
              <>
                <div className="editor-section-title">
                  <span className="eyebrow">LET’S TELL YOUR STORY</span>
                  <h2>The two of you.</h2>
                  <p>Every change appears right beside you.</p>
                </div>
                {[
                  ["couple", "Your names", "text"],
                  ["date", "Wedding date", "date"],
                  ["location", "Venue & location", "text"],
                  ["tagline", "A little introduction", "text"],
                  ["story", "Your story", "textarea"],
                  ["schedule", "The day’s schedule", "textarea"],
                  ["email", "Contact email for guests", "email"],
                  ["registry", "Registry link", "url"],
                  ["faq", "Frequently asked questions", "textarea"],
                ].map(([key, label, type]) => (
                  <label className="field" key={key}>
                    {label}
                    {type === "textarea" ? (
                      <textarea
                        value={p[key]}
                        rows={key === "story" ? 5 : 4}
                        onChange={(e) => change(key, e.target.value)}
                      />
                    ) : (
                      <input
                        value={p[key]}
                        type={type}
                        onChange={(e) => change(key, e.target.value)}
                      />
                    )}
                    {key === "schedule" && (
                      <small>One event per line: time | event</small>
                    )}
                    {key === "faq" && (
                      <small>One question per line: question | answer</small>
                    )}
                  </label>
                ))}
                <details className="more-details">
                  <summary>
                    More wedding details <ChevronDown size={15} />
                  </summary>
                  {[
                    ["travel", "Travel information"],
                    ["accommodation", "Where to stay"],
                    ["dressCode", "Dress code"],
                    ["party", "Wedding party"],
                    ["menu", "Menu"],
                    ["ceremony", "Ceremony"],
                    ["welcome", "Welcome note"],
                    ["quote", "Favorite quote"],
                    ["thanks", "Thank-you note"],
                  ].map(([k, l]) => (
                    <label className="field" key={k}>
                      {l}
                      <textarea
                        value={p[k]}
                        onChange={(e) => change(k, e.target.value)}
                      />
                    </label>
                  ))}
                </details>
                <button
                  className="secondary full"
                  onClick={() =>
                    download(
                      "voweb-project.json",
                      JSON.stringify(p, null, 2),
                      "application/json",
                    )
                  }
                >
                  <Download size={15} /> Back up your project
                </button>
                <small className="backup-note">
                  Keep this file safe. It includes your website’s owner key.
                </small>
              </>
            ) : tab === "Sections" ? (
              <>
                <div className="editor-section-title">
                  <span className="eyebrow">PIECE IT TOGETHER</span>
                  <h2>Your story, in sections.</h2>
                  <p>Arrange the little moments that matter.</p>
                </div>
                {p.sections.map((s, i) => (
                  <details className="section-row" key={s.id + "-" + i}>
                    <summary>
                      <GripVertical size={15} />
                      <span>{s.kind.replaceAll("-", " ")}</span>
                      <div>
                        <button
                          className="icon-button"
                          disabled={i === 0}
                          aria-label={`Move ${s.kind} up`}
                          onClick={(e) => {
                            e.preventDefault();
                            move(i, -1);
                          }}
                        >
                          <ArrowUp size={14} />
                        </button>
                        <button
                          className="icon-button"
                          disabled={i === p.sections.length - 1}
                          aria-label={`Move ${s.kind} down`}
                          onClick={(e) => {
                            e.preventDefault();
                            move(i, 1);
                          }}
                        >
                          <ArrowDown size={14} />
                        </button>
                        <button
                          className="icon-button"
                          aria-label={`Remove ${s.kind}`}
                          onClick={(e) => {
                            e.preventDefault();
                            change(
                              "sections",
                              p.sections.filter((_, n) => n !== i),
                            );
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </summary>
                    <div className="section-controls">
                      <label className="field">
                        Section heading
                        <input
                          value={s.title || ""}
                          placeholder="Use template heading"
                          onChange={(e) =>
                            changeSection(i, "title", e.target.value)
                          }
                        />
                      </label>
                      {![
                        "hero",
                        "gallery",
                        "rsvp",
                        "countdown",
                        "schedule",
                        "faq",
                        "venue",
                      ].includes(s.kind) && (
                        <label className="field">
                          Custom section text
                          <textarea
                            value={s.text || ""}
                            placeholder="Use your wedding details"
                            onChange={(e) =>
                              changeSection(i, "text", e.target.value)
                            }
                          />
                        </label>
                      )}
                      <label className="field">
                        Layout
                        <select
                          value={effectiveSectionVariant(s)}
                          onChange={(e) =>
                            changeSection(i, "variant", Number(e.target.value))
                          }
                        >
                          {sections.filter((item) => item.kind === s.kind).map((item) => (
                            <option value={item.variant} key={item.id}>
                              {item.layout}
                            </option>
                          ))}
                        </select>
                      </label>
                      {s.kind === "gallery" && [83, 84, 85].includes(effectiveSectionVariant(s)) && (
                        <label className="field">Gallery image URLs (one per line)
                          <textarea value={(s.images || []).join("\n")} onChange={(e) => changeSection(i, "images", e.target.value.split("\n").filter(Boolean).slice(0, 12))} placeholder="Paste photo URLs or leave blank to use your gallery" />
                        </label>
                      )}
                      {([80, 81, 82, 92, 93].includes(effectiveSectionVariant(s))) && (
                        <label className="field">Section photograph
                          <select value={s.image} onChange={(e) => changeSection(i, "image", e.target.value)}>
                            <option value="">Use cover photo</option>
                            {pinterestPhotos.map((photo) => <option key={photo.id} value={photo.url}>{photo.name} · {photo.source}</option>)}
                            {photos.map((photo) => <option key={photo.id} value={photo.url}>{photo.name} · Unsplash</option>)}
                          </select>
                        </label>
                      )}
                    </div>
                  </details>
                ))}
                <button
                  className="primary full"
                  onClick={() => {
                    setPicker("Sections");
                    setSearch("");
                  }}
                >
                  <Plus size={16} /> Add a section{" "}
                  <span className="button-count">{sections.length}</span>
                </button>
              </>
            ) : tab === "Decor" ? (
              <DecorEditor
                project={p}
                update={update}
                onBrowse={(category) => {
                  setPicker("Photos & assets");
                  setSearch(category === "All assets" ? "" : category);
                }}
              />
            ) : tab === "Design" ? (
              <>
                <div className="editor-section-title">
                  <span className="eyebrow">MAKE IT FEEL LIKE YOU</span>
                  <h2>A little creative freedom.</h2>
                </div>
                <h4 className="field-heading">
                  Color palette{" "}
                  <button
                    onClick={() => {
                      setPicker("Color palettes");
                      setSearch("");
                    }}
                  >
                    Explore 240 <ArrowRight size={13} />
                  </button>
                </h4>
                <div className="editor-palette">
                  {p.palette.map((c, i) => (
                    <label key={i} style={{ background: c }}>
                      <input
                        aria-label={
                          [
                            "Text color",
                            "Accent color",
                            "Secondary color",
                            "Background color",
                          ][i]
                        }
                        type="color"
                        value={c.startsWith("#") ? c : "#657253"}
                        onChange={(e) =>
                          change(
                            "palette",
                            p.palette.map((old, j) =>
                              j === i ? e.target.value : old,
                            ),
                          )
                        }
                      />
                      <span>{["Text", "Accent", "Soft", "Page"][i]}</span>
                    </label>
                  ))}
                </div>
                <h4 className="field-heading">
                  Typography{" "}
                  <button
                    onClick={() => {
                      setPicker("Typography");
                      setSearch("");
                    }}
                  >
                    Explore 80 <ArrowRight size={13} />
                  </button>
                </h4>
                <button
                  className="font-selection"
                  onClick={() => {
                    setPicker("Typography");
                    setSearch("");
                  }}
                  style={{ fontFamily: `"${p.font}",serif` }}
                >
                  Aa <span>{p.font}</span>
                  <ChevronDown size={16} />
                </button>
                <label className="field">
                  Hero layout
                  <select
                    value={p.sections.find((s) => s.kind === "hero")?.layoutId ? heroVariantLayouts[effectiveSectionVariant(p.sections.find((s) => s.kind === "hero"))] : p.layout}
                    onChange={(e) =>
                      update({
                        ...p,
                        layout: [...heroLayouts.slice(0, 16), "folio", "cinema", "chapel", "ribbon", "coverline", "diptych-cover", "terrace", "silver-screen", "notebook", "archive"].includes(e.target.value) ? e.target.value : "botanical",
                        sections: p.sections.map((s) =>
                          s.kind === "hero"
                            ? { ...s, ...storedSectionChoice(sections.find((item) => item.kind === "hero" && item.heroLayout === e.target.value)), id: s.id }
                            : s,
                        ),
                        updatedAt: Date.now(),
                      })
                    }
                  >
                    {heroLayouts.map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </label>
                <h4 className="field-heading">
                  Cover photo{" "}
                  <button
                    onClick={() => {
                      setPicker("Photos & assets");
                      setSearch("");
                    }}
                  >
                    Browse library <ArrowRight size={13} />
                  </button>
                </h4>
                <img
                  className="editor-cover"
                  src={safeUrl(p.image)}
                  alt="Current cover"
                />
                <label className="secondary full upload-button">
                  <Upload size={15} /> Upload your photo
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={upload}
                  />
                </label>
                <label className="field">
                  Or use an image URL
                  <input
                    type="url"
                    value={p.image.startsWith("data:") ? "" : p.image}
                    placeholder="https://…"
                    onChange={(e) => change("image", e.target.value)}
                  />
                </label>
                <h4 className="field-heading">Your gallery</h4>
                <div className="editor-gallery">
                  {p.gallery.map((url, i) => (
                    <div key={i}>
                      <img src={safeUrl(url)} alt={`Gallery photo ${i + 1}`} />
                      <button
                        aria-label={`Remove gallery photo ${i + 1}`}
                        onClick={() =>
                          change(
                            "gallery",
                            p.gallery.filter((_, j) => i !== j),
                          )
                        }
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))}
                </div>
                <label className="secondary full upload-button">
                  <Plus size={15} /> Add gallery photo
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={(e) => upload(e, true)}
                  />
                </label>
                <small className="backup-note">
                  JPG, PNG, WebP or GIF · Up to 2 MB each
                </small>
              </>
            ) : (
              <>
                <div className="editor-section-title">
                  <span className="eyebrow">YOUR FAVORITE PEOPLE</span>
                  <h2>Who’s celebrating?</h2>
                  <p>Guest responses from your published website.</p>
                </div>
                {!p.slug ? (
                  <div className="rsvp-empty">
                    <Mail size={30} />
                    <h3>A full house starts here.</h3>
                    <p>Publish your website to start collecting RSVPs.</p>
                    <button
                      className="primary"
                      onClick={() => setPublishOpen(true)}
                    >
                      Publish website
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="rsvp-stats">
                      <span>
                        <b>
                          {responses
                            ?.filter((r) => r.attendance === "yes")
                            .reduce((n, r) => n + r.guests, 0) || 0}
                        </b>
                        attending
                      </span>
                      <span>
                        <b>
                          {responses?.filter((r) => r.attendance === "no")
                            .length || 0}
                        </b>
                        declined
                      </span>
                    </div>
                    <div className="response-actions">
                      <button className="text-button" onClick={loadResponses}>
                        Refresh responses
                      </button>
                      <button
                        className="text-button"
                        disabled={!responses?.length}
                        onClick={() => {
                          const keys = [
                            "name",
                            "email",
                            "attendance",
                            "guests",
                            "dietary",
                            "created",
                          ];
                          const csv = [
                            keys,
                            ...responses.map((r) => keys.map((k) => r[k])),
                          ]
                            .map((row) =>
                              row
                                .map(
                                  (x) =>
                                    '"' +
                                    String(x ?? "")
                                      .replace(/^[\t\r\n =+@-]/, "'$&")
                                      .replaceAll('"', '""') +
                                    '"',
                                )
                                .join(","),
                            )
                            .join("\r\n");
                          download("wedding-rsvps.csv", csv, "text/csv");
                        }}
                      >
                        Export CSV <Download size={13} />
                      </button>
                    </div>
                    {responseError ? (
                      <p role="alert">{responseError}</p>
                    ) : responses === null ? (
                      <p>Loading your responses…</p>
                    ) : !responses.length ? (
                      <p className="no-responses">
                        Your first RSVP is on its way. Share your website with
                        your guests.
                      </p>
                    ) : (
                      responses.map((r, i) => (
                        <div className="response-card" key={i}>
                          <strong>
                            {r.name}{" "}
                            <span>
                              {r.attendance === "yes"
                                ? "Attending"
                                : "Declined"}
                            </span>
                          </strong>
                          <p>
                            {r.email} · {r.guests} guest
                            {r.guests > 1 ? "s" : ""}
                          </p>
                          {r.dietary && <small>{r.dietary}</small>}
                        </div>
                      ))
                    )}
                  </>
                )}
              </>
            )}
          </div>
          <div className="editor-panel-footer">
            <Heart size={13} /> Every detail is free. Always.
          </div>
        </aside>
        <div className="editor-canvas">
          <div className="canvas-toolbar">
            <span>
              <span className="live-dot" /> LIVE PREVIEW
            </span>
            <div className="device-toggle">
              <button
                className={!mobile ? "selected" : ""}
                onClick={() => setMobile(false)}
                aria-label="Desktop canvas"
              >
                <Monitor size={17} />
              </button>
              <button
                className={mobile ? "selected" : ""}
                onClick={() => setMobile(true)}
                aria-label="Mobile canvas"
              >
                <Smartphone size={17} />
              </button>
            </div>
            <span>{mobile ? "375px" : "Responsive"}</span>
          </div>
          <div className={`canvas-document ${mobile ? "mobile" : ""}`}>
            <Wedding project={p} preview />
          </div>
        </div>
      </div>
      {picker && (
        <Modal onClose={() => setPicker(null)} wide>
          <div className="picker-heading">
            <span className="eyebrow">THE ENTIRE LIBRARY IS YOURS</span>
            <h2>{picker}</h2>
            <label className="search">
              <Search size={16} />
              <input
                placeholder="Find something lovely…"
                aria-label="Search resources"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
          </div>
          <div className="picker-grid">
            {pickerItems.slice(0, pickerLimit).map((item) => (
              <button
                key={item.id}
                className="picker-card"
                onClick={() => selectResource(item)}
              >
                {picker === "Color palettes" ? (
                  <div className="palette-preview">
                    {item.colors.map((c) => (
                      <div style={{ background: c }} key={c} />
                    ))}
                  </div>
                ) : picker === "Typography" ? (
                  <span className="picker-font">{item.name}</span>
                ) : picker === "Sections" ? (
                  <SectionThumb item={item} />
                ) : item.url ? (
                  <AssetVisual item={item} />
                ) : (
                  <Art index={item.index} color={item.color} />
                )}
                <strong>
                  {item.name}
                  <Plus size={14} />
                </strong>
              </button>
            ))}
          </div>
          {pickerItems.length > pickerLimit && (
            <div className="picker-note">
              <button
                className="secondary"
                onClick={() => setPickerLimit((n) => n + 36)}
              >
                Show more designs <Plus size={14} />
              </button>
            </div>
          )}
          {!pickerItems.length && (
            <p className="picker-note">No matches. Try another search.</p>
          )}
        </Modal>
      )}
      {preview && (
        <Modal onClose={() => setPreview(false)} wide>
          <div className="preview-toolbar">
            <h2>Your little forever.</h2>
            <span className="free-badge">Looking lovely.</span>
          </div>
          <div className="template-full-preview">
            <Wedding project={p} preview />
          </div>
        </Modal>
      )}
      {publishOpen && (
        <Modal onClose={() => setPublishOpen(false)}>
          <div className="publish-modal">
            <Art index={7} />
            <span className="eyebrow">READY FOR YOUR FAVORITE PEOPLE</span>
            <h2>Let your forever begin.</h2>
            <p>Choose a little address for your big day.</p>
            <form onSubmit={publish}>
              <label className="field">
                Your website address
                <div className="slug-input">
                  <span>/w/</span>
                  <input
                    value={slug}
                    onChange={(e) =>
                      setSlug(
                        e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""),
                      )
                    }
                    minLength={3}
                    maxLength={60}
                    pattern="[a-z0-9][a-z0-9-]{2,59}"
                    required
                    aria-label="Website address"
                  />
                </div>
              </label>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button className="primary full" disabled={publishing}>
                {publishing
                  ? "Publishing your story…"
                  : p.slug
                    ? "Publish latest changes"
                    : "Publish my website"}
                <ArrowUpRight size={16} />
              </button>
            </form>
            {p.slug && (
              <div className="published-link">
                <CheckCircle2 size={21} />
                <strong>Your website is ready.</strong>
                <a href={"/w/" + p.slug} target="_blank" rel="noreferrer">
                  Open your wedding website <ExternalLink size={14} />
                </a>
                <button
                  className="secondary full"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(
                        location.origin + "/w/" + p.slug,
                      );
                      notify("Website link copied.");
                    } catch {
                      notify("Copy the address from your published website.");
                    }
                  }}
                >
                  <Copy size={14} /> Copy website link
                </button>
              </div>
            )}
            <small className="publish-note">
              Hosted on this running server. Download your website for
              independent hosting. Guest responses are visible only with your
              owner key, saved in this browser.
            </small>
          </div>
        </Modal>
      )}
    </div>
  );
}
function Published() {
  const [project, setProject] = useState(null),
    [error, setError] = useState("");
  const slug = location.pathname.split("/")[2];
  useEffect(() => {
    fetch("/api/sites/" + encodeURIComponent(slug))
      .then(async (r) => {
        const p = await r.json();
        if (!r.ok) throw Error(p.error);
        setProject(p);
        document.title = p.couple + " — Our wedding";
      })
      .catch((e) => setError(e.message));
  }, [slug]);
  useFont(project?.font || "Cormorant Garamond");
  return error ? (
    <div className="published-error">
      <Logo />
      <h1>This little corner isn’t here yet.</h1>
      <p>{error}</p>
      <a href="/" className="primary">
        Create your own website <ArrowRight size={15} />
      </a>
    </div>
  ) : project ? (
    <Wedding project={project} slug={slug} />
  ) : (
    <div className="published-loading" role="status" aria-live="polite">
      <Logo />
      <p>A beautiful story is on its way…</p>
      <span className="published-loading-bar" aria-hidden="true" />
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  location.pathname.startsWith("/w/") ? <Published /> : <App />,
);

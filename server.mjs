import express from "express";
import { validProject } from "./src/validate.js";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { randomBytes, createHash, timingSafeEqual } from "node:crypto";
mkdirSync("data", { recursive: true });
const db = new DatabaseSync("data/everafter.sqlite");
db.exec(
  "CREATE TABLE IF NOT EXISTS sites (slug TEXT PRIMARY KEY, token TEXT NOT NULL, project TEXT NOT NULL); CREATE TABLE IF NOT EXISTS rsvps (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, attendance TEXT NOT NULL, guests INTEGER NOT NULL, dietary TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP);",
);
const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "8mb" }));
const hash = (t) => createHash("sha256").update(t).digest("hex");
const authorized = (req, row) => {
  const token = req.get("Authorization")?.replace(/^Bearer /, "") || "";
  return (
    row && timingSafeEqual(Buffer.from(hash(token)), Buffer.from(row.token))
  );
};
app.post("/api/sites", (req, res) => {
  const { project, slug: raw } = req.body || {};
  const slug = String(raw || "").toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{2,59}$/.test(slug) || !validProject(project))
    return res
      .status(400)
      .json({
        error:
          "Please use a valid site and a 3–60 character address, with letters, numbers and hyphens.",
      });
  const existing = db.prepare("SELECT * FROM sites WHERE slug=?").get(slug);
  if (existing && !authorized(req, existing))
    return res
      .status(409)
      .json({ error: "That address is taken. Try another one." });
  const token = existing ? null : randomBytes(32).toString("hex");
  db.prepare(
    "INSERT INTO sites VALUES (?,?,?) ON CONFLICT(slug) DO UPDATE SET project=excluded.project",
  ).run(
    slug,
    existing?.token || hash(token),
    JSON.stringify(
      Object.fromEntries(
        Object.entries(project).filter(
          ([key]) => !["token", "publishedAt", "slug"].includes(key),
        ),
      ),
    ),
  );
  res.json({ slug, token, url: `/w/${slug}` });
});
app.get("/api/sites/:slug", (req, res) => {
  const row = db
    .prepare("SELECT project FROM sites WHERE slug=?")
    .get(req.params.slug);
  return row
    ? res.json(JSON.parse(row.project))
    : res
        .status(404)
        .json({ error: "This wedding website could not be found." });
});
app.get("/api/sites/:slug/rsvps", (req, res) => {
  const row = db
    .prepare("SELECT token FROM sites WHERE slug=?")
    .get(req.params.slug);
  if (!authorized(req, row))
    return res
      .status(401)
      .json({ error: "Only the website owner can view responses." });
  res.json(
    db
      .prepare(
        "SELECT name,email,attendance,guests,dietary,created FROM rsvps WHERE slug=? ORDER BY id DESC",
      )
      .all(req.params.slug),
  );
});
app.post("/api/sites/:slug/rsvp", (req, res) => {
  if (!db.prepare("SELECT slug FROM sites WHERE slug=?").get(req.params.slug))
    return res.status(404).json({ error: "Website not found." });
  const b = req.body || {};
  if (
    typeof b.name !== "string" ||
    !b.name.trim() ||
    b.name.length > 120 ||
    typeof b.email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) ||
    b.email.length > 254 ||
    !["yes", "no"].includes(b.attendance) ||
    !Number.isInteger(b.guests) ||
    b.guests < 1 ||
    b.guests > 10 ||
    typeof b.dietary !== "string" ||
    b.dietary.length > 1000
  )
    return res
      .status(400)
      .json({ error: "Please check your name, email and guest count (1–10)." });
  db.prepare(
    "INSERT INTO rsvps(slug,name,email,attendance,guests,dietary) VALUES (?,?,?,?,?,?)",
  ).run(
    req.params.slug,
    b.name.trim(),
    b.email,
    b.attendance,
    b.guests,
    b.dietary,
  );
  res.status(201).json({ ok: true });
});
if (process.env.NODE_ENV === "production") {
  app.use(express.static("dist"));
  app.get("/{*path}", (req, res) =>
    res.sendFile(`${process.cwd()}/dist/index.html`),
  );
} else {
  const { createServer } = await import("vite");
  const vite = await createServer({
    server: { middlewareMode: true, allowedHosts: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
}
app.use((err, req, res, next) =>
  res
    .status(err.status || 500)
    .json({
      error:
        err.status === 413
          ? "This image is too large. Please choose a smaller file."
          : "Something went wrong. Please try again.",
    }),
);
app.listen(3000, "0.0.0.0", (error) => {
  if (error) {
    console.error(error.message);
    process.exitCode = 1;
    return;
  }
  console.log("Everafter is ready on http://localhost:3000");
});

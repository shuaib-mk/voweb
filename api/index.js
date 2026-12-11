import express from "express";
import { randomBytes, createHash, timingSafeEqual } from "node:crypto";
import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { validProject } from "../src/validate.js";
import commonsArt from "../src/commons-art.json" with { type: "json" };
import { normalizeProjectPhotos } from "../src/media.js";
const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "12mb" }));
const needed = [
  "SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "SUPABASE_ANON_KEY",
  "B2_ENDPOINT",
  "B2_REGION",
  "B2_BUCKET",
  "B2_KEY_ID",
  "B2_APPLICATION_KEY",
];
const config = () => needed.every((k) => process.env[k]);
const artworkKeys = new Set(commonsArt.map((asset) => asset.url.slice(1)));
const b2Client = () => new S3Client({
  endpoint: process.env.B2_ENDPOINT,
  region: process.env.B2_REGION,
  credentials: {
    accessKeyId: process.env.B2_KEY_ID,
    secretAccessKey: process.env.B2_APPLICATION_KEY,
  },
  forcePathStyle: true,
});
const sb = (table, query = "", options = {}) =>
  fetch(
    `${process.env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/${table}${query}`,
    {
      ...options,
      headers: {
        apikey: process.env.SUPABASE_ANON_KEY,
        Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json",
        ...options.headers,
      },
    },
  );
const digest = (s) => createHash("sha256").update(s).digest("hex");
const allowed = (req, row) => {
  const token = req.get("authorization")?.replace(/^Bearer /i, "") || "";
  return (
    !!row?.owner_token_hash &&
    timingSafeEqual(
      Buffer.from(digest(token)),
      Buffer.from(row.owner_token_hash),
    )
  );
};
const getSite = async (slug, columns = "*") => {
  const r = await sb(
    "sites",
    `?slug=eq.${encodeURIComponent(slug)}&select=${columns}`,
  );
  if (!r.ok) throw Error(`Database unavailable (Supabase ${r.status}): ${(await r.text()).slice(0, 200)}`);
  return (await r.json())[0];
};
app.use((req, res, next) => {
  if (!config())
    return res
      .status(503)
      .json({ error: "Hosted services are not configured yet." });
  next();
});
app.post("/api/sites", async (req, res, next) => {
  try {
    const { project, slug: raw } = req.body || {},
      slug = String(raw || "").toLowerCase();
    if (!/^[a-z0-9][a-z0-9-]{2,59}$/.test(slug) || !validProject(project))
      return res
        .status(400)
        .json({
          error: "Please check the website address and project details.",
        });
    const existing = await getSite(slug, "slug,owner_token_hash");
    if (existing && !allowed(req, existing))
      return res
        .status(409)
        .json({ error: "That address is taken. Try another one." });
    const token = existing ? null : randomBytes(32).toString("hex");
    const clean = normalizeProjectPhotos(Object.fromEntries(
      Object.entries(project).filter(
        ([key]) =>
          !["token", "publishedAt", "slug", "artworkUrls"].includes(key),
      ),
    ));
    const r = await sb(
      "sites",
      existing ? `?slug=eq.${encodeURIComponent(slug)}` : "",
      {
        method: existing ? "PATCH" : "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify(
          existing
            ? { project: clean, updated_at: new Date().toISOString() }
            : { slug, owner_token_hash: digest(token), project: clean },
        ),
      },
    );
    if (!r.ok) throw Error("Unable to save website");
    res.json({ slug, token, url: `/w/${slug}` });
  } catch (e) {
    next(e);
  }
});
app.get("/api/sites/:slug", async (req, res, next) => {
  try {
    const row = await getSite(req.params.slug, "project");
    return row
      ? res.json(normalizeProjectPhotos(row.project))
      : res.status(404).json({ error: "Website not found." });
  } catch (e) {
    next(e);
  }
});
app.get("/api/sites/:slug/rsvps", async (req, res, next) => {
  try {
    const row = await getSite(req.params.slug, "owner_token_hash");
    if (!allowed(req, row))
      return res
        .status(401)
        .json({ error: "Only the website owner can view responses." });
    const r = await sb(
      "rsvps",
      `?site_slug=eq.${encodeURIComponent(req.params.slug)}&select=name,email,attendance,guests,dietary,created&order=created.desc`,
    );
    if (!r.ok) throw Error("Unable to load responses");
    res.json(await r.json());
  } catch (e) {
    next(e);
  }
});
app.post("/api/sites/:slug/rsvp", async (req, res, next) => {
  try {
    if (!(await getSite(req.params.slug, "slug")))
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
        .json({
          error: "Please check your name, email and guest count (1–10).",
        });
    const r = await sb("rsvps", "", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        site_slug: req.params.slug,
        name: b.name.trim(),
        email: b.email,
        attendance: b.attendance,
        guests: b.guests,
        dietary: b.dietary,
      }),
    });
    if (!r.ok) throw Error("Unable to save response");
    res.status(201).json({ ok: true });
  } catch (e) {
    next(e);
  }
});
app.post("/api/uploads/sign", async (req, res, next) => {
  try {
    const { slug, contentType, size } = req.body || {};
    if (
      typeof slug !== "string" ||
      !Number.isInteger(size) ||
      size < 1 ||
      size > 5 * 1024 * 1024 ||
      !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(
        contentType,
      )
    )
      return res
        .status(400)
        .json({ error: "Choose a JPG, PNG, WebP or GIF under 5 MB." });
    const row = await getSite(slug, "owner_token_hash");
    if (!allowed(req, row))
      return res
        .status(401)
        .json({ error: "Only the website owner can upload images." });
    const ext = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif",
      }[contentType],
      key = `uploads/${slug}/${randomBytes(16).toString("hex")}.${ext}`;
    const uploadUrl = await getSignedUrl(
      b2Client(),
      new PutObjectCommand({
        Bucket: process.env.B2_BUCKET,
        Key: key,
        ContentType: contentType,
      }),
      { expiresIn: 300 },
    );
    res.json({
      uploadUrl,
      publicUrl: `/api/media/${key}`,
    });
  } catch (e) {
    next(e);
  }
});
app.get("/api/media/uploads/:slug/:filename", async (req, res, next) => {
  const { slug, filename } = req.params;
  if (!/^[a-z0-9][a-z0-9-]{2,59}$/.test(slug) || !/^[a-f0-9]{32}\.(jpg|png|webp|gif)$/.test(filename))
    return res.status(404).end();
  try {
    const url = await getSignedUrl(b2Client(), new GetObjectCommand({
      Bucket: process.env.B2_BUCKET,
      Key: `uploads/${slug}/${filename}`,
    }), { expiresIn: 300 });
    res.set("Cache-Control", "private, no-store");
    res.redirect(307, url);
  } catch (e) {
    next(e);
  }
});
app.get("/api/media/artwork/:filename", async (req, res, next) => {
  const key = `artwork/${req.params.filename}`;
  if (!artworkKeys.has(key)) return res.status(404).end();
  try {
    const url = await getSignedUrl(b2Client(), new GetObjectCommand({
      Bucket: process.env.B2_BUCKET,
      Key: key,
    }), { expiresIn: 300 });
    res.set("Cache-Control", "private, no-store");
    res.redirect(307, url);
  } catch (e) {
    next(e);
  }
});
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});
export default app;

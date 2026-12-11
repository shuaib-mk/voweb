# Voweb

A fresh, free wedding website creator. React, Vite, Express, and SQLite. No payment integrations, paid plans, gated templates, or account requirement.

See [DEPLOYMENT.md](DEPLOYMENT.md) to connect Supabase, Backblaze B2, and Vercel.

## Run

Requires Node.js 24+ (uses built-in `node:sqlite`).

```sh
npm install
npm run dev
```

The app listens on `0.0.0.0:3000`. For production:

```sh
npm run build
npm start
```

## Included

- 584 complete template configurations: 32 wedding styles × 18 editions, plus eight featured romance designs. Each is an editable eight-section site with its own palette, type, imagery, hero layout, and artwork. There are 16 hero layouts and eight section layout variants.
- 160 reusable sections: 20 content types × eight layouts.
- 240 palettes and 80 bundled Google Fonts, with their licenses.
- 4,308 browsable photos and decorative assets: 480 original motif variations, 888 original Studio SVGs across 74 designs, 20 Unsplash/Pexels photos, 18 public-domain botanical prints, two transparent featured cutouts, and 2,900 attributed Wikimedia Commons artworks (1,400 floral and 1,500 other).
- Search, style filters, favorites, and progressive loading across 5,372 combined catalog items.
- Live editor with section editing and ordering, photo upload, palette, font and layout controls, decorative placement, desktop and mobile previews, and HTML export.
- Browser-local drafts and JSON backups; published sites with RSVP collection and owner-only response dashboard using the configured backend.

## Persistence and hosting

Drafts and owner keys live in browser localStorage. Back up projects before clearing browser storage or switching browsers. Uploads are limited to 2 MB per image; browser storage limits still apply. Saved backups contain the owner key and must be kept private. The owner key allows republishing and viewing guest responses; the public site API never returns it. The server stores only a SHA-256 hash of the key alongside public site content.

Published websites and RSVPs are stored in `data/voweb.sqlite`. Back up this directory and use a persistent disk when deploying. The running Cloud preview is private to the environment owner, **not public internet hosting**. Public sharing requires deployment on a host accessible to guests. The app can run on a Node host; it cannot persist RSVPs on a static-only host. HTML exports work on static hosts and use email-based RSVPs.

This implementation has no user-account recovery, email delivery service, custom-domain provisioning, or cross-device draft sync. These are not simulated. Before an unrestricted public launch, add deployment-level rate limiting, backups, monitoring, and an account/recovery strategy appropriate to the hosting environment.

## Extend the library

`src/library.js` is the catalog. Add a style definition, font, photo, palette family, or motif there; counts and library navigation update from the data. Add a new section type in `sectionTypes`, then implement its content in `src/Wedding.jsx`. Shared schema validation is in `src/validate.js`. The same wedding renderer powers the editor, previews, public sites, and HTML exports.

`public/fonts` contains Google Fonts stylesheets and font files. `public/fonts/licenses` contains each font's OFL or Apache license. `public/photos` contains the starter photographs. Remote originals and source links are recorded in the catalog. `scripts/bundle-assets.py` can refresh fonts and photographs using curl and the configured network settings.

## Checks

With the server running:

```sh
npm test
node tests/visual.mjs
```

Tests cover library invariants, owner key privacy and authorization, publishing, RSVP validation and persistence, filtering, favorites, draft persistence, customization, adding/reordering sections, mobile preview, HTML export, and a guest RSVP through the browser. Browser tests use `/usr/bin/chromium`; update that executable path for other environments. Test-only websites are removed after the suite.

## Credits

- Photography: [Unsplash](https://unsplash.com/license) and [Pexels](https://www.pexels.com/license/). Individual photo/source URLs are available in the library. Do not infer a photographer's name from a photo label.
- Typography: [Google Fonts](https://fonts.google.com/), with individual licenses bundled.
- Icons: Lucide, ISC licensed.
- Decorative artwork: original procedural SVGs created for Voweb; free to use in wedding websites.
- Pinterest was consulted for initial visual inspiration; a sign-in screen prevented deeper browsing. No Pinterest imagery is bundled or redistributed.

## Artwork sourcing and storage

`src/commons-art.json` records each imported Commons file's source URL, author, license, and thumbnail URL. The importer accepts public domain, CC0, CC BY, and CC BY-SA files with the required attribution metadata. It filters titles for relevant subjects and removes obvious book pages, advertisements, charts, and unrelated results. Artwork credits are shown in the library; CC BY and CC BY-SA credits also appear on sites that use those files. The 2,900 downloaded Commons files are cached under `public/artwork/commons-*` in this workspace; `scripts/sync-b2.mjs` copies them into B2 when the bucket is connected. The cache is ignored by Git to keep the repository manageable. On a fresh checkout, run `python3 scripts/import-commons.py` for a local preview or connect B2 before deploying. B2 assets are selected at build time with `VITE_ASSET_BASE_URL`.

The original Studio collection contains 888 SVG colorways across 74 base designs, plus the featured transparent historic bouquet and watercolor wreath. Open `/#assets` to browse. The editor’s **Decor** tab supports section placement, size, rotation, flip, opacity, repeating patterns, and background scale. Source records are in `public/artwork/credits.json` and `src/commons-art.json`. Run `node tests/studio-check.mjs` for the decoration workflow check.

Pinterest can be used for inspiration once the sign-in wall is cleared. No Pinterest images are redistributed; author credit and free access alone do not grant redistribution rights.

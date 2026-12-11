# Everafter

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

- 64 complete template configurations: 16 wedding styles × 4 editions. Each combines an eight-section website, typography, photography, palette, and hero composition. These are reusable system configurations, not 64 separately hand-coded pages.
- 160 reusable sections: 20 content types × 8 layouts.
- 240 palettes: 24 color families × 10 tonal arrangements.
- 80 Google Fonts, locally bundled with their license files.
- 480 original SVG illustration variations: 20 motif families × 24 color/composition variants.
- 20 bundled photographs sourced from Unsplash and Pexels.
- 1,044 total browsable library items, with search, style filtering, sorting, favorites, and progressive loading.
- Live editor; section addition, deletion and ordering; editable content; photo uploads; palette, font and layout controls; desktop/mobile previews.
- Browser-local drafts and favorites, JSON project backup and restoration.
- HTML download with embedded photos. Exported RSVP forms open the guest's email app using the couple's contact email; they do not claim to collect server responses.
- Server publication at `/w/:slug`, durable SQLite guest RSVP collection, owner-only response dashboard, and CSV download.

## Persistence and hosting

Drafts and owner keys live in browser localStorage. Back up projects before clearing browser storage or switching browsers. Uploads are limited to 2 MB per image; browser storage limits still apply. Saved backups contain the owner key and must be kept private. The owner key allows republishing and viewing guest responses; the public site API never returns it. The server stores only a SHA-256 hash of the key alongside public site content.

Published websites and RSVPs are stored in `data/everafter.sqlite`. Back up this directory and use a persistent disk when deploying. The running Cloud preview is private to the environment owner, **not public internet hosting**. Public sharing requires deployment on a host accessible to guests. The app can run on a Node host; it cannot persist RSVPs on a static-only host. HTML exports work on static hosts and use email-based RSVPs.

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
- Decorative artwork: original procedural SVGs created for Everafter; free to use in wedding websites.
- Pinterest was consulted for initial visual inspiration; a sign-in screen prevented deeper browsing. No Pinterest imagery is bundled or redistributed.

## Romance Studio update

The library now contains 72 templates and 1,120 assets (1,672 combined items). The 620 added artworks include 600 original SVG compositions/colorways across 50 designs and 12 palettes, 18 sourced public-domain/CC0 botanical prints with attribution, one AI-assisted background-removed historic bouquet, and one original AI-generated transparent watercolor wreath. Pinterest remains behind a sign-in screen; its images are not redistributed.

Open `/#assets` for the collection. The editor’s **Decor** tab supports section placement, size, rotation, flip, opacity, repeating patterns, and background scale. Art is embedded into downloaded HTML. Source/author/license records are in `public/artwork/credits.json`. Run `node tests/studio-check.mjs` for the decoration workflow check.

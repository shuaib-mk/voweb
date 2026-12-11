# Connect Voweb to Vercel, Supabase and Backblaze B2

This repository is ready for service connection. No live Supabase project, B2 bucket, or Vercel project was accessible in the build environment, so no production deployment or data migration has been performed.

## 1. Supabase

Create a project and run [`supabase/migrations/202612110001_initial.sql`](supabase/migrations/202612110001_initial.sql) in **SQL Editor**. It creates sites and RSVP tables with row level security enabled. The browser has no direct table access; the Vercel API uses the service role key. Copy the project URL and service role key into Vercel server environment variables. Never put the service role key in a `VITE_` variable.

The app retains owner keys saved in the creator's browser and JSON backups. Those keys authorize publishing and reading RSVPs. It does not yet use Supabase Auth accounts; clearing browser storage without a backup loses the owner key.

## 2. Backblaze B2

Create a **public** bucket for artwork and wedding photos in the desired region. Create an application key limited to that bucket with read/write access. Collect the S3 endpoint, region, bucket name, key ID, application key, and a public HTTPS base URL that serves the bucket's object keys directly. Set the `B2_*` variables in `.env.example` on a secure local shell or Vercel; do not commit values.

With those variables available locally, run:

```sh
node scripts/sync-b2.mjs
```

This uploads bundled artwork, photos, and fonts, then fetches and uploads the 2,000 license-verified Commons assets listed in `src/commons-art.json`. Expect the first sync to transfer several hundred megabytes and take time. Verify both `PUBLIC_BASE/artwork/studio-0-0.svg` and a `commons-*` object before setting `VITE_ASSET_BASE_URL` to `PUBLIC_BASE` in Vercel. The current workspace caches those Commons files for local preview; they are ignored by Git. A fresh checkout needs either `python3 scripts/import-commons.py` to restore the local cache or B2 connected before deployment. The design definitions and source credits stay in Git for versioning.

After Vercel gives the site its production URL, set `APP_ORIGIN` to that URL in the secure shell and run `node scripts/configure-b2-cors.mjs`. This allows the browser to send signed photo uploads to B2. If a custom domain replaces the Vercel domain, rerun the CORS script for the new origin. The bucket must allow public reads but its application key stays server-side. Uploaded photos are restricted to existing site owners, image MIME types, and 5 MB on the signing API (the editor currently accepts 2 MB).

## 3. Vercel

Import `shuaib-mk/voweb` into Vercel. Use the root directory, `npm run build`, and `dist` output (also declared in `vercel.json`). Add every variable from `.env.example` in Vercel project settings. `SUPABASE_SERVICE_ROLE_KEY`, `B2_KEY_ID`, and `B2_APPLICATION_KEY` are secrets and must be set for the server functions only. Set `VITE_ASSET_BASE_URL` before building once the B2 sync is verified. Deploy and test `/`, `/w/test-address`, and the complete publish → upload → RSVP flow.

The Vercel function in `api/index.js` replaces SQLite for hosted sites. The Cloud development server still uses its local SQLite database for local testing. Existing local test websites and RSVPs are **not** automatically copied to Supabase; there are no known user sites requiring migration in the workspace.

## Limits and operational notes

- B2 storage and bandwidth free allowances can change. Monitor usage in both B2 and Vercel.
- Supabase database and Vercel function quotas also apply; the app currently has no billing code.
- The public RSVP endpoint needs rate limiting or CAPTCHA before sharing the site widely. Add an edge protection rule through Vercel or Supabase. Owner tokens are bearer secrets: protect JSON project backups.
- A public bucket means URLs for uploaded photos can be viewed by anyone with the link, as appropriate for public wedding websites. Private guest galleries need a separate private bucket and signed reads.

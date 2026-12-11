# Connect Voweb to Vercel, Supabase and Backblaze B2

Voweb uses Supabase for hosted sites and RSVPs, a private Backblaze B2 bucket for uploaded photos and full-size artwork, and Vercel for the site and API. The gallery's compact, real image files are included in this repository so the asset cards load immediately after deployment.

## 1. Supabase

Create a project and run [`supabase/migrations/202612110001_initial.sql`](supabase/migrations/202612110001_initial.sql) in **SQL Editor**. It creates sites and RSVP tables with row level security enabled. The browser has no direct table access; the Vercel API uses the service role key. Copy the project URL and service role key into Vercel server environment variables. Never put the service role key in a `VITE_` variable.

The app retains owner keys saved in the creator's browser and JSON backups. Those keys authorize publishing and reading RSVPs. It does not yet use Supabase Auth accounts; clearing browser storage without a backup loses the owner key.

## 2. Backblaze B2

Create a **private** bucket for full-size artwork and uploaded wedding photos in the desired region. Create an application key limited to that bucket with read/write access. Collect the S3 endpoint, region, bucket name, key ID, and application key. Set the `B2_*` variables from `.env.example` in a secure local shell or Vercel; do not commit their values. `B2_PUBLIC_BASE_URL` is optional and unused by the API.

With those variables available locally, run:

```sh
node scripts/sync-b2.mjs
```

This uploads bundled artwork, photos, and fonts, then fetches and uploads the 2,900 license-verified Commons assets listed in `src/commons-art.json`. Expect the first sync to transfer roughly 1 GB and take time. The compact gallery previews in `public/previews` are bundled with Vercel; the larger Commons originals stay in private B2. On a fresh checkout, `scripts/sync-b2.mjs` fetches any missing originals from their recorded sources. The design definitions and source credits stay in Git for versioning.

After Vercel gives the site its production URL, set `APP_ORIGIN` to that URL in the secure shell and run `node scripts/configure-b2-cors.mjs`. This allows the browser to use signed upload and download URLs with B2. If a custom domain replaces the Vercel domain, rerun the CORS script for the new origin. The bucket stays private and its application key stays server-side. Uploaded photos are restricted to existing site owners, image MIME types, and 5 MB on the signing API (the editor currently accepts 2 MB). A visitor loading an uploaded photo receives a fresh, five-minute signed B2 download URL through `/api/media/uploads/...`.

## 3. Vercel

Import `shuaib-mk/voweb` into Vercel. Use the root directory, `npm run build`, and `dist` output (also declared in `vercel.json`). Add the seven server variables from `.env.example` in Vercel project settings. `SUPABASE_SERVICE_ROLE_KEY`, `B2_KEY_ID`, and `B2_APPLICATION_KEY` are secrets and must be set for the server functions only. `B2_PUBLIC_BASE_URL` and `VITE_ASSET_BASE_URL` are no longer required. Deploy and test `/`, `/#assets`, `/w/test-address`, and the complete publish → upload → RSVP flow.

The Vercel function in `api/index.js` replaces SQLite for hosted sites. The Cloud development server still uses its local SQLite database for local testing. Existing local test websites and RSVPs are **not** automatically copied to Supabase; there are no known user sites requiring migration in the workspace.

## Limits and operational notes

- B2 storage and bandwidth free allowances can change. Monitor usage in both B2 and Vercel.
- Supabase database and Vercel function quotas also apply; the app currently has no billing code.
- The public RSVP endpoint needs rate limiting or CAPTCHA before sharing the site widely. Add an edge protection rule through Vercel or Supabase. Owner tokens are bearer secrets: protect JSON project backups.
- Uploaded photos on public wedding websites can be requested by anyone who knows their site URL. B2 objects themselves remain private, and each view is redirected to a short-lived signed download URL. Guest-only galleries would need separate access controls in Voweb.

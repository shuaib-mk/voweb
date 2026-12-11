import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { normalizePhotoUrl } from "../src/media.js";
import commons from "../src/commons-art.json" with { type: "json" };

test("private B2 photos get fresh signed downloads without a public base URL", async () => {
  Object.assign(process.env, {
    SUPABASE_URL: "https://db.example.com",
    SUPABASE_SERVICE_ROLE_KEY: "test-service-key",
    B2_ENDPOINT: "https://s3.example.com",
    B2_REGION: "us-west-004",
    B2_BUCKET: "private-wedding-photos",
    B2_KEY_ID: "test-key-id",
    B2_APPLICATION_KEY: "test-application-key",
  });
  delete process.env.B2_PUBLIC_BASE_URL;
  const nativeFetch = globalThis.fetch;
  const token = "owner-token";
  globalThis.fetch = (url, options) =>
    String(url).startsWith(process.env.SUPABASE_URL)
      ? Promise.resolve(new Response(JSON.stringify([{
          owner_token_hash: createHash("sha256").update(token).digest("hex"),
        }]), { headers: { "Content-Type": "application/json" } }))
      : nativeFetch(url, options);
  const { default: app } = await import("../api/index.js");
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const filename = `${"a".repeat(32)}.jpg`;
    const photo = `/api/media/uploads/our-day/${filename}`;
    const first = await nativeFetch(base + photo, { redirect: "manual" });
    const second = await nativeFetch(base + photo, { redirect: "manual" });
    assert.equal(first.status, 307);
    assert.equal(second.status, 307);
    assert.match(first.headers.get("location"), /X-Amz-Expires=300/i);
    assert.match(first.headers.get("location"), /X-Amz-Signature=/i);
    assert.equal(first.headers.get("cache-control"), "private, no-store");
    assert.equal((await nativeFetch(base + "/api/media/uploads/our-day/bad.jpg", { redirect: "manual" })).status, 404);
    const artwork = await nativeFetch(base + `/api/media/artwork/${commons[0].url.split("/").at(-1)}`, { redirect: "manual" });
    assert.equal(artwork.status, 307);
    assert.equal((await nativeFetch(base + "/api/media/artwork/commons-unknown.jpg", { redirect: "manual" })).status, 404);

    const response = await nativeFetch(base + "/api/uploads/sign", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ slug: "our-day", contentType: "image/jpeg", size: 1234 }),
    });
    assert.equal(response.status, 200);
    const upload = await response.json();
    assert.match(upload.uploadUrl, /X-Amz-Signature=/i);
    assert.match(upload.publicUrl, /^\/api\/media\/uploads\/our-day\/[a-f0-9]{32}\.jpg$/);
    assert.equal(normalizePhotoUrl(`https://old.example/file/bucket/uploads/our-day/${filename}`), photo);
  } finally {
    globalThis.fetch = nativeFetch;
    await new Promise((resolve) => server.close(resolve));
  }
});

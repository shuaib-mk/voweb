import { chromium } from "@playwright/test";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  reducedMotion: "reduce",
});
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://localhost:3000");
await page.waitForLoadState("networkidle");
await page.screenshot({
  path: "/workspace/everafter/desktop.png",
  fullPage: true,
  animations: "disabled",
});
console.log("page errors", errors);
console.log(
  "broken images",
  await page
    .locator("img")
    .evaluateAll((imgs) =>
      imgs.filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
    ),
);
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({
  path: "/workspace/everafter/mobile.png",
  fullPage: true,
  animations: "disabled",
});
console.log(
  "Mobile overflow",
  await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
);
await browser.close();

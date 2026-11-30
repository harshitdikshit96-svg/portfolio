// Re-captures the work-tile thumbnails from each project's live site.
//
//   npm run thumbnails             # all live projects
//   npm run thumbnails shroomly    # just one (slug from lib/projects.js)
//
// Runs on your machine (Playwright + your installed Chrome), writes
// straight into public/images/, and costs nothing on Vercel. Look at the
// new files before committing: a site that is down or paused gets
// captured as its error page, and that run should not be committed.
//
// Replaces the old daily Vercel cron that screenshotted these sites with
// headless Chromium. That used Fluid compute (Active CPU) every day for
// images that change a few times a year.
import { chromium } from "playwright";
import sharp from "sharp";

const OUT = new URL("../public/images/", import.meta.url).pathname;

// [slug, live url, ...[file, width, height]]: the files lib/projects.js
// points each project's `image` / `imageLg` at.
const SITES = [
  ["airimation", "https://airimation.in", ["proj-airimation-lg.webp", 600, 360], ["proj-airimation.webp", 1200, 720]],
  ["shroomly", "https://shroomly.in", ["proj-shroomly-lg.webp", 600, 360]],
  ["mushroom-dmr", "https://www.themushroomsociety.in", ["proj-mushroom-dmr-lg.webp", 600, 360]],
  ["careasy", "https://careasy-tau.vercel.app/", ["proj-careasy-lg.webp", 600, 360]],
  ["chaal-tracker", "https://chaal-tracker.vercel.app/", ["proj-chaal-lg.webp", 600, 360]],
  ["shivanji-group", "https://www.shivanjigroup.in", ["proj-shivanji-lg.webp", 600, 360]],
  ["kenzmir", "https://www.kenzmir.com", ["proj-kenzmir-lg.webp", 600, 360]],
  ["qareeb", "https://www.qareebsalah.com", ["proj-qareeb-lg.webp", 600, 360]],
];

const only = process.argv.slice(2);
const sites = only.length ? SITES.filter(([slug]) => only.includes(slug)) : SITES;

let browser;
try {
  browser = await chromium.launch({ channel: "chrome" }); // your installed Chrome
} catch {
  browser = await chromium.launch(); // Playwright's bundled Chromium (npx playwright install chromium)
}

for (const [slug, url, ...targets] of sites) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 720 } });
  try {
    const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    if (!res || res.status() >= 400) {
      console.warn(`skip ${slug}: ${url} returned ${res?.status()}`);
      continue;
    }
    // Animated sites never go fully idle, so the wait is bounded; the pause
    // after it lets fonts, hero images and entrance animations finish.
    await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(3000);
    const png = await page.screenshot();
    for (const [file, width, height] of targets) {
      await sharp(png).resize(width, height, { fit: "cover", position: "top" }).webp({ quality: 82 }).toFile(OUT + file);
    }
    console.log(`ok   ${slug} → ${targets.map(([f]) => f).join(", ")}`);
  } catch (err) {
    console.warn(`fail ${slug}: ${err.message}`);
  } finally {
    await page.close();
  }
}
await browser.close();

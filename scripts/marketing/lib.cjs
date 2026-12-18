// Shared helpers for capturing the landings with Playwright.
const { chromium } = require("./pw.cjs");
const path = require("node:path");
const BASE = process.env.APP_URL || "http://localhost:3000";
// Where generated assets go: MARKETING_OUT, or marketing-out/ at the repo root (git-ignored).
const OUT =
  process.env.MARKETING_OUT || path.resolve(__dirname, "../../marketing-out");

const sizes = {
  desktop: { width: 1440, height: 900, dpr: 2 },
  tablet: { width: 834, height: 1194, dpr: 2, mobile: true },
  mobile: { width: 390, height: 844, dpr: 3, mobile: true },
};

async function open(route, size, { video, browser } = {}) {
  const s = sizes[size];
  browser =
    browser ||
    (await chromium.launch({
      args: ["--use-angle=gl-egl", "--ignore-gpu-blocklist"],
    }));
  const context = await browser.newContext({
    viewport: { width: s.width, height: s.height },
    deviceScaleFactor: video ? 1 : s.dpr,
    isMobile: !!s.mobile,
    hasTouch: !!s.mobile,
    reducedMotion: "no-preference",
    ...(video ? { recordVideo: video } : {}),
  });
  const page = await context.newPage();
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  return { browser, context, page };
}

async function shot(page, path, opts = {}) {
  await page.mouse.move(2, 2).catch(() => {});
  await page.waitForTimeout(opts.wait ?? 500);
  await page.screenshot({ path, ...opts.shot });
  console.log("shot", path);
}

// Smooth scroll to an absolute Y in `ms`, easing in/out, driving window.scrollTo each frame.
async function glide(page, toY, ms) {
  await page.evaluate(
    ([toY, ms]) =>
      new Promise((done) => {
        const from = window.scrollY;
        const t0 = performance.now();
        const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
        const step = (now) => {
          const t = Math.min(1, (now - t0) / ms);
          window.scrollTo(0, from + (toY - from) * ease(t));
          t < 1 ? requestAnimationFrame(step) : done();
        };
        requestAnimationFrame(step);
      }),
    [toY, ms],
  );
}

const topOf = (page, sel) =>
  page
    .locator(sel)
    .first()
    .evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
const maxY = (page) =>
  page.evaluate(() => document.documentElement.scrollHeight - innerHeight);

module.exports = { open, shot, glide, topOf, maxY, sizes, BASE, OUT };

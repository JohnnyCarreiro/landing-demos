// Records a scripted scroll-through as JPEG screencast frames (+ timestamps) for make-video.py.
// Usage: node record.cjs <ledgerloom|halvane> <desktop|mobile> <outdir>
const { chromium } = require("./pw.cjs");
const { BASE, glide, topOf, maxY } = require("./lib.cjs");
const fs = require("node:fs");
const [landing, size, outDir] = process.argv.slice(2);
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(`${outDir}/f`, { recursive: true });
const frames = [];
const marks = [];
const now = () => Date.now() / 1000;
const mark = (name) => {
  marks.push({ t: now(), name });
  console.log("mark", name);
};

// desktop: 1440x810 CSS at 4/3 → 1920x1080 frames; mobile: 390x844 at 2x → 780x1688
const view =
  size === "desktop"
    ? { viewport: { width: 1440, height: 810 }, deviceScaleFactor: 4 / 3 }
    : {
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      };
const max =
  size === "desktop"
    ? { maxWidth: 1920, maxHeight: 1080 }
    : { maxWidth: 780, maxHeight: 1688 };

async function typeInto(page, input, text) {
  await input.click();
  await page.keyboard.type(text, { delay: 45 });
}
const secTop = (page, text) =>
  page
    .getByRole("heading", { name: text })
    .first()
    .evaluate(
      (el) =>
        el.closest("section,footer").getBoundingClientRect().top +
        window.scrollY,
    );

async function ledgerloom(page, W) {
  const mob = size === "mobile";
  await W(4500); // the loom weaves in once
  if (mob) {
    await glide(page, 520, 1800);
    await W(1600);
  }
  await glide(page, await secTop(page, "How matching works"), 2400);
  await W(2000);
  await glide(page, await secTop(page, "Every match shows its reasons."), 2400);
  await W(2500);
  await glide(
    page,
    await topOf(page, "section.bg-\\[var\\(--ll-ink\\)\\]"),
    2400,
  );
  await W(2500);
  await glide(page, await topOf(page, "#pricing"), 2400);
  await W(2500);
  if (mob) {
    await glide(page, (await topOf(page, "#pricing")) + 700, 2000);
    await W(1200);
  }
  await glide(page, await topOf(page, "#faq"), 2400);
  await W(800);
  await page.locator("#faq").getByText("Is my bank data safe?").click();
  await W(2200);
  const join = page.locator("#join");
  await glide(page, (await topOf(page, "#join")) - (mob ? 60 : 200), 2200);
  await W(900);
  await typeInto(
    page,
    join.locator("input[name=email]"),
    `maya.${Date.now().toString(36)}@pineandoak.test`,
  );
  await W(400);
  await join.getByRole("button", { name: "Join the waitlist" }).click();
  await page
    .getByText(/You're number/)
    .first()
    .waitFor();
  await W(3200);
  await glide(page, await maxY(page), 1600);
  await W(2000);
}

async function halvane(page, W) {
  const mob = size === "mobile";
  await W(4000);
  const stage = page.locator('section[aria-label="Halvane One"]');
  const range = await stage.evaluate((el) => el.offsetHeight - innerHeight);
  // pinned story: glide through each caption and hold it
  const at = (u) => range * (u / 11.6);
  for (const u of [2.5, 5.5, 8.5]) {
    await glide(page, at(u), 3000);
    await W(1600);
  }
  await glide(page, at(11.55), 2600);
  await W(1800);
  for (const name of ["Glacier", "Copper", "Basalt"]) {
    await page.locator("label", { hasText: name }).click();
    await W(2200);
  }
  await glide(page, await secTop(page, "The details"), 2600);
  await W(mob ? 3000 : 2500);
  const pre = page.locator("#preorder");
  await glide(page, (await topOf(page, "#preorder")) - (mob ? 0 : 140), 2200);
  await W(900);
  await typeInto(
    page,
    pre.locator("input[name=email]"),
    `leo.${Date.now().toString(36)}@halvane.test`,
  );
  await W(400);
  await pre.getByRole("button", { name: "Hold my pair" }).click();
  await page
    .getByText(/You're number/)
    .first()
    .waitFor();
  await W(3000);
  await glide(page, await maxY(page), 1600);
  await W(2200);
}

(async () => {
  // Headless screencast frames are in window pixels: force the window's scale so frames come at device size.
  const scale = size === "desktop" ? "1.3333333" : "2";
  const browser = await chromium.launch({
    args: [
      "--use-angle=gl-egl",
      "--ignore-gpu-blocklist",
      `--force-device-scale-factor=${scale}`,
    ],
  });
  const context = await browser.newContext({
    ...view,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  cdp.on("Page.screencastFrame", async ({ data, sessionId }) => {
    const file = `f/${String(frames.length).padStart(6, "0")}.jpg`;
    fs.writeFileSync(`${outDir}/${file}`, Buffer.from(data, "base64"));
    frames.push({ t: now(), file });
    await cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
  });
  // warm the cache (fonts, model) so the take starts on a loaded page, then load for real
  await page.goto(`${BASE}/${landing}`, { waitUntil: "networkidle" });
  await page.goto("about:blank");
  // The screencast only resumes ~1.5 s after a navigation, and the loom plays on mount:
  // hold the JS chunks (so hydration, and the entrance motion, wait) until frames flow.
  let release;
  const gate = new Promise((r) => (release = r));
  await page.route(/\/_next\/static\/chunks\/.*\.js(\?|$)/, async (route) => {
    await gate;
    await route.continue();
  });
  await cdp.send("Page.startScreencast", {
    format: "jpeg",
    quality: 92,
    everyNthFrame: 1,
    ...max,
  });
  const W = (ms) => page.waitForTimeout(ms);
  await page.goto(`${BASE}/${landing}`, { waitUntil: "commit" });
  const n0 = frames.length;
  await page
    .waitForFunction(() => document.readyState !== "loading")
    .catch(() => {});
  for (let i = 0; frames.length === n0 && i < 100; i++) await W(50);
  mark("start");
  await W(600);
  release();
  await page.waitForLoadState("load");
  // keep frames flowing while nothing moves
  await page.addStyleTag({
    content:
      "#__tick{position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;pointer-events:none;animation:tk 1s infinite}@keyframes tk{50%{transform:translateX(1px)}}",
  });
  await page.evaluate(() => {
    const d = document.createElement("div");
    d.id = "__tick";
    document.body.appendChild(d);
  });
  await (landing === "halvane" ? halvane : ledgerloom)(page, W);
  mark("end");
  await cdp.send("Page.stopScreencast");
  fs.writeFileSync(`${outDir}/frames.json`, JSON.stringify({ frames, marks }));
  console.log(
    "frames",
    frames.length,
    "secs",
    (marks.at(-1).t - marks[0].t).toFixed(1),
  );
  await browser.close();
})();

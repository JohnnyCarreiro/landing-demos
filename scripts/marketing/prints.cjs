// Section-by-section prints of both landings in desktop / tablet / mobile.
// Usage: node prints.cjs [ledgerloom|halvane|all] [desktop,tablet,mobile]
const fs = require("node:fs");
const path = require("node:path");
const { open, shot, topOf, OUT: ROOT } = require("./lib.cjs");
const OUT = path.join(ROOT, "prints");
fs.mkdirSync(OUT, { recursive: true });
const which = process.argv[2] || "all";
const sizes = (process.argv[3] || "desktop,tablet,mobile").split(",");
const stamp = Date.now().toString(36);

// Put a section's top at the top of the viewport (instant), then wait for scroll-driven UI to settle.
async function to(page, y, wait = 900) {
  await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, Math.round(y)));
  await page.waitForTimeout(wait);
}
const heading = (page, text) =>
  page.getByRole("heading", { name: text }).first();
async function sectionTop(page, text) {
  return heading(page, text).evaluate(
    (el) =>
      el.closest("section,footer").getBoundingClientRect().top + window.scrollY,
  );
}

async function ledgerloom(size, browser) {
  const { context, page } = await open("/ledgerloom", size, { browser });
  const f = (n) => `${OUT}/ledgerloom-${size}-${n}.png`;
  await page.waitForTimeout(3500); // the loom weaves once on load
  await shot(page, f("01-hero"));
  await to(page, await sectionTop(page, "How matching works"));
  await shot(page, f("02-how-it-works"));
  await to(page, await sectionTop(page, "Every match shows its reasons."));
  await shot(page, f("03-why-matched"));
  await to(page, await topOf(page, "section.bg-\\[var\\(--ll-ink\\)\\]"));
  await shot(page, f("04-capabilities"));
  await to(page, await topOf(page, "#pricing"));
  await shot(page, f("05-pricing"));
  await to(page, await topOf(page, "#faq"));
  await page.locator("#faq").getByText("Is my bank data safe?").click();
  await shot(page, f("06-faq"), { wait: 900 });
  const join = page.locator("#join");
  await to(
    page,
    (await topOf(page, "#join")) - (size === "desktop" ? 180 : 40),
  );
  await join
    .locator("input[name=email]")
    .fill(`maya.${size}.${stamp}@pineandoak.test`);
  await join.getByRole("button", { name: "Join the waitlist" }).click();
  await page
    .getByText(/You're number/)
    .first()
    .waitFor();
  await shot(page, f("07-waitlist-joined"), { wait: 700 });
  await context.close();
}

async function halvane(size, browser) {
  const { context, page } = await open("/halvane", size, { browser });
  const f = (n) => `${OUT}/halvane-${size}-${n}.png`;
  await page.waitForTimeout(4000); // model + env map
  await shot(page, f("01-opening"));
  const stage = page.locator('section[aria-label="Halvane One"]');
  const range = await stage.evaluate((el) => el.offsetHeight - innerHeight);
  // Timeline units: intro out 1, each moment in 1 + hold 1 + out 1, finishes in 1, hold 0.6 → 11.6.
  const at = (p) => range * p;
  for (const [i, n] of [
    [0, "02"],
    [1, "03"],
    [2, "04"],
  ]) {
    await to(page, at((2.5 + 3 * i) / 11.6), 2200);
    await shot(page, f(`${n}-story-${i + 1}`));
  }
  await to(page, at(0.995), 2400);
  for (const [n, name] of [
    ["05", "Basalt"],
    ["06", "Glacier"],
    ["07", "Copper"],
  ]) {
    await page.locator("label", { hasText: name }).click();
    await page.waitForTimeout(1600);
    await shot(page, f(`${n}-finish-${name.toLowerCase()}`));
  }
  await page.locator("label", { hasText: "Basalt" }).click();
  await to(page, await sectionTop(page, "The details"));
  await shot(page, f("08-specs"));
  const pre = page.locator("#preorder");
  await to(
    page,
    (await topOf(page, "#preorder")) - (size === "desktop" ? 120 : 0),
  );
  await pre
    .locator("input[name=email]")
    .fill(`leo.${size}.${stamp}@halvane.test`);
  await pre.getByRole("button", { name: "Hold my pair" }).click();
  await page
    .getByText(/You're number/)
    .first()
    .waitFor();
  await shot(page, f("09-preorder-held"), { wait: 700 });
  await page.waitForTimeout(5000); // let the toast leave before the footer shot
  await to(
    page,
    await page.evaluate(() => document.documentElement.scrollHeight),
  );
  await shot(page, f("10-footer-credits"));
  await context.close();
}

(async () => {
  const { chromium } = require("./pw.cjs");
  const browser = await chromium.launch({
    args: ["--use-angle=gl-egl", "--ignore-gpu-blocklist"],
  });
  for (const size of sizes) {
    if (which === "all" || which === "ledgerloom")
      await ledgerloom(size, browser);
    if (which === "all" || which === "halvane") await halvane(size, browser);
  }
  await browser.close();
})();

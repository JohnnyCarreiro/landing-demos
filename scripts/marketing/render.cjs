// Renders arte.html scenes to 1280x769 JPEGs for the Fiverr galleries. Usage: node render.cjs [scene...]
const fs = require("node:fs");
const { chromium } = require("./pw.cjs");
const { OUT: ROOT } = require("./lib.cjs");
const path = require("node:path");
const OUT = {
  "ll-cover": "gig-landing-1-cover-en.jpg",
  "ll-sections": "gig-landing-2-sections-en.jpg",
  "ll-devices": "gig-landing-3-devices-en.jpg",
  "hv-cover": "gig-3d-1-cover-en.jpg",
  "hv-story": "gig-3d-2-scroll-story-en.jpg",
  "hv-finishes": "gig-3d-3-finish-picker-en.jpg",
};
(async () => {
  const b = await chromium.launch({ args: ["--allow-file-access-from-files"] });
  for (const s of process.argv.slice(2).length
    ? process.argv.slice(2)
    : Object.keys(OUT)) {
    const pg = await b.newPage({ viewport: { width: 1280, height: 769 } });
    const prints = `file://${path.join(ROOT, "prints")}/`;
    await pg.goto(
      `file://${path.resolve(__dirname, "arte.html")}?s=${s}&p=${encodeURIComponent(prints)}`,
    );
    await pg.evaluate(() => window.ready);
    await pg.waitForTimeout(400);
    fs.mkdirSync(path.join(ROOT, "fiverr"), { recursive: true });
    const out = path.join(ROOT, "fiverr", OUT[s]);
    await pg.screenshot({ path: out, type: "jpeg", quality: 92 });
    console.log(out);
    await pg.close();
  }
  await b.close();
})();

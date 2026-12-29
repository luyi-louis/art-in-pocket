// Draws the small pictures of the gallery: src/thumbs/<id>.webp, 320 × 320. Usage: node tools/thumbs.cjs [id …]   Without an id, those that are missing.
// SPDX-License-Identifier: Apache-2.0
"use strict";
const fs = require("node:fs"), path = require("node:path"), { open } = require("../tests/browser.cjs"), to = path.resolve(__dirname, "../src/thumbs");
(async () => {
  const b = await open({ page: path.resolve(__dirname, "bench.html") }), all = await b.run("FIGURES.map(f => f.id)"), asked = process.argv.slice(2); let faults = 0;
  for (const n of fs.readdirSync(to)) if (!all.includes(n.replace(/\.webp$/, ""))) console.log("no figure for " + n);
  for (const id of asked.length ? asked : all.filter(i => !fs.existsSync(path.join(to, i + ".webp")))) {
    const url = await b.run(`(async () => { const f = BY_ID.get(${JSON.stringify(id)}), big = Object.assign(document.createElement("canvas"), { width: 640, height: 640 }), small = Object.assign(document.createElement("canvas"), { width: 320, height: 320 }); await paint(f, settingsOf(f), big, { fine: 2, slice: 400 }).ended; const g = small.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(big, 0, 0, 320, 320); return small.toDataURL("image/webp", .86); })()`).catch(e => { faults++; console.log(id + ": " + e.message); });
    if (url) { fs.writeFileSync(path.join(to, id + ".webp"), Buffer.from(url.split(",")[1], "base64")); console.log(id); }
  }
  b.close(); process.exit(faults ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

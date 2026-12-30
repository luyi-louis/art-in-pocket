// Draws figures to PNG files, as the application does, to look at them or to make a poster.
// Usage: node tools/draw.cjs <folder> [--size 900x900] [--fine 2] [--set "power=3&palette=ember&zoom=2&x=0&y=0&colours=across&two=6a1fb0-ffc08a&seed=4"] [--lucky <n>] [--brisk] [id …]
//        --brisk: a quick look, simulations eight times shorter on a quarter of the cells. --lucky n: n pictures of each figure with settings drawn at random. Without an id, every figure.
// SPDX-License-Identifier: Apache-2.0
"use strict";
const fs = require("node:fs"), path = require("node:path"), { open } = require("../tests/browser.cjs");
const args = process.argv.slice(2), take = (n, or) => { const i = args.indexOf("--" + n); return i < 0 ? or : args.splice(i, 2)[1]; };
const [w, h] = take("size", "900x900").split("x").map(Number), fine = Number(take("fine", 2)), given = take("set", ""), lucky = Number(take("lucky", 0)), brisk = args.includes("--brisk") && Boolean(args.splice(args.indexOf("--brisk"), 1)), [folder, ...ids] = args;
if (!folder) { console.error("Which folder?"); process.exit(2); }
(async () => {
  fs.mkdirSync(folder, { recursive: true }); const b = await open({ page: path.resolve(__dirname, "bench.html") }); let faults = 0;
  const unknown = await b.run(`${JSON.stringify(ids)}.filter(i => !BY_ID.has(i))`); if (unknown.length) { console.error("unknown: " + unknown); process.exit(2); }
  for (const id of ids.length ? ids : await b.run("FIGURES.map(f => f.id)")) for (let k = 0; k < Math.max(1, lucky); k++) {
    const before = b.problems.length, began = Date.now(), r = await b.run(`bench(${JSON.stringify(id)}, ${w}, ${h}, ${fine}, ${JSON.stringify(given)}, ${lucky ? k + 1 : 0}, ${brisk})`).catch(e => ({ error: e.message }));
    const name = lucky ? `${id}-${k + 1}` : id, bad = b.problems.slice(before).filter(p => !/GPU stall due to ReadPixels/.test(p));
    if (r.url) fs.writeFileSync(path.join(folder, name + ".png"), Buffer.from(r.url.split(",")[1], "base64")); if (r.error || bad.length) faults++;
    console.log(`${r.error || bad.length ? "FAULT" : "ok   "} ${name}: ${((Date.now() - began) / 1000).toFixed(1)} s${r.set ? "  " + r.set : ""}${r.error ? "\n      " + r.error : ""}${bad.map(p => "\n      " + p.slice(0, 600)).join("")}`);
  }
  b.close(); process.exit(faults ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

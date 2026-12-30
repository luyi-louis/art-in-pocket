// Every figure, drawn small: what it says of itself, its first picture, each parameter at both ends, three draws at random, two colours,
// the same seed twice, the same drawing at two sizes. A picture must hold something: neither a single colour nor a fault.
// Usage: node tests/check-figures.cjs [--part 1/2] [id …]
// SPDX-License-Identifier: Apache-2.0
"use strict";
const fs = require("node:fs"), path = require("node:path"), { open } = require("./browser.cjs"), args = process.argv.slice(2), at = args.indexOf("--part"), [part, parts] = (at < 0 ? "1/1" : args.splice(at, 2)[1]).split("/").map(Number);
const inside = `
const LOOK = 160;
async function look(f, s, side = LOOK) { const c = Object.assign(document.createElement("canvas"), { width: side, height: side }), t = performance.now(); await paint(f, s, c, { fine: 1, brisk: true, fast: true, slice: 400 }).ended; const small = Object.assign(document.createElement("canvas"), { width: 40, height: 40 }), g = small.getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high"; g.drawImage(c, 0, 0, 40, 40);
  const d = g.getImageData(0, 0, 40, 40).data, l = []; for (let i = 0; i < d.length; i += 4) l.push(.2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]); const mean = l.reduce((a, b) => a + b) / l.length; return { l, spread: Math.sqrt(l.reduce((a, b) => a + (b - mean) ** 2, 0) / l.length), ms: performance.now() - t }; }
const apart = (a, b) => Math.sqrt(a.l.reduce((n, v, i) => n + (v - b.l[i]) ** 2, 0) / a.l.length);
async function inspect(id) { const f = BY_ID.get(id), bad = [], say = t => bad.push(t), first = settingsOf(f), what = s => JSON.stringify(s.p) + " seed " + s.seed;
  for (const k of ["id", "name", "family", "kind", "text", "tex", "source"]) if (!f[k]) say("no " + k); if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) say("name of file refused"); if (!(f.kind in PAINTERS)) { say("unknown kind"); return bad; } if ((f.palette ?? "ember") in PALETTES === false) say("unknown palette"); if (f.play && !f.params?.[f.play]) say("nothing to play"); if (Object.keys(f.params ?? {}).length > 6) say("more than six parameters"); if (!Object.keys(f.params ?? {}).length) say("no parameter"); if ((f.text ?? "").length > 220) say("text too long");
  const more = f.more ?? [], links = f.links ?? [], signs = more.join(" ").length; if (!Array.isArray(more) || signs < 300 || signs > 800) say("note of " + signs + " signs, 300 to 800 expected"); if (links.length < 1 || links.length > 3 || !links.every(l => l[0] && /^https?:\\/\\/[^\\s"<>]+$/.test(l[1]) && [true, false, undefined].includes(l[2]))) say("one to three links expected");
  for (const [k, [v, a, b, step, label, names]] of Object.entries(f.params ?? {})) if ((names && names.length !== (b - a) / step + 1) || !(a < b && v >= a && v <= b && step > 0 && label) || Math.abs(first.p[k] - v) > 1e-9) say("parameter " + k + " badly declared");
  for (const k of Object.keys(f.params ?? {})) if (f.glsl && ["size", "offset", "centre", "pixel", "samples", "seed", "zoom", "ramp", "reach", "way", "angle", ...(f.kind === "simulation" ? ["cells"] : [])].includes(k)) say("parameter name taken by the engine: " + k);
  if (f.cells && Math.log2(f.cells) % 1) say("cells must be a power of two");
  const see = async (s, name, least = 3) => { try { const r = await look(f, s); if (r.spread < least) say(name + ": nearly a single colour (" + r.spread.toFixed(1) + "): " + what(s)); return r; } catch (e) { say(name + ": " + String(e.message).slice(0, 400) + " " + what(s)); return null; } };
  const one = await see(first, "first picture", 6); if (!one) return bad; const again = await see(first, "again"); if (again && apart(one, again) > .5) say("the same settings give two pictures");
  for (const [k, [, a, b]] of Object.entries(f.params ?? {})) for (const v of [a, b]) await see(settingsOf(f, { p: { ...first.p, [k]: v } }), k + " = " + v, 1.5);
  const draws = randomFrom(7); for (let i = 0; i < 3; i++) await see(chance(f, draws), "chance " + (i + 1), 2);
  await see(settingsOf(f, { way: "spectrum", two: "6a1fb0-ffc08a" }), "two colours", 5);
  for (const way of ["across", "centre"]) await see(settingsOf(f, { way, two: "6a1fb0-ffc08a" }), "two colours, " + way, 4);
  try { const large = await look(f, first, 2 * LOOK); if (apart(one, large) > 26) say("another drawing at another size: " + apart(one, large).toFixed(1)); } catch (e) { say("twice as large: " + e.message); }
  return bad; }`;
(async () => {
  const b = await open({ page: path.resolve(__dirname, "../tools/bench.html") }), root = path.resolve(__dirname, "../src"); await b.run(inside + "; 0"); const all = await b.run("FIGURES.map(f => f.id)"); let faults = 0, seen = 0;
  const equations = fs.readFileSync(path.join(root, "equations.js"), "utf8");
  for (const id of (args.length ? args : all).filter((_, i) => i % parts === part - 1)) {
    const from = b.problems.length, bad = all.includes(id) ? await b.run(`inspect(${JSON.stringify(id)})`).catch(e => [e.message]) : ["unknown figure"]; seen++;
    if (!fs.existsSync(path.join(root, "thumbs", id + ".webp"))) bad.push("no small picture: node tools/thumbs.cjs"); if (!equations.includes(JSON.stringify(id) + ": ")) bad.push("equation not set: node tools/typeset.cjs");
    bad.push(...b.problems.slice(from).filter(p => !/GPU stall|performance/i.test(p)).map(p => p.slice(0, 300))); faults += bad.length; for (const t of bad) console.log(`${id}: ${t}`);
  }
  const used = new Set(all.map(i => i + ".webp")); for (const n of fs.readdirSync(path.join(root, "thumbs"))) if (!used.has(n)) { faults++; console.log("small picture without a figure: " + n); }
  console.log(`${seen} figures, ${faults} faults`); b.close(); process.exit(faults ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

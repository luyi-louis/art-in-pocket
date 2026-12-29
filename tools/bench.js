// SPDX-License-Identifier: Apache-2.0
"use strict";
async function bench(id, w, h, fine, given, lucky, brisk) {
  const f = BY_ID.get(id), q = new URLSearchParams(given), p = {}; for (const k of Object.keys(f.params ?? {})) if (q.has(k)) p[k] = q.get(k);
  let s = lucky ? chance(f, randomFrom(lucky * 7919)) : settingsOf(f, { p, palette: q.get("palette") ?? undefined, way: q.get("colours") ?? undefined, angle: q.get("angle") ?? undefined, light: q.has("light") ? q.get("light") === "1" : undefined, seed: q.get("seed") ?? undefined, view: { x: q.get("x") ?? undefined, y: q.get("y") ?? undefined, zoom: q.get("zoom") ?? undefined } });
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
  try { await paint(f, s, canvas, { fine, brisk, fast: brisk, slice: 400 }).ended; } catch (e) { return { error: e.stack ?? String(e) }; }
  return { url: canvas.toDataURL("image/png"), set: JSON.stringify(s.p) + " " + s.palette + (s.light ? " light" : "") };
}

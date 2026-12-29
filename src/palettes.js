// SPDX-License-Identifier: Apache-2.0
// Colour ramps, drawn up for this application, from black to a light colour. Lightness rises steadily, so that a
// picture reads the same without its hues. Interpolated in OKLab (Björn Ottosson, 2020).
"use strict";
const PALETTES = {
  ember: ["Ember", "#000000", "#3b0f4d", "#8c1c4f", "#d8472b", "#f79a2e", "#fdf0b8"],
  glacier: ["Glacier", "#000000", "#0b2f52", "#1a6a8f", "#4fb0c0", "#a9dedb", "#f4fcf8"],
  copper: ["Copper", "#000000", "#3a1610", "#7d3420", "#bd6a3a", "#e6ad74", "#fdeeda"],
  moss: ["Moss", "#000000", "#12351f", "#336236", "#76934a", "#c3c273", "#fbf5d3"],
  lagoon: ["Lagoon", "#000000", "#2b2470", "#2a639a", "#2fa39c", "#8ad68b", "#f5fbc4"],
  orchid: ["Orchid", "#000000", "#36195c", "#7a2f86", "#c45a93", "#efa1a8", "#fdeadd"],
  dusk: ["Dusk", "#000000", "#1c2f63", "#5c4a86", "#b0647f", "#ee9a66", "#fce9ad"],
  gold: ["Gold", "#000000", "#33270f", "#6d521a", "#ab8429", "#dfbc5a", "#fdf6d5"],
  storm: ["Storm", "#000000", "#1d2a3a", "#475a70", "#8193a5", "#bccad4", "#fbfdfd"],
  spectrum: ["Spectrum", "#000000", "#3c1a8f", "#2f4fe0", "#0f93c9", "#1fbf78", "#a5d62b", "#ffd72e"],
  ink: ["Ink", "#000000", "#2a2a2a", "#5a5a5a", "#8e8e8e", "#c6c6c6", "#ffffff"],
};
const RAMPS = new Map();
const toLinear = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, toCoded = v => v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055;
function lab(hex) {
  const [r, g, b] = [1, 3, 5].map(i => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
}
function rgb([L, a, b]) {
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(v => Math.round(255 * toCoded(Math.min(1, Math.max(0, v)))));
}
/** 256 colours, three bytes each, from the ground to the brightest line; from light to dark on a light ground. */
function ramp(name, light) {
  const key = name + (light ? "|light" : ""); if (RAMPS.has(key)) return RAMPS.get(key);
  const stops = (PALETTES[name] ?? PALETTES.ember).slice(1).map(lab), out = new Uint8Array(768);
  if (light && name === "spectrum") stops.push(lab("#fffdf2")); // a pale sheet, not a yellow one
  for (let i = 0; i < 256; i++) { const x = (light ? 255 - i : i) / 255 * (stops.length - 1), k = Math.min(stops.length - 2, Math.floor(x)); out.set(rgb(stops[k].map((v, c) => v + (stops[k + 1][c] - v) * (x - k))), 3 * i); }
  RAMPS.set(key, out); return out;
}
/** The spectrum spread over a picture, violet to orange: all of it light, since the figure gives the shade; darker on a light ground. */
function spread(light) {
  const key = light ? "|spread light" : "|spread"; if (RAMPS.has(key)) return RAMPS.get(key); const out = new Uint8Array(768);
  for (let i = 0; i < 256; i++) { const t = i / 255, a = (300 - 245 * t) * Math.PI / 180, c = light ? .14 : .165; out.set(rgb([light ? .48 + .14 * t : .62 + .2 * t, c * Math.cos(a), c * Math.sin(a)]), 3 * i); }
  RAMPS.set(key, out); return out;
}
const css = (r, t, alpha = 1) => { const i = 3 * Math.round(255 * Math.min(1, Math.max(0, t))); return `rgb(${r[i]} ${r[i + 1]} ${r[i + 2]} / ${alpha})`; };

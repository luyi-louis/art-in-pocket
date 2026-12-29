// SPDX-License-Identifier: Apache-2.0
"use strict";
{
/** One long stroke whose colour changes on the way: drawn by pieces that overlap, so that no joint shows. */
function* stroke(c, points, width, colour, pieces = 240) {
  const n = points.length / 2, step = Math.max(1, Math.floor(n / pieces)); c.g.lineWidth = width;
  for (let i = 0; i < n - 1; i += step) { c.path(points.slice(2 * i, 2 * Math.min(n, i + step + 2))); c.g.strokeStyle = colour(i / n); c.g.stroke(); if (c.late()) { c.progress(i / n); yield; } }
}
figure({
  id: "maurer-rose", name: "Maurer rose", family: "Curves", kind: "plane", palette: "ember", play: "step", view: { x: 0, y: 0, width: 2.16, height: 2.16 },
  text: "Walk on a rose in equal steps of a few degrees and join the stops. The straight lines weave a second flower.",
  tex: "r=\\sin n\\theta,\\qquad\\theta_k=k\\,d,\\quad k=0,\\dots,360", source: "Peter Maurer, 1987",
  params: { petals: [6, 2, 12, 1, "n"], step: [71, 1, 179, 1, "Step d, in degrees"], rose: [1, 0, 1, 1, "The rose itself", ["Hidden", "Shown"]], width: [1, .3, 4, .1, "Line width"] },
  lucky: r => ({ petals: 2 + Math.floor(11 * r()), step: [29, 47, 71, 97, 31, 19, 113, 139, 67, 83, 151, 41][Math.floor(12 * r())], width: .6 + r() }),
  *draw(c) {
    const { petals, step, rose, width } = c.p, g = c.g, at = t => { const r = Math.sin(petals * t); return [r * Math.cos(t), r * Math.sin(t)]; };
    for (let k = 0; k < 360; k++) { const a = at(k * step * Math.PI / 180), b = at((k + 1) * step * Math.PI / 180), d = Math.hypot(a[0] - b[0], a[1] - b[1]); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineWidth = 1.4 * width * c.hair; g.strokeStyle = c.ink(.42 + .5 * Math.min(1, Math.hypot(a[0] + b[0], a[1] + b[1]) / 2), .8); g.stroke(); if (c.late()) { c.progress(k / 360); yield; } }
    if (rose || petals * step % 180 === 0) { c.path(Array.from({ length: 1441 }, (_, i) => at(TAU * i / 1440)).flat()); g.lineWidth = 4 * width * c.hair; g.strokeStyle = c.ink(1); g.stroke(); }
  },
});
figure({
  id: "harmonograph", name: "Harmonograph", family: "Curves", kind: "plane", palette: "gold", view: { x: 0, y: 0, width: 4.3, height: 4.3 },
  text: "Two pendulums hold the pen, a third the sheet. Friction shrinks the drawing; ratios close to whole numbers make the figures of music.",
  tex: "\\begin{aligned}x&=\\sin(f_1t+\\varphi)\\,\\mathrm e^{-dt}+\\sin(f_3t)\\,\\mathrm e^{-dt}\\\\y&=\\cos(f_2t)\\,\\mathrm e^{-dt}+\\cos(f_3t)\\,\\mathrm e^{-dt}\\end{aligned}", source: "Double pendulum: James Dean and Nathaniel Bowditch, 1815; Hugh Blackburn, 1844",
  params: { f1: [2, 1, 6, .005, "Pendulum 1"], f2: [3, 1, 6, .005, "Pendulum 2"], f3: [3.005, 0, 6, .005, "Sheet"], phase: [1.5, 0, 3.14, .01, "Phase"], friction: [.006, .001, .03, .001, "Friction"], width: [1, .3, 3, .1, "Line width"] },
  lucky: r => { const near = () => (1 + Math.floor(5 * r())) + .02 * (r() - .5); return { f1: near(), f2: near(), f3: near(), phase: Math.PI * r(), friction: .003 + .012 * r() }; },
  *draw(c) {
    const { f1, f2, f3, phase, friction, width } = c.p, end = Math.min(700, 4 / friction), n = c.fast ? 5000 : 24000, q = new Float32Array(2 * n);
    for (let i = 0; i < n; i++) { const t = end * i / n, e = Math.exp(-friction * t); q[2 * i] = e * (Math.sin(f1 * t + phase) + Math.sin(f3 * t)); q[2 * i + 1] = e * (Math.cos(f2 * t) + Math.cos(f3 * t)); }
    yield* stroke(c, q, 1.6 * width * c.hair, t => c.ink(.45 + .55 * t, .9), c.fast ? 60 : 400);
  },
});
figure({
  id: "lissajous-curves", name: "Lissajous curves", family: "Curves", kind: "plane", palette: "lagoon", play: "phase", view: { x: 0, y: 0, width: 2.2, height: 2.2 },
  text: "One vibration across, another upwards. The number of loops on each side tells the ratio of the two notes.",
  tex: "x=\\sin(at+\\varphi),\\qquad y=\\sin bt", source: "Nathaniel Bowditch, 1815; Jules Lissajous, 1857",
  params: { a: [5, 1, 13, 1, "a"], b: [4, 1, 13, 1, "b"], phase: [.4, 0, 3.14, .02, "Phase φ"], strands: [26, 1, 60, 1, "Strands"], spread: [.5, 0, 1.5, .02, "Spread"], width: [1, .3, 4, .1, "Line width"] },
  *draw(c) {
    const { a, b, phase, strands, spread, width } = c.p, n = c.fast ? 40 * Math.max(a, b) + 80 : 1600; for (let k = 0; k < strands; k++) { const u = strands > 1 ? k / (strands - 1) : 1, f = phase + spread * (u - .5); c.path(Array.from({ length: n }, (_, i) => { const t = TAU * i / n; return [Math.sin(a * t + f), Math.sin(b * t)]; }).flat(), true); c.g.lineWidth = (strands > 1 ? 1.1 + 2.4 * u ** 6 : 4) * width * c.hair; c.g.strokeStyle = c.ink(.25 + .75 * u, .35 + .65 * u); c.g.stroke(); if (c.late()) { c.progress(u); yield; } }
  },
});
figure({
  id: "times-table", name: "Times tables on a circle", family: "Curves", kind: "plane", palette: "orchid", play: "times", view: { x: 0, y: 0, width: 2.12, height: 2.12 },
  text: "Number the points of a circle and join each one to its double. The two times table draws a heart; the next ones, flowers.",
  tex: "k\\longmapsto m\\,k\\pmod N", source: "Luigi Cremona, in the nineteenth century: the cardioid as an envelope",
  params: { times: [2, 2, 60, .05, "Table m"], points: [360, 40, 720, 10, "Points N"], width: [1, .3, 3, .1, "Line width"] },
  lucky: r => ({ times: 2 + Math.floor(58 * r()), points: 200 + 520 * r() }),
  *draw(c) {
    const { times, points, width } = c.p, g = c.g, at = k => { const a = TAU * k / points + Math.PI; return [Math.cos(a), Math.sin(a)]; }; g.lineWidth = .9 * width * c.hair;
    for (let k = 0; k < points; k++) { const a = at(k), b = at(k * times); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.strokeStyle = c.ink(.48 + .5 * (1 - Math.hypot(a[0] - b[0], a[1] - b[1]) / 2), .85); g.stroke(); if (c.late()) { c.progress(k / points); yield; } }
    g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.lineWidth = 2.4 * c.hair; g.strokeStyle = c.ink(.95); g.stroke();
  },
});
figure({
  id: "rolling-circles", name: "Rolling circles", family: "Curves", kind: "plane", palette: "glacier",
  text: "A pen in a hole of a small wheel that rolls inside a large one. The toy of every childhood, and the epicycles of Ptolemy.",
  tex: "\\begin{aligned}x&=(R-r)\\cos t+d\\cos\\tfrac{R-r}r t\\\\y&=(R-r)\\sin t-d\\sin\\tfrac{R-r}r t\\end{aligned}", source: "Wheel outside: Albrecht Dürer, 1525; inside: La Hire, Leibniz and Newton; toy by Denys Fisher, 1965",
  params: { teeth: [96, 40, 144, 1, "Large wheel R"], wheel: [35, 7, 90, 1, "Small wheel r"], pen: [.8, .1, 1.6, .02, "Place of the pen"], strands: [9, 1, 24, 1, "Strands"], width: [1, .3, 3, .1, "Line width"] },
  *draw(c) {
    const { teeth: R, pen, strands, width } = c.p, r = Math.min(c.p.wheel, R - 4), gcd = (a, b) => b ? gcd(b, a % b) : a, turns = r / gcd(R, r), side = 1.05 * (R - r + r * pen); c.fit(-side, side, -side, side); const n = Math.min(24000, (c.fast ? 70 : 260) * turns * Math.max(1, Math.ceil((R - r) / r / 3)));
    for (let k = 0; k < strands; k++) { const u = strands > 1 ? k / (strands - 1) : 1, d = r * pen * (.35 + .65 * u), q = new Float32Array(2 * n); for (let i = 0; i < n; i++) { const t = TAU * turns * i / n; q[2 * i] = (R - r) * Math.cos(t) + d * Math.cos((R - r) / r * t); q[2 * i + 1] = (R - r) * Math.sin(t) - d * Math.sin((R - r) / r * t); } c.path(q, true); c.g.lineWidth = 1.3 * width * c.hair; c.g.strokeStyle = c.ink(.3 + .7 * u, .85); c.g.stroke(); if (c.late()) { c.progress(u); yield; } }
  },
});
figure({
  id: "phyllotaxis", name: "Seeds of a sunflower", family: "Curves", kind: "plane", palette: "gold", view: { x: 0, y: 0, width: 2.14, height: 2.14 },
  text: "Each seed is born a fixed angle after the one before. At the golden angle they fill the disc; a tenth of a degree away, gaps open.",
  tex: "r_n=\\sqrt{n/N},\\qquad\\theta_n=n\\,\\alpha,\\qquad\\alpha=360^\\circ/\\varphi^2\\simeq137{.}508^\\circ", source: "Helmut Vogel, 1979",
  params: { angle: [137.51, 135, 140, .01, "Angle α, in degrees"], seeds: [900, 100, 3000, 50, "Seeds N"], size: [1, .4, 1.6, .05, "Size of the seeds"], growth: [.5, 0, 1, .05, "Growth towards the edge"] },
  lucky: r => ({ angle: r() < .5 ? 137.51 : 136.4 + 2.4 * r(), seeds: 300 + 1500 * r(), growth: r() }),
  *draw(c) {
    const { seeds, growth } = c.p, angle = c.p.angle === 137.51 ? 360 / ((1 + Math.sqrt(5)) / 2) ** 2 : c.p.angle; for (let n = 1; n <= seeds; n++) { const u = n / seeds, r = Math.sqrt(u), t = angle * n * Math.PI / 180, s = c.p.size * .92 / Math.sqrt(seeds) * (1 - growth + growth * (.35 + .75 * r)); c.g.beginPath(); c.g.arc(r * Math.cos(t), r * Math.sin(t), s, 0, TAU); c.g.fillStyle = c.ink(.28 + .5 * r + .2 * (n % 21) / 21); c.g.fill(); if (!(n & 63) && c.late()) { c.progress(u); yield; } }
  },
});
figure({
  id: "hilbert-curve", name: "Hilbert curve", family: "Curves", kind: "plane", palette: "dusk", view: { x: 0, y: 0, width: 1.04, height: 1.04 },
  text: "A line that goes through every cell of a square without ever crossing itself. At the limit it fills the square.",
  tex: "H:[0,1]\\longrightarrow[0,1]^2\\quad\\text{continuous, and onto}", source: "David Hilbert, 1891, after Giuseppe Peano, 1890",
  params: { order: [5, 1, 8, 1, "Order"], width: [.52, .1, .9, .02, "Line width"], bends: [1, 0, 1, .1, "Round bends"] },
  *draw(c) {
    const { order, width, bends } = c.p, n = 2 ** order, cell = 1 / n, at = d => { let x = 0, y = 0; for (let s = 1; s < n; s *= 2) { const a = 1 & d >> 1, b = 1 & (d ^ a); if (!b) { if (a) { x = s - 1 - x; y = s - 1 - y; } [x, y] = [y, x]; } x += s * a; y += s * b; d >>= 2; } return [(x + .5) * cell - .5, (y + .5) * cell - .5]; };
    const P = Array.from({ length: n * n }, (_, d) => at(d)), g = c.g, mid = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], k = bends / 2; g.lineWidth = width * cell; g.lineCap = bends ? "round" : "butt"; if (P.length === 1) return;
    for (let i = 0; i < P.length; i++) { const a = P[i - 1], p = P[i], b = P[i + 1]; g.beginPath(); if (a) { g.moveTo(...mid(p, a, .5)); g.lineTo(...mid(p, a, k)); } else g.moveTo(...p); if (a && b) g.quadraticCurveTo(...p, ...mid(p, b, k)); else g.lineTo(...p); if (b) g.lineTo(...mid(p, b, .5)); g.strokeStyle = c.ink(.24 + .76 * i / P.length); g.stroke(); if (!(i & 63) && c.late()) { c.progress(i / P.length); yield; } }
  },
});
figure({
  id: "peano-gosper", name: "Gosper's flowsnake", family: "Curves", kind: "plane", palette: "moss",
  text: "One line again, on a mesh of triangles. The island it fills tiles the plane with copies of itself.",
  tex: "\\begin{aligned}A&\\to A-B--B+A++AA+B-\\\\B&\\to +A-BB--B-A++A+B\\end{aligned}\\qquad\\pm60^\\circ", source: "Bill Gosper, about 1973; told by Martin Gardner, 1976",
  params: { order: [4, 1, 5, 1, "Order"], width: [.5, .1, .85, .02, "Line width"], stripes: [7, 1, 49, 6, "Turns of colour"] },
  *draw(c) {
    const { order, width, stripes } = c.p; let word = "A"; for (let i = 0; i < order; i++) word = word.replace(/[AB]/g, s => s === "A" ? "A-B--B+A++AA+B-" : "+A-BB--B-A++A+B"); let x = 0, y = 0, a = 0; const q = [0, 0]; for (const s of word) if (s === "+") a++; else if (s === "-") a--; else { x += Math.cos(a * Math.PI / 3); y += Math.sin(a * Math.PI / 3); q.push(x, y); }
    const X = q.filter((_, i) => !(i & 1)), Y = q.filter((_, i) => i & 1), low = v => v.reduce((m, t) => Math.min(m, t), Infinity), high = v => v.reduce((m, t) => Math.max(m, t), -Infinity); c.fit(low(X) - 1, high(X) + 1, low(Y) - 1, high(Y) + 1); yield* stroke(c, q, width, t => c.ink(.28 + .68 * Math.abs(2 * (stripes * t / 2 % 1) - 1)), Math.min(2400, q.length / 2));
  },
});
figure({
  id: "clothoid", name: "Euler spiral", family: "Curves", kind: "plane", palette: "storm",
  text: "Its curvature grows in step with the way travelled. Roads and railways enter their bends along it; light behind an edge follows it.",
  tex: "z(s)=\\int_0^s\\mathrm e^{\\,\\mathrm i\\pi t^{n}/n}\\,\\mathrm dt", source: "Leonhard Euler, 1744; Marie Alfred Cornu, 1874, for light",
  params: { power: [2, 2, 5, 1, "Power n"], length: [7, 2, 12, .1, "Length"], strands: [16, 1, 40, 1, "Strands"], width: [1, .3, 4, .1, "Line width"] },
  *draw(c) {
    const { power, length, strands, width } = c.p, n = c.fast ? 1200 : 6000, h = length / n, q = [0, 0]; let x = 0, y = 0; for (let i = 0; i < n; i++) { const a = Math.PI * ((i + .5) * h) ** power / power; x += h * Math.cos(a); y += h * Math.sin(a); q.push(x, y); } const s = power % 2 ? 1 : -1, all = []; for (let i = n; i > 0; i--) all.push(-q[2 * i] * (power % 2 ? 1 : 1), s * q[2 * i + 1]); all.push(...q);
    let X = 0, Y0 = 0, Y1 = 0; for (let i = 0; i < all.length; i += 2) { X = Math.max(X, Math.abs(all[i])); Y0 = Math.min(Y0, all[i + 1]); Y1 = Math.max(Y1, all[i + 1]); } c.fit(-1.12 * X, 1.12 * X, Y0 - .12 * X, Y1 + .12 * X);
    for (let k = 0; k < strands; k++) { const u = strands > 1 ? k / (strands - 1) : 1, m = .82 + .18 * u; c.g.save(); c.g.rotate((1 - u) * .5); c.g.scale(m, m); yield* stroke(c, all, (.9 + 2.6 * u ** 8) * width * c.hair / m, t => c.ink(.25 + .75 * u * (.6 + .8 * Math.min(t, 1 - t)), .3 + .7 * u), c.fast ? 10 : 40); c.g.restore(); }
  },
});
}

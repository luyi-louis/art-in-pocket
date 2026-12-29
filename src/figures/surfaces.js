// SPDX-License-Identifier: Apache-2.0
"use strict";
figure({
  id: "mobius-band", name: "Möbius band", family: "Surfaces", kind: "space", palette: "copper", turn: [.5, .55],
  text: "One side, one edge. An ant walking along the middle comes back on the other face.",
  tex: "\\left(\\begin{matrix}(1+v\\cos\\frac{nu}2)\\cos u\\\\(1+v\\cos\\frac{nu}2)\\sin u\\\\v\\sin\\frac{nu}2\\end{matrix}\\right)", source: "August Möbius and Johann Listing, 1858",
  params: { twists: [1, 0, 9, 1, "Half twists n"], width: [.42, .1, .8, .02, "Width"] },
  build(b) {
    const { twists: n, width } = b.p, at = (u, v) => { const r = 1 + v * Math.cos(n * u / 2); return [r * Math.cos(u), v * Math.sin(n * u / 2), r * Math.sin(u)]; };
    b.surface(at, [0, TAU, 360], [-width, width, 24], { tint: (u, v) => .56 + .28 * Math.cos(u) + .1 * Math.abs(v) / width });
    for (const side of n % 2 ? [1] : [1, -1]) b.tube(Array.from({ length: n % 2 ? 720 : 360 }, (_, i) => at(TAU * i / 360, side * width)), .014, { closed: true, tint: () => .97 });
  },
});
figure({
  id: "gyroid", name: "Gyroid", family: "Surfaces", kind: "march", palette: "moss", turn: [.7, .5], reach: 1.75,
  text: "A surface without a straight line, that shares space into two equal mazes. Butterfly wings and soaps build it.",
  tex: "\\sin x\\cos y+\\sin y\\cos z+\\sin z\\cos x=t", source: "Alan Schoen, 1970",
  params: { cells: [2, 1, 4, .25, "Number of cells"], level: [0, -1.2, 1.2, .05, "Level t"], wall: [.18, .04, .6, .02, "Thickness"] },
  glsl: `float net(vec3 q) { return dot(sin(q), cos(q.yzx)) - level; }
  float de(vec3 p) { float k = PI * cells; vec3 b = abs(p) - 1.; float box = length(max(b, 0.)) + min(max(b.x, max(b.y, b.z)), 0.); return max(box, (abs(net(k * p)) - wall) / k / 1.9); }
  float tint(vec3 p, vec3 n) { vec3 q = PI * cells * p; return net(q) > 0. ? .82 - .1 * p.y : .42 + .12 * p.y; }`,
});
figure({
  id: "klein-bottle", name: "Klein bottle", family: "Surfaces", kind: "space", palette: "lagoon", turn: [.35, .3],
  text: "A closed surface with neither inside nor outside. In our space its neck must pass through its own wall.",
  tex: "\\begin{aligned}x&=6\\cos u\\,(1+\\sin u)+r\\cos u\\cos v\\\\y&=16\\sin u+r\\sin u\\cos v,\\qquad z=r\\sin v\\\\r&=4\\left(1-\\tfrac12\\cos u\\right)\\end{aligned}\\quad u\\le\\pi", source: "Felix Klein, 1882. Beyond u = π, x = 6 cos u (1 + sin u) − r cos v and y = 16 sin u",
  params: { open: [.36, 0, .7, .02, "Opening"], turns: [.5, 0, 1, .02, "Where it is opened"], lines: [14, 0, 40, 1, "Stripes"] },
  build(b) {
    const { open, turns, lines } = b.p, at = (u, v) => { const r = 4 * (1 - Math.cos(u) / 2); return u <= Math.PI ? [6 * Math.cos(u) * (1 + Math.sin(u)) + r * Math.cos(u) * Math.cos(v), 16 * Math.sin(u) + r * Math.sin(u) * Math.cos(v), r * Math.sin(v)] : [6 * Math.cos(u) * (1 + Math.sin(u)) - r * Math.cos(v), 16 * Math.sin(u), r * Math.sin(v)]; };
    const from = TAU * turns + Math.PI * open, to = TAU * turns + TAU - Math.PI * open; b.surface(at, [0, TAU, 420], [from, to, 120], { tint: (u, v) => .62 + .3 * (lines ? Math.tanh(5 * Math.sin(lines * u)) : Math.sin(u)) });
    if (open) for (const v of [from, to]) b.tube(Array.from({ length: 400 }, (_, i) => at(TAU * i / 400, v)), .16, { closed: Math.abs(v - from) < 1e-9 ? false : false, tint: () => .98 });
  },
});
figure({
  id: "boys-surface", name: "Boy's surface", family: "Surfaces", kind: "space", palette: "orchid", turn: [.5, .75],
  text: "The projective plane, bent into our space without a fold or a point. Hilbert had asked his student to prove it impossible.",
  tex: "\\begin{aligned}g_1&=-\\tfrac32\\operatorname{Im}\\frac{w(1-w^4)}{D},\\quad g_2=-\\tfrac32\\operatorname{Re}\\frac{w(1+w^4)}{D}\\\\g_3&=\\operatorname{Im}\\frac{1+w^6}{D}-\\tfrac12,\\quad D=w^6+\\sqrt5\\,w^3-1\\\\(x,y,z)&=\\frac{(g_1,g_2,g_3)}{g_1^2+g_2^2+g_3^2},\\quad |w|\\le1\\end{aligned}", source: "Werner Boy, 1901; formula of Robert Bryant and Rob Kusner",
  params: { reach: [1, .3, 1, .02, "Part of the disc"], lines: [12, 0, 36, 3, "Stripes"] },
  build(b) {
    const { reach, lines } = b.p, mul = (a, c) => [a[0] * c[0] - a[1] * c[1], a[0] * c[1] + a[1] * c[0]], over = (a, c) => { const n = c[0] ** 2 + c[1] ** 2; return [(a[0] * c[0] + a[1] * c[1]) / n, (a[1] * c[0] - a[0] * c[1]) / n]; };
    const at = (r, t) => { const w = [r * Math.cos(t), r * Math.sin(t)], w2 = mul(w, w), w3 = mul(w2, w), w4 = mul(w2, w2), w6 = mul(w3, w3), D = [w6[0] + Math.sqrt(5) * w3[0] - 1, w6[1] + Math.sqrt(5) * w3[1]]; const g1 = -1.5 * over(mul(w, [1 - w4[0], -w4[1]]), D)[1], g2 = -1.5 * over(mul(w, [1 + w4[0], w4[1]]), D)[0], g3 = over([1 + w6[0], w6[1]], D)[1] - .5, n = g1 * g1 + g2 * g2 + g3 * g3; return [g1 / n, -g3 / n, g2 / n]; };
    b.surface(at, [1e-3, reach, 160], [0, TAU, 480], { tint: (r, t) => .3 + .6 * r + (lines ? .1 * Math.tanh(4 * Math.sin(lines * t)) : 0), rough: .3 }); if (reach < .99) b.tube(Array.from({ length: 480 }, (_, i) => at(reach, TAU * i / 480)), .02, { closed: true, tint: () => .98 });
  },
});
figure({
  id: "enneper-surface", name: "Enneper surface", family: "Surfaces", kind: "space", palette: "dusk", turn: [.6, .5],
  text: "A minimal surface: at every point it bends as much one way as the other, like a film of soap.",
  tex: "x+\\mathrm iy=\\bar z-\\frac{z^{2k+1}}{2k+1},\\qquad h=\\operatorname{Re}\\frac{2z^{k+1}}{k+1}", source: "Alfred Enneper, 1864",
  params: { folds: [2, 1, 6, 1, "Folds k"], reach: [1.18, .5, 1.6, .02, "Extent"], rings: [10, 0, 24, 1, "Rings"] },
  build(b) {
    const { folds: k, rings } = b.p, reach = b.p.reach ** (2.6 / (k + 1.6)), n = 2 * k + 1, at = (r, t) => [r * Math.cos(t) - r ** n * Math.cos(n * t) / n, 2 * r ** (k + 1) * Math.cos((k + 1) * t) / (k + 1), -r * Math.sin(t) - r ** n * Math.sin(n * t) / n];
    b.surface(at, [1e-3, reach, 120], [0, TAU, 480], { tint: (r, t) => .56 + .3 * Math.cos((k + 1) * t) * (r / reach) ** k + (rings ? .08 * Math.tanh(5 * Math.cos(TAU * rings * r / reach)) : 0) }); b.tube(Array.from({ length: 720 }, (_, i) => at(reach, TAU * i / 720)), .012 * reach, { closed: true, tint: () => .98 });
  },
});
figure({
  id: "calabi-yau", name: "Slice of a Calabi–Yau space", family: "Surfaces", kind: "space", palette: "orchid", turn: [.5, .35],
  text: "A surface that lives in four dimensions, projected into ours. String theory curls such spaces up at each point of the universe.",
  tex: "z_1^n+z_2^n=1,\\qquad(z_1,z_2)\\in\\mathbb C^2", source: "Eugenio Calabi, 1954; Shing-Tung Yau, 1977; picture after Andrew Hanson, 1994",
  params: { n: [5, 2, 8, 1, "Power n"], angle: [.79, 0, 1.57, .01, "Angle of the projection"], extent: [1, .3, 1.3, .05, "Extent"] },
  build(b) {
    const { n, angle, extent } = b.p, ca = Math.cos(angle), sa = Math.sin(angle), power = (re, im, e, turn) => { const r = Math.hypot(re, im) ** e, t = Math.atan2(im, re) * e + turn; return [r * Math.cos(t), r * Math.sin(t)]; };
    for (let k1 = 0; k1 < n; k1++) for (let k2 = 0; k2 < n; k2++) {
      const at = (x, y) => { const z1 = power(Math.cosh(x) * Math.cos(y), Math.sinh(x) * Math.sin(y), 2 / n, TAU * k1 / n), z2 = power(Math.cosh(x) * Math.sin(y), -Math.sinh(x) * Math.cos(y), 2 / n, TAU * k2 / n); return [z1[0], ca * z1[1] + sa * z2[1], z2[0]]; }, steps = n > 6 ? 22 : 30, part = (k1 + k2) % n / Math.max(1, n - 1);
      b.surface(at, [-extent, extent, 2 * steps], [0, Math.PI / 2, steps], { tint: () => .25 + .6 * part }); const line = (f, m) => b.tube(Array.from({ length: m }, (_, i) => f(i / (m - 1))), .008 * extent, { sides: 6, tint: () => 1 });
      line(t => at(-extent + 2 * extent * t, 0), 60); line(t => at(extent, Math.PI / 2 * t), 30); if (!k1) line(t => at(-extent + 2 * extent * t, Math.PI / 2), 60);
    }
  },
});
figure({
  id: "costa-surface", name: "Costa surface", family: "Surfaces", kind: "space", palette: "glacier", turn: [.55, .3],
  text: "A minimal surface with three ends and a hole, that never cuts itself. Two centuries passed without anyone suspecting it.",
  tex: "\\begin{aligned}x&=\\tfrac12\\operatorname{Re}\\left[\\pi w-\\zeta(w)+\\tfrac{\\pi^2}{4e_1}+\\tfrac{\\pi}{2e_1}\\left(\\zeta(w-\\tfrac12)-\\zeta(w-\\tfrac{\\mathrm i}2)\\right)\\right]\\\\z&=\\tfrac{\\sqrt{2\\pi}}4\\ln\\left|\\frac{\\wp(w)-e_1}{\\wp(w)+e_1}\\right|\\end{aligned}", source: "Celso Costa, 1982; embedded: David Hoffman and William Meeks, 1985; formula of Alfred Gray",
  params: { extent: [3, 1.4, 6, .1, "Extent"], bands: [6, 0, 20, 1, "Stripes"] },
  build(b) {
    const { extent, bands } = b.p, e1 = 6.87518581802037, Q = Array.from({ length: 6 }, (_, i) => { const n = i + 1, q = Math.exp(-TAU * n); return [n, q / (1 - q)]; });
    const zeta = (x, y) => { let more = 0; if (y > .5) { y -= 1; more = -Math.PI; } const s = Math.sin(TAU * x), c = Math.cos(TAU * x), d = Math.cosh(TAU * y) - c; let re = Math.PI * x + Math.PI * s / d, im = Math.PI * y - Math.PI * Math.sinh(TAU * y) / d; for (const [n, q] of Q) { re += 4 * Math.PI * q * Math.sin(TAU * n * x) * Math.cosh(TAU * n * y); im += 4 * Math.PI * q * Math.cos(TAU * n * x) * Math.sinh(TAU * n * y); } return [re, im + more]; };
    const wp = (x, y) => { if (y > .5) y -= 1; const a = Math.PI * x, c = Math.PI * y, sr = Math.sin(a) * Math.cosh(c), si = Math.cos(a) * Math.sinh(c), r2 = sr * sr - si * si, i2 = 2 * sr * si, m = r2 * r2 + i2 * i2; let re = -Math.PI + Math.PI ** 2 * r2 / m, im = -(Math.PI ** 2) * i2 / m; for (const [n, q] of Q) { re -= 8 * Math.PI ** 2 * n * q * Math.cos(TAU * n * x) * Math.cosh(TAU * n * y); im += 8 * Math.PI ** 2 * n * q * Math.sin(TAU * n * x) * Math.sinh(TAU * n * y); } return [re, im]; };
    const at = (u, v) => { const a = zeta(u, v), h = zeta(u - .5, v), g = zeta(u, v - .5), p = wp(u, v), k = Math.PI / (2 * e1); return [.5 * (Math.PI * u - a[0] + Math.PI * k / 2 + k * (h[0] - g[0])), Math.sqrt(TAU) / 4 * Math.log(Math.hypot(p[0] - e1, p[1]) / Math.hypot(p[0] + e1, p[1])), .5 * (Math.PI * v + a[1] + Math.PI * k / 2 + k * (h[1] - g[1]))]; };
    // the square of w holds the three ends: it is cut into small quadrilaterals, kept while they lie within the extent, the last ones cut on the circle
    const N = 300, points = [], tints = [], index = [], seen = new Map(), flat = q => Math.hypot(q[0], q[2]), add = q => { points.push(...q); const r = Math.min(1, flat(q) / extent); tints.push(.38 + .3 * r + (bands ? .15 * Math.sin(TAU * bands * r) : 0) + .06 * q[1]); return points.length / 3 - 1; };
    const warp = t => t - Math.sin(4 * Math.PI * t) / (4 * Math.PI) * .86, node = (i, j) => { i %= N; j %= N; const key = i * 1000 + j; if (!seen.has(key)) seen.set(key, at(warp((i + .5) / N), warp((j + .5) / N))); return seen.get(key); }, ids = new Map(), id = (i, j) => { i %= N; j %= N; const key = i * 1000 + j; if (!ids.has(key)) ids.set(key, add(node(i, j))); return ids.get(key); };
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (const tri of [[[i, j], [i + 1, j], [i + 1, j + 1]], [[i, j], [i + 1, j + 1], [i, j + 1]]]) {
      const q = tri.map(t => node(...t)), inside = q.map(p => flat(p) < extent && Math.abs(p[1]) < extent); if (!inside.some(Boolean)) continue; if (q.some((p, k) => Math.hypot(...p.map((v, c) => v - q[(k + 1) % 3][c])) > extent)) continue;
      if (inside.every(Boolean)) { index.push(...tri.map(t => id(...t))); continue; }
      const poly = []; for (let k = 0; k < 3; k++) { const a = q[k], z = q[(k + 1) % 3]; if (inside[k]) poly.push(a); if (inside[k] !== inside[(k + 1) % 3]) { let lo = 0, hi = 1; for (let s = 0; s < 14; s++) { const m = (lo + hi) / 2, p = a.map((v, c) => v + m * (z[c] - v)); (flat(p) < extent && Math.abs(p[1]) < extent) === inside[k] ? lo = m : hi = m; } poly.push(a.map((v, c) => v + lo * (z[c] - v))); } }
      const n = poly.map(add); for (let k = 2; k < n.length; k++) index.push(n[0], n[k - 1], n[k]);
    }
    b.mesh(points, index, tints);
  },
});
figure({
  id: "sea-shell", name: "Sea shell", family: "Surfaces", kind: "space", palette: "copper", turn: [2.6, .25],
  text: "The animal grows without changing shape: each turn is the one before, enlarged. Ammonite, snail or turritella, by three numbers.",
  tex: "\\left(\\begin{matrix}(1+a\\cos v)\\cos u\\\\h+a\\sin v\\\\(1+a\\cos v)\\sin u\\end{matrix}\\right)\\mathrm e^{bu}", source: "Henry Moseley, 1838; David Raup, 1966",
  params: { growth: [.17, .06, .35, .01, "Growth b"], tube: [.72, .3, 1.05, .01, "Width of the tube a"], height: [1.6, 0, 5, .1, "Height h"], turns: [6, 2, 10, .25, "Turns"], ribs: [16, 0, 40, 1, "Ribs in a turn"], relief: [.05, 0, .14, .01, "Relief"] },
  lucky: r => { const [growth, tube, height] = [[.17, .72, 1.6], [.12, .55, 0], [.09, .6, 4.4], [.22, .8, 1], [.3, .95, .6], [.14, .5, .4], [.1, .75, 3]][Math.floor(7 * r())]; return { growth: growth * (.9 + .2 * r()), tube: Math.min(1.05, tube * (.9 + .2 * r())), height }; },
  build(b) {
    const { growth, tube, height, turns, ribs, relief } = b.p, last = TAU * turns, at = (u, v) => { const e = Math.exp(growth * (u - last)), a = tube * (1 + relief * Math.sin(ribs * u) * (1 + .4 * Math.cos(v))); return [(1 + a * Math.cos(v)) * Math.cos(u) * e, -(height + a * Math.sin(v)) * e, (1 + a * Math.cos(v)) * Math.sin(u) * e]; };
    b.surface(at, [0, last, Math.round(90 * turns)], [0, TAU, 72], { tint: (u, v) => .6 + .16 * Math.sin(ribs * u) + .16 * Math.sin(3 * v + 2 * Math.sin(ribs * u / 4)), rough: .3, varnish: .7 }); b.tube(Array.from({ length: 120 }, (_, i) => at(last, TAU * i / 120)), .03, { closed: true, tint: () => .97 });
  },
});
figure({
  id: "straight-lines-hyperboloid", name: "Hyperboloid of straight lines", family: "Surfaces", kind: "space", palette: "gold", turn: [.4, .28],
  text: "Not one curved thread. Two rings joined by strings, then turned: the waist appears. Cooling towers have this shape.",
  tex: "\\frac{x^2+y^2}{a^2}-\\frac{z^2}{c^2}=1", source: "Christopher Wren, 1669",
  params: { twist: [2.1, 0, 3.1, .05, "Turn of the rings"], lines: [48, 8, 120, 2, "Lines"], height: [1.25, .5, 2, .05, "Height"], both: [1, 0, 1, 1, "Second family", ["Hidden", "Shown"]], thickness: [1, .4, 3, .1, "Thickness"] },
  build(b) {
    const { twist, lines, height, both, thickness } = b.p, n = lines, r = .011 * thickness; for (const way of both ? [1, -1] : [1]) for (let i = 0; i < n; i++) { const a = TAU * i / n - way * twist / 2, c = a + way * twist; b.tube([[Math.cos(a), -height, Math.sin(a)], [Math.cos(c), height, Math.sin(c)]], r, { sides: 10, tint: () => way > 0 ? .86 : .5 }); }
    for (const y of [-height, height]) b.tube(Array.from({ length: 200 }, (_, i) => [Math.cos(TAU * i / 200), y, Math.sin(TAU * i / 200)]), 2.2 * r, { closed: true, tint: () => .98 });
  },
});
figure({
  id: "pluckers-conoid", name: "Plücker's conoid", family: "Surfaces", kind: "space", palette: "dusk", turn: [.5, .6],
  text: "A line that turns about an axis while it rises and falls. Every line of it is straight; the surface is not.",
  tex: "h=\\sin n\\theta", source: "William Rowan Hamilton, 1830; Julius Plücker, 1868",
  params: { waves: [2, 1, 9, 1, "Waves n"], height: [.42, .1, 1, .02, "Height"], lines: [72, 0, 180, 4, "Lines drawn"] },
  build(b) {
    const { waves, height, lines } = b.p, at = (r, t) => [r * Math.cos(t), height * Math.sin(waves * t), r * Math.sin(t)]; b.surface(at, [.001, 1, 40], [0, TAU, 540], { tint: (r, t) => .5 + .28 * Math.sin(waves * t) });
    for (let i = 0; i < lines; i++) b.tube([at(0, TAU * i / lines), at(1, TAU * i / lines)], .0055, { sides: 6, tint: () => .97 }); b.tube(Array.from({ length: 540 }, (_, i) => at(1, TAU * i / 540)), .014, { closed: true, tint: () => .97 });
  },
});
figure({
  id: "torus-knot", name: "Torus knot", family: "Surfaces", kind: "space", palette: "ember", turn: [.3, .9],
  text: "A thread wound p times one way and q times the other round a ring. If p and q share a divisor, it falls into several threads.",
  tex: "\\left(\\begin{matrix}(2+\\cos q\\varphi)\\cos p\\varphi\\\\(2+\\cos q\\varphi)\\sin p\\varphi\\\\\\sin q\\varphi\\end{matrix}\\right)", source: "Studied by Max Dehn and Otto Schreier, 1914-1924",
  params: { p: [3, 1, 9, 1, "p"], q: [7, 1, 13, 1, "q"], thickness: [.24, .06, .5, .02, "Thickness"], flute: [0, 0, 1, .05, "Relief"] },
  build(b) {
    const { p, q, thickness, flute } = b.p, gcd = (a, c) => c ? gcd(c, a % c) : a, k = gcd(p, q), P = p / k, Q = q / k, n = Math.min(2400, 260 * Math.max(P, Q)); for (let j = 0; j < k; j++) { const shift = TAU * j / (k * P);
      b.tube(Array.from({ length: n }, (_, i) => { const t = TAU * i / n, a = Q * t + Q * 0, r = 2 + Math.cos(a), c = P * t + shift * P * (Q ? 1 : 0) / 1; return [r * Math.cos(c), Math.sin(a), r * Math.sin(c)]; }), t => thickness * (1 + .35 * flute * Math.sin(TAU * t * 18 * Math.max(P, Q))), { closed: true, sides: 28, tint: t => .68 + .26 * Math.sin(TAU * (t + j / k)), varnish: .8 }); }
  },
});
figure({
  id: "hopf-fibration", name: "Hopf fibration", family: "Surfaces", kind: "space", palette: "lagoon", turn: [.5, .45],
  text: "The three-dimensional sphere, in a space of four dimensions, made of circles alone. Any two of them are linked, like the rings of a chain.",
  tex: "S^1\\hookrightarrow S^3\\longrightarrow S^2,\\qquad(z_1,z_2)\\mapsto\\frac{z_1}{z_2}", source: "Heinz Hopf, 1931",
  params: { rings: [3, 1, 6, 1, "Nested rings"], fibres: [26, 6, 60, 2, "Circles in a ring"], arc: [.78, .2, 1, .02, "Part of a turn"], thickness: [1, .4, 2, .1, "Thickness"] },
  build(b) {
    const { rings, fibres, arc, thickness } = b.p; for (let j = 0; j < rings; j++) { const eta = Math.PI / 2 * (.24 + .42 * (rings > 1 ? j / (rings - 1) : .55)); for (let i = 0; i < Math.round(fibres * arc); i++) { const s = TAU * i / fibres; // tube of one fibre, by stereographic projection
      b.tube(Array.from({ length: 160 }, (_, k) => { const t = TAU * k / 160, w = 1 / (1 - Math.sin(eta) * Math.sin(t)), c = Math.cos(eta); return [c * Math.cos(t + s) * w, Math.sin(eta) * Math.cos(t) * w, c * Math.sin(t + s) * w]; }), .03 * thickness * (1 + 1.2 * j / rings), { closed: true, sides: 9, tint: () => .46 + .36 * (rings > 1 ? j / (rings - 1) : i / fibres) + .16 * i / fibres }); } }
  },
});
figure({
  id: "barth-sextic", name: "Barth sextic", family: "Surfaces", kind: "march", palette: "gold", turn: [.45, .35], reach: 1.62,
  text: "A surface of degree six with 65 sharp points, the most that this degree allows; 15 of them are at infinity. Its symmetries are those of the icosahedron.",
  tex: "4(\\varphi^2x^2-y^2)(\\varphi^2y^2-z^2)(\\varphi^2z^2-x^2)=(1+2\\varphi)\\left(x^2+y^2+z^2-1\\right)^2", source: "Wolf Barth, 1996",
  params: { core: [1, .55, 1.4, .01, "Size of the core"], wall: [.012, .004, .06, .002, "Thickness"], cut: [1.6, 1, 1.6, .02, "Extent"] },
  glsl: `const float G = 1.618033988749895;
  float f(vec3 p) { vec3 q = p * p; float s = dot(p, p) - core * core; return 4. * (G * G * q.x - q.y) * (G * G * q.y - q.z) * (G * G * q.z - q.x) - (1. + 2. * G) * core * core * s * s; }
  vec3 grad(vec3 p) { float h = .0012; vec2 k = vec2(1, -1); return (k.xyy * f(p + k.xyy * h) + k.yyx * f(p + k.yyx * h) + k.yxy * f(p + k.yxy * h) + k.xxx * f(p + k.xxx * h)) / (4. * h); }
  float de(vec3 p) { float v = f(p), g = length(grad(p)); return max(length(p) - cut, (abs(v) / (g + .9 + 2. * abs(v)) - wall) * .55); }
  float tint(vec3 p, vec3 n) { return (f(p) > 0. ? .92 : .6) + .16 * (length(p) - 1.); }`,
});
figure({
  id: "clebsch-cubic", name: "Clebsch cubic", family: "Surfaces", kind: "march", palette: "copper", turn: [.785, .62], reach: 1.6,
  text: "A smooth surface of degree three carries 27 straight lines. On this one, all of them are real.",
  tex: "x_0^3+x_1^3+x_2^3+x_3^3=(x_0+x_1+x_2+x_3)^3", source: "Alfred Clebsch, 1871; the 27 lines: Arthur Cayley and George Salmon, 1849",
  params: { zoomed: [3.4, 2, 6, .1, "Extent"], wall: [.022, .006, .08, .002, "Thickness"], bend: [1, .4, 1.8, .05, "Deformation"] },
  glsl: `float f(vec3 q) { vec3 p = q; float s = p.x + p.y + p.z; return 81. * dot(p * p, p) - 189. * (dot(p * p, vec3(s)) - dot(p * p, p)) + 54. * p.x * p.y * p.z + 126. * (p.x * p.y + p.y * p.z + p.z * p.x) - 9. * dot(p, p) - 9. * s + bend; }
  float g_(vec3 p) { return f(p * zoomed / 2.4) / 60.; }
  vec3 grad(vec3 p) { float h = .002; vec2 k = vec2(1, -1); return (k.xyy * g_(p + k.xyy * h) + k.yyx * g_(p + k.yyx * h) + k.yxy * g_(p + k.yxy * h) + k.xxx * g_(p + k.xxx * h)) / (4. * h); }
  float de(vec3 p) { float v = g_(p); return max(length(p) - 1.58, (abs(v) / (length(grad(p)) + .02 + .8 * abs(v)) - wall) * .5); }
  float tint(vec3 p, vec3 n) { return g_(p) > 0. ? .82 : .5; }`,
});
figure({
  id: "schwarz-surfaces", name: "Schwarz surfaces", family: "Surfaces", kind: "march", palette: "glacier", turn: [.62, .5], reach: 1.75,
  text: "Two mazes of soap film, one cubic, one like diamond; the slider leads from one to the other.",
  tex: "\\begin{aligned}P&:\\ \\cos x+\\cos y+\\cos z=0\\\\D&:\\ \\cos x\\cos y\\cos z=\\sin x\\sin y\\sin z\\end{aligned}", source: "Hermann Schwarz, 1865-1890",
  params: { blend: [0, 0, 1, .02, "From P to D"], cells: [2, 1, 4, .25, "Number of cells"], level: [0, -.6, .6, .02, "Level"], wall: [.12, .03, .5, .01, "Thickness"] },
  glsl: `float net(vec3 q) { return mix((cos(q.x) + cos(q.y) + cos(q.z)), 1.5 * (cos(q.x) * cos(q.y) * cos(q.z) - sin(q.x) * sin(q.y) * sin(q.z)), blend) - level; }
  float de(vec3 p) { float k = PI * cells; vec3 b = abs(p) - 1.; return max(length(max(b, 0.)) + min(max(b.x, max(b.y, b.z)), 0.), (abs(net(k * p)) - wall) / k / 1.75); }
  float tint(vec3 p, vec3 n) { return net(PI * cells * p) > 0. ? .85 : .45 + .12 * p.y; }`,
});
figure({
  id: "riemann-surface", name: "Riemann surface of a root", family: "Surfaces", kind: "space", palette: "ember", turn: [.7, .5],
  text: "A number has n roots of order n. Spread over n turns, the root becomes a function again, on a staircase without steps.",
  tex: "w^n=z,\\qquad h=\\operatorname{Re}w", source: "Bernhard Riemann, 1851",
  params: { n: [3, 2, 7, 1, "Order n"], height: [.75, .3, 1.4, .05, "Height"], rings: [7, 0, 20, 1, "Rings"] },
  build(b) {
    const { n, height, rings } = b.p, at = (r, t) => [r * Math.cos(t), height * r ** (1 / n) * Math.cos(t / n), r * Math.sin(t)]; b.surface(at, [1e-4, 1, 90], [0, TAU * n, 200 * n], { tint: (r, t) => .56 + .32 * Math.sin(t / n) + (rings ? .07 * Math.tanh(4 * Math.sin(TAU * rings * r)) : 0) }); b.tube(Array.from({ length: 200 * n }, (_, i) => at(1, TAU * i / 200)), .012, { closed: true, tint: () => .98 });
  },
});
figure({
  id: "cardioid-of-revolution", name: "Cardioid of revolution", family: "Surfaces", kind: "space", palette: "dusk", turn: [.5, .3],
  text: "The heart traced by a circle that rolls round another, turned about its axis. A microphone listens in this shape.",
  tex: "r=a-\\cos\\theta", source: "Ole Rømer, 1674; named by Johann Castillon, 1741",
  params: { a: [1, 0, 2, .02, "a"], open: [.25, 0, .6, .01, "Opening"], lines: [18, 0, 48, 2, "Stripes"] },
  build(b) {
    const { a, open, lines } = b.p, at = (t, u) => { const r = a - Math.cos(t); return [r * Math.sin(t) * Math.cos(u), r * Math.cos(t), r * Math.sin(t) * Math.sin(u)]; }, from = Math.PI * open, to = TAU - Math.PI * open;
    b.surface(at, [0, Math.PI, 240], [from, to, 240], { tint: (t, u) => .35 + .5 * t / Math.PI + (lines ? .08 * Math.tanh(4 * Math.sin(lines * t)) : 0) }); if (open) for (const u of [from, to]) b.tube(Array.from({ length: 300 }, (_, i) => at(Math.PI * i / 299, u)), .014, { tint: () => .98 });
  },
});
figure({
  id: "borromean-rings", name: "Borromean rings", family: "Surfaces", kind: "space", palette: "gold", turn: [.6, .5],
  text: "No two of the three are linked, and yet they cannot be parted. Cut one: the other two fall away.",
  tex: "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1,\\ \\ z=0\\qquad\\text{and its two turns}", source: "Arms of the Borromeo family, fifteenth century; Peter Guthrie Tait, 1876",
  params: { length: [1.75, 1.3, 2.6, .05, "Length of the ellipses"], thickness: [.16, .05, .3, .01, "Thickness"], flat: [1, .4, 1, .05, "Roundness"] },
  build(b) { const { length, thickness, flat } = b.p, w = Math.min(thickness, .42 * (length - 1)), r = t => [Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** flat * length, Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** flat]; for (let k = 0; k < 3; k++) b.tube(Array.from({ length: 400 }, (_, i) => { const [x, y] = r(TAU * i / 400), q = [x, y, 0]; return [q[k % 3], q[(k + 1) % 3], q[(k + 2) % 3]]; }), w, { closed: true, sides: 36, tint: () => [.42, .68, .93][k], varnish: .9, rough: .3 }); },
});
figure({
  id: "spherical-harmonics", name: "Spherical harmonics", family: "Surfaces", kind: "space", palette: "lagoon", turn: [.5, .4],
  text: "The notes of a sphere. Atoms, planets and the oldest light of the universe are written with them.",
  tex: "r=1+a\\,Y_\\ell^m(\\theta,\\varphi)", source: "Pierre-Simon de Laplace, 1782",
  params: { l: [6, 1, 14, 1, "Degree ℓ"], m: [3, 0, 14, 1, "Order m"], relief: [.7, .1, 1, .05, "Relief a"] },
  lucky: r => { const l = 2 + Math.floor(12 * r()); return { l, m: Math.floor((l + 1) * r()) }; },
  build(b) {
    const l = b.p.l, m = Math.min(l, b.p.m), relief = b.p.relief, legendre = x => { let a = 1; const s = Math.sqrt(Math.max(0, 1 - x * x)); for (let i = 1; i <= m; i++) a *= -(2 * i - 1) * s / Math.sqrt((2 * i - 1) * 2 * i); if (l === m) return a; let c = x * Math.sqrt(2 * m + 1) * a; for (let i = m + 2; i <= l; i++) { const n = ((2 * i - 1) * x * c - Math.sqrt((i - 1) ** 2 - m * m) * a) / Math.sqrt(i * i - m * m); a = c; c = n; } return c; };
    let most = 0; for (let i = 0; i <= 2000; i++) most = Math.max(most, Math.abs(legendre(i / 1000 - 1))); const y = (t, u) => legendre(Math.cos(t)) * Math.cos(m * u) / most, at = (t, u) => { const r = 1 + relief * y(t, u); return [r * Math.sin(t) * Math.cos(u), r * Math.cos(t), r * Math.sin(t) * Math.sin(u)]; };
    b.surface(at, [0, Math.PI, 300], [0, TAU, 480], { tint: (t, u) => .52 + .42 * y(t, u) });
  },
});

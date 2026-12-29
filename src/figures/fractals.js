// SPDX-License-Identifier: Apache-2.0
"use strict";
figure({
  id: "mandelbrot-set", name: "Mandelbrot set", family: "Fractals", kind: "shader", palette: "dusk",
  text: "Square, add c, begin again. The dark heart gathers the values of c for which the sequence never escapes.",
  tex: "z_{n+1}=z_n^2+c,\\qquad z_0=0", source: "Robert Brooks and Peter Matelski, 1978; Benoit Mandelbrot, 1980",
  params: { power: [2, 2, 6, 1, "Power"], bands: [3, 1, 12, .5, "Bands of colour"] },
  view: { x: -.6, y: 0, width: 3, height: 2.6 },
  glsl: `vec3 paint(vec2 c) {
    vec2 z = vec2(0); float n = 0., most = 220. + 90. * log2(max(zoom, 1.));
    if (power < 2.5) { float q = (c.x - .25) * (c.x - .25) + c.y * c.y; if (q * (q + c.x - .25) < .25 * c.y * c.y || dot(c + vec2(1, 0), c + vec2(1, 0)) < .0625) return ink(0.); }
    for (; n < most && dot(z, z) < 4096.; n++) { vec2 w = z; for (float k = 1.; k < power; k++) w = mulc(w, z); z = w + c; }
    if (n >= most) return ink(0.);
    float smooth_ = n - log(log(dot(z, z)) / log(4.)) / log(power);
    return wheel(.5 * bands * log(1. + max(0., smooth_)) / 3.);
  }`,
});
figure({
  id: "julia-set", name: "Julia sets", family: "Fractals", kind: "shader", palette: "lagoon", view: { x: 0, y: 0, width: 3.2, height: 2.6 },
  text: "The same rule as Mandelbrot's, but c is fixed and the starting point varies. Each c has its own coast.",
  tex: "z_{n+1}=z_n^2+c", source: "Gaston Julia, 1918; Pierre Fatou, 1917",
  params: { re: [-.8, -1.5, .5, .002, "Real part of c"], im: [.156, -1, 1, .002, "Imaginary part of c"], bands: [3, 1, 12, .5, "Bands of colour"] },
  lucky: r => { const a = TAU * r(), k = 1.01 + .05 * r(); return { re: k * (Math.cos(a) / 2 - Math.cos(2 * a) / 4), im: k * (Math.sin(a) / 2 - Math.sin(2 * a) / 4), bands: 2 + 3 * r() }; }, // just outside the heart of the Mandelbrot set
  glsl: `vec3 paint(vec2 z) {
    vec2 c = vec2(re, im); float n = 0., near = 1e9, most = 300. + 60. * log2(max(zoom, 1.));
    for (; n < most && dot(z, z) < 4096.; n++) { z = mulc(z, z) + c; near = min(near, dot(z, z)); }
    if (n >= most) return ink(.75 * sqrt(sqrt(near)) + .02);
    float s = n - log(log(dot(z, z)) / log(4.)) / log(2.); return wheel(.5 * bands * log(1. + max(0., s)) / 3.);
  }`,
});
figure({
  id: "burning-ship", name: "Burning ship", family: "Fractals", kind: "shader", palette: "ember", view: { x: -1.756, y: .032, width: .095, height: .085 },
  text: "Mandelbrot's rule with the signs thrown away at each step. A fleet appears on the horizon, masts and reflections.",
  tex: "z_{n+1}=\\bigl(|\\mathrm{Re}\\,z_n|+\\mathrm i\\,|\\mathrm{Im}\\,z_n|\\bigr)^2+c", source: "Michael Michelitsch and Otto Rössler, 1992",
  params: { bands: [1.5, .5, 8, .5, "Bands of colour"], glow: [1, .4, 2, .05, "Glow"] },
  glsl: `vec3 paint(vec2 p) {
    vec2 c = vec2(p.x, -p.y), z = vec2(0); float n = 0., most = 260. + 60. * log2(max(zoom, 1.));
    for (; n < most && dot(z, z) < 1024.; n++) { z = abs(z); z = mulc(z, z) + c; }
    if (n >= most) return ink(0.);
    float s = n - log(log(dot(z, z)) / log(4.)) / log(2.), t = pow(clamp(log(1. + max(0., s)) / 5.2, 0., 1.), 1. / glow); return ink(.06 + .94 * clamp(t * t * (.8 + .2 * cos(TAU * bands * t * 3.)) * 1.1, 0., 1.));
  }`,
});
figure({
  id: "newton-fractal", name: "Newton's method", family: "Fractals", kind: "shader", palette: "orchid", view: { x: 0, y: 0, width: 2.8, height: 2.8 },
  text: "Newton's recipe looks for the roots of a polynomial. From which root does each start end up? The borders never settle.",
  tex: "z_{k+1}=z_k-a\\,\\frac{z_k^n-1}{n\\,z_k^{n-1}}", source: "Isaac Newton, 1669; question put by Arthur Cayley, 1879",
  params: { order: [3, 3, 9, 1, "Degree n"], stride: [1, .5, 1.6, .02, "Stride a"], shade: [1, .2, 2.5, .05, "Relief of the steps"] },
  glsl: `vec3 paint(vec2 z) {
    float k = 0.; for (; k < 90.; k++) { vec2 w = vec2(1, 0); for (float j = 1.; j < order; j++) w = mulc(w, z); vec2 d = divc(mulc(w, z) - vec2(1, 0), order * w); z -= stride * d; if (dot(d, d) < 1e-9) break; }
    float root = mod(floor(atan(z.y, z.x) / TAU * order + .5), order), t = (root + .5) / order; return ink(.3 + .62 * t) * exp(-shade * .055 * k * (1. + .2 * order / 3.)) * 1.25;
  }`,
});
figure({
  id: "lyapunov-fractal", name: "Lyapunov fractal", family: "Fractals", kind: "shader", palette: "gold", view: { x: 2.95, y: 3.55, width: .9, height: .9 },
  text: "A population grows in turn at two rates, one across, one upwards. Gold where it settles, dark where it is chaos.",
  tex: "\\lambda=\\lim_{N\\to\\infty}\\frac1N\\sum_{n=1}^N\\ln\\bigl|r_n(1-2x_n)\\bigr|,\\quad r_n\\in\\{a,b\\}", source: "Mario Markus, 1989",
  params: { word: [1, 1, 6, 1, "Order of the seasons"], folds: [1, 0, 4, .1, "Folds of the colours"], glow: [1, .4, 2.5, .05, "Contrast"] },
  glsl: `vec3 paint(vec2 p) {
    int w = int(word), len = w == 1 ? 12 : w == 2 ? 2 : w == 3 ? 3 : w == 4 ? 5 : w == 5 ? 6 : 8, bits = w == 1 ? 63 : w == 2 ? 1 : w == 3 ? 3 : w == 4 ? 13 : w == 5 ? 11 : 45; // the bits set are the seasons of b
    if (max(p.x, p.y) > 4. || min(p.x, p.y) < 0.) return ink(0.); float x = .5, sum = 0., count = 0.; int rounds = 420 / len;
    for (int k = 0; k < rounds; k++) for (int i = 0; i < len; i++) { float r = (bits >> i & 1) == 1 ? p.y : p.x; x = r * x * (1. - x); if (k * len > 110) { sum += log2(max(abs(r * (1. - 2. * x)), 1e-6)); count++; } }
    float l = sum / count * .6931; if (l > 0.) return ink(.22 * exp(-3. * l) * step(.0, l)) * vec3(.75, .85, 1.35);
    float t = 1. - exp(glow * 1.5 * l); return ink(.28 + .7 * (folds > 0. ? .5 - .5 * cos(PI * folds * t + .0) : t) * (.55 + .45 * t) + .02);
  }`,
});
figure({
  id: "nebulabrot", name: "Orbits that escape", family: "Fractals", kind: "plane", palette: "storm", view: { x: 0, y: -.4, width: 2.7, height: 3 },
  text: "Every place visited by the sequences of Mandelbrot that end up escaping. Nobody drew the seated figure.",
  tex: "z_{n+1}=z_n^2+c,\\qquad|z_n|\\to\\infty", source: "Melinda Green, 1993",
  params: { most: [600, 50, 3000, 50, "Longest orbit"], least: [6, 1, 60, 1, "Shortest orbit"], glow: [.8, .4, 1.6, .05, "Contrast"] },
  *draw(c) {
    const { most, least, glow } = c.p, plate = c.cloud(), total = (c.fast ? 1.5e5 : 1.6e6) * Math.max(.4, Math.min(3, c.mega));
    for (let i = 0; i < total; i++) {
      if (!(i & 1023) && c.late()) { c.progress(i / total); if (!(i & 65535)) plate.show({ power: glow }); yield; }
      const a = 2.6 * c.random() - 2, b = 1.25 * c.random(), q = (a - .25) ** 2 + b * b; if (q * (q + a - .25) < .25 * b * b || (a + 1) ** 2 + b * b < .0625) continue;
      let x = 0, y = 0, n = 0; for (; n < most && x * x + y * y < 16; n++) { const t = x * x - y * y + a; y = 2 * x * y + b; x = t; } if (n >= most || n < least) continue;
      const tone = .35 + .65 * Math.min(1, Math.log(n / least) / Math.log(most / least)); x = y = 0; for (let k = 0; k < n; k++) { const t = x * x - y * y + a; y = 2 * x * y + b; x = t; plate.add(y, -x - .9, tone); plate.add(-y, -x - .9, tone); }
    }
    plate.show({ power: glow });
  },
});
figure({
  id: "mandelbulb", name: "Mandelbulb", family: "Fractals", kind: "march", palette: "copper", turn: [.6, .35], reach: 1.28,
  text: "The rule of Mandelbrot in space, with angles multiplied by n. Nobody knows whether it is the right one; everyone looks at it.",
  tex: "v_{k+1}=v_k^{\\,n}+c,\\qquad v^n=r^n(\\sin n\\theta\\cos n\\phi,\\ \\sin n\\theta\\sin n\\phi,\\ \\cos n\\theta)", source: "Daniel White and Paul Nylander, 2009",
  params: { power: [8, 3, 12, .1, "Power n"], cut: [1.3, 0, 1.3, .02, "Cut through"] },
  play: "power",
  glsl: `vec2 bulb(vec3 p) { vec3 z = p; float dr = 1., r = length(z), trap = 1e9; for (int i = 0; i < 10; i++) { r = length(z); if (r > 4.) break; trap = min(trap, r);
      float th = acos(clamp(z.y / max(r, 1e-6), -1., 1.)) * power, ph = atan(z.z, z.x) * power, s = pow(r, power - 1.); dr = s * power * dr + 1.; z = s * r * vec3(sin(th) * cos(ph), cos(th), sin(th) * sin(ph)) + p; } r = length(z); return vec2(.5 * log(max(r, 1.0001)) * r / dr, trap); }
  float de(vec3 p) { float r = length(p); if (r > 1.35) return r - 1.25; return max(bulb(p).x, p.z - cut); }
  float tint(vec3 p, vec3 n) { float t = bulb(p).y; return clamp(.12 + 1.15 * (t * t - .18), .12, .92); }`,
});
figure({
  id: "quaternion-julia", name: "Julia set in four dimensions", family: "Fractals", kind: "march", palette: "glacier", turn: [.5, .3], reach: 1.55,
  text: "A Julia set made with quaternions fills four dimensions. We see one of its slices, like a shadow puppet.",
  tex: "q_{n+1}=q_n^2+c,\\qquad q\\in\\mathbb H", source: "Quaternions: William Hamilton, 1843; pictures: Alan Norton, 1982",
  params: { a: [-.291, -1, .5, .001, "c, real part"], b: [-.399, -1, 1, .001, "c along i"], c: [.339, -1, 1, .001, "c along j"], d: [.437, -1, 1, .001, "c along k"], slice: [0, -.6, .6, .01, "Place of the slice"] },
  lucky: r => { const L = [[-.2, .6, .2, .2], [-.291, -.399, .339, .437], [-.125, -.256, .847, .0895], [-.213, -.041, -.563, -.56], [-.08, 0, -.83, -.025], [-1, .2, 0, 0], [-.45, -.447, .181, .306], [.185, .478, .125, -.392]], q = L[Math.floor(8 * r())]; return { a: q[0], b: q[1], c: q[2], d: q[3] }; },
  glsl: `vec2 four(vec3 p) { vec4 z = vec4(p, slice), k = vec4(a, b, c, d); float md = 1., m = dot(z, z), trap = 1e9; for (int i = 0; i < 14; i++) { md *= 4. * m; z = vec4(z.x * z.x - dot(z.yzw, z.yzw), 2. * z.x * z.yzw) + k; m = dot(z, z); trap = min(trap, abs(z.y) + .4 * abs(z.z)); if (m > 64.) break; } return vec2(.25 * sqrt(m / md) * log(max(m, 1.0001)), trap); }
  float de(vec3 p) { float l = length(p); return l > 1.6 ? l - 1.5 : four(p).x; }
  float tint(vec3 p, vec3 n) { return clamp(.32 + 1.1 * four(p).y, .2, 1.); }`,
});
figure({
  id: "mandelbox", name: "Mandelbox", family: "Fractals", kind: "march", palette: "gold", turn: [.65, .4], reach: 1.75,
  text: "Fold space like a sheet of paper, turn a ball inside out, enlarge, begin again. A cathedral without an architect.",
  tex: "v\\mapsto s\\cdot\\mathrm{ballFold}\\bigl(\\mathrm{boxFold}(v)\\bigr)+c", source: "Tom Lowe, 2010",
  params: { scale: [2, 1.6, 3, .02, "Scale s"], inner: [.5, .2, .9, .02, "Inner radius"], cut: [1.05, -.8, 1.05, .05, "Cut through"] },
  glsl: `vec2 box(vec3 p) { float L = 2. * (scale + 1.) / (scale - 1.); vec3 c = p * L, z = c; float dr = 1., trap = 1e9, m2 = inner * inner; for (int i = 0; i < 12; i++) { z = clamp(z, -1., 1.) * 2. - z; float r2 = dot(z, z); trap = min(trap, r2); float k = r2 < m2 ? 1. / m2 : r2 < 1. ? 1. / r2 : 1.; z = z * k * scale + c; dr = dr * k * scale + 1.; } return vec2(length(z) / dr / L, trap); }
  float de(vec3 p) { vec3 b = abs(p) - 1.02; return max(max(box(p).x * .9, max(b.x, max(b.y, b.z))), p.z - cut); }
  float tint(vec3 p, vec3 n) { return clamp(.3 + .55 * sqrt(box(p).y), .2, 1.); }`,
});
figure({
  id: "menger-sponge", name: "Menger sponge", family: "Fractals", kind: "march", palette: "copper", turn: [.62, .5], reach: 1.75,
  text: "Drill a cube right through, in its three directions, then each of the twenty cubes left. Cut across a corner, it is made of stars.",
  tex: "\\dim=\\frac{\\ln20}{\\ln3}\\simeq2{.}727", source: "Karl Menger, 1926",
  params: { depth: [4, 1, 6, 1, "Times drilled"], cut: [3, 0, 3, .05, "Cut across the corner"] },
  glsl: `float sponge(vec3 p) { vec3 b = abs(p) - 1.; float d = min(max(b.x, max(b.y, b.z)), 0.) + length(max(b, 0.)), s = 1.; for (float i = 0.; i < depth; i++) { vec3 a = mod(p * s, 2.) - 1.; s *= 3.; vec3 r = abs(1. - 3. * abs(a)); float c = (min(max(r.x, r.y), min(max(r.y, r.z), max(r.z, r.x))) - 1.) / s; d = max(d, c); } return d; }
  float de(vec3 p) { return max(sponge(p), (p.x + p.y + p.z - cut) / 1.7320508); }
  float tint(vec3 p, vec3 n) { return dot(n, vec3(.577)) > .98 && cut < 2.95 ? .95 : .5 + .16 * n.y + .1 * n.x + .1 * p.y; }`,
});
figure({
  id: "sierpinski-tetrahedron", name: "Sierpiński tetrahedron", family: "Fractals", kind: "space", palette: "dusk", turn: [.42, .28],
  text: "Four copies of itself, half as large. Seen along one direction, all its dust covers a full square.",
  tex: "\\dim=\\frac{\\ln4}{\\ln2}=2", source: "After Wacław Sierpiński, 1915",
  params: { order: [5, 0, 7, 1, "Divisions"], size: [1, .5, 1, .02, "Size of the pieces"] },
  build(b) {
    const V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], h = [Math.sqrt(1 / 2), Math.sqrt(1 / 3)], up = ([x, y, z]) => { const u = (x - z) * h[0], w = (x + z - 2 * y) / Math.sqrt(6), v = (x + y + z) * h[1]; return [u, v, w]; };
    let P = [[0, 0, 0]], s = 1; for (let i = 0; i < b.p.order; i++) { s /= 2; P = P.flatMap(p => V.map(v => p.map((x, k) => x + s * v[k]))); }
    const points = [], index = [], tints = [], k = s * b.p.size; for (const p of P) { const n = points.length / 3, t = .35 + .5 * (p[0] + p[1] + p[2] + 3) / 6; for (const v of V) { points.push(...up(p.map((x, j) => x + k * v[j]))); tints.push(t + .12 * v[0] * v[1]); } index.push(n, n + 1, n + 2, n, n + 2, n + 3, n, n + 3, n + 1, n + 1, n + 3, n + 2); } b.mesh(points, index, tints, { flat: true });
  },
});
figure({
  id: "barnsley-fern", name: "Barnsley's fern", family: "Fractals", kind: "plane", palette: "moss",
  text: "Four shrinkings drawn at random, millions of times. Twenty-four numbers are enough for a fern.",
  tex: "\\begin{pmatrix}x\\\\y\\end{pmatrix}\\mapsto\\begin{pmatrix}a_i&b_i\\\\c_i&d_i\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}+\\begin{pmatrix}0\\\\f_i\\end{pmatrix}", source: "Michael Barnsley, 1988",
  params: { curl: [.04, -.12, .12, .005, "Curl of the stem"], height: [.85, .7, .87, .005, "Density of the fronds"], spread: [1, .5, 1.4, .02, "Spread of the fronds"], glow: [1, .4, 1.6, .05, "Contrast"] },
  play: "curl",
  *draw(c) {
    const { curl, height, spread, glow } = c.p, M = [[0, 0, 0, .16, 0, .01], [height, curl, -curl, height, 1.6, .85], [.2 * spread, -.26 * spread, .23, .22, 1.6, .07], [-.15 * spread, .28 * spread, .26, .24, .44, .07]]; let x = 0, y = 0, tone = .5;
    const step = () => { let r = c.random(), i = 0; while (i < 3 && (r -= M[i][5]) > 0) i++; const [a, b, d, e, f] = M[i]; [x, y] = [a * x + b * y, d * x + e * y + f]; if (i !== 1) tone = [.35, 0, .72, .95][i]; }; let X0 = 0, X1 = 0, Y1 = 0; for (let i = 0; i < 30000; i++) { step(); X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y1 = Math.max(Y1, y); } const m = .04 * Math.max(Y1, X1 - X0); c.fit(X0 - m, X1 + m, -m, Y1 + m);
    const plate = c.cloud(), total = (c.fast ? 1e6 : 5e6) * Math.max(.4, Math.min(4, c.mega)); for (let i = 0; i < total; i++) { step(); plate.add(x, y, tone); if (!(i & 16383) && c.late()) { c.progress(i / total); if (!(i & 1048575)) plate.show({ power: glow }); yield; } } plate.show({ power: glow });
  },
});
figure({
  id: "dragon-curve", name: "Dragon curve", family: "Fractals", kind: "plane", palette: "ember", play: "angle",
  text: "Fold a strip of paper in half again and again, then open each fold to a right angle. It never crosses itself.",
  tex: "D_{n+1}=D_n\\ \\mathrm R\\ \\overline{D_n}", source: "John Heighway, 1966; told by Martin Gardner, 1967",
  params: { folds: [12, 1, 16, 1, "Folds"], angle: [90, 70, 112, 1, "Angle of each fold, in degrees"], width: [.42, .1, .9, .02, "Line width"], stripes: [1, 1, 8, 1, "Turns of colour"] },
  *draw(c) {
    const { folds, angle, width, stripes } = c.p, n = 2 ** folds, turn = (180 - angle) * Math.PI / 180, V = new Float64Array(2 * n + 2); let a = 0, x = 0, y = 0, X0 = 0, X1 = 0, Y0 = 0, Y1 = 0;
    for (let i = 1; i <= n; i++) { x += Math.cos(a); y += Math.sin(a); V[2 * i] = x; V[2 * i + 1] = y; X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); a += ((i & -i) << 1 & i ? -1 : 1) * turn; }
    const m = .04 * Math.max(X1 - X0, Y1 - Y0) + .5; c.fit(X0 - m, X1 + m, Y0 - m, Y1 + m); const g = c.g, at = (i, j, t) => [V[2 * i] + (V[2 * j] - V[2 * i]) * t, V[2 * i + 1] + (V[2 * j + 1] - V[2 * i + 1]) * t], run = Math.max(1, Math.ceil(n / 3000)); g.lineWidth = Math.max(width, 1.8 * c.hair); g.lineCap = "round"; g.lineJoin = "round";
    for (let i = 0; i <= n; i += run) { g.beginPath(); g.moveTo(...(i ? at(i, i - 1, .5) : at(0, 0, 0))); for (let j = i; j < i + run && j <= n; j++) j < n ? j ? g.quadraticCurveTo(V[2 * j], V[2 * j + 1], ...at(j, j + 1, .5)) : g.lineTo(...at(0, 1, .5)) : g.lineTo(V[2 * n], V[2 * n + 1]); const t = i / n; g.strokeStyle = c.ink(.3 + .68 * (stripes === 1 ? t : Math.abs(2 * (stripes * t / 2 % 1) - 1))); g.stroke(); if (c.late()) { c.progress(t); yield; } }
  },
});
figure({
  id: "apollonian-gasket", name: "Apollonian gasket", family: "Fractals", kind: "plane", palette: "glacier", view: { x: 0, y: 0, width: 2.1, height: 2.1 },
  text: "In each gap between three circles, the one circle that touches them all; and again. All the curvatures obey one equation.",
  tex: "(k_1+k_2+k_3+k_4)^2=2\\,(k_1^2+k_2^2+k_3^2+k_4^2)", source: "Apollonius of Perga, about 200 BC; René Descartes, 1643",
  params: { first: [.4641, .26, .6, .0001, "Radius of the first circle"], turn: [90, 0, 360, 5, "Turn, in degrees"], fine: [1, .4, 4, .1, "Smallest circles"], look: [0, 0, 1, 1, "Show", ["Discs", "Rings"]] },
  play: "first",
  *draw(c) {
    const { turn, fine, look } = c.p, g = c.g, a = c.p.first, least = fine * 1.6 * c.hair, w = turn * Math.PI / 180; // circles as [curvature, curvature × centre], solutions of one linear step each
    const second = Math.min(a, 1 - a), b = Math.abs(a - .4641) < 1e-6 ? .4641 : (1 - a) * .93 > .2 ? Math.min((1 - a) * .97, .5) : 1 - a; const A = [1 / a, (1 - a) / a, 0], O = [-1, 0, 0]; void second;
    const r = Math.max(b, .05), da = 1 - a, db = 1 - r, cos = Math.max(-1, Math.min(1, (da * da + db * db - (a + r) ** 2) / (2 * da * db))), B = [1 / r, db * cos / r, db * Math.sqrt(1 - cos * cos) / r];
    const root = Math.sqrt(Math.max(0, O[0] * A[0] + A[0] * B[0] + B[0] * O[0])), four = s => { const k = O[0] + A[0] + B[0] + 2 * s * root, zz = (p, q) => [p[1] * q[1] - p[2] * q[2], p[1] * q[2] + p[2] * q[1]], S = [zz(O, A), zz(A, B), zz(B, O)].reduce((m, q) => [m[0] + q[0], m[1] + q[1]], [0, 0]), l = Math.sqrt(Math.hypot(...S)), t = Math.atan2(S[1], S[0]) / 2; return [1, -1].map(e => [k, O[1] + A[1] + B[1] + 2 * e * l * Math.cos(t), O[2] + A[2] + B[2] + 2 * e * l * Math.sin(t)]); };
    const fits = q => [O, A, B].reduce((m, p) => { const d = Math.hypot(q[1] / q[0] - p[1] / p[0], q[2] / q[0] - p[2] / p[0]), e = Math.abs(1 / q[0] + 1 / p[0]); return m + Math.abs(d - e); }, 0), pick = s => four(s).sort((p, q) => fits(p) - fits(q))[0], C = pick(1), D = pick(-1);
    const show = (q, depth) => { const s = 1 / q[0], x = q[1] / q[0], y = q[2] / q[0], X = x * Math.cos(w) - y * Math.sin(w), Y = x * Math.sin(w) + y * Math.cos(w); g.beginPath(); g.arc(X, Y, Math.abs(s) * (look ? 1 : .985), 0, TAU); if (look) { g.lineWidth = Math.min(2.2 * c.hair, .2 * Math.abs(s)); g.strokeStyle = c.ink(.45 + .5 / (1 + depth * .5)); g.stroke(); } else { g.fillStyle = c.ink(.3 + .68 * (depth * .381966 % 1)); g.fill(); } };
    g.beginPath(); g.arc(0, 0, 1, 0, TAU); if (look) { g.lineWidth = 2.4 * c.hair; g.strokeStyle = c.ink(.95); g.stroke(); } else { g.fillStyle = c.ink(.13); g.fill(); } show(A, 0); show(B, 0); show(C, 0); show(D, 1);
    const todo = [[O, A, B, C, 1], [O, A, B, D, 1], [O, A, C, B, 1], [O, B, C, A, 1], [A, B, C, O, 1], [O, A, D, B, 1], [O, B, D, A, 1], [A, B, D, O, 1]].slice(2); let n = 0; while (todo.length) { const [p, q, s, old, depth] = todo.pop(), z = [0, 1, 2].map(i => 2 * (p[i] + q[i] + s[i]) - old[i]); if (!(z[0] > 0) || 1 / z[0] < least) continue; show(z, depth); todo.push([p, q, z, s, depth + 1], [q, s, z, p, depth + 1], [p, s, z, q, depth + 1]); if (!(++n & 63) && c.late()) { c.progress(Math.min(.95, n / 8000)); yield; } }
  },
});
figure({
  id: "koch-snowflake", name: "Koch snowflake", family: "Fractals", kind: "plane", palette: "glacier", view: { x: 0, y: 0, width: 2.12, height: 2.12 },
  text: "An endless coast round a finite land. Turned by thirty degrees and shrunk, the snowflake nests within itself.",
  tex: "\\text{length}=3\\left(\\tfrac43\\right)^n\\to\\infty,\\qquad\\text{area}\\to\\tfrac85\\,A_0", source: "Helge von Koch, 1904, for the curve; Edward Kasner, about 1920, for the snowflake",
  params: { order: [5, 0, 6, 1, "Order n"], nests: [9, 1, 14, 1, "Snowflakes nested"], point: [60, 20, 85, 1, "Angle of the points, in degrees"], turn: [30, 0, 60, 1, "Turn of each"] },
  play: "point",
  *draw(c) {
    const { order, nests, point, turn } = c.p, w = point * Math.PI / 180, part = 1 / (2 + 2 * Math.cos(w)); let P = [0, 1, 2].map(k => [Math.cos(TAU * k / 3 + Math.PI / 2), Math.sin(TAU * k / 3 + Math.PI / 2)]);
    for (let i = 0; i < order; i++) P = P.flatMap((a, k) => { const b = P[(k + 1) % P.length], dx = (b[0] - a[0]) * part, dy = (b[1] - a[1]) * part, p = [a[0] + dx, a[1] + dy]; return [a, p, [p[0] + dx * Math.cos(w) + dy * Math.sin(w), p[1] - dx * Math.sin(w) + dy * Math.cos(w)], [b[0] - dx, b[1] - dy]]; });
    const far = Math.max(...P.map(p => Math.hypot(...p))), q = P.flatMap(p => [p[0] / far, p[1] / far]), g = c.g, shrink = turn === 30 && point === 60 ? 1 / Math.sqrt(3) : .8;
    for (let k = 0; k < nests; k++) { const s = nests > 1 ? shrink ** k : 1; g.save(); g.rotate(k * turn * Math.PI / 180); g.scale(s, s); c.path(q, true); g.fillStyle = c.ink(nests === 1 ? .85 : k % 2 ? .16 + .02 * k : .5 + .42 * (k / nests)); g.fill(); g.lineWidth = .8 * c.hair / s; g.strokeStyle = c.ink(.95); g.stroke(); g.restore(); if (c.late()) { c.progress(k / nests); yield; } }
  },
});
figure({
  id: "pythagoras-tree", name: "Pythagoras tree", family: "Fractals", kind: "plane", palette: "moss", play: "angle",
  text: "On each square, a right-angled triangle; on its two sides, two squares. Every storey has the same area.",
  tex: "a^2+b^2=c^2", source: "Albert Bosman, 1942",
  params: { angle: [40, 20, 70, 1, "Angle, in degrees"], order: [12, 1, 14, 1, "Storeys"], bark: [.6, 0, 1, .05, "Lines"] },
  *draw(c) {
    const { angle, order, bark } = c.p, t = angle * Math.PI / 180, C = Math.cos(t), S = Math.sin(t), rows = [[[0, 0, 1, 0]]]; let X0 = 0, X1 = 1, Y1 = 1; // a square: its base, a corner and a vector
    const all = []; for (let d = 0; d <= order; d++) { const next = []; for (const [x, y, u, v] of rows[d]) { const px = x - v, py = y + u, qx = px + C * (C * u - S * v), qy = py + C * (S * u + C * v); all.push([x, y, u, v, d]); X0 = Math.min(X0, px, x); X1 = Math.max(X1, x + u, px + u); Y1 = Math.max(Y1, py, py + v); next.push([px, py, C * (C * u - S * v), C * (S * u + C * v)], [qx, qy, px + u - qx, py + v - qy]); } rows.push(next); }
    const m = .05 * (X1 - X0); c.fit(X0 - m, X1 + m, -m, Y1 + m); const g = c.g; for (let i = 0; i < all.length; i++) { const [x, y, u, v, d] = all[i]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + u, y + v); g.lineTo(x + u - v, y + v + u); g.lineTo(x - v, y + u); g.closePath(); g.fillStyle = c.ink(.3 + .66 * d / Math.max(1, order)); g.fill(); if (bark) { g.lineWidth = Math.min(bark * 1.4 * c.hair, .05 * Math.hypot(u, v)); g.strokeStyle = c.ink(.05); g.stroke(); } if (!(i & 127) && c.late()) { c.progress(i / all.length); yield; } }
  },
});
figure({
  id: "pascal-triangle", name: "Pascal's triangle, remainders", family: "Fractals", kind: "plane", palette: "orchid",
  text: "Pascal's triangle, each number replaced by its remainder. Modulo two, it is the triangle of Sierpiński.",
  tex: "\\binom nk\\bmod m", source: "Blaise Pascal, 1654; Wacław Sierpiński, 1915",
  params: { rows: [128, 16, 512, 16, "Rows"], modulus: [2, 2, 16, 1, "Modulus m"], round: [0, 0, 1, 1, "Show", ["Hexagons", "Discs"]] },
  *draw(c) {
    const { rows, modulus: m, round } = c.p, g = c.g, h = Math.sqrt(3) / 2; c.fit(-rows / 2 - .5, rows / 2 + .5, -rows * h, h); let line = [1]; const R = 1 / Math.sqrt(3) * 1.02, hex = [0, 1, 2, 3, 4, 5].map(k => [R * Math.sin(k * Math.PI / 3), R * Math.cos(k * Math.PI / 3)]);
    for (let n = 0; n < rows; n++) { const by = new Map(); line.forEach((v, k) => { if (v) (by.get(v) ?? by.set(v, []).get(v)).push(k); }); for (const [v, list] of by) { g.beginPath(); for (const k of list) { const x = k - n / 2, y = -n * h; if (round) { g.moveTo(x + .46, y); g.arc(x, y, .46, 0, TAU); } else { hex.forEach((p, i) => i ? g.lineTo(x + p[0], y + p[1]) : g.moveTo(x + p[0], y + p[1])); g.closePath(); } } g.fillStyle = c.ink(m === 2 ? .55 + .4 * n / rows : .25 + .72 * v / (m - 1)); g.fill(); } line = [1, ...line.slice(1).map((v, i) => (v + line[i]) % m), 1]; if (c.late()) { c.progress(n / rows); yield; } }
  },
});

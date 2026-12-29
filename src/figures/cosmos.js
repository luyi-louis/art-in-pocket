// SPDX-License-Identifier: Apache-2.0
// Matter and cosmos: what matter does when nobody shapes it, from electrons on copper to galaxies.
"use strict";
figure({
  id: "gravitational-lens", name: "Gravitational lens", family: "Matter and cosmos", kind: "shader", palette: "dusk", seed: 2, view: { x: 0, y: 0, width: 2, height: 2 },
  text: "Far galaxies seen past a heavy one. Its mass bends their light: each is drawn out into arcs, sometimes into a whole ring.",
  tex: "\\begin{aligned}\\boldsymbol\\beta&=\\boldsymbol\\theta-\\frac{D_{LS}}{D_S}\\,\\nabla\\psi(\\boldsymbol\\theta)\\\\\\nabla^2\\psi&=\\frac{\\theta_E\\sqrt q}{\\sqrt{q^2(x^2+s^2)+y^2}}\\end{aligned}", source: "Albert Einstein, 1936; Fritz Zwicky, 1937; first one seen: Dennis Walsh, Robert Carswell and Ray Weymann, 1979",
  more: [
    "A mass turns light aside, so a galaxy exactly behind another is seen all round it, as a ring; a little off the axis, the ring breaks into arcs and separate images. Each galaxy lies here at its own distance, and therefore has a ring of its own size.",
    "Einstein published it for single stars in 1936, and thought it could not be observed. Fritz Zwicky answered the next year that whole galaxies would do. The first case, one quasar seen twice, came in 1979; the first ring, in 1988. Nothing in the equation asks the mass to shine: arcs are now used to weigh dark matter.",
  ],
  links: [["0957 + 561 A, B: twin quasistellar objects or gravitational lens?, Dennis Walsh, Robert Carswell and Ray Weymann, 1979", "https://www.nature.com/articles/279381a0", false], ["On the probability of detecting nebulae which act as gravitational lenses, Fritz Zwicky, 1937", "https://authors.library.caltech.edu/records/f5pk7-0by90", true], ["A brief history of gravitational lensing, Einstein-Online", "https://www.einstein-online.info/en/spotlight/grav_lensing_history/", true]],
  params: { mass: [.62, .1, .9, .01, "Einstein radius θE"], flat_: [.25, .01, .6, .01, "Flattening of the lens, 1 − q"], aside: [.07, 0, .4, .01, "Main galaxy off the axis"], many: [80, 0, 100, 1, "Other galaxies"], look: [0, 0, 1, 1, "Show", ["The sky", "Magnification"]] },
  lucky: r => ({ mass: .35 + .45 * r(), flat_: .02 + .5 * r(), aside: .2 * r() ** 1.5, many: 40 + 60 * r(), look: r() < .9 ? 0 : 1 }),
  glsl: `vec2 pull(vec2 p) { float q = 1. - flat_, s = .03, e = sqrt(1. - q * q), w = sqrt(q * q * (s * s + p.x * p.x) + p.y * p.y); return mass * sqrt(q) / e * vec2(atan(e * p.x / (w + s)), atanh(e * p.y / (w + q * q * s))); }
  float galaxy(vec2 d, float size_, float a, float thin, float wind) { d = turn(a) * d / size_; d.y /= thin; float r = length(d) + 1e-4; if (r > 5.) return 0.; float arm = .5 + .5 * cos(2. * atan(d.y, d.x) - wind * log(r)); return 1.6 * exp(-9. * r * r) + exp(-1.7 * r) * mix(1., .35 + 1.3 * arm * arm, smoothstep(.15, .7, r)) * smoothstep(5., 3., r); }
  vec3 paint(vec2 p) { mat2 T = turn(.5); vec2 x = T * p, a = pull(x) * T;
    if (look > .5) { float e = 1e-3; vec2 u = (pull(x + vec2(e, 0)) - pull(x - vec2(e, 0))) / (2. * e), v = (pull(x + vec2(0, e)) - pull(x - vec2(0, e))) / (2. * e); float m = 1. / abs((1. - u.x) * (1. - v.y) - u.y * v.x); return ink(1. - exp(-.11 * m)); }
    float I = .95 * galaxy(p - a - aside * vec2(.8, .6), .1, .4, .75, 4.);
    for (float i = 1.; i <= many; i++) { vec2 at = 2.4 * (vec2(hash(vec2(i, 11)), hash(vec2(i, 17))) - .5), b = p - mix(.25, 1., hash(vec2(i, 3))) * a - at; float d = dot(b, b); if (d > .13) continue; float w = .012 + .06 * pow(hash(vec2(i, 5)), 2.5); if (d < 25. * w * w) I += (.35 + .6 * hash(vec2(i, 23))) * galaxy(b, w, TAU * hash(vec2(i, 29)), .3 + .7 * hash(vec2(i, 31)), 3. + 3. * hash(vec2(i, 37))); }
    float q = 1. - .7 * flat_, R = length(vec2(x.x * sqrt(q), x.y / sqrt(q))); I += 1.5 * exp(-7.67 * (pow(R / .1, .25) - 1.)) * .12;
    return ink(1. - exp(-1.25 * I)); }`,
});
figure({
  id: "spiral-galaxy", name: "Arms of a galaxy", family: "Matter and cosmos", kind: "plane", palette: "spectrum", view: { x: 0, y: 0, width: 2, height: 2 },
  text: "Every star goes round on an oval, each oval turned a little from the next. Where they crowd, arms appear: nothing holds them together.",
  tex: "\\begin{aligned}r&=a\\,(1-e\\cos\\psi),\\qquad\\phi=\\phi_g+\\sqrt2\\,e\\sin\\psi\\\\\\psi&=m\\bigl(\\phi_g-\\cot p\\,\\ln a\\bigr)\\end{aligned}", source: "Bertil Lindblad, about 1960; Agris Kalnajs, 1973",
  more: [
    "Arms painted on the stars would not last: the inner stars go round faster, and a few turns would wind the arms up tight. An arm is rather a place where orbits crowd together. Stars enter it, cross it and leave it, as cars do in a traffic jam. The round heart of the galaxy is added to the drawing; it is not in the equation.",
    "Bertil Lindblad saw that the long axes of these ovals turn much more slowly than the stars themselves. In 1973 Agris Kalnajs drew the ovals one inside the other, each a little turned, and the spiral appeared: choose Orbits to see his drawing. How real galaxies keep such a pattern alive is still debated.",
  ],
  links: [["Spiral structure viewed as a density wave, Agris Kalnajs, 1973", "https://doi.org/10.1017/S1323358000013461", false], ["Spirals in galaxies, Jerry Sellwood and Karen Masters, 2022", "https://arxiv.org/abs/2110.05615", true]],
  params: { arms: [2, 1, 5, 1, "Arms m"], pitch: [17, 8, 40, 1, "Pitch of the arms p, in degrees"], oval: [.11, 0, .2, .005, "Flattening of the orbits e"], tilt: [38, 0, 80, 1, "Tilt of the disc, in degrees"], glow: [1, .4, 2, .05, "Contrast"], look: [0, 0, 1, 1, "Show", ["Stars", "Orbits"]] },
  lucky: r => { const arms = [2, 2, 2, 3, 4][Math.floor(5 * r())], pitch = 12 + 20 * r(); return { arms, pitch, oval: Math.min(.2, (.55 + .5 * r()) * Math.tan(pitch * Math.PI / 180) / arms), tilt: 65 * r(), glow: .8 + .5 * r(), look: r() < .7 ? 0 : 1 }; }, // the arms are sharp where e m / tan p is near 1
  *draw(c) {
    const { arms: m, pitch, oval, tilt, glow, look } = c.p, g = c.g, cot = 1 / Math.tan(pitch * Math.PI / 180), lean = Math.cos(tilt * Math.PI / 180), A = .5, ca = Math.cos(A), sa = Math.sin(A);
    const place = (a, f) => { const k = m * (f - cot * Math.log(a)), r = a * (1 - oval * Math.cos(k)), h = f + Math.SQRT2 * oval * Math.sin(k), x = r * Math.cos(h), y = r * Math.sin(h) * lean; return [ca * x - sa * y, sa * x + ca * y]; };
    if (look) { const n = 64; for (let i = 1; i <= n; i++) { const a = .03 + .9 * i / n, q = []; for (let k = 0; k < 360; k++) q.push(...place(a, TAU * k / 360)); c.path(q, true); g.lineWidth = 2.6 * c.hair; g.strokeStyle = c.ink(1 - .62 * i / n); g.stroke(); if (c.late()) { c.progress(i / n); yield; } } return; }
    const plate = c.cloud(), total = Math.round((c.fast ? 4e5 : 1.1e7) * Math.max(.4, c.mega)), random = c.random, far = 1.35, size = .21, radius = new Float64Array(2049), start = random();
    // a disc whose light falls off as exp(−a / size): the radius that holds each share of the stars; then stars laid evenly, by the plastic number (Martin Roberts, 2018), without the grain of chance
    { const held = a => 1 - (1 + a / size) * Math.exp(-a / size); for (let i = 0, a = 0; i <= 2048; i++) { const goal = held(far) * i / 2048; let lo = a, hi = far; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (held(m) < goal) lo = m; else hi = m; } radius[i] = a = (lo + hi) / 2; } }
    for (let i = 0; i < total; i++) { if (i % 9 === 0) { const r = .05 * Math.sqrt(1 / Math.max(1e-6, random() ** (-2 / 3) - 1)) , z = 2 * random() - 1, f = TAU * random(), s = Math.sqrt(1 - z * z); if (r < .6) { const x = r * s * Math.cos(f), y = r * z * (lean + .7 * (1 - lean)); plate.add(ca * x - sa * y, sa * x + ca * y, 1); } }
      const u = (start + i * .7548776662466927) % 1 * 2048, n = Math.floor(u), a = radius[n] + (u - n) * (radius[n + 1] - radius[n]); if (a < .004) continue; const [x, y] = place(a, TAU * ((i * .5698402909980532) % 1)); plate.add(x + (random() - .5) / c.k, y + (random() - .5) / c.k, .9 - .5 * a);
      if (!(i & 16383) && c.late()) { c.progress(i / total); if (!(i & 1048575)) plate.show({ power: 1.6 * glow }); yield; } }
    plate.show({ power: 1.6 * glow });
  },
});
figure({
  id: "hofstadter-butterfly", name: "Hofstadter's butterfly", family: "Matter and cosmos", kind: "shader", palette: "orchid", view: { x: 0, y: 0, width: 2, height: 2 }, deepest: 200,
  text: "An electron on a square lattice, in a magnetic field. Across, its energy; upwards, the field. The wings are the energies refused to it.",
  tex: "\\begin{aligned}&\\psi_{n+1}+\\psi_{n-1}+2\\lambda\\cos(2\\pi\\alpha n+\\nu)\\,\\psi_n=E\\,\\psi_n\\\\&\\alpha=\\frac{eBa^2}h\\end{aligned}", source: "Philip Harper, 1955; Douglas Hofstadter, 1976; whole numbers of the wings: David Thouless, Mahito Kohmoto, Peter Nightingale and Marcel den Nijs, 1982",
  more: [
    "Each row of the picture is one strength of the field. A wing is a range of energies that no electron can have; it is brighter where a wave of such an energy would die out faster. The pattern holds distorted copies of itself without end. To every wing belongs a whole number: the Hall conductance, counted in units of e²/h.",
    "Douglas Hofstadter, a student, computed it on a desktop calculator and plotted it by hand with felt-tip pens; his supervisor first called it numerology. In an ordinary crystal it would take tens of thousands of teslas. Its first signs were measured in 2001, in a semiconductor engraved with a lattice of 100 nanometres; graphene laid on boron nitride showed far more in 2013.",
  ],
  links: [["Hofstadter butterfly as quantum phase diagram, Daniel Osadchy and Joseph Avron, 2001", "https://arxiv.org/abs/math-ph/0101019", true], ["Hofstadter's butterfly turns 50, Indu Satija, Physics World", "https://physicsworld.com/a/hofstadters-butterfly-turns-50-a-fractal-hiding-in-quantum-matter/", true], ["Hofstadter's butterfly in moiré superlattices: a fractal quantum Hall effect, Cory Dean and others, 2013", "https://arxiv.org/abs/1212.4783", true]],
  params: { lambda: [1, .3, 1, .05, "Ratio of the two jumps, λ"], labels: [9, 1, 16, 1, "Wings coloured, up to the number"], sides: [.62, .2, 1, .02, "Light of the wings on the other side"], glow: [1, .4, 2, .05, "Contrast"] },
  lucky: r => ({ lambda: r() < .5 ? 1 : .7 + .3 * r(), labels: 5 + 11 * r(), sides: .35 + .5 * r(), glow: .8 + .6 * r() }),
  glsl: `vec3 paint(vec2 s) { float a = fract(.5 + .5 * s.y), E = s.x * (2. + 2. * lambda) * 1.01, h = .06 * pixel, x = max(a - h, 0.), y = a + h, p = 1., q = 0., p0 = 0., q0 = 1.; // the simplest fraction p/q of this row: at such a field the energies are q bands
    for (int i = 0; i < 14; i++) { float f = floor(x), n = f + 1. <= y ? (x == f ? f : f + 1.) : f, m = q > 0. ? min(n, floor((700. - q0) / q)) : n, t = m * p + p0; if (m < min(n, 1.)) break; p0 = p; p = t; t = m * q + q0; q0 = q; q = t; if (m < n || n > f || x == f) break; t = 1. / (y - f); y = 1. / (x - f); x = t; } // or, beyond 700 bands, a neighbour of it on the same side of a simple one
    int P = int(p + .5), Q = int(q + .5); vec2 A = vec2(1, 0), B = vec2(0, 1); float S = 0.; for (int n = 0; n < Q; n++) { float e = E - 2. * lambda * cos(TAU * (float((P * n) % Q) + .25) / q); vec2 C = e * A - B; B = A; A = C; float m = max(max(abs(A.x), abs(A.y)), max(abs(B.x), abs(B.y))); if (m > 1e6) { A /= m; B /= m; S += log(m); } }
    float T = abs(A.x + B.y); if (S == 0. && T <= 2. + 2. * pow(lambda, q)) return ink(0.); // inside a band
    float g = (S > 0. ? S + log(T) : log(T / 2. + sqrt(T * T / 4. - 1.))) / q; // how fast a wave of this energy dies out, a site
    float k = A.x + B.y, r = 0.; if (S == 0.) k = .5 * (k + sign(k) * sqrt(k * k - 4.)); vec2 w = abs(A.y) + abs(k - A.x) > abs(B.x) + abs(k - B.y) ? vec2(A.y, k - A.x) : vec2(k - B.y, B.x); w /= abs(w.x) + abs(w.y); // the wave that grows, q sites on the same but for its size
    for (int n = 0; n < Q; n++) { float t = (E - 2. * lambda * cos(TAU * (float((P * n) % Q) + .25) / q)) * w.x - w.y; if (t * w.x < 0.) r++; w = vec2(t, w.x) / (abs(t) + abs(w.x)); } // each change of sign is a level above
    float N = 1. - r / q, best = 0.; if (N < .5 / q || N > 1. - .5 / q) return ink(0.); for (float t = 1.; t <= labels; t++) { if (abs(fract(t * p / q - N + .5) - .5) < .3 / q) { best = t; break; } if (abs(fract(-t * p / q - N + .5) - .5) < .3 / q) { best = -t; break; } }
    if (best == 0.) return ink(0.); return ink(pow(1. - exp(-2.6 * g), .9 / glow) * (best > 0. ? 1.12 : 1.12 * sides)); }`,
});
figure({
  id: "branched-flow", name: "Branched flow of electrons", family: "Matter and cosmos", kind: "plane", palette: "gold", view: { x: 0, y: 0, width: 2, height: 2 },
  text: "Electrons leave one point and cross a landscape of very low hills. None is stopped, yet they gather into branches, like a river.",
  tex: "\\begin{aligned}m\\,\\ddot{\\mathbf r}&=-\\nabla V(\\mathbf r)\\\\\\langle V(\\mathbf r)V(\\mathbf r')\\rangle&=(\\varepsilon E)^2\\,\\mathrm e^{-|\\mathbf r-\\mathbf r'|^2/\\ell^2}\\end{aligned}", source: "Mark Topinka, Brian LeRoy, Robert Westervelt, Eric Heller and others, 2001",
  more: [
    "The hills are about a tenth of the energy of the electrons. Each bends the path by a small angle, but the bends add up, and rays that were neighbours cross: along these lines the flow is strongest. Here each electron is a ray of classical mechanics; interference is left out.",
    "In 2001 a team at Harvard mapped the current in a thin sheet of electrons with the tip of a microscope. A smooth fan was expected; narrow branches came out. The same happens to tsunamis: small rises of the ocean floor are enough to gather their energy into branches, far from the earthquake.",
  ],
  links: [["Coherent branched flow in a two-dimensional electron gas, Mark Topinka and others, 2001", "https://arxiv.org/abs/cond-mat/0010348", true], ["Branched flow, Eric Heller, Ragnar Fleischmann and Tobias Kramer, 2021", "https://arxiv.org/abs/1910.07086", true]],
  params: { hills: [10, 2, 25, .5, "Height of the hills, in % of the energy"], size_: [.055, .03, .2, .005, "Size of the hills ℓ"], from: [0, 0, 1, 1, "Source", ["A point", "A line"]], glow: [1, .4, 2, .05, "Contrast"] },
  lucky: r => { const from = r() < .65 ? 0 : 1, size_ = .035 + (from ? .1 : .05) * r(); return { from, size_, hills: Math.min(25, 100 * (size_ / (.2 + .15 * r())) ** 1.5), glow: .8 + .5 * r() }; }, // the first branches appear at a distance that goes as ℓ (E / V)^⅔
  *draw(c) {
    const { hills, size_, from, glow } = c.p, n = 384, side = 2.4, cell = side / n, s = size_ / 2 / cell, w = Math.ceil(3.2 * s), core = Array.from({ length: 2 * w + 1 }, (_, i) => Math.exp(-((i - w) ** 2) / (2 * s * s)));
    let V = Float32Array.from({ length: n * n }, () => c.random() + c.random() + c.random() - 1.5); for (let way = 0; way < 2; way++) { const out = new Float32Array(n * n); for (let j = 0; j < n; j++) { for (let i = 0; i < n; i++) { let sum = 0; for (let k = -w; k <= w; k++) sum += core[k + w] * V[j * n + (i + k + n * 9) % n]; out[i * n + j] = sum; } if (c.late()) { c.progress(.1 * (way + j / n) / 2); yield; } } V = out; }
    let v2 = 0; for (const v of V) v2 += v * v; const k = hills / 200 / Math.sqrt(v2 / n / n), fx = new Float32Array(n * n), fy = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { fx[j * n + i] = -k * (V[j * n + (i + 1) % n] - V[j * n + (i + n - 1) % n]) / 2 / cell; fy[j * n + i] = -k * (V[(j + 1) % n * n + i] - V[(j + n - 1) % n * n + i]) / 2 / cell; }
    const across = c.w / Math.min(c.w, c.h), high = c.h / Math.min(c.w, c.h), corner = Math.hypot(across, high); // half the sides of the sheet: a long one is filled too
    const plate = c.cloud(), rays = Math.round((c.fast ? 2500 : 48000) * Math.max(.6, Math.sqrt(c.mega / across / high))), step = Math.min(.004, 1 / c.k), steps = Math.ceil((from ? 1.2 + 1.1 * across : 1.17 * corner) / step), one = (from ? 2.3 : 1.65) / step, far = Math.max(3, 1.5 * corner * corner), all = from ? Math.ceil(rays * Math.max(1, .96 * high)) : rays, both = from && across > 1.1 ? 2 : 1, force = [0, 0];
    const push = (x, y) => { const a = (x / cell + 5 * n + n / 2) % n, b = (y / cell + 5 * n + n / 2) % n, i = Math.floor(a), j = Math.floor(b), u = a - i, t = b - j, i1 = (i + 1) % n, j1 = (j + 1) % n, A = (1 - u) * (1 - t), B = u * (1 - t), C = (1 - u) * t, D = u * t, p = j * n, r = j1 * n; force[0] = A * fx[p + i] + B * fx[p + i1] + C * fx[r + i] + D * fx[r + i1]; force[1] = A * fy[p + i] + B * fy[p + i1] + C * fy[r + i] + D * fy[r + i1]; };
    for (let i = 0; i < all * both; i++) { const n = i % all, a = ((n < rays ? n : (n - rays) % 2 ? n - (n - rays >> 1) - 1 : -1 - (n - rays >> 1)) + c.random()) / rays; let x = from ? -1.1 : 0, y = from ? 2.4 * a - 1.2 : 0, p = from ? i < all ? 1 : -1 : Math.cos(TAU * a), q = from ? 0 : Math.sin(TAU * a); push(x, y); // energy 1/2, speed 1; on a wide sheet, the line sends electrons both ways
      { const t = c.random() * step; x += t * p; y += t * q; plate.add(x, y, 1); } for (let j = 0; j < steps; j++) { p += step / 2 * force[0]; q += step / 2 * force[1]; x += step * p; y += step * q; push(x, y); p += step / 2 * force[0]; q += step / 2 * force[1]; plate.add(x + (c.random() - .5) / c.k, y + (c.random() - .5) / c.k, 1 - .75 * Math.min(1, j / one)); if (x * x + y * y > far) break; }
      if (!(i & 31) && c.late()) { c.progress(.1 + .9 * i / all / both); if (!(i & 4095)) plate.show({ power: 2 * glow }); yield; } }
    plate.show({ power: 2 * glow });
  },
});
/** Bessel functions of order zero, J and Y, in one table: their series near the origin, their asymptotic form far away. */
const besselTable = (() => { let made = null; const step = .02, count = 12000;
  const both = x => { if (x < 12) { let t = 1, J = 1, S = 0, H = 0; for (let k = 1; k < 60; k++) { t *= -x * x / 4 / (k * k); H += 1 / k; J += t; S -= t * H; } return [J, 2 / Math.PI * ((Math.log(x / 2) + .5772156649015329) * J + S)]; }
    let P = 0, Q = 0, a = 1; for (let k = 0; k < 12; k++) { const s = [1, -1, -1, 1][k % 4]; if (k % 2) Q += s * a; else P += s * a; a *= (2 * k + 1) ** 2 / (8 * (k + 1) * x); } const w = x - Math.PI / 4, m = Math.sqrt(2 / Math.PI / x); return [m * (P * Math.cos(w) - Q * Math.sin(w)), m * (P * Math.sin(w) + Q * Math.cos(w))]; };
  return { both, at(x, out, i) { made ??= (() => { const t = new Float64Array(2 * count); for (let i = 0; i < count; i++) { const [J, Y] = both(Math.max(1e-6, i * step)); t[2 * i] = J; t[2 * i + 1] = Y; } return t; })(); if (x < .3) { const v = both(Math.max(x, .02)); out[i] = v[0]; out[i + 1] = v[1]; return; } const k = Math.min(count - 2, x / step), n = Math.floor(k), f = k - n; out[i] = made[2 * n] * (1 - f) + made[2 * n + 2] * f; out[i + 1] = made[2 * n + 1] * (1 - f) + made[2 * n + 3] * f; } }; })();
/** Electron waves among n atoms that each scatter one round wave of strength s: the matrix that gives, from the wave at the atoms, the waves they send. */
function scatterers(X, Y, k, s) {
  const n = X.length, M = Array.from({ length: n }, () => new Float64Array(4 * n)), h = [0, 0]; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { if (i === j) { M[i][2 * j] = 1; continue; } besselTable.at(k * Math.hypot(X[i] - X[j], Y[i] - Y[j]), h, 0); M[i][2 * j] = -s * h[0]; M[i][2 * j + 1] = -s * h[1]; } M[i][2 * n + 2 * i] = s; }
  for (let c = 0; c < n; c++) { let b = c; for (let i = c + 1; i < n; i++) if (Math.hypot(M[i][2 * c], M[i][2 * c + 1]) > Math.hypot(M[b][2 * c], M[b][2 * c + 1])) b = i; [M[c], M[b]] = [M[b], M[c]]; const R = M[c], a = R[2 * c], d = R[2 * c + 1], q = a * a + d * d; for (let j = 0; j < 2 * n; j++) { const u = R[2 * j], v = R[2 * j + 1]; R[2 * j] = (u * a + v * d) / q; R[2 * j + 1] = (v * a - u * d) / q; }
    for (let i = 0; i < n; i++) { if (i === c) continue; const W = M[i], u = W[2 * c], v = W[2 * c + 1]; if (u || v) for (let j = c; j < 2 * n; j++) { W[2 * j] -= u * R[2 * j] - v * R[2 * j + 1]; W[2 * j + 1] -= u * R[2 * j + 1] + v * R[2 * j]; } } }
  return M.map(r => r.subarray(2 * n));
}
/** Density of electrons at (x, y), 1 on the bare metal. */
function corralDensity(X, Y, k, T, x, y, H) {
  const n = X.length; for (let i = 0; i < n; i++) besselTable.at(k * Math.hypot(x - X[i], y - Y[i]), H, 2 * i); let sum = 0;
  for (let i = 0; i < n; i++) { const t = T[i], a = H[2 * i], b = H[2 * i + 1]; let u = 0, v = 0; for (let j = 0; j < i; j++) { u += t[2 * j] * H[2 * j] - t[2 * j + 1] * H[2 * j + 1]; v += t[2 * j] * H[2 * j + 1] + t[2 * j + 1] * H[2 * j]; } u = 2 * u + t[2 * i] * a - t[2 * i + 1] * b; v = 2 * v + t[2 * i] * b + t[2 * i + 1] * a; sum += a * u - b * v; }
  return 1 + sum;
}
figure({
  id: "quantum-corral", name: "Quantum corral", family: "Matter and cosmos", kind: "space", palette: "copper", turn: [.5, .98], coarse: true,
  text: "Iron atoms set down one by one on copper. The electrons of the surface, shut inside, make rings like those of a drum.",
  tex: "\\begin{aligned}\\frac{\\rho(\\mathbf r)}{\\rho_0}&=1+\\mathrm{Re}\\sum_{i,j}H(\\mathbf r,\\mathbf r_i)\\,T_{ij}\\,H(\\mathbf r_j,\\mathbf r)\\\\H(\\mathbf r,\\mathbf r')&=H_0^{(1)}\\!\\left(k|\\mathbf r-\\mathbf r'|\\right)\\end{aligned}", source: "Michael Crommie, Christopher Lutz and Donald Eigler, 1993; calculation of Eric Heller and others, 1994",
  more: [
    "On this face of copper some electrons are free to run along the surface only. Each iron atom sends part of their wave back and lets the rest be lost in the metal: 48 atoms make a leaky box. The relief is the density of electrons, which the microscope follows with its tip.",
    "The first corral had a radius of 71.3 ångströms; the atoms had been placed one by one at 4 kelvins. In 2000 the same laboratory built an ellipse and set a cobalt atom at one focus: its signature appeared at the other focus too, where there was no atom.",
  ],
  links: [["Scattering and absorption of surface electron waves in quantum corrals, Eric Heller and others, 1994", "https://www.nature.com/articles/369464a0", false], ["Theory of quantum corrals and quantum mirages, Gregory Fiete and Eric Heller, 2003", "https://arxiv.org/abs/cond-mat/0211607", true], ["Quantum mirages formed by coherent projection of electronic structure, Hari Manoharan, Christopher Lutz and Donald Eigler, 2000", "https://www.nature.com/articles/35000508", false]],
  params: { atoms: [48, 6, 72, 1, "Atoms"], shape: [0, 0, 3, 1, "Shape", ["Circle", "Ellipse", "Stadium", "Triangle"]], radius: [71, 30, 110, 1, "Radius, in ångströms"], wave: [30, 18, 60, 1, "Wavelength of the electrons, in ångströms"], height: [1, .2, 2, .05, "Relief"] },
  lucky: r => ({ atoms: 24 + 48 * r(), shape: 4 * r() - .5, radius: 55 + 50 * r(), wave: 22 + 18 * r(), height: .6 + r() }),
  *build(b) {
    const { atoms: n, shape, radius: R, wave, height } = b.p, k = TAU / wave, rim = f => { const C = Math.cos(f), S = Math.sin(f); if (shape === 1) return 1 / Math.hypot(C / 1.22, S / .82); if (shape === 2) { const w = .62, l = .6, t = w / Math.max(1e-9, Math.abs(S)); if (t * Math.abs(C) <= l) return t; const u = l * Math.abs(C); return u + Math.sqrt(Math.max(0, u * u - l * l + w * w)); } if (shape === 3) { const s = TAU / 3, g = ((f - .785) % s + s / 2 + s) % s - s / 2; return .72 / Math.cos(g); } return 1; };
    // the atoms, at equal steps along the edge
    const E = [], at = [0]; for (let i = 0; i <= 2000; i++) { const f = TAU * i / 2000, r = rim(f); E.push([r * Math.cos(f), r * Math.sin(f)]); if (i) at.push(at[i - 1] + Math.hypot(E[i][0] - E[i - 1][0], E[i][1] - E[i - 1][1])); }
    const X = [], Y = []; for (let i = 0, j = 0; i < n; i++) { const s = at[2000] * i / n; while (at[j + 1] < s) j++; const t = (s - at[j]) / (at[j + 1] - at[j]); X.push(R * (E[j][0] + t * (E[j + 1][0] - E[j][0]))); Y.push(R * (E[j][1] + t * (E[j + 1][1] - E[j][1]))); }
    const T = scatterers(X, Y, k, -.5), H = new Float64Array(2 * n), nr = b.fast ? 40 : 170, nf = b.fast ? 72 : 320, out = 1.42, P = [], tint = [], index = [], up = 13 * height; // −1/2: an atom that swallows the wave it does not send back
    const put = (x, y) => { let near = 1e9; for (let i = 0; i < n; i++) near = Math.min(near, Math.hypot(x - X[i], y - Y[i])); const d = corralDensity(X, Y, k, T, x, y, H), bump = Math.exp(-near * near / 14), v = Math.min(2.6, d); P.push(x, up * (v * (1 - bump) + 1 * bump + 1.25 * bump), y); tint.push(Math.min(1, .08 + .44 * v * (1 - bump) + .92 * bump)); };
    put(0, 0); for (let i = 1; i <= nr; i++) { for (let j = 0; j < nf; j++) { const f = TAU * j / nf, r = R * out * i / nr * rim(f) ; put(r * Math.cos(f), r * Math.sin(f)); } if (b.late()) { b.progress(i / nr); yield; } }
    for (let j = 0; j < nf; j++) { const a = (j + 1) % nf; index.push(0, 1 + a, 1 + j); for (let i = 1; i < nr; i++) { const p = 1 + (i - 1) * nf, q = p + nf; index.push(p + j, p + a, q + j, p + a, q + a, q + j); } }
    b.mesh(P, index, tint, { rough: .32, metal: .25, varnish: .5 });
  },
});
/** A charge in the field of a dipole that points down: the rule of Boris, which keeps the speed exactly. Lengths in units of the first distance, `bend` the radius of its turn there. */
function trapped(bend, pitch, start, rounds, most, turn = .28) {
  let x = Math.cos(start), y = 0, z = Math.sin(start), u = 0, v = Math.cos(pitch), w = 0; const s = Math.sin(pitch); u = s * Math.cos(start); w = s * Math.sin(start);
  const B = (x, y, z) => { const r2 = x * x + y * y + z * z, r = Math.sqrt(r2), k = 1 / (bend * r2 * r); return [-3 * y * x / r2 * k, (1 - 3 * y * y / r2) * k, -3 * y * z / r2 * k]; }, path = [], along = []; let round = 0, last = Math.atan2(z, x);
  for (let i = 0; i < most && Math.abs(round) < rounds * TAU; i++) { const f = B(x, y, z), b = Math.hypot(...f), h = turn / b; { path.push([x, y, z]); along.push((u * f[0] + v * f[1] + w * f[2]) / b); }
    x += h / 2 * u; y += h / 2 * v; z += h / 2 * w; const m = B(x, y, z), t = m.map(q => q * h / 2), n = 2 / (1 + t[0] ** 2 + t[1] ** 2 + t[2] ** 2), a = u + v * t[2] - w * t[1], c = v + w * t[0] - u * t[2], d = w + u * t[1] - v * t[0]; u += n * (c * t[2] - d * t[1]); v += n * (d * t[0] - a * t[2]); w += n * (a * t[1] - c * t[0]); x += h / 2 * u; y += h / 2 * v; z += h / 2 * w;
    const g = Math.atan2(z, x); let e = g - last; if (e > Math.PI) e -= TAU; if (e < -Math.PI) e += TAU; round += e; last = g; }
  return { path, along, end: [x, y, z, u, v, w] };
}
figure({
  id: "radiation-belt", name: "Caught by the Earth", family: "Matter and cosmos", kind: "space", palette: "lagoon", turn: [.4, .5], coarse: true,
  text: "One proton in the magnetic field of the Earth. It winds round a line of force, bounces before the poles, and drifts round the globe.",
  tex: "\\dot{\\mathbf p}=q\\,\\mathbf v\\times\\mathbf B,\\qquad\\mathbf B=\\frac{\\mu_0}{4\\pi}\\,\\frac{3(\\mathbf m\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf m}{r^3}", source: "Carl Størmer, 1907; found in space by James Van Allen, 1958",
  more: [
    "Three movements in one: a fast circle round the line of force, a bounce between two mirrors where the field grows stronger, and a slow drift round the globe, westwards for a proton. The first picture is that of a proton of about 20 MeV, three Earth radii from the centre; its circles are about 220 km in radius over the equator, and 100 where it turns back.",
    "Carl Størmer studied such paths by hand, to explain the aurora, and described a trapped one in 1907. Fifty years later the counters that James Van Allen had put aboard the first American satellites found the particles themselves.",
  ],
  links: [["Carl Størmer, Biographical Encyclopedia of Astronomers", "https://mathshistory.st-andrews.ac.uk/BEA/stormer_bea.pdf", true], ["Trajectories of charged particles trapped in Earth's magnetic field, Kaan Öztürk, 2012", "https://arxiv.org/abs/1112.3487", true], ["A short history of Earth's radiation belts, NASA", "https://www.nasa.gov/history/a-short-history-of-earths-radiation-belts/", true]],
  params: { shell: [3, 2, 6, .1, "Distance, in radii of the Earth"], bend: [.03, .03, .07, .005, "Size of the small circles"], pitch: [22, 20, 88, 1, "Angle with the line of force, in degrees"], rounds: [1, .25, 1, .05, "Turns round the Earth"], width: [1, .4, 2.5, .1, "Thickness"] },
  lucky: r => ({ shell: 2.2 + 2.2 * r(), bend: .03 + .03 * r(), pitch: 20 + 28 * r(), rounds: r() < .8 ? 1 : .5 + .4 * r(), width: .8 + .8 * r() }),
  build(b) {
    const { shell, bend, pitch, rounds, width } = b.p, { path, along } = trapped(bend, pitch * Math.PI / 180, 4.3, rounds, 80000, b.fast ? .8 : .28);
    b.tube(path, .0055 * width, { sides: b.fast ? 3 : 6, tint: t => 1 - .62 * Math.abs(along[Math.min(along.length - 1, Math.round(t * (along.length - 1)))]) });
    b.surface((u, v) => [Math.cos(u) * Math.cos(v) / shell, Math.sin(v) / shell, Math.sin(u) * Math.cos(v) / shell], [0, TAU, 96], [-Math.PI / 2, Math.PI / 2, 48], { tint: () => .3, rough: .6 });
  },
});
figure({
  id: "bubble-chamber", name: "Bubble chamber", family: "Matter and cosmos", kind: "plane", palette: "glacier", seed: 18, view: { x: 0, y: 0, width: 100, height: 100 },
  text: "Charged particles leave a thread of bubbles in liquid hydrogen. A magnet curls them; the electrons, lightest of all, end in spirals.",
  tex: "r=\\frac{p}{qB},\\qquad-\\frac{\\mathrm dE}{\\mathrm ds}=\\frac{\\kappa}{\\beta^2},\\qquad\\beta=\\frac{pc}{E}", source: "Donald Glaser, 1952. Simulated here: no picture of a laboratory is used",
  more: [
    "The liquid is hotter than its boiling point and boils first where a particle has just passed. The curve gives the momentum, the number of bubbles the speed. A fast electron loses about the same energy on every centimetre, so each turn is smaller than the last in the same ratio: a logarithmic spiral.",
    "A pair of opposite spirals born from nothing is a gamma ray turned into an electron and a positron. Donald Glaser, before his calculations, also warmed bottles of beer, ginger ale and soda water next to a radioactive source: they foamed as usual. His first chambers, of glass, held a few cubic centimetres of ether.",
  ],
  links: [["Elementary particles and bubble chambers, Nobel lecture, Donald Glaser, 1960", "https://www.nobelprize.org/uploads/2017/05/glaser-lecture.pdf", true]],
  params: { field: [1.6, .2, 3, .05, "Magnetic field, in teslas"], beam: [9, 1, 24, 1, "Tracks of the beam"], stars: [3, 0, 8, 1, "Collisions"], pairs: [9, 0, 30, 1, "Electrons knocked out or created"], loss: [.29, .1, .8, .01, "Energy lost κ, in MeV a centimetre"], size_: [1, .4, 2.5, .1, "Bubbles"] },
  lucky: r => ({ field: .8 + 1.5 * r(), beam: 4 + 9 * r(), stars: 2 + 4 * r(), pairs: 6 + 14 * r(), loss: .18 + .3 * r(), size_: .8 + .8 * r() }),
  *draw(c) {
    const { field, beam, stars, pairs, loss, size_ } = c.p, N = 28, bins = Array.from({ length: N }, () => []), todo = [], ME = .511, MU = 105.66, PI = 139.57, MP = 938.27, norm = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(TAU * r());
    const short = Math.min(c.w, c.h), W = 50 * c.w / short + 4, H = 50 * c.h / short + 4, far = 1.18 * Math.hypot(W, H), grain = randomFrom(c.seed + 101); let r = c.random; // the chamber is as large as the sheet; every track has its own chance, so that a longer sheet shows the same picture and more
    const start = (x, y, a, p, m, q, line) => todo.push([x, y, a, p, m, q, line, Math.floor(1e6 * r())]);
    const knock = (x, y, a) => { const T = 4 / (1 - .939 * r()), side = r() < .5 ? 1 : -1; start(x, y, a + side * Math.acos(Math.sqrt(T / (T + 2 * ME))), Math.sqrt(T * T + 2 * T * ME), ME, -1); }; // 66 MeV at most: all that such a kaon can give to an electron
    const pair = (x, y, a) => { const E = 25 - 60 * Math.log(1 - r()), f = .2 + .6 * r(); start(x, y, a, E * f, ME, -1); start(x, y, a, E * (1 - f), ME, 1); };
    // the beam: negative kaons of 4 GeV/c, from the left
    const hit = Math.min(1, stars / beam), lines = Array.from({ length: beam }, (_, i) => ({ x: -62, y: -46 + 92 * (i + .15 + .7 * r()) / beam, a: .02 * norm(r), stop: Math.floor((i + .5) * hit) !== Math.floor((i - .5) * hit) ? -38 + 70 * r() : 1e9, trail: [] })), events = []; for (const l of lines) start(l.x, l.y, l.a, 4000, 493.7, -1, l);
    for (let sown = false; todo.length || !sown;) {
      if (!todo.length) { // then the electrons knocked out of the beam, and the pairs made by gamma rays that come from the collisions
        sown = true; r = c.random; for (let i = 0; i < pairs; i++) { if (i % 2) { const { trail } = lines[Math.floor(r() * beam)], n = Math.min(trail.length - 1, Math.floor((18 + 80 * r()) / .3)); knock(...trail[n]); } else { const o = events.length ? events[i % events.length] : [-70, 0], x = -40 + 80 * r(), y = -40 + 80 * r(); pair(x, y, Math.atan2(y - o[1], x - o[0])); } }
        for (let i = 0; i < beam * (H / 54 - 1); i++) start(-62, (i % 2 ? 1 : -1) * (46 + 92 * ((i >> 1) + .15 + .7 * r()) / beam), .02 * norm(r), 4000, 493.7, -1); if (W > 60) for (const l of lines) start(l.x, l.y, l.a + Math.PI, 4000, 493.7, 1); // beyond the square: more of the beam, and where it came from
        for (let i = 0; i < pairs / 2 * (W * H / 2916 - 1); i++) { const u = (r() < .5 ? 1 : -1) * (50 + (Math.max(W, H) - 54) * r()), v = -40 + 80 * r(), [x, y] = W > H ? [u, v] : [v, u], o = events[0] ?? [-70, 0]; pair(x, y, Math.atan2(y - o[1], x - o[0])); } continue; }
      let [x, y, a, p, m, q, line, seed] = todo.pop(), s = 0; r = randomFrom(seed);
      for (let i = 0; i < 40000; i++) { const R = p / (2.998 * field), E = Math.hypot(p, m), b2 = p * p / (E * E), h = Math.min(.3, .05 * R, .25 * (E - m) * b2 / loss + .004); line?.trail.push([x, y, a]); x += h * Math.cos(a); y += h * Math.sin(a); a -= q * h / R; s += h; const e = E - loss / b2 * h; if (e <= m + .02) { p = 0; break; } p = Math.sqrt(e * e - m * m); if (Math.hypot(x, y) > far || s > 900) break;
        if (Math.abs(x) < W && Math.abs(y) < H) { const t = Math.min(1, Math.max(.3, 1.04 - .15 * Math.log10(Math.max(1, p)))), n = (c.fast ? 1.5 : 9) * h * Math.min(3.5, 1 / b2), k = Math.floor(n + grain()), bin = bins[Math.min(N - 1, Math.floor(t * N))]; for (let j = 0; j < k; j++) { const u = h * grain(); bin.push(x - u * Math.cos(a) + .03 * norm(grain), y - u * Math.sin(a) + .03 * norm(grain), .055 * (.7 + .6 * grain())); } }
        if (line && x > line.stop) { events.push([x, y]); const prongs = 4 + 2 * Math.floor(3 * r()); for (let j = 0; j < prongs; j++) { const f = a + (j % 2 ? 1 : -1) * (.05 + 1.1 * r() ** 1.6) * (r() < .15 ? 2.4 : 1), P = 90 - 420 * Math.log(1 - .98 * r()); start(x, y, f, P, r() < .4 && j === 1 ? MP : PI, j % 2 ? 1 : -1); } break; } } // as many charges of each sign as before, and one proton at most
      if (p === 0 && m === PI && q > 0) start(x, y, TAU * r(), 29.8, MU, 1); if (p === 0 && m === MU) start(x, y, TAU * r(), 52.8 * Math.sqrt(.25 + .75 * r()), ME, q); // a pion at rest gives a muon, always of the same speed; the muon gives an electron
      if (c.late()) yield; }
    const g = c.g, least = .4 / c.k; for (let i = 0; i < N; i++) { const q = bins[i]; g.fillStyle = c.ink((i + .5) / N); for (let j = 0; j < q.length;) { g.beginPath(); for (const end = Math.min(q.length, j + 240); j < end; j += 3) { const R = Math.max(least, size_ * 2.8 * q[j + 2]); g.moveTo(q[j] + R, q[j + 1]); g.arc(q[j], q[j + 1], R, 0, TAU); } g.fill(); if (c.late()) { c.progress((i + j / q.length) / N); yield; } } }
  },
});
figure({
  id: "quasicrystal-diffraction", name: "Diffraction of a quasicrystal", family: "Matter and cosmos", kind: "plane", palette: "ember", view: { x: 0, y: 0, width: 2, height: 2 },
  text: "Electrons sent through a crystal that should not exist. Sharp spots mean order; ten of them round the centre forbid any repetition.",
  tex: "\\begin{aligned}I(\\mathbf k)&\\propto\\left|\\int_W\\mathrm e^{\\mathrm i\\mathbf k^\\star\\cdot\\mathbf y}\\,\\mathrm d^2y\\right|^2\\\\\\mathbf k&=\\sum_{j=0}^3n_j\\mathbf e_j,\\qquad\\mathbf k^\\star=\\sum_{j=0}^3n_j\\mathbf e_j^\\star\\end{aligned}", source: "Dan Shechtman, Ilan Blech, Denis Gratias and John Cahn, 1984; calculation: Veit Elser, 1985",
  more: [
    "A crystal that repeats regularly can show 2, 4 or 6 like spots round the centre, never ten. On 8 April 1982 Dan Shechtman counted ten, in an alloy of aluminium and manganese. A first journal refused the article at once; it appeared in November 1984, and the Nobel Prize came in 2011.",
    "The atoms are in perfect order, yet never repeat. The calculation finds them as a slice through a regular lattice of four dimensions: the width of the slice, W, decides how bright each spot is. Nature had been first: a meteorite from Khatyrka, in the far east of Russia, holds a crystal with ten spots.",
  ],
  links: [["Quasicrystals, National Institute of Standards and Technology", "https://nvlpubs.nist.gov/nistpubs/sp958-lide/html/300-302.html", true], ["Crystals of golden proportions, The Nobel Prize in Chemistry 2011", "https://www.nobelprize.org/prizes/chemistry/2011/popular-information/", true], ["Mathematical diffraction of aperiodic structures, Michael Baake and Uwe Grimm, 2012", "https://arxiv.org/abs/1205.3633", true]],
  params: { order: [1, 0, 2, 1, "Symmetry", ["8 spots", "10 spots", "12 spots"]], wide: [46, 20, 60, 1, "Width of the pattern"], exposure: [4.6, 2, 6, .1, "Exposure, in powers of ten"], spots: [1, .4, 1.5, .05, "Size of the spots"], turn_: [0, 0, 45, 1, "Turn, in degrees"] },
  lucky: r => ({ order: 3 * r() - .5, wide: 30 + 28 * r(), exposure: 3.4 + 2 * r(), spots: .75 + .55 * r(), turn_: r() < .6 ? 0 : 45 * r() }),
  *draw(c) {
    const { order, wide, exposure, spots, turn_ } = c.p, N = [8, 10, 12][order], hop = [3, 3, 5][order], g = c.g, w = TAU / N, A = turn_ * Math.PI / 180, basis = [0, 1, 2, 3].map(j => [Math.cos(w * j), Math.sin(w * j), Math.cos(w * hop * j), Math.sin(w * hop * j)]);
    const M = basis.map((r, i) => [...r, ...[0, 1, 2, 3].map(j => +(i === j))]); for (let i = 0; i < 4; i++) { let b = i; for (let k = i + 1; k < 4; k++) if (Math.abs(M[k][i]) > Math.abs(M[b][i])) b = k; [M[i], M[b]] = [M[b], M[i]]; const d = M[i][i]; M[i] = M[i].map(v => v / d); for (let k = 0; k < 4; k++) if (k !== i) { const f = M[k][i]; M[k] = M[k].map((v, q) => v - f * M[i][q]); } }
    const dual = [0, 1, 2, 3].map(j => [0, 1, 2, 3].map(i => TAU * M[i][4 + j])), R = .5 / Math.sin(Math.PI / N), K = wide / 2 * 1.02 * Math.hypot(c.w, c.h) / Math.min(c.w, c.h), deep = 44, S = Math.ceil((K + deep) / TAU), found = []; // the window W: the regular polygon of N sides of length 1
    const window_ = (x, y) => { const k2 = x * x + y * y; if (k2 < 1e-9) return 1; let a = 0, b = 0; for (let j = 0; j < N; j++) { const f = w * (j + .5), h = w * (j + 1.5), X = R * Math.cos(f), Y = R * Math.sin(f), U = R * Math.cos(h) - X, V = R * Math.sin(h) - Y, m = (x * U + y * V) / 2, q = x * (X + U / 2) + y * (Y + V / 2), z = (x * V - y * U) * (Math.abs(m) < 1e-6 ? 1 : Math.sin(m) / m); a += z * Math.sin(q); b += z * Math.cos(q); } return (a * a + b * b) / (k2 * k2 * (N / 2 * R * R * Math.sin(w)) ** 2); };
    for (let i = -S; i <= S; i++) { for (let j = -S; j <= S; j++) for (let k = -S; k <= S; k++) for (let l = -S; l <= S; l++) { const x = i * dual[0][0] + j * dual[1][0] + k * dual[2][0] + l * dual[3][0], y = i * dual[0][1] + j * dual[1][1] + k * dual[2][1] + l * dual[3][1]; if (x * x + y * y > K * K) continue; const u = i * dual[0][2] + j * dual[1][2] + k * dual[2][2] + l * dual[3][2], v = i * dual[0][3] + j * dual[1][3] + k * dual[2][3] + l * dual[3][3]; if (u * u + v * v > deep * deep) continue; const t = 1 + Math.log10(window_(u, v) + 1e-12) / exposure; if (t > .02) found.push([x, y, t]); } if (c.late()) { c.progress(.7 * (i + S) / 2 / S); yield; } }
    found.sort((a, b) => a[2] - b[2]); const C = Math.cos(A) * 2 / wide, Z = Math.sin(A) * 2 / wide; for (let i = 0; i < found.length; i++) { const [x, y, t] = found[i], X = C * x - Z * y, Y = Z * x + C * y, r = (.0064 + .088 * t ** 2.2) * spots * 46 / wide, f = g.createRadialGradient(X, Y, 0, X, Y, r); f.addColorStop(0, c.ink(Math.min(1, .35 + .75 * t))); f.addColorStop(.45, c.ink(.25 + .7 * t, .95)); f.addColorStop(.62, c.ink(.15 + .5 * t, .5)); f.addColorStop(1, c.ink(.1 + .4 * t, 0)); g.fillStyle = f; g.fillRect(X - r, Y - r, 2 * r, 2 * r); if (!(i & 255) && c.late()) { c.progress(.7 + .3 * i / found.length); yield; } }
  },
});
/** The Fourier transform of a square of n × n complex numbers, n a power of two, in place. */
function* squareFourier(re, im, n, c) {
  const line = (o, d) => { for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const p = o + i * d, q = o + j * d; let t = re[p]; re[p] = re[q]; re[q] = t; t = im[p]; im[p] = im[q]; im[q] = t; } }
    for (let s = 2; s <= n; s <<= 1) { const a = TAU / s, C = Math.cos(a), S = Math.sin(a), h = s >> 1; for (let i = 0; i < n; i += s) { let u = 1, v = 0; for (let k = 0; k < h; k++) { const p = o + (i + k) * d, q = p + h * d, x = re[q] * u - im[q] * v, y = re[q] * v + im[q] * u; re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y; const t = u * C - v * S; v = u * S + v * C; u = t; } } } };
  for (let i = 0; i < n; i++) { line(i * n, 1); if (c.late()) yield; } for (let i = 0; i < n; i++) { line(i, n); if (c.late()) yield; }
}
figure({
  id: "cosmic-web", name: "Cosmic web", family: "Matter and cosmos", kind: "plane", palette: "dusk", view: { x: 0, y: 0, width: 2, height: 2 }, play: "time",
  text: "Matter, almost even at first, keeps the direction of its first push. It folds into sheets, threads and knots, where galaxies light up.",
  tex: "\\begin{aligned}\\mathbf x&=\\mathbf q-D(t)\\,\\nabla\\Phi(\\mathbf q)\\\\\\rho&=\\frac{\\bar\\rho}{\\left|\\det\\left(\\delta_{ij}-D\\,\\partial_i\\partial_j\\Phi\\right)\\right|}\\end{aligned}", source: "Yakov Zeldovich, 1970",
  more: [
    "Yakov Zeldovich's idea takes one line: let every grain of matter go on along its first push. Where neighbours catch up with one another the density soars, first along sheets, then along threads, last in knots. The voids between them empty out.",
    "This is the universe on scales of many millions of light years, here in two dimensions. The rule holds until the paths cross; later, gravity keeps together what the drawing lets through. The bright net on the floor of a swimming pool is made in the same way: the push is then given to light, by the waves of the surface.",
  ],
  links: [["Gravitational instability: an approximate theory for large density perturbations, Yakov Zeldovich, 1970", "https://articles.adsabs.harvard.edu/pdf/1970A%26A.....5...84Z", true], ["The Zeldovich approximation: key to understanding cosmic web complexity, Johan Hidding, Sergei Shandarin and Rien van de Weygaert, 2014", "https://arxiv.org/abs/1311.7134", true], ["How filaments are woven into the cosmic web, Richard Bond, Lev Kofman and Dmitry Pogosyan, 1996", "https://arxiv.org/abs/astro-ph/9512141", true]],
  params: { time: [1.2, .2, 2.5, .05, "Growth D"], small: [18, 4, 40, 1, "Smallest folds, in waves across"], slope: [-1, -2, 1, .1, "Share of the small scales n"], glow: [1, .4, 2, .05, "Contrast"] },
  lucky: r => ({ time: .7 + 1.2 * r(), small: 7 + 27 * r(), slope: -1.6 + 1.8 * r(), glow: .8 + .5 * r() }),
  *draw(c) {
    const { time, small, slope, glow } = c.p, n = c.fast ? 128 : 512, side = 2.6, A = [], random = randomFrom(c.seed), F = [0, 1].map(() => [new Float64Array(n * n), new Float64Array(n * n)]); let v2 = 0;
    for (let s = 1; s <= 60; s++) for (let i = -s; i <= s; i++) for (let j = -s; j <= s; j++) { if (Math.max(Math.abs(i), Math.abs(j)) !== s) continue; const k2 = i * i + j * j, a = Math.sqrt(-2 * Math.log(1 - random())) * k2 ** (slope / 4) * Math.exp(-k2 / (small * small * 1.7)), f = TAU * random(); v2 += a * a / 2; A.push([i, j, a * Math.cos(f) / k2, a * Math.sin(f) / k2]); }
    for (const [i, j, a, b] of A) { const p = ((j + n) % n) * n + (i + n) % n; F[0][0][p] = -i * b; F[0][1][p] = i * a; F[1][0][p] = -j * b; F[1][1][p] = j * a; } for (const [re, im] of F) yield* squareFourier(re, im, n, c);
    const [[X], [Y]] = F, unit = time * side / TAU / Math.sqrt(v2); let push = 0; for (let i = 0; i < n * n; i++) push = Math.max(push, Math.abs(X[i]), Math.abs(Y[i])); // seen from near, only the matter that can come into the picture is followed, more finely
    const room = Math.min(side, Math.max(c.w, c.h) / c.k + 2 * unit * push), from = [c.x0 + c.w / 2 / c.k, c.y0 - c.h / 2 / c.k].map(v => room < side ? (v + (side - room) / 2) / side * n : 0), plate = c.cloud(), m = Math.round(Math.sqrt((c.fast ? 3e5 : 1.6e7) * Math.max(.3, c.mega * Math.min(c.w, c.h) / Math.max(c.w, c.h)))), cell = n / m * room / side, wide = side * c.k;
    for (let j = 0; j < m; j++) { for (let i = 0; i < m; i++) { const a = from[0] + (i + .2 + .6 * random()) * cell, b = from[1] + (j + .2 + .6 * random()) * cell; let p = Math.floor(a), q = Math.floor(b); const u = a - p, v = b - q; p = (p % n + n) % n; q = (q % n + n) % n; const p1 = (p + 1) % n, q0 = q * n, q1 = (q + 1) % n * n, w0 = (1 - u) * (1 - v), w1 = u * (1 - v), w2 = (1 - u) * v, w3 = u * v; let x = a / n * side + unit * (w0 * X[q0 + p] + w1 * X[q0 + p1] + w2 * X[q1 + p] + w3 * X[q1 + p1]), y = b / n * side + unit * (w0 * Y[q0 + p] + w1 * Y[q0 + p1] + w2 * Y[q1 + p] + w3 * Y[q1 + p1]); for (let F = (x - side / 2 - c.x0) * c.k - .5, G = (c.y0 - y + side / 2) * c.k - .5, f0 = F - wide * Math.floor((F + 1) / wide), g = G - wide * Math.floor((G + 1) / wide); g < c.h; g += wide) for (let f = f0; f < c.w; f += wide) { const s = Math.floor(f), t = Math.floor(g), e = f - s, h = g - t, o = t * c.w + s, N = plate.n, L = s >= 0, R = s < c.w - 1; if (t >= 0) { if (L) N[o] += (1 - e) * (1 - h); if (R) N[o + 1] += e * (1 - h); } if (t < c.h - 1) { if (L) N[o + c.w] += (1 - e) * h; if (R) N[o + c.w + 1] += e * h; } } } // the web repeats, so it covers a sheet of any shape; each grain is shared between four dots
      if (c.late()) { c.progress(j / m); yield; } }
    plate.show({ power: 2.2 * glow });
  },
});

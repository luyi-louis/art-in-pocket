// SPDX-License-Identifier: Apache-2.0
"use strict";
figure({
  id: "turing-patterns", name: "Turing patterns", family: "Physics and nature", kind: "simulation", palette: "lagoon",
  text: "Two substances spread at different speeds; one feeds on the other. Spots, stripes and mazes appear on their own.",
  tex: "\\partial_t u=D_u\\nabla^2u-uv^2+F(1-u),\\quad \\partial_t v=D_v\\nabla^2v+uv^2-(F+k)v", source: "Alan Turing, 1952; model of Peter Gray and Stephen Scott, 1984",
  params: { feed: [.037, .018, .055, .001, "Feed F"], kill: [.35, 0, 1, .05, "Kill k, from mazes to spots"] },
  lucky: r => { return { feed: .018 + .037 * r(), kill: r() }; },
  cells: 256, steps: 8000,
  // k is counted from the curve k = √F/2 − F, beyond which the even mixture is the only rest: patterns live along it
  glsl: `float k_() { return sqrt(feed) / 2. - feed - .0008 + kill * (.0063 - .2 * max(0., feed - .03)); }
  vec4 start(ivec2 c, vec2 q) { float v = 0.; for (int i = 0; i < 24; i++) { vec2 m = vec2(hash(vec2(i, 3)), hash(vec2(i, 17))), d = abs(q - m); d = min(d, 1. - d); if (length(d) < .012 + .02 * hash(vec2(i, 31))) v = .5; } return vec4(1. - v, v * (.8 + .4 * hash(q * 97.)), 0, 0); }
  vec4 step_(ivec2 c, float n) { vec4 s = at(c), l = -s + .2 * (at(c + ivec2(1, 0)) + at(c - ivec2(1, 0)) + at(c + ivec2(0, 1)) + at(c - ivec2(0, 1))) + .05 * (at(c + ivec2(1, 1)) + at(c - ivec2(1, 1)) + at(c + ivec2(1, -1)) + at(c - ivec2(1, -1)));
    float r = s.x * s.y * s.y; return vec4(s.x + .2097 * 4. * l.x * 1.19 - r + feed * (1. - s.x), s.y + .105 * 4. * l.y * 1.19 + r - (feed + k_()) * s.y, 0, 0); }
  vec3 paint(vec4 s, vec2 slope, vec2 q) { float relief = clamp(.5 + dot(slope, vec2(6, -8)), 0., 1.); return ink(clamp(1.15 - 1.25 * s.x + .12, 0., 1.) * .85 + .13 * relief) * (.82 + .36 * relief); }`,
});
figure({
  id: "hydrogen-orbitals", name: "Orbitals of hydrogen", family: "Physics and nature", kind: "shader", palette: "ember", view: { x: 0, y: 0, width: 2.05, height: 2.05 },
  text: "Where the electron of the simplest atom may be found, cut through the nucleus. Three whole numbers choose the shape.",
  tex: "\\psi_{n\\ell m}=R_{n\\ell}(r)\\,Y_\\ell^m(\\theta,\\phi),\\qquad\\hat H\\psi=-\\frac{E_1}{n^2}\\,\\psi", source: "Erwin Schrödinger, 1926",
  params: { n: [5, 1, 9, 1, "n"], l: [2, 0, 8, 1, "ℓ, below n"], m: [1, 0, 8, 1, "m, at most ℓ"], mix: [0, 0, 1, .05, "Mixture with the state next door"], glow: [1, .4, 2, .05, "Contrast"] },
  glsl: `float state_(vec2 q, float N, float L, float M) { // r in Bohr radii, u the cosine of the angle with the axis; recurrences of Laguerre and Legendre, kept in range by the scale
    float r = length(q), u = r > 0. ? q.y / r : 0., x = 2. * r / N, a = 1., b = 0., A = 2. * L + 1.; for (float k = 1.; k <= N - L - 1.; k++) { float c = ((2. * k - 1. + A - x) * a - (k - 1. + A) * b) / k; b = a; a = c; }
    float s = sqrt(max(0., 1. - u * u)), p = 1., o = 0.; for (float k = 1.; k <= M; k++) p *= s * sqrt((2. * k + 1.) / (2. * k)); // normalised as they climb
    for (float k = M + 1.; k <= L; k++) { float c = sqrt((4. * k * k - 1.) / (k * k - M * M)), d = sqrt(((k - 1.) * (k - 1.) - M * M) / (4. * (k - 1.) * (k - 1.) - 1.)), v = c * (u * p - (k > M + 1. ? d : 0.) * o); o = p; p = v; }
    float lognorm = 0.; for (float k = N - L; k <= N + L; k++) lognorm += log(max(k, 1.)); // (n + l)! / (n - l - 1)!
    return a * p * exp(-x / 2. + L * log(max(x, 1e-6)) - .5 * lognorm - .5 * log(2. * N) + 1.5 * log(2. / N)); }
  vec3 paint(vec2 p) { float N = n, L = min(l, N - 1.), M = min(m, L), R = N * (N + sqrt(max(0., N * N - L * (L + 1.)))) * 1.32 + 3.; vec2 q = p * R; float a = state_(q, N, L, M); if (mix > 0.) { float N2 = N + 1., L2 = L + 1.; a = a * cos(mix * PI / 4.) + state_(q, N2, L2, M) * sin(mix * PI / 4.); }
    float rho = a * a * R * R * R * 1.1; return ink(pow(1. - exp(-rho * .42), .62 / glow) * .98); }`,
});
figure({
  id: "chladni-figures", name: "Chladni figures", family: "Physics and nature", kind: "shader", palette: "gold", view: { x: 0, y: 0, width: 2, height: 2 }, play: "mix",
  text: "Sand on a plate that rings flees what moves and gathers on the lines at rest. Napoleon had a prize offered to have them explained.",
  tex: "\\cos\\frac{n\\pi x}2\\cos\\frac{m\\pi y}2+s\\,\\cos\\frac{m\\pi x}2\\cos\\frac{n\\pi y}2=0", source: "Ernst Chladni, 1787; Sophie Germain, 1816; here in the form of Walther Ritz, 1909, at first order",
  params: { n: [7, 0, 16, 1, "n"], m: [4, 0, 16, 1, "m"], mix: [-1, -1, 1, .02, "Mixture s"], sand: [1, .3, 4, .1, "Sand"], look: [0, 0, 1, 1, "Show", ["Sand", "Movement"]] },
  lucky: r => { const n = 2 + Math.floor(14 * r()); return { n, m: Math.max(1, (n + 1 + Math.floor((14) * r())) % 16), mix: r() < .7 ? (r() < .5 ? -1 : 1) : 2 * r() - 1 }; },
  glsl: `vec3 paint(vec2 p) { vec2 q = (p + 1.) * PI / 2.; float M = m == n && mix < 0. ? m + 1. : m; float a = cos(n * q.x) * cos(M * q.y) + mix * cos(M * q.x) * cos(n * q.y); if (max(abs(p.x), abs(p.y)) > 1.) return ink(0.);
    if (look > .5) return ink(.05 + .9 * pow(abs(a) / (1. + abs(mix)), .8)); vec2 cell = floor(p * 330.); float grain = hash(cell), g = exp(-abs(a) * 9. / sand); vec2 f = fract(p * 330.) - .5; return ink(.06 + .06 * abs(a) + .86 * step(grain, g * 1.05) * smoothstep(.62, .3, length(f)) * (.7 + .3 * hash(cell + 7.))); }`,
});
/** An amplitude and its phase, as light (its square), as a field (orange positive, blue negative) or as a phase (its hue). `look` is a parameter of the figure. */
const WAVE = `vec3 wave(vec2 u) { if (look < .5) return ink(1. - exp(-dot(u, u))); float a = min(1., look < 1.5 ? abs(u.x) : length(u)); vec3 c = look < 1.5 ? hue(u.x < 0. ? .5 : 0.) : hue(u.y == 0. ? (u.x < 0. ? .5 : 0.) : atan(u.y, u.x) / TAU);
  return light > .5 ? mix(ink(0.), c * .7, a) : c * pow(a, 1.6); }
`, NAMES_OF_A_WAVE = ["Light", "Field", "Phase"];
/** Bessel functions of whole order: Bessel's own integral, and that of K, by the midpoint rule; `K` is times exp(x). */
const besselJ = (n, x) => { let s = 0; for (let k = 0; k < 96; k++) { const t = Math.PI * (k + .5) / 96; s += Math.cos(n * t - x * Math.sin(t)); } return s / 96; };
const besselK = (n, x) => { const far = Math.acosh(1 + 40 / Math.max(x, .05)), N = 400; let s = 0; for (let k = 0; k < N; k++) { const t = far * (k + .5) / N; s += Math.exp(-x * (Math.cosh(t) - 1)) * Math.cosh(n * t); } return s * far / N; };
/** The guided mode asked for, or the nearest one that a core of size V holds: its U, its number of petals, its greatest value. */
function guided({ l, order, V }) {
  for (let n = l; n >= 0; n--) { const gap = U => { const W = Math.sqrt(V * V - U * U); return U * besselJ(n + 1, U) * besselK(n, W) - W * besselK(n + 1, W) * besselJ(n, U); }, roots = []; let a = 1e-3, fa = gap(a);
    for (let i = 1; i <= 160; i++) { const b = V * .99999 * i / 160, fb = gap(b); if (fa * fb < 0) { let x = a, y = b, fx = fa; for (let k = 0; k < 40; k++) { const m = (x + y) / 2, fm = gap(m); if (fx * fm <= 0) y = m; else { x = m; fx = fm; } } roots.push((x + y) / 2); } a = b; fa = fb; }
    if (roots.length) { const U = roots[Math.min(order, roots.length) - 1]; let most = 0; for (let r = 0; r <= 1; r += .01) most = Math.max(most, Math.abs(besselJ(n, U * r))); return { modeU: U, modeL: n, most }; } }
  return { modeU: 1, modeL: 0, most: 1 };
}
figure({
  id: "twisted-light", name: "Twisted light", family: "Physics and nature", kind: "shader", palette: "copper", view: { x: 0, y: 0, width: 2, height: 2 }, play: "turn_",
  text: "Beams of laser light whose wave winds like a corkscrew. Two opposite screws together make petals.",
  tex: "u_p^\\ell\\propto\\rho^{|\\ell|}\\,L_p^{|\\ell|}(\\rho^2)\\,\\mathrm e^{-\\rho^2/2}\\,\\mathrm e^{\\mathrm i\\ell\\phi},\\qquad\\rho=\\frac{\\sqrt2\\,r}w", source: "Les Allen, Marco Beijersbergen, Robert Spreeuw and Han Woerdman, 1992",
  params: { look: [2, 0, 2, 1, "Show", NAMES_OF_A_WAVE], twist: [3, 0, 14, 1, "Twist ℓ"], rings: [2, 0, 6, 1, "Rings p"], other: [.3, 0, 1, .05, "Share of the opposite twist"], turn_: [0, 0, 6.28, .02, "Phase"] },
  lucky: r => ({ look: Math.floor(3 * r()), twist: 1 + Math.floor(12 * r()), rings: Math.floor(5 * r()), other: r() < .4 ? 1 : r() < .5 ? 0 : r() }),
  meant: p => p.look > 0,
  given({ twist, rings }) { let most = 0, f = 0; for (let k = rings + 1; k <= rings + twist; k++) f += Math.log(k); for (let r = 0; r < 9; r += .02) { const x = r * r; let A = 1, B = 0; for (let k = 1; k <= rings; k++) [A, B] = [((2 * k - 1 + twist - x) * A - (k - 1 + twist) * B) / k, A]; most = Math.max(most, Math.abs(A) * Math.exp(-x / 2 + (twist ? twist * Math.log(Math.max(r, 1e-6)) : 0) - f / 2)); } return { most }; },
  glsl: WAVE + `uniform float most; vec3 paint(vec2 q) { float R = sqrt(2. * rings + twist + 1.) * 1.42 + 1.05, r = length(q) * R, a = atan(q.y, q.x), x = r * r, A = 1., B = 0.; for (float k = 1.; k <= rings; k++) { float c = ((2. * k - 1. + twist - x) * A - (k - 1. + twist) * B) / k; B = A; A = c; }
    float lognorm = 0.; for (float k = rings + 1.; k <= rings + twist; k++) lognorm += log(k); float e = A * exp(-x / 2. + (twist > 0. ? twist * log(max(r, 1e-6)) : 0.) - .5 * lognorm); vec2 u = e * (vec2(cos(twist * a + turn_), sin(twist * a + turn_)) + other * vec2(cos(twist * a), -sin(twist * a))) / (1. + other);
    return wave(look < .5 ? u * sqrt((1.9 + .3 * twist + .5 * rings) * 3.4) : u * 1.12 / most); }`,
});
figure({
  id: "laser-modes", name: "Modes of a laser cavity", family: "Physics and nature", kind: "shader", palette: "ember", view: { x: 0, y: 0, width: 2, height: 2 }, play: "beat",
  text: "The shapes a beam may keep between two mirrors: m dark lines one way, n the other. Two of them together, slightly out of tune, beat.",
  tex: "u_{mn}\\propto H_m\\!\\left(\\tfrac{\\sqrt2\\,x}w\\right)H_n\\!\\left(\\tfrac{\\sqrt2\\,y}w\\right)\\mathrm e^{-(x^2+y^2)/w^2}", source: "Gary Boyd and James Gordon, 1961",
  params: { look: [1, 0, 2, 1, "Show", NAMES_OF_A_WAVE], m: [3, 0, 12, 1, "Dark lines across, m"], n: [2, 0, 12, 1, "Dark lines along, n"], other: [0, 0, 1, .05, "Share of the mode (n, m)"], beat: [1.57, 0, 6.28, .02, "Delay between the two"], curve: [0, 0, 6, .1, "Curvature of the wave"] },
  lucky: r => ({ look: Math.floor(3 * r()), m: Math.floor(9 * r()), n: 1 + Math.floor(8 * r()), other: r() < .4 ? 0 : 1, beat: 6.28 * r(), curve: r() < .6 ? 0 : 6 * r() }),
  meant: p => p.look > 0,
  given({ m, n, other }) { const level = (n, x) => { let a = Math.exp(-x * x / 2), b = 0; for (let k = 0; k < n; k++) [a, b] = [x * Math.sqrt(2 / (k + 1)) * a - Math.sqrt(k / (k + 1)) * b, a]; return a; }, top = n => { let v = 0; for (let x = 0; x < 6.5; x += .02) v = Math.max(v, Math.abs(level(n, x))); return v; }; return { most: top(m) * top(n) * (1 + .3 * other) / Math.sqrt(1 + other * other) }; },
  glsl: WAVE + `uniform float most; float level(float n, float x) { float a = exp(-x * x / 2.), b = 0.; for (float k = 0.; k < n; k++) { float c = (x * sqrt(2. / (k + 1.))) * a - sqrt(k / (k + 1.)) * b; b = a; a = c; } return a; } // normed: the same light whatever n
    vec3 paint(vec2 q) { vec2 p = q * (sqrt(2. * max(m, n) + 1.) + 1.55); float a = level(m, p.x) * level(n, p.y), b = level(n, p.x) * level(m, p.y), c = curve * dot(q, q) * 3.; vec2 u = (vec2(a, 0) + other * b * vec2(cos(beat), sin(beat))) / sqrt(1. + other * other); u = mulc(u, vec2(cos(c), sin(c)));
    return wave(u * (look < .5 ? 2.1 + .12 * (m + n) : 1.12 / most)); }`,
});
figure({
  id: "fibre-modes", name: "Modes of an optical fibre", family: "Physics and nature", kind: "shader", palette: "gold", view: { x: 0, y: 0, width: 2, height: 2 }, play: "beat",
  text: "In a glass thread, light takes one of a few shapes. The thin circle is the edge of the core; a little light always runs outside it.",
  tex: "u=\\begin{cases}J_\\ell(U r/a)\\cos\\ell\\phi&r<a\\\\[2pt]\\dfrac{J_\\ell(U)}{K_\\ell(W)}\\,K_\\ell(W r/a)\\cos\\ell\\phi&r>a\\end{cases}\\qquad U^2+W^2=V^2", source: "Detlef Gloge, 1971",
  params: { look: [1, 0, 2, 1, "Show", NAMES_OF_A_WAVE], l: [3, 0, 8, 1, "Petals ℓ"], order: [2, 1, 4, 1, "Rings"], V: [14, 1.6, 24, .1, "Size of the core, V"], spin: [0, 0, 1, .05, "From petals to a screw"], beat: [0, 0, 6.28, .02, "Phase"] },
  lucky: r => ({ look: Math.floor(3 * r()), l: Math.floor(7 * r()), order: 1 + Math.floor(3 * r()), V: 8 + 14 * r(), spin: r() < .6 ? 0 : 1 }),
  meant: p => p.look > 0, given: guided,
  glsl: WAVE + `uniform float modeU, modeL, most; float J(float n, float x) { float s = 0.; for (float k = 0.; k < 40.; k++) { float t = PI * (k + .5) / 40.; s += cos(n * t - x * sin(t)); } return s / 40.; } // Bessel's own integral, by the midpoint rule
    float K(float n, float x) { float far = acosh(1. + 24. / max(x, .05)), s = 0.; for (float k = 0.; k < 40.; k++) { float t = far * (k + .5) / 40.; s += exp(-x * (cosh(t) - 1.)) * cosh(n * t); } return s * far / 40.; } // times exp(x)
    vec3 paint(vec2 q) { float r = length(q) * 1.45, a = atan(q.y, q.x), n = modeL, U = modeU, W = sqrt(max(1e-6, V * V - U * U)), e = r < 1. ? J(n, U * r) : J(n, U) * K(n, W * r) / K(n, W) * exp(-W * (r - 1.));
      vec2 u = e / most * mix(vec2(cos(n * a), 0), vec2(cos(n * a), sin(n * a)), spin); u = mulc(u, vec2(cos(beat), sin(beat))); vec3 c = wave(u * (look < .5 ? 1.9 : 1.15)); return mix(c, vec3(light > .5 ? .25 : .5), .55 * smoothstep(1.6 * pixel, .4 * pixel, abs(r - 1.) / 1.45)); }`,
});
figure({
  id: "waves-that-meet", name: "Waves that meet", family: "Physics and nature", kind: "shader", palette: "storm", view: { x: 0, y: 0, width: 2, height: 2 }, play: "phase",
  text: "Stones thrown into a pond on a circle, all at once. Where crests meet crests, light; where they meet troughs, calm.",
  tex: "u=\\sum_{j=1}^N\\frac{\\cos(k\\,r_j-\\varphi)}{\\sqrt{k\\,r_j}}", source: "Thomas Young, 1801",
  params: { sources: [5, 1, 12, 1, "Sources N"], waves: [16, 4, 48, 1, "Waves across"], ring: [.55, .05, 1.2, .01, "Radius of the circle"], phase: [0, 0, 6.28, .05, "Phase φ"], mean: [0, 0, 1, 1, "Show", ["The water", "Its agitation"]] },
  glsl: `vec3 paint(vec2 p) { float k = PI * waves; vec2 u = vec2(0); for (float j = 0.; j < sources; j++) { float a = TAU * j / sources + PI / 2., r = length(p - ring * vec2(cos(a), sin(a))), w = 1. / sqrt(k * r + 1.5); u += w * vec2(cos(k * r - phase), sin(k * r - phase)); } float g = sqrt(k * .75 / sources);
    return mean > .5 ? ink(1. - exp(-1.25 * dot(u, u) * g * g)) : ink(.5 + .46 * tanh(1.15 * u.x * g)); }`,
});
figure({
  id: "star-spikes", name: "Spikes of the stars", family: "Physics and nature", kind: "shader", palette: "glacier", view: { x: 0, y: 0, width: 2, height: 2 },
  text: "A point of light seen through a diaphragm with straight sides. Each side sends out two spikes: telescopes sign their pictures.",
  tex: "I(\\mathbf k)=\\left|\\iint_{\\text{opening}}\\mathrm e^{-\\mathrm i\\,\\mathbf k\\cdot\\mathbf r}\\,\\mathrm d^2r\\right|^2", source: "Joseph von Fraunhofer, 1821",
  params: { sides: [6, 3, 12, 1, "Sides of the opening"], scale: [46, 12, 120, 1, "Fineness"], tilt: [15, 0, 120, 1, "Turn, in degrees"], glow: [1, .5, 2, .05, "Glare"], stars: [0, 0, 6, 1, "Other stars"] },
  glsl: `float star(vec2 q) { float k2 = dot(q, q); if (k2 < .05) return 1.; vec2 s = vec2(0); float a0 = tilt * PI / 180. + PI / 2., area = .5 * sides * sin(TAU / sides); for (float j = 0.; j < sides; j++) { // the integral becomes a sum over the sides
      float a = a0 + TAU * j / sides, b = a + TAU / sides; vec2 A = vec2(cos(a), sin(a)), B = vec2(cos(b), sin(b)), d = B - A; float h = dot(q, d) / 2., m = dot(q, A + B) / 2., w = (q.x * d.y - q.y * d.x) * (abs(h) < 1e-3 ? 1. : sin(h) / h); s += w * vec2(sin(m), cos(m)); } return dot(s, s) / (k2 * k2 * area * area); }
  vec3 paint(vec2 p) { float I = star(p * scale); for (float j = 1.; j <= stars; j++) { vec2 m = 1.7 * vec2(hash(vec2(j, 5)) - .5, hash(vec2(j, 11)) - .5); I += star((p - m) * scale) * pow(10., -1.2 - 1.4 * hash(vec2(j, 23))); } return ink(clamp(1. + log2(I + 1e-7) / 17. * (1.12 / glow), 0., 1.)); }`,
});
figure({
  id: "cup-caustic", name: "Light in a cup", family: "Physics and nature", kind: "plane", palette: "gold", view: { x: 0, y: 0, width: 2.14, height: 2.14 }, play: "angle",
  text: "Rays reflected by the inside of a cup crowd along a curve with a point. It shines at the bottom of every coffee.",
  tex: "\\text{lamp far away: nephroid;}\\qquad\\text{lamp on the rim: cardioid}", source: "Ehrenfried Walther von Tschirnhaus, 1682; Christiaan Huygens, 1690",
  params: { distance: [4, .3, 4, .05, "Distance of the lamp (4: very far)"], angle: [200, 0, 360, 2, "Place of the lamp, in degrees"], bounces: [2, 1, 6, 1, "Reflections"], glow: [1, .4, 2, .05, "Contrast"] },
  *draw(c) {
    const { distance, angle, bounces, glow } = c.p, w = angle * Math.PI / 180, far = distance >= 3.99, S = [distance * Math.cos(w), distance * Math.sin(w)], plate = c.cloud(), rays = Math.round((c.fast ? 2600 : 24000) * Math.max(.6, Math.min(2.5, Math.sqrt(c.mega)))), step = .8 / c.k;
    for (let i = 0; i < rays; i++) { const u = (i + c.random()) / rays; let P, d; if (far) { const s = 2 * u - 1, t = Math.sqrt(1 - s * s); d = [-Math.cos(w), -Math.sin(w)]; P = [-d[0] * t - d[1] * s, -d[1] * t + d[0] * s]; } else if (distance > 1) { const m = Math.asin(1 / distance), a = w + Math.PI + m * (2 * u - 1); d = [Math.cos(a), Math.sin(a)]; const b = S[0] * d[0] + S[1] * d[1], q = b * b - distance * distance + 1, t = -b - Math.sqrt(Math.max(0, q)); P = [S[0] + t * d[0], S[1] + t * d[1]]; } else { const a = TAU * u; d = [Math.cos(a), Math.sin(a)]; P = S.slice(); }
      for (let k = 0; k <= bounces; k++) { const b = P[0] * d[0] + P[1] * d[1], t = -b + Math.sqrt(Math.max(0, b * b - P[0] ** 2 - P[1] ** 2 + 1)); if (k || distance <= 1) { const n = Math.floor(t / step); let x = P[0] + c.random() * step * d[0], y = P[1] + c.random() * step * d[1]; for (let j = 0; j < n; j++) { plate.add(x, y, 1 - .16 * k); x += step * d[0]; y += step * d[1]; } } P = [P[0] + t * d[0], P[1] + t * d[1]]; const v = P[0] * d[0] + P[1] * d[1]; d = [d[0] - 2 * v * P[0], d[1] - 2 * v * P[1]]; }
      if (!(i & 15) && c.late()) { c.progress(i / rays); if (!(i & 2047)) plate.show({ power: 1.7 * glow, ground: .03 }); yield; } }
    plate.show({ power: 1.7 * glow, ground: .03 }); c.g.beginPath(); c.g.arc(0, 0, 1.004, 0, TAU); c.g.lineWidth = 5 * c.hair; c.g.strokeStyle = c.ink(.8); c.g.stroke();
  },
});
figure({
  id: "field-lines", name: "Lines of an electric field", family: "Physics and nature", kind: "plane", palette: "lagoon", view: { x: 0, y: 0, width: 3.2, height: 3.2 },
  text: "Lines leave the charges of one sign and arrive on those of the other. Faraday thought in such lines, without an equation.",
  tex: "\\mathbf E(\\mathbf r)=\\sum_j q_j\\,\\frac{\\mathbf r-\\mathbf r_j}{|\\mathbf r-\\mathbf r_j|^2}\\quad\\text{(in the plane)}", source: "Charles-Augustin Coulomb, 1785, for the law; Michael Faraday, 1837, for the lines",
  params: { charges: [5, 1, 14, 1, "Charges"], lines: [28, 6, 60, 2, "Lines a charge"], balance: [.5, 0, 1, .05, "Share of the negative ones"], width: [2.2, .4, 5, .1, "Line width"], look: [1, 0, 1, 1, "Show", ["Lines alone", "With the potential"]] },
  *draw(c) {
    const { charges, lines, balance, width, look } = c.p, g = c.g, Q = []; for (let tries = 0; Q.length < charges && tries < 4000; tries++) { const x = 2.5 * c.random() - 1.25, y = 2.5 * c.random() - 1.25; if (Q.every(q => Math.hypot(q[0] - x, q[1] - y) > 1.5 / Math.sqrt(charges))) Q.push([x, y, Q.length < Math.round(balance * charges) ? -1 : 1]); }
    const E = (x, y) => { let a = 0, b = 0; for (const [u, v, q] of Q) { const r = q / Math.max(1e-6, (x - u) ** 2 + (y - v) ** 2); a += r * (x - u); b += r * (y - v); } return [a, b]; }, V = (x, y) => { let a = 0; for (const [u, v, q] of Q) a -= q * Math.log(Math.hypot(x - u, y - v) + 1e-4); return a; }, W = c.w / c.k, H = c.h / c.k;
    if (look) { const n = c.fast ? 90 : 260, m = Math.round(n * H / W), values = new Float32Array(n * m); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const v = V(c.x0 + (i + .5) * W / n, c.y0 - (j + .5) * H / m); values[j * n + i] = .19 + .15 * Math.tanh(.55 * v); } const box = [c.x0, c.y0 - H, W, H]; c.fit(c.x0, c.x0 + W, c.y0 - H, c.y0); c.cells(values, n, true); void box; }
    const far = 2.2 * Math.max(W, H); g.lineWidth = width * c.hair; for (let k = 0; k < Q.length; k++) { const [u, v, q] = Q[k], shift = c.random(); for (let l = 0; l < lines; l++) { const a = TAU * (l + shift) / lines; let x = u + .012 * Math.cos(a), y = v + .012 * Math.sin(a), met = null; const P = [x, y]; const h0 = c.fast ? .03 : .012;
      for (let i = 0; i < 4000; i++) { const [p, r] = E(x, y), L = Math.hypot(p, r); if (L < 1e-7) break; const h = h0 * q / L, [p2, r2] = E(x + p * h / 2, y + r * h / 2), L2 = Math.hypot(p2, r2) || 1; x += h0 * q * p2 / L2; y += h0 * q * r2 / L2; P.push(x, y); if (Math.hypot(x, y) > far) break; met = Q.find(z => z[2] !== q && Math.hypot(z[0] - x, z[1] - y) < h0); if (met) break; }
      if (q > 0 || !met) { c.path(P); g.strokeStyle = c.ink(q > 0 ? .88 : .6, .85); g.stroke(); } if (c.late()) { c.progress((k + l / lines) / Q.length); yield; } } } // a line between two charges is drawn once
    for (const [x, y, q] of Q) { g.beginPath(); g.arc(x, y, .035, 0, TAU); g.fillStyle = c.ink(q > 0 ? 1 : .08); g.fill(); g.lineWidth = 3 * c.hair; g.strokeStyle = c.ink(q > 0 ? .5 : .95); g.stroke(); }
  },
});
figure({
  id: "colliding-galaxies", name: "Two galaxies meet", family: "Physics and nature", kind: "plane", palette: "storm", view: { x: 0, y: 0, width: 14, height: 14 }, play: "time",
  text: "Each star feels only the two hearts. Tides pull out the bridges and the long tails seen in the sky.",
  tex: "\\ddot{\\mathbf r}=-\\sum_{i=1,2}\\frac{GM_i\\,(\\mathbf r-\\mathbf R_i)}{\\left(|\\mathbf r-\\mathbf R_i|^2+\\varepsilon^2\\right)^{3/2}}", source: "Alar and Juri Toomre, 1972",
  params: { time: [11, 0, 24, .25, "Time"], mass: [.8, .1, 1.5, .05, "Mass of the second"], near: [2.4, 1, 5, .1, "Closest approach"], tilt: [35, 0, 180, 5, "Tilt of the second, in degrees"], stars: [1, .2, 3, .1, "Stars"], glow: [.55, .4, 2, .05, "Contrast"] },
  *draw(c) {
    const { time, mass: M, near, tilt, stars, glow } = c.p, h = .02, back = 7, all = 1 + M, e2 = .04, count = Math.round((c.fast ? 7000 : 60000) * stars), n = Math.round((time + back) / h);
    // the two hearts on a parabola, followed backwards from their closest approach, then forwards
    let q = [near, 0, 0, Math.sqrt(2 * all / near)]; const acc = (x, y) => { const d = -all * (x * x + y * y + e2) ** -1.5; return [d * x, d * y]; }, leap = (s, t) => { let [x, y, u, v] = s, [a, b] = acc(x, y); u += t / 2 * a; v += t / 2 * b; x += t * u; y += t * v; [a, b] = acc(x, y); return [x, y, u + t / 2 * a, v + t / 2 * b]; }; const from = Math.round(back / h); for (let i = 0; i < from; i++) q = leap(q, -h);
    const track = [q]; for (let i = 0; i < n; i++) track.push(q = leap(q, h)); const S = new Float64Array(6 * count), T = tilt * Math.PI / 180, [x0, y0, u0, v0] = track[0], first = [-M / all, 1 / all];
    for (let i = 0; i < count; i++) { const two = i < count * M / all * .9 ? 1 : 0, m = two ? M : 1, r = (two ? Math.sqrt(M) : 1) * 2.5 * Math.sqrt(.02 + .98 * c.random()), a = TAU * c.random(), w = Math.sqrt(m * r * r * (r * r + e2) ** -1.5) , C = Math.cos(two ? T : 0), Z = Math.sin(two ? T : 0), k = first[two], x = r * Math.cos(a), y = r * Math.sin(a), u = -w * Math.sin(a), v = w * Math.cos(a), j = 6 * i; S[j] = x + k * x0; S[j + 1] = y * C + k * y0; S[j + 2] = y * Z; S[j + 3] = u + k * u0; S[j + 4] = v * C + k * v0; S[j + 5] = v * Z; }
    for (let i = 0; i < count; i++) { const j = 6 * i; let x = S[j], y = S[j + 1], z = S[j + 2], u = S[j + 3], v = S[j + 4], w = S[j + 5]; for (let k = 0; k <= n; k++) { const [X, Y] = track[k]; let a = 0, b = 0, d = 0; for (let g = 0; g < 2; g++) { const f = first[g], p = x - f * X, r = y - f * Y, s = -(g ? M : 1) * (p * p + r * r + z * z + e2) ** -1.5; a += s * p; b += s * r; d += s * z; } const t = k === 0 || k === n ? h / 2 : h; u += t * a; v += t * b; w += t * d; if (k < n) { x += h * u; y += h * v; z += h * w; } } S[j] = x; S[j + 1] = y; S[j + 2] = z; if (!(i & 31) && c.late()) { c.progress(i / count); yield; } }
    const [X, Y] = track[n], plate = c.cloud(), side = Math.max(7, .62 * Math.hypot(X, Y) + 4.2); c.fit(-side, side, -side, side); const disc = c.cloud(), two = Math.floor(count * M / all * .9), dot = Math.max(1, Math.round(c.w / 700)); void plate;
    for (let i = 0; i < count; i++) for (let a = 0; a < dot; a++) for (let b = 0; b < dot; b++) disc.add(S[6 * i] + a / c.k, S[6 * i + 1] + b / c.k, i < two ? .62 : 1); disc.show({ power: glow });
    for (let g = 0; g < 2; g++) { const x = first[g] * X, y = first[g] * Y, r = .5 * Math.sqrt(g ? M : 1), f = c.g.createRadialGradient(x, y, 0, x, y, r); f.addColorStop(0, c.ink(1, 1)); f.addColorStop(.25, c.ink(1, .55)); f.addColorStop(1, c.ink(1, 0)); c.g.fillStyle = f; c.g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  },
});
figure({
  id: "black-hole", name: "Black hole and its disc", family: "Physics and nature", kind: "shader", palette: "ember", view: { x: 0, y: 0, width: 30, height: 18 },
  text: "The disc behind the hole is seen above it: its light comes round. The side that rushes towards us shines the brighter.",
  tex: "\\frac{\\mathrm d^2u}{\\mathrm d\\varphi^2}+u=3u^2,\\qquad u=\\frac{GM}{c^2r}", source: "Karl Schwarzschild, 1916; first picture: Jean-Pierre Luminet, 1979",
  params: { height: [10, 1, 85, 1, "Height of the eye, in degrees"], outer: [15, 8, 24, .5, "Outer edge of the disc, in GM/c²"], doppler: [1, 0, 1, .05, "Effect of the speed"], stripes: [.35, 0, 1, .05, "Streaks"], tilt: [-8, -45, 45, 1, "Tilt of the picture, in degrees"] },
  glsl: `vec3 paint(vec2 p) { float T = tilt * PI / 180., h = height * PI / 180.; p = turn(-T) * p; vec3 e = vec3(0, sin(h), cos(h)), up = vec3(0, cos(h), -sin(h)), rt = vec3(1, 0, 0), o = 40. * e, x = o + p.x * rt + p.y * up, v = -e; // a far eye: parallel rays
    float light_ = 0., veil = 1.; vec3 L = cross(x, v); float L2 = dot(L, L);
    for (int i = 0; i < 420; i++) { float r2 = dot(x, x), r = sqrt(r2); if (r < 2.02) break; if (r > 44. && dot(x, v) > 0.) { vec3 d = normalize(v); vec2 q = vec2(atan(d.z, d.x), asin(clamp(d.y, -1., 1.))) * 60., c = floor(q); float s = hash(c); light_ += veil * step(.985, s) * smoothstep(.35, .0, length(fract(q) - .5)) * (.2 + .5 * hash(c + 9.)); break; }
      float dt = max(.03, .055 * (r - 1.6)) ; vec3 a = -3. * L2 * x / (r2 * r2 * r), w = v + .5 * dt * a, y = x + dt * w; float q2 = dot(y, y); v = w - .5 * dt * 3. * L2 * y / (q2 * q2 * sqrt(q2)); // the bending of light, written as a force
      if (x.y * y.y < 0.) { vec3 c = mix(x, y, x.y / (x.y - y.y)); float d = length(c); if (d > 6. && d < outer) { vec3 u = normalize(cross(vec3(0, 1, 0), c)); float b = 1. / sqrt(d - 2.), g = sqrt(1. - 3. / d) / (1. + b * sqrt(1. - 2. / d) * dot(u, normalize(v)) * doppler) ; // the light runs towards the eye against v
            float flux = pow(6. / d, 2.2) * (1. - sqrt(5.9 / d)) * 9., a = atan(c.z, c.x) + 5. * log(d), s = 1. - stripes * (.5 + .5 * sin(9. * d + 1.5 * sin(2. * a))) * .9 - stripes * .35 * hash(vec2(floor(d * 9.), 3.)); float I = flux * pow(g, 4.) * max(.05, s) * smoothstep(outer, outer * .8, d); light_ += veil * I; veil *= .12; } }
      x = y; if (veil < .02) break; }
    return ink(1. - exp(-1.35 * light_)); }`,
});
figure({
  id: "particle-collision", name: "Collision in a detector", family: "Physics and nature", kind: "space", palette: "gold", turn: [1.12, .3],
  text: "Two protons meet head on. A magnet bends the tracks: the tighter the curl, the smaller its momentum. Simulated, not recorded.",
  tex: "p_T\\,[\\mathrm{GeV}/c]=0{.}3\\;B\\,[\\mathrm T]\\;R\\,[\\mathrm m]", source: "Simulated here, after the events shown by the experiments of CERN; nothing is taken from their pictures",
  params: { tracks: [120, 10, 400, 10, "Tracks"], jets: [3, 0, 6, 1, "Jets"], field: [3.8, 0, 8, .1, "Magnetic field, in teslas"], barrel: [1, 0, 1, 1, "Layers of the detector", ["Hidden", "Shown"]], width: [1, .4, 3, .1, "Thickness"] },
  *build(b) {
    const { tracks, jets, field, barrel, width } = b.p, r = b.random, norm = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(TAU * r()), R = 1.15, Z = 2.4, J = Array.from({ length: jets }, (_, i) => [TAU * (i / Math.max(1, jets) + .12 * r()), 1.1 * norm(), 25 + 60 * r()]);
    for (let i = 0; i < tracks; i++) { const jet = jets && i < .45 * tracks ? J[i % jets] : null, pt = jet ? Math.max(.6, jet[2] * .3 * r() ** 2.2) : .28 - .7 * Math.log(1 - r()), phi = jet ? jet[0] + .13 * norm() / Math.sqrt(pt / 3 + .3) : TAU * r(), eta = jet ? jet[1] + .13 * norm() : 2 * (2 * r() - 1), charge = r() < .5 ? 1 : -1, rad = field > .02 ? pt / (.3 * field) : 1e6, dz = Math.sinh(eta), P = [];
      const cx = -charge * rad * Math.sin(phi), cy = charge * rad * Math.cos(phi), most = Math.min(26, TAU * 3 * rad, 1e9), n = Math.min(420, Math.max(24, Math.ceil(most / Math.max(.012, Math.min(.05, rad * .16))))); // a helix: a circle seen from the end, a steady walk along the axis
      for (let k = 0; k <= n; k++) { const s = most * k / n, a = phi + charge * s / rad, x = cx + charge * rad * Math.sin(a), y = cy - charge * rad * Math.cos(a), z = s * dz; if (Math.hypot(x, y) > R || Math.abs(z) > Z) break; P.push([z, y, x]); }
      if (P.length > 2) b.tube(P, (jet ? .0085 : .006) * width, { sides: 6, glow: true, tint: () => jet ? 1 : .55 + .25 * Math.min(1, pt) }); if (jet && P.length > 2 && Math.abs(P.at(-1)[0]) < Z * .98) { const [z, y, x] = P.at(-1), l = .1 + .1 * Math.log1p(pt), q = Math.hypot(x, y); b.tube([[z, y, x], [z, y * (1 + l / q), x * (1 + l / q)]], .02, { sides: 4, tint: () => .85, rough: .6 }); }
      if (b.late()) { b.progress(i / tracks); yield; } }
    if (barrel) for (const [q, t] of [[.18, .4], [.42, .34], [.72, .3], [1.14, .26]]) { const l = Z * (.35 + .6 * q / 1.14); b.surface((u, v) => [v, q * Math.sin(u), q * Math.cos(u)], [0, TAU, 72], [-l, l, 1], { tint: () => t, clear: .9, varnish: 0 }); for (const s of [-1, 1]) b.tube(Array.from({ length: 96 }, (_, i) => [s * l, q * Math.sin(TAU * i / 96), q * Math.cos(TAU * i / 96)]), .0055, { closed: true, sides: 6, tint: () => t + .2 }); }
    b.tube([[-1.5 * Z, 0, 0], [1.5 * Z, 0, 0]], .007, { sides: 8, tint: () => .6 }); b.balls([0, 0, 0], .035, [1]);
  },
});
figure({
  id: "excitable-spirals", name: "Spirals of a chemical clock", family: "Physics and nature", kind: "simulation", palette: "ember",
  text: "A wave passes, the medium must rest before the next. Any broken front curls up: in a dish, in a colony, in a heart.",
  tex: "\\partial_tu=\\nabla^2u+\\tfrac1\\varepsilon\\,u(1-u)\\left(u-\\tfrac{v+b}a\\right),\\qquad\\partial_tv=u-v", source: "Boris Belousov, 1951; Anatol Zhabotinsky, 1964; model of Dwight Barkley, 1991",
  params: { a: [.9, .7, 1.1, .01, "a"], b: [.03, .01, .08, .005, "Threshold b"], time: [22, 8, 60, 1, "Time"], scale: [1, .6, 1.8, .05, "Scale"] },
  cells: 256, steps: p => Math.round(p.time / .01),
  glsl: `vec4 start(ivec2 c, vec2 q) { float f = 0., g = 0.; for (float i = 0.; i < 5.; i++) { vec2 k = floor(3. * vec2(hash(vec2(i, 3)), hash(vec2(i, 7))) + vec2(.5)) - 1.; k += vec2(equal(k, vec2(0))) * step(3.5, i); f += cos(TAU * dot(k, q) + TAU * hash(vec2(i, 13))); vec2 m = floor(3. * vec2(hash(vec2(i, 19)), hash(vec2(i, 29))) + .5) - 1.; g += cos(TAU * dot(m, q) + TAU * hash(vec2(i, 37))); } return vec4(.9 * step(0., f), .5 * a * step(0., g), 0, 0); }
  vec4 step_(ivec2 c, float n) { vec4 s = at(c); float l = .6667 * (at(c + ivec2(1, 0)).x + at(c - ivec2(1, 0)).x + at(c + ivec2(0, 1)).x + at(c - ivec2(0, 1)).x) + .16667 * (at(c + ivec2(1, 1)).x + at(c - ivec2(1, 1)).x + at(c + ivec2(1, -1)).x + at(c - ivec2(1, -1)).x) - 3.33333 * s.x;
    float h = .3 / scale, t = (s.y + b) / a, k = .5 * (s.x - t), u = s.x < t ? s.x / (1. - k * (1. - s.x)) : s.x * (1. + k) / (1. + k * s.x); return vec4(min(u + .01 * l / (h * h), .9995), /* at 1 exactly the medium would stand on a knife edge, and rounding would push it */ s.y + .01 * (s.x - s.y), 0, 0); }
  vec3 paint(vec4 s, vec2 slope, vec2 q) { return ink(clamp(.06 + 1.05 * s.y / (.75 * a + .1) * (1. - .55 * s.x) + .62 * s.x, 0., 1.)); }`,
});
figure({
  id: "ising-model", name: "Magnets that hesitate", family: "Physics and nature", kind: "simulation", palette: "storm",
  text: "Each grain wants to point like its neighbours; heat disturbs it. At one precise temperature there are islands of every size.",
  tex: "E=-J\\sum_{\\langle ij\\rangle}s_is_j,\\qquad\\frac{k_BT_c}J=\\frac2{\\ln(1+\\sqrt2)}\\simeq2{.}269", source: "Wilhelm Lenz, 1920; Ernst Ising, 1925; Lars Onsager, 1944",
  params: { heat: [2.27, 1, 4, .01, "Temperature, in J/k"], time: [900, 50, 1500, 50, "Rounds"], blur: [.5, 0, 1, .05, "Memory of the grains"] },
  cells: 512, steps: p => 2 * p.time,
  glsl: `float dice(ivec2 c, float n) { uvec3 v = uvec3(c, uint(n) + uint(seed) * 4099u) * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return float(v.z >> 8u) / 16777216.; }
  vec4 start(ivec2 c, vec2 q) { float s = dice(c, 77777.) < .5 ? -1. : 1.; return vec4(s, s, 0, 0); }
  vec4 step_(ivec2 c, float n) { vec4 s = at(c); if (((c.x + c.y + int(n)) & 1) == 0) { float e = 2. * s.x * (at(c + ivec2(1, 0)).x + at(c - ivec2(1, 0)).x + at(c + ivec2(0, 1)).x + at(c - ivec2(0, 1)).x); if (e <= 0. || dice(c, n) < exp(-e / heat)) s.x = -s.x; } s.y += (s.x - s.y) * mix(1., .04, blur); return s; }
  vec3 paint(vec4 s, vec2 slope, vec2 q) { return ink(.5 + .46 * s.y); }`,
});
figure({
  id: "ginzburg-landau", name: "Turbulence of clocks", family: "Physics and nature", kind: "simulation", palette: "orchid",
  text: "A sheet of clocks, each influenced by the next. The colour is the hour; around each dark point all the hours meet.",
  tex: "\\partial_tA=A+(1+\\mathrm ib)\\nabla^2A-(1+\\mathrm ic)|A|^2A", source: "Keith Stewartson and Trevor Stuart, 1971; for clocks, Yoshiki Kuramoto and Toshio Tsuzuki, 1974; named after Ginzburg and Landau, 1950",
  params: { b: [0, -1, 2.5, .05, "b"], c: [.75, -1.4, 1.4, .05, "c"], time: [260, 20, 400, 10, "Time"], look: [0, 0, 2, 1, "Show", ["Hour", "Strength", "Both"]] },
  lucky: r => ({ b: 2.5 * r(), c: (r() < .4 ? -1 : 1) * (.3 + 1 * r()), time: 120 + 280 * r() }),
  cells: 256, steps: p => Math.round(p.time / .05),
  glsl: `vec4 start(ivec2 k, vec2 q) { vec2 A = vec2(0); for (float i = 0.; i < 26.; i++) { vec2 w = floor(vec2(hash(vec2(i, 5)), hash(vec2(i, 9))) * 13.) - 6.; float f = TAU * (dot(w, q) + hash(vec2(i, 15))); A += (vec2(hash(vec2(i, 21)), hash(vec2(i, 25))) - .5) * cos(f) + (vec2(hash(vec2(i, 33)), hash(vec2(i, 41))) - .5) * sin(f); } return vec4(.4 * A, 0, 0); }
  vec4 step_(ivec2 k, float n) { vec2 A = at(k).xy, l = .6667 * (at(k + ivec2(1, 0)).xy + at(k - ivec2(1, 0)).xy + at(k + ivec2(0, 1)).xy + at(k - ivec2(0, 1)).xy) + .16667 * (at(k + ivec2(1, 1)).xy + at(k - ivec2(1, 1)).xy + at(k + ivec2(1, -1)).xy + at(k - ivec2(1, -1)).xy) - 3.33333 * A; return vec4(A + .05 * (A + mulc(vec2(1, b), l) - dot(A, A) * mulc(vec2(1, c), A)), 0, 0); }
  vec3 paint(vec4 s, vec2 slope, vec2 q) { float r = length(s.xy), t = atan(s.y, s.x) / TAU; return look < .5 ? ink(.1 + .86 * (.5 + .5 * cos(TAU * t))) : look < 1.5 ? ink(clamp(r * r, 0., 1.) * .95) : ink(.1 + .86 * (.5 + .5 * cos(TAU * t))) * smoothstep(0., .8, r); }`,
});
figure({
  id: "quantum-slits", name: "One particle, several slits", family: "Physics and nature", kind: "simulation", palette: "glacier",
  text: "A single electron, sent towards a wall with openings. It goes through all of them, and interferes with itself.",
  tex: "\\mathrm i\\hbar\\,\\partial_t\\psi=-\\frac{\\hbar^2}{2m}\\nabla^2\\psi+V\\psi", source: "Erwin Schrödinger, 1926; experiment: Claus Jönsson, 1961",
  params: { slits: [2, 1, 7, 1, "Slits"], gap: [30, 14, 60, 1, "Distance between them"], width: [9, 4, 24, 1, "Width of each"], time: [1, .2, 1.3, .02, "Time"], look: [1, 0, 1, 1, "Show", ["Now", "A long exposure"]] },
  cells: 512, steps: p => Math.round(2350 * p.time),
  glsl: `float wall(ivec2 c) { float k = 512. / cells, x = (float(c.x) + .5) * k - 205., y = (float(c.y) + .5) * k - 256.; if (abs(x) > 3.) return 0.; float g = max(gap, width + 4.), j = clamp(floor(y / g + .5 * slits), 0., slits - 1.), m = (j - .5 * (slits - 1.)) * g; return abs(y - m) < width / 2. ? 0. : 1.; }
  vec4 start(ivec2 c, vec2 q) { vec2 d = (q - vec2(.195, .5)) * 512.; float e = exp(-d.x * d.x / (2. * 34. * 34.) - d.y * d.y / (2. * 70. * 70.)), f = .78 * d.x * cells / 512.; return vec4(e * cos(f), e * sin(f), 0, 0); }
  vec4 step_(ivec2 c, float n) { vec4 s = at(c); if (wall(c) > .5) return vec4(0); bool odd = (int(n) & 1) == 1; vec4 l = at(c + ivec2(1, 0)) + at(c - ivec2(1, 0)) + at(c + ivec2(0, 1)) + at(c - ivec2(0, 1)) - 4. * s; if (odd) s.x -= .45 * .5 * l.y; else s.y += .45 * .5 * l.x;
    vec2 e = min(vec2(c), cells - 1. - vec2(c)) * 512. / cells; s.xy *= 1. - .035 * pow(clamp(1. - min(e.x, e.y) / 34., 0., 1.), 2.); if (odd) s.z += .02 * dot(s.xy, s.xy); return s; }
  vec3 paint(vec4 s, vec2 slope, vec2 q) { ivec2 c = ivec2(q * cells); if (wall(c) > .5) return ink(.62); float I = look > .5 ? .55 * s.z : 5. * dot(s.xy, s.xy); return ink(.97 * pow(1. - exp(-(q.x > .4 ? 1.6 : 1.) * I * (q.x > .4 ? 3. : 1.)), .6)); }`,
});
figure({
  id: "snow-crystal", name: "Snow crystal", family: "Physics and nature", kind: "plane", palette: "glacier", view: { x: 0, y: 0, width: 2, height: 2 },
  text: "Vapour freezes on what touches ice, and only there. Six branches, because water binds in hexagons; no two alike.",
  tex: "s\\ \\mapsto\\ \\begin{cases}s+\\gamma&\\text{ice, or next to it}\\\\s+\\frac\\alpha2\\left(\\langle s\\rangle-s\\right)&\\text{vapour}\\end{cases}", source: "Clifford Reiter, 2005; Johannes Kepler asked the question in 1611",
  params: { vapour: [.4, .3, .8, .01, "Vapour β at the start"], feed: [.001, 0, .02, .0005, "Vapour γ that arrives"], spread: [1.6, .6, 2.4, .05, "Diffusion α"], age: [1, .3, 1, .01, "Size"], relief: [1, 0, 1, .05, "Relief"] },
  *draw(c) {
    const { vapour, feed, spread, age, relief } = c.p, R = c.fast ? 90 : 260, goal = Math.floor((R - 3) * .94 * age), at = new Int32Array((R + 2) * (R + 2)).fill(-1), A = [], B = []; // one twelfth of the crystal: a along a branch, b ≤ a towards the next
    for (let d = 0; d <= R; d++) for (let b = 0; 2 * b <= d; b++) { at[(d - b) * (R + 2) + b] = A.length; A.push(d - b); B.push(b); }
    const same = (i, j) => { const x = Math.abs(i), y = Math.abs(j), z = Math.abs(i + j), m = Math.max(x, y, z); if (m > R) return -1; const least = Math.min(x, y, z); return at[(m - least) * (R + 2) + least]; }, n = A.length, near = new Int32Array(6 * n); for (let k = 0; k < n; k++) [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]].forEach(([u, v], q) => { near[6 * k + q] = same(A[k] + u, B[k] + v); });
    const s = new Float64Array(n + 1).fill(vapour), free = new Float64Array(n + 1), wet = new Uint8Array(n); s[0] = 1; let front = 1; free[n] = vapour; for (let k = 0; k < 6 * n; k++) if (near[k] < 0) near[k] = n;
    let work = 0; for (; work < 6e7 && front < goal;) { let last = 0; while (last < n && A[last] + B[last] <= Math.min(R, front + 60)) last++; for (let k = 0; k < last; k++) { let w = s[k] >= 1; for (let q = 6 * k; q < 6 * k + 6 && !w; q++) w = s[near[q]] >= 1; wet[k] = w; free[k] = w ? 0 : s[k]; } for (let k = last; k < n; k++) free[k] = s[k]; work += last;
      for (let k = 0; k < last; k++) { let m = 0; for (let q = 6 * k; q < 6 * k + 6; q++) m += free[near[q]]; const v = free[k] + spread / 2 * (m / 6 - free[k]) + (wet[k] ? s[k] + feed : 0); if (v >= 1 && s[k] < 1) front = Math.max(front, A[k] + B[k]); s[k] = v; } if (c.late()) { c.progress(.9 * front / goal); yield; } }
    const reach = Math.max(4, front), px = Math.max(1, Math.round(2 * c.k)), out = new Float32Array(px * px), zoom = reach * 1.08 * 2 / px, ice = (i, j) => { const k = same(i, j); return k < 0 || s[k] < 1 ? 0 : Math.min(2.4, s[k]); }, read = (x, y) => { const j = y / (Math.sqrt(3) / 2), i = x - j / 2, a = Math.floor(i), b = Math.floor(j), f = i - a, g = j - b; return f + g < 1 ? ice(a, b) * (1 - f - g) + ice(a + 1, b) * f + ice(a, b + 1) * g : ice(a + 1, b + 1) * (f + g - 1) + ice(a, b + 1) * (1 - f) + ice(a + 1, b) * (1 - g); };
    for (let y = 0; y < px; y++) { for (let x = 0; x < px; x++) { const X = (x + .5 - px / 2) * zoom, Y = (px / 2 - y - .5) * zoom; if (Math.hypot(X, Y) > reach * 1.05) continue; const v = read(Y, X); if (v <= .02) continue; const d = read(Y + 1, X - .5) - read(Y - 1, X + .5); out[y * px + x] = Math.min(1, v) * Math.min(1, Math.max(.12, .36 + .3 * Math.min(1, v - .6) + .4 * relief * Math.tanh(1.3 * d) + .12 * Math.min(1.4, v - 1))); } if (c.late()) { c.progress(.9 + .1 * y / px); yield; } }
    c.cells(out, px, true);
  },
});
figure({
  id: "random-coral", name: "Coral of chance", family: "Physics and nature", kind: "plane", palette: "copper",
  text: "A grain wanders at random until it touches the others, and sticks. The tips catch everything: copper in a bath and lightning grow so.",
  tex: "N(r)\\propto r^{D},\\qquad D\\simeq1{.}71", source: "Thomas Witten and Leonard Sander, 1981",
  params: { grains: [9000, 500, 24000, 500, "Grains"], stick: [1, .02, 1, .02, "Chance of sticking"], bands: [6, 0, 20, 1, "Rings of age"], size: [1.3, .5, 1.6, .05, "Size of the grains"] },
  *draw(c) {
    const { stick, bands, size } = c.p, grains = c.fast ? Math.min(2500, c.p.grains) : c.p.grains, S = 2048, H = S / 2, X = new Float32Array(grains), Y = new Float32Array(grains), next = new Int32Array(grains).fill(-1), sizes = [2, 8, 32, 128], maps = sizes.map(s => new Int32Array((S / s) ** 2).fill(-1)); let far = 2;
    const put = (i, x, y) => { X[i] = x; Y[i] = y; sizes.forEach((s, l) => { const k = Math.floor((y + H) / s) * (S / s) + Math.floor((x + H) / s); if (l === 0) next[i] = maps[0][k]; maps[l][k] = i; }); far = Math.max(far, Math.hypot(x, y)); }; put(0, 0, 0);
    const empty = (l, x, y) => { const s = sizes[l], n = S / s, i = Math.floor((x + H) / s), j = Math.floor((y + H) / s), m = maps[l]; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (m[(j + b) * n + i + a] >= 0) return false; return true; };
    for (let g = 1; g < grains; g++) { let a = TAU * c.random(), x = (far + 6) * Math.cos(a), y = (far + 6) * Math.sin(a); for (;;) { const r = Math.hypot(x, y); if (r > 3 * far + 60) { a = TAU * c.random(); x = (far + 6) * Math.cos(a); y = (far + 6) * Math.sin(a); continue; } let step = .8; if (r > far + 12) step = r - far - 4; else if (r < H - 260) for (let l = 3; l > 0; l--) if (empty(l, x, y)) { step = sizes[l]; break; } a = TAU * c.random(); x += step * Math.cos(a); y += step * Math.sin(a); if (step > 1 || Math.max(Math.abs(x), Math.abs(y)) > H - 4) continue;
        const i = Math.floor((x + H) / 2), j = Math.floor((y + H) / 2); let hit = -1, best = 1; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) for (let k = maps[0][(j + v) * (S / 2) + i + u]; k >= 0; k = next[k]) { const d = (X[k] - x) ** 2 + (Y[k] - y) ** 2; if (d < best) { best = d; hit = k; } } if (hit < 0) continue; const d = Math.sqrt(best) || 1; x = X[hit] + (x - X[hit]) / d; y = Y[hit] + (y - Y[hit]) / d; if (c.random() > stick) { x += .3 * (c.random() - .5); y += .3 * (c.random() - .5); continue; } put(g, x, y); break; }
      if (far > H - 270) { for (let k = g + 1; k < grains; k++) X[k] = NaN; break; } if (c.late()) { c.progress(.92 * g / grains); yield; } }
    const R = far * 1.06; c.fit(-R, R, -R, R); for (let i = 0; i < grains; i++) { if (isNaN(X[i])) break; const t = i / grains, f = Math.hypot(X[i], Y[i]) / far; c.g.beginPath(); c.g.arc(X[i], Y[i], Math.max(.56 * size, .45 / c.k), 0, TAU); c.g.fillStyle = c.ink(bands ? .5 + .5 * (.5 - .5 * Math.cos(TAU * bands * t)) : .5 + .5 * f); c.g.fill(); if (!(i & 255) && c.late()) { c.progress(.92 + .08 * t); yield; } }
  },
});
figure({
  id: "sandpile", name: "Sandpile", family: "Physics and nature", kind: "plane", palette: "lagoon",
  text: "Pour grains on one square. Four grains topple, one to each side. From this rule comes a carpet nobody expected.",
  tex: "z_i\\ge4:\\quad z_i\\to z_i-4,\\qquad z_j\\to z_j+1\\ \\text{ for the four neighbours}", source: "Per Bak, Chao Tang and Kurt Wiesenfeld, 1987; Deepak Dhar, 1990",
  params: { power: [16, 8, 18, 1, "Grains, as a power of two"], piles: [1, 1, 6, 1, "Piles"], ground: [0, 0, 2, 1, "Grains everywhere at the start"] },
  *draw(c) {
    const grains = 2 ** (c.fast ? Math.min(12, c.p.power) : c.p.power), { piles, ground } = c.p, thin = [2.15, 1.75, 1.45][ground], ring = piles > 1 ? .28 * Math.sqrt(grains) : 0, N = 2 * Math.ceil(Math.sqrt(grains / Math.PI / thin) * (ground === 2 ? 1.9 : 1.22) + ring) + 9, M = N >> 1, z = new Int32Array(N * N).fill(ground), todo = new Int32Array(N * N + 1), inside = new Uint8Array(N * N); let head = 0, tail = 0, waiting = 0;
    const push = k => { if (!inside[k]) { inside[k] = 1; todo[tail] = k; tail = (tail + 1) % todo.length; waiting++; } }; for (let i = 0; i < N; i++) for (const k of [i, (N - 1) * N + i, i * N, i * N + N - 1]) inside[k] = 1; // the edge lets grains fall
    for (let i = 0; i < piles; i++) { const a = TAU * i / piles + Math.PI / 2, k = (M + Math.round(ring * Math.sin(a))) * N + M + Math.round(ring * Math.cos(a)); z[k] += Math.round(grains / piles); push(k); }
    let turns = 0; while (waiting) { const k = todo[head]; head = (head + 1) % todo.length; waiting--; inside[k] = 0; const q = z[k] >> 2; if (q) { z[k] &= 3; for (const j of [k + 1, k - 1, k + N, k - N]) { z[j] += q; if (z[j] > 3) push(j); } } if (!(++turns & 16383) && c.late()) { c.progress(1 - 1 / (1 + turns / (grains * 140))); yield; } }
    let r = 1; for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) if (z[j * N + i] !== ground) r = Math.max(r, Math.abs(i - M), Math.abs(j - M)); r = Math.min(M, r + 2); const side = 2 * r + 1, out = new Float32Array(side * side); for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) { const y = j + M - r, x = i + M - r; out[j * side + i] = y < 1 || x < 1 || y > N - 2 || x > N - 2 ? 0 : [.04, .38, .68, .97][z[y * N + x] & 3]; } if (ground) out.forEach((v, i) => { void i; void v; }); c.fit(0, side, 0, side); c.cells(out, side);
  },
});
figure({
  id: "cellular-automaton", name: "One line, one rule", family: "Physics and nature", kind: "plane", palette: "copper",
  text: "Each cell looks at itself and its two neighbours, then decides. Among the 256 rules: calm, order, chaos, and a computer.",
  tex: "s_i^{t+1}=f\\bigl(s_{i-1}^t,\\,s_i^t,\\,s_{i+1}^t\\bigr)", source: "Stephen Wolfram, 1983; rule 110: Matthew Cook, 2004",
  params: { rule: [30, 1, 255, 1, "Rule"], lines: [220, 40, 700, 10, "Lines"], start: [0, 0, 1, 1, "Start", ["One cell", "At random"]], fade: [.55, 0, 1, .05, "Shades of age"] },
  lucky: r => ({ rule: [30, 45, 54, 60, 73, 75, 86, 89, 90, 105, 106, 109, 110, 122, 124, 126, 129, 135, 146, 149, 150, 161, 165, 169, 182, 183, 193, 225][Math.floor(28 * r())], start: r() < .5 ? 1 : 0 }),
  *draw(c) {
    const { rule, lines, start, fade } = c.p, W = 2 * lines, pad = lines, all = W + 2 * pad, view = lines; let row = new Uint8Array(all); if (start) for (let i = 0; i < all; i++) row[i] = c.random() < .5 ? 1 : 0; else row[all >> 1] = 1; const wide = start ? view : Math.round(1.24 * lines / 2) * 2, from = (all - wide) >> 1, out = new Float32Array(wide * lines), age = new Uint16Array(all);
    for (let t = 0; t < lines; t++) { for (let i = 0; i < wide; i++) { const k = from + i; out[t * wide + i] = row[k] ? 1 - fade * .55 * Math.min(1, age[k] / 6) : .02 + fade * .3 * (age[k] < t ? Math.exp(-age[k] / 5) : 0); } const next = new Uint8Array(all); for (let i = 0; i < all; i++) { next[i] = rule >> (row[(i + all - 1) % all] << 2 | row[i] << 1 | row[(i + 1) % all]) & 1; age[i] = next[i] === row[i] ? age[i] + 1 : 0; } row = next; if (c.late()) { c.progress(t / lines); yield; } }
    c.fit(0, wide, 0, lines); c.cells(out, wide);
  },
});

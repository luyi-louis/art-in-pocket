// SPDX-License-Identifier: Apache-2.0
"use strict";
figure({
  id: "clifford-attractor", name: "Clifford attractor", family: "Chaos", kind: "plane", palette: "ember",
  text: "Points moved again and again by the same rule. Brightness tells how often each place was visited.",
  tex: "x_{n+1}=\\sin ay_n+c\\cos ax_n,\\quad y_{n+1}=\\sin bx_n+d\\cos by_n", source: "Clifford Pickover, about 1990",
  params: { a: [-1.7, -2, 2, .01, "a"], b: [1.3, -2, 2, .01, "b"], c: [-.1, -2, 2, .01, "c"], d: [-1.21, -2, 2, .01, "d"] },
  lucky: r => { for (let k = 0; k < 400; k++) { // kept only if the orbit fills enough of the plane
    const [a, b, c, d] = [r, r, r, r].map(f => 4 * f() - 2), seen = new Set(); let x = .1, y = .1;
    for (let i = 0; i < 3000; i++) { [x, y] = [Math.sin(a * y) + c * Math.cos(a * x), Math.sin(b * x) + d * Math.cos(b * y)]; if (i > 100) seen.add(Math.floor(12 * x) * 100 + Math.floor(12 * y)); }
    if (seen.size > 700) return { a, b, c, d }; } return {}; },
  *draw(c) {
    const { a, b, c: C, d } = c.p, X = 1 + Math.abs(C), Y = 1 + Math.abs(d); c.fit(-1.06 * X, 1.06 * X, -1.06 * Y, 1.06 * Y);
    const plate = c.cloud(), total = (c.fast ? 1.5e6 : 9e6) * Math.max(.4, c.mega); let x = .1, y = .1;
    for (let i = 0; i < total; i++) {
      if (i % 400 === 0) { x = 4 * c.random() - 2; y = 4 * c.random() - 2; } // another start: where the rule ends in a few points, the way to them is seen
      const u = Math.sin(a * y) + C * Math.cos(a * x), v = Math.sin(b * x) + d * Math.cos(b * y); if (i % 400 > 2) plate.add(u, v, .5 + .5 * Math.tanh(1.2 * Math.hypot(u - x, v - y) - 1.5)); x = u; y = v;
      if (!(i & 16383) && c.late()) { c.progress(i / total); if (!(i & 1048575)) plate.show(); yield; }
    }
    plate.show();
  },
});
figure({
  id: "lorenz-attractor", name: "Lorenz attractor", family: "Chaos", kind: "space", palette: "glacier", turn: [-.55, .12],
  text: "Three equations taken from the weather. The path never closes and never crosses itself.",
  tex: "\\dot x=\\sigma(y-x),\\quad \\dot y=x(\\rho-z)-y,\\quad \\dot z=xy-\\beta z", source: "Edward Lorenz, 1963",
  params: { rho: [28, 20, 60, .5, "ρ"], sigma: [10, 6, 16, .5, "σ"], beta: [2.7, 1.5, 4, .1, "β"], length: [60, 15, 120, 5, "Length of the path"] },
  build(b) {
    const { rho, sigma, beta, length } = b.p, h = .005, f = ([x, y, z]) => [sigma * (y - x), x * (rho - z) - y, x * y - beta * z], go = (q, k, s) => q.map((v, i) => v + s * k[i]); let q = [1 + b.random(), 1, 20]; const path = [], speed = [];
    for (let i = 0; i < 800 + length / h; i++) { const k1 = f(q), k2 = f(go(q, k1, h / 2)), k3 = f(go(q, k2, h / 2)), k4 = f(go(q, k3, h)); q = q.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); if (i > 800 && i % 2 === 0) { path.push([q[0], q[2], q[1]]); speed.push(Math.hypot(...k1)); } }
    const most = Math.max(...speed); b.tube(path, .22 * rho / 28, { sides: 7, tint: t => .4 + .58 * Math.sqrt(speed[Math.min(speed.length - 1, Math.round(t * (speed.length - 1)))] / most) });
  },
});
/** The path of a flow, by the fourth-order rule of Runge and Kutta: points and speeds, once the start is forgotten. */
function flow(f, q, h, skip, count, keep = 1) {
  const go = (p, k, s) => p.map((v, i) => v + s * k[i]), path = [], speed = [];
  for (let i = 0; i < skip + count; i++) { const k1 = f(q), k2 = f(go(q, k1, h / 2)), k3 = f(go(q, k2, h / 2)), k4 = f(go(q, k3, h)); q = q.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); if (!(Math.hypot(...q) < 1e4)) break; if (i >= skip && i % keep === 0) { path.push(q); speed.push(Math.hypot(...k1)); } }
  return { path, speed };
}
/** One long tube, brighter where the point runs faster. */
function* thread(b, { path, speed }, radius, place = q => [q[0], q[2], q[1]], sides = 7) {
  const most = Math.max(...speed), n = path.length, part = 3000, tone = t => .36 + .62 * Math.sqrt(speed[Math.min(n - 1, t)] / most);
  for (let i = 0; i < n - 1; i += part) { const q = path.slice(i, i + part + 1).map(place); b.tube(q, radius, { sides, tint: t => tone(i + Math.round(t * (q.length - 1))) }); if (b.late()) { b.progress(i / n); yield; } }
}
figure({
  id: "rossler-attractor", name: "Rössler attractor", family: "Chaos", kind: "space", palette: "ember", turn: [-.7, .5],
  text: "One of the simplest chaotic systems: a ribbon that stretches, folds over itself like pastry, and begins again.",
  tex: "\\dot x=-y-z,\\quad\\dot y=x+ay,\\quad\\dot z=b+z(x-c)", source: "Otto Rössler, 1976",
  params: { a: [.2, .1, .3, .01, "a"], b: [.2, .1, .6, .02, "b"], c: [5.7, 2.5, 12, .1, "c"], length: [260, 60, 600, 10, "Length of the path"] },
  *build(b) { const { a, b: B, c, length } = b.p, h = .02; yield* thread(b, flow(([x, y, z]) => [-y - z, x + a * y, B + z * (x - c)], [1, 1, .1 * b.random()], h, 8000, length / h, 2), .075 * Math.sqrt(c / 5.7), undefined, 6); },
});
figure({
  id: "thomas-attractor", name: "Thomas attractor", family: "Chaos", kind: "space", palette: "moss", turn: [.78, .62],
  text: "Three sines chasing one another. The threefold symmetry of the equations can be read in the drawing.",
  tex: "\\dot x=\\sin y-bx,\\quad\\dot y=\\sin z-by,\\quad\\dot z=\\sin x-bz", source: "René Thomas, 1999",
  params: { b: [.208, .1, .32, .002, "Friction b"], length: [1600, 200, 3000, 50, "Length of the path"], width: [1, .4, 2.5, .1, "Thickness"] },
  *build(b) { const { b: k, length, width } = b.p, h = .05; yield* thread(b, flow(([x, y, z]) => [Math.sin(y) - k * x, Math.sin(z) - k * y, Math.sin(x) - k * z], [1.1, 1.1 + .1 * b.random(), -.01], h, 4000, length / h, 4), .022 * width * Math.min(2, .208 / k)); },
});
figure({
  id: "langford-attractor", name: "Langford attractor", family: "Chaos", kind: "space", palette: "copper", turn: [.4, .3],
  text: "The path winds round a sphere, dives along its axis and comes out at the other pole.",
  tex: "\\begin{aligned}\\dot x&=(z-b)x-dy,\\qquad\\dot y=dx+(z-b)y\\\\\\dot z&=c+az-\\tfrac{z^3}3-(x^2+y^2)(1+ez)+f\\,z\\,x^3\\end{aligned}", source: "William Langford, 1984. Often called after Yoji Aizawa, in whose work it does not appear",
  params: { a: [.95, .7, 1.05, .01, "a"], b: [.7, .5, .8, .01, "b"], d: [3.5, 2, 6, .1, "d, turning"], e: [.25, 0, .5, .01, "e"], length: [260, 40, 600, 10, "Length of the path"] },
  *build(b) { const { a, b: B, d, e, length } = b.p, h = .01; yield* thread(b, flow(([x, y, z]) => [(z - B) * x - d * y, d * x + (z - B) * y, .6 + a * z - z ** 3 / 3 - (x * x + y * y) * (1 + e * z) + .1 * z * x ** 3], [.1, 0, .1 * b.random()], h, 3000, length / h, 3), .0085); },
});
figure({
  id: "halvorsen-attractor", name: "Halvorsen attractor", family: "Chaos", kind: "space", palette: "orchid", turn: [.78, .6],
  text: "Three lobes, turned into one another by a third of a turn. The path visits them without any order.",
  tex: "\\dot x=-ax-4y-4z-y^2,\\ \\ \\text{and so on round }(x,y,z)", source: "Arne Dehli Halvorsen, 1997, in a message to a discussion group",
  params: { a: [1.4, 1.27, 1.86, .01, "a"], length: [110, 20, 240, 5, "Length of the path"], width: [1, .4, 2.5, .1, "Thickness"] },
  *build(b) { const { a, length, width } = b.p, h = .004; yield* thread(b, flow(([x, y, z]) => [-a * x - 4 * y - 4 * z - y * y, -a * y - 4 * z - 4 * x - z * z, -a * z - 4 * x - 4 * y - x * x], [-1.48, -1.51, 2.04 + .01 * b.random()], h, 4000, length / h, 3), .085 * width); },
});
figure({
  id: "three-body-dance", name: "Three bodies, one dance", family: "Chaos", kind: "plane", palette: "dusk",
  text: "Three equal stars that fall towards one another for ever and come back to the start. Such orbits are rare, and precious.",
  tex: "\\ddot{\\mathbf r}_i=-\\sum_{j\\ne i}\\frac{\\mathbf r_i-\\mathbf r_j}{|\\mathbf r_i-\\mathbf r_j|^3}", source: "Figure eight: Cris Moore, 1993. The others: Milovan Šuvakov and Veljko Dmitrašinović, 2013",
  params: { orbit: [4, 1, 8, 1, "Orbit"], width: [2, .5, 6, .1, "Line width"], stars: [1, 0, 1, 1, "The three stars", ["Hidden", "Shown"]] },
  *draw(c) {
    const { orbit, width, stars } = c.p, L = [[.347116888, .532724945, 6.325913982], [.306893419, .125506567, 6.234674822], [.464445173, .396060015, 14.894305171], [.513938537, .304735919, 17.328834003], [.083300072, .127889255, 10.464849516], [.080584226, .58883609, 21.272337378], [.405915567, .230163126, 13.867123419], [.383443519, .377363695, 25.839236272]], [vx, vy, T] = L[orbit - 1], fine = c.fast ? .01 : .004;
    let q = [-1, 0, 1, 0, 0, 0, vx, vy, vx, vy, -2 * vx, -2 * vy]; const f = s => { const a = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) { const x = s[2 * j] - s[2 * i], y = s[2 * j + 1] - s[2 * i + 1], d = (x * x + y * y) ** -1.5; a[2 * i] += x * d; a[2 * i + 1] += y * d; a[2 * j] -= x * d; a[2 * j + 1] -= y * d; } return [...s.slice(6), ...a]; }, go = (p, k, h) => p.map((v, i) => v + h * k[i]), W = [[], [], []], gap = () => Math.min(Math.hypot(q[0] - q[2], q[1] - q[3]), Math.hypot(q[0] - q[4], q[1] - q[5]), Math.hypot(q[2] - q[4], q[3] - q[5])); let X = 0, Y = 0, t = 0;
    for (let i = 0; t <= T; i++) { const h = Math.max(2e-5, fine * gap() ** 1.5); t += h; for (let k = 0; k < 3; k++) { const w = W[k], m = w.length; if (m && Math.hypot(w[m - 2] - q[2 * k], w[m - 1] - q[2 * k + 1]) < .012) continue; w.push(q[2 * k], q[2 * k + 1]); X = Math.max(X, Math.abs(q[2 * k])); Y = Math.max(Y, Math.abs(q[2 * k + 1])); } const a = f(q), b = f(go(q, a, h / 2)), d = f(go(q, b, h / 2)), e = f(go(q, d, h)); q = q.map((v, j) => v + h / 6 * (a[j] + 2 * b[j] + 2 * d[j] + e[j])); if (!(i & 255) && c.late()) { c.progress(.8 * t / T); yield; } }
    c.fit(-1.12 * X, 1.12 * X, -1.12 * Y - .05, 1.12 * Y + .05); const g = c.g; g.lineJoin = g.lineCap = "round";
    for (const [w, t] of [[7, .08], [3.2, .2], [1, 1]]) for (let k = 0; k < 3; k++) { c.path(W[k], true); g.lineWidth = w * width * c.hair; g.strokeStyle = c.ink([.52, .74, .95][k], t); g.stroke(); if (c.late()) { c.progress(.8 + .06 * k); yield; } }
    if (stars) for (let k = 0; k < 3; k++) for (const [r, t] of [[16, .12], [11, .25], [6.5, 1]]) { g.beginPath(); g.arc(W[k][0], W[k][1], r * c.hair * Math.sqrt(width / 2), 0, TAU); g.fillStyle = c.ink(1, t); g.fill(); }
  },
});
figure({
  id: "ikeda-map", name: "Ikeda map", family: "Chaos", kind: "plane", palette: "lagoon", view: { x: .5, y: -.7, width: 2.4, height: 3.4 },
  text: "Light going round in a ring that holds a non-linear medium. Each turn adds a point: the field at that instant.",
  tex: "z_{n+1}=1+u\\,z_n\\exp\\!\\left[\\mathrm i\\left(0{.}4-\\frac{6}{1+|z_n|^2}\\right)\\right]", source: "Kensuke Ikeda, 1979",
  params: { u: [.902, .7, .92, .002, "Feedback u"], glow: [1, .4, 1.6, .05, "Contrast"], paths: [0, 0, 1, 1, "Show", ["The attractor", "All the ways to it"]] },
  lucky: r => ({ u: [.76, .78, .8, .82, .84, .86, .876, .886, .894, .9, .902, .904][Math.floor(12 * r())] }), // between them are narrow windows where the light repeats itself: a few points, no picture
  *draw(c) {
    const { u, glow, paths } = c.p, plate = c.cloud(), total = (c.fast ? 1.2e6 : 7e6) * Math.max(.4, Math.min(4, c.mega)), life = paths ? 26 : 1e9; if (paths) c.fit(-1.6, 2.6, -2.6, 1.8); const disc = paths ? c.cloud() : plate; let x = .1, y = .1, k = 0;
    for (let i = 0; i < total; i++, k++) { if (!paths && y > 2) { x = .1 + .1 * c.random(); y = .1; k = 0; } if (k > life) { k = 0; x = 8 * c.random() - 3.5; y = 8 * c.random() - 4.4; } const t = .4 - 6 / (1 + x * x + y * y), C = Math.cos(t), S = Math.sin(t), a = 1 + u * (x * C - y * S), b = u * (x * S + y * C), l = Math.hypot(a - x, b - y); x = a; y = b; if (paths || k > 60) disc.add(x, y, paths ? .3 + .7 * k / life : .4 + .6 * Math.min(1, l / 2)); if (!(i & 16383) && c.late()) { c.progress(i / total); if (!(i & 1048575)) disc.show({ power: glow }); yield; } } disc.show({ power: glow });
  },
});
figure({
  id: "logistic-map", name: "Road to chaos", family: "Chaos", kind: "plane", palette: "ember", view: { x: 3.4, y: .5, width: 1.2, height: 1.02 },
  text: "Where a population settles, for each rate of growth. It splits in two, in four, in eight, then everywhere; and windows open again.",
  tex: "x_{n+1}=r\\,x_n(1-x_n),\\qquad\\delta=4{.}6692\\dots", source: "Robert May, 1976; Mitchell Feigenbaum, 1978",
  params: { from: [2.8, 1, 3.6, .02, "First rate r"], glow: [1, .4, 2, .05, "Contrast"], shape: [1, 1, 3, 1, "Exponent of the bump"] },
  *draw(c) {
    const { from, glow, shape } = c.p, top = 4 * 1, m = .02 * (top - from); c.fit(from - m, top + m, -.03, 1.03); const plate = c.cloud(), W = Math.round(c.w * 1), many = c.fast ? 500 : 2600, bump = shape === 1 ? (x => 4 * x * (1 - x)) : shape === 2 ? (x => Math.sin(Math.PI * x)) : (x => 1 - (2 * x - 1) ** 4);
    for (let i = 0; i < W; i++) { const r = c.x0 + (i + .5) / c.k, u = r / 4; if (r < from || r > top) continue; let x = .3 + .4 * c.random(); for (let k = 0; k < 600; k++) x = u * bump(x); for (let k = 0; k < many; k++) { x = u * bump(x); plate.add(r, x, .35 + .65 * x); } if (c.late()) { c.progress(i / W); if (!(i & 63)) plate.show({ power: glow }); yield; } } plate.show({ power: glow });
  },
});
figure({
  id: "injected-laser", name: "A laser under the light of another", family: "Chaos", kind: "plane", palette: "glacier", view: { x: .5, y: .5, width: 1.03, height: 1.06 },
  text: "Shine a laser into a laser diode and turn up the light. It locks, pulses, doubles its rhythm, loses its mind, comes back.",
  tex: "\\begin{aligned}\\dot E&=K+\\left(\\tfrac12(1+\\mathrm i\\alpha)\\,n-\\mathrm i\\omega\\right)E\\\\\\dot n&=-2\\Gamma n-(1+2Bn)(|E|^2-1)\\end{aligned}", source: "Model of Sebastian Wieczorek, Bernd Krauskopf, Thomas Simpson and Daan Lenstra, 2005",
  params: { omega: [1, -1.4, 1.4, .01, "Detuning ω"], alpha: [2, 0, 5, .1, "Phase and gain α"], top: [1.4, .1, 1.5, .02, "Strongest injection K"], glow: [1, .4, 2, .05, "Contrast"] },
  *draw(c) {
    const { omega: w, alpha: A, top, glow } = c.p, G = .035, B = .015, cols = c.fast ? 160 : Math.min(1100, Math.round(.98 * c.k)), h = .08, skip = c.fast ? 3000 : 6000, keep = c.fast ? 6000 : 16000, all = []; let low = 1e9, high = -1e9;
    for (let i = 0; i < cols; i++) { const K = top * (i + .5) / cols; let X = 1, Y = 0, N = 0, m1 = 0, m2 = 0; const peaks = []; // the field settles, then each greatest and each least amplitude is kept
      for (let k = 0; k < skip + keep; k++) { let x = X, y = Y, n = N, sx = 0, sy = 0, sn = 0; for (let s = 0; s < 4; s++) { const g = .5 * n, a = K + g * x - (A * g - w) * y, b = g * y + (A * g - w) * x, d = -2 * G * n - (1 + 2 * B * n) * (x * x + y * y - 1), v = s === 0 || s === 3 ? 1 : 2; sx += v * a; sy += v * b; sn += v * d; const t = s < 2 ? h / 2 : h; x = X + t * a; y = Y + t * b; n = N + t * d; } X += h / 6 * sx; Y += h / 6 * sy; N += h / 6 * sn; const I = Math.hypot(X, Y); if (k > skip && (m1 - m2) * (I - m1) <= 0) peaks.push(m1); m2 = m1; m1 = I; }
      if (!peaks.length) peaks.push(m1); for (const p of peaks) { low = Math.min(low, p); high = Math.max(high, p); } all.push(peaks); if (c.late()) { c.progress(.95 * i / cols); yield; } }
    const plate = c.cloud(), wide = Math.max(1, Math.round(c.k / cols)), span = high - low || 1; all.forEach((peaks, i) => { const more = Math.ceil(300 / peaks.length); for (const p of peaks) { const y = (p - low) / span; for (let s = 0; s < wide; s++) for (let q = 0; q < more; q++) plate.add((i + (s + .5) / wide) / cols, y + (c.random() - .5) * 1.6 / c.k, .4 + .6 * y); } }); plate.show({ power: .62 * glow });
  },
});
figure({
  id: "standard-map", name: "Chirikov's standard map", family: "Chaos", kind: "plane", palette: "orchid", view: { x: .5, y: .5, width: 1, height: 1 },
  text: "A rotor kicked at regular times. Islands of calm in a sea of chaos: each colour is a single start.",
  tex: "p_{n+1}=p_n+K\\sin\\theta_n,\\qquad\\theta_{n+1}=\\theta_n+p_{n+1}\\pmod{2\\pi}", source: "Boris Chirikov, 1969",
  params: { kick: [.97, 0, 4, .01, "Kick K"], starts: [320, 40, 900, 10, "Starts"], glow: [1, .4, 2, .05, "Contrast"] }, play: "kick",
  *draw(c) {
    const { kick, starts, glow } = c.p, plate = c.cloud(), many = Math.ceil(Math.min(1.2e7, c.w * c.h * (c.fast ? 9 : 6)) / starts), K = kick / TAU;
    for (let s = 0; s < starts; s++) { let q = c.random(), p = (s + c.random()) / starts; const p0 = p; let least = 1, most = 0; const t = [], v = []; for (let k = 0; k < many; k++) { p += K * Math.sin(TAU * q); q += p; p -= Math.floor(p); q -= Math.floor(q); t.push(q); v.push(p); if (k < 400) { least = Math.min(least, p); most = Math.max(most, p); } } const calm = Math.max(0, 1 - (most - least)), tone = .25 + .72 * (.62 * calm + .38 * (s * .381966 % 1)); void p0; for (let k = 0; k < many; k++) plate.add(t[k], v[k], tone); if (c.late()) { c.progress(s / starts); if (!(s & 31)) plate.show({ power: glow }); yield; } }
    plate.show({ power: glow });
  },
});
figure({
  id: "double-pendulum", name: "All the double pendulums", family: "Chaos", kind: "simulation", palette: "storm",
  text: "Each point is a double pendulum let go from its own two angles. In the calm heart they swing together; elsewhere neighbours part.",
  tex: "H=\\frac{p_1^2+2p_2^2-2p_1p_2\\cos(\\theta_1-\\theta_2)}{2\\left(1+\\sin^2(\\theta_1-\\theta_2)\\right)}-2\\cos\\theta_1-\\cos\\theta_2", source: "Daniel Bernoulli, 1738, for small swings; picture after Jeremy Heyl, 2008",
  params: { time: [9, 2, 24, .5, "Time"], bands: [1, 1, 5, 1, "Bands of colour"], second: [1, 0, 1, 1, "Colour", ["First arm", "Second arm"]] },
  cells: 512, steps: p => Math.round(p.time / .02),
  glsl: `vec4 start(ivec2 c, vec2 q) { return vec4((q - .5) * TAU, 0, 0); }
  vec4 f_(vec4 s) { float d = s.x - s.y, C = cos(d), S = sin(d), D = 1. + S * S, a = (s.z - s.w * C) / D, b = (2. * s.w - s.z * C) / D, h = s.z * s.w * S / D - (s.z * s.z + 2. * s.w * s.w - 2. * s.z * s.w * C) * S * C / (D * D); return vec4(a, b, -2. * sin(s.x) - h, -sin(s.y) + h); }
  vec4 step_(ivec2 c, float n) { vec4 s = at(c), a = f_(s), b = f_(s + .01 * a), d = f_(s + .01 * b), e = f_(s + .02 * d); return s + .02 / 6. * (a + 2. * b + 2. * d + e); }
  vec3 paint(vec4 s, vec2 slope, vec2 q) { float a = second > .5 ? s.y : s.x; return ink(.12 + .86 * pow(.5 + .5 * cos(bands * a + (bands - 1.) * PI), .9)); }`,
});
figure({
  id: "magnetic-pendulum", name: "Pendulum above magnets", family: "Chaos", kind: "shader", palette: "copper", view: { x: 0, y: 0, width: 5, height: 5 },
  text: "Let go of a steel ball above three magnets. The colour tells which one will catch it: near a border, nobody can say.",
  tex: "\\ddot{\\mathbf r}=-k\\,\\mathbf r-\\gamma\\,\\dot{\\mathbf r}+\\sum_{j}\\frac{\\mathbf r_j-\\mathbf r}{\\left(|\\mathbf r_j-\\mathbf r|^2+d^2\\right)^{3/2}}", source: "Told by Heinz-Otto Peitgen, Hartmut Jürgens and Dietmar Saupe, 1992",
  params: { magnets: [3, 2, 7, 1, "Magnets"], friction: [.2, .1, .5, .01, "Friction γ"], spring: [.5, .2, 1, .02, "Weight k"], height: [.2, .15, .5, .01, "Height d"], shade: [1, 0, 2, .05, "Shade of the long ways"] },
  glsl: `vec2 pull(vec2 p, vec2 v) { vec2 a = -spring * p - friction * v; for (float j = 0.; j < magnets; j++) { float t = TAU * j / magnets + PI / 2.; vec2 d = vec2(cos(t), sin(t)) - p; float r = dot(d, d) + height * height; a += d / (r * sqrt(r)); } return a; }
  vec3 paint(vec2 p) { vec2 v = vec2(0), a = pull(p, v); float way = 0., t = 0.; for (int i = 0; i < 1500; i++) { // Verlet's rule, in steps that shorten where the pull is strong
      float h = .05 / (1. + .25 * length(a)); vec2 q = p + h * v + .5 * h * h * a, w = v + h * a, b = pull(q, w); v += .5 * h * (a + b); way += h * length(v); t += h; p = q; a = b; if (dot(v, v) < .02 && abs(length(p) - 1.) < .22 && t > 4. && dot(a, a) < .5) break; }
    float k = mod(floor((atan(p.y, p.x) - PI / 2.) / TAU * magnets + .5), magnets); return ink(.3 + .66 * (k + .5) / magnets) * mix(1.12, 1.12 * exp(-.05 * way), min(1., shade) ) * exp(-.03 * max(0., shade - 1.) * way); }`,
});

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

// SPDX-License-Identifier: Apache-2.0
// Limit sets: where the images of a point pile up under every word made of two or three Möbius maps and their inverses.
"use strict";
/** Complex numbers as pairs, maps z → (az + b)/(cz + d) as eight numbers with ad − bc = 1. */
const MOBIUS = {
  mul: ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], add: (...z) => z.reduce(([a, b], [c, d]) => [a + c, b + d]), sub: ([a, b], [c, d]) => [a - c, b - d], div([a, b], [c, d]) { const n = c * c + d * d; return [(a * c + b * d) / n, (b * c - a * d) / n]; },
  root([a, b]) { const r = Math.hypot(a, b), x = Math.sqrt((r + a) / 2), y = Math.sqrt(Math.max(0, (r - a) / 2)); return [x, b < 0 ? -y : y]; },
  make(a, b, c, d) { const M = MOBIUS, k = M.root(M.sub(M.mul(a, d), M.mul(b, c))); return [a, b, c, d].flatMap(z => M.div(z, k)); },
  back: ([a, A, b, B, c, C, d, D]) => [d, D, -b, -B, -c, -C, a, A],
  times(p, q) { const o = new Array(8); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const a = 4 * i, b = 2 * j, k = a + b; o[k] = p[a] * q[b] - p[a + 1] * q[b + 1] + p[a + 2] * q[b + 4] - p[a + 3] * q[b + 5]; o[k + 1] = p[a] * q[b + 1] + p[a + 1] * q[b] + p[a + 2] * q[b + 5] + p[a + 3] * q[b + 4]; } return o; },
  at(m, x, y) { const u = m[0] * x - m[1] * y + m[2], U = m[0] * y + m[1] * x + m[3], v = m[4] * x - m[5] * y + m[6], V = m[4] * y + m[5] * x + m[7], n = v * v + V * V || 1e-300; return [(u * v + U * V) / n, (U * v - u * V) / n]; },
  /** The fixed point that attracts, or the only one. */
  fixed(m) { const M = MOBIUS, [a, b, c, d] = [0, 2, 4, 6].map(i => [m[i], m[i + 1]]), t = M.add(a, d), e = M.sub(a, d), r = M.root(M.sub(M.mul(t, t), [4, 0])), s = Math.hypot(t[0] + r[0], t[1] + r[1]) >= Math.hypot(t[0] - r[0], t[1] - r[1]) ? r : [-r[0], -r[1]]; return M.div(M.add(e, s), [2 * c[0], 2 * c[1]]); },
};
const LETTERS = ["Large parts", "Every scale", "Small parts"], SHARE = [.5, 1, 1.7]; // how much more each letter weighs than the one before
figure({
  id: "limit-set", name: "Limit set of two maps", family: "Fractals", kind: "plane", palette: "spectrum",
  text: "Two maps and their inverses, composed in every possible order. What is left at the end of all the words is one endless curve.",
  tex: "z\\mapsto\\frac{az+b}{cz+d},\\qquad t_a=\\operatorname{tr}a,\\quad t_b=\\operatorname{tr}b,\\quad\\operatorname{tr}(aba^{-1}b^{-1})=-2", source: "Felix Klein and Robert Fricke, 1897; recipe of David Mumford, Caroline Series and David Wright, 2002",
  params: { ax: [1.87, 1.6, 2.6, .01, "Trace of a, real part"], ay: [.1, -.8, .8, .01, "Trace of a, imaginary part"], bx: [1.87, 1.6, 3, .01, "Trace of b, real part"], by: [-.1, -.8, .8, .01, "Trace of b, imaginary part"], colour: [3, 0, 3, 1, "Colour by", [...LETTERS, "Place along the curve"]], fine: [1, .6, 5, .1, "Fineness"] },
  play: "ay",
  lucky: r => { const [ax, ay, bx, by] = [[1.9, .05, 1.9, .05], [2, 0, 2, 0], [1.91, .05, 3, 0], [1.87, .1, 1.87, -.1], [1.96, -.01, 2, 0], [2.2, 0, 2.2, 0], [1.8, .3, 1.95, 0], [1.93, .1, 2.2, 0], [2.1, .25, 1.95, .05]][Math.floor(9 * r())], s = r() < .5 ? -1 : 1; return { ax, ay: s * ay, bx, by: s * by, colour: Math.floor(4 * r()), fine: 1 }; },
  *draw(c) {
    const M = MOBIUS, { mul, add, sub, div } = M, { ax, ay, bx, by, colour, fine } = c.p, ta = [ax, ay], tb = [bx, by], two = z => [2 * z[0], 2 * z[1]], sum = add(mul(ta, ta), mul(tb, tb)), ab = mul(ta, tb);
    const x = sub(ab, M.root(sub(mul(ab, ab), [4 * sum[0], 4 * sum[1]]))).map(v => v / 2), z0 = div(mul(sub(x, [2, 0]), tb), add(mul(tb, x), [-2 * ta[0], -2 * ta[1]], mul([0, 2], x))), half = z => [z[0] / 2, z[1] / 2];
    const a = M.make(half(ta), div(add(mul(ta, x), [-2 * tb[0], -2 * tb[1] + 4]), mul(add(two(x), [4, 0]), z0)), div(mul(add(mul(ta, x), [-2 * tb[0], -2 * tb[1] - 4]), z0), sub(two(x), [4, 0])), half(ta)), b = M.make([bx / 2, by / 2 - 1], half(tb), half(tb), [bx / 2, by / 2 + 1]);
    const g = [a, b, M.back(a), M.back(b)], word = (...w) => w.map(i => g[i % 4]).reduce(M.times), ends = [0, 1, 2, 3].map(i => [M.fixed(word(i + 1, i + 2, i + 3, i)), M.fixed(g[i]), M.fixed(word(i + 3, i + 2, i + 1, i))]); // the two ends and the middle of what follows a letter
    const G = c.g, sample = [[], []], share = SHARE[Math.min(2, colour)], maps = new Float64Array(8 * 92);
    // how large it is, first: the words of seven letters, without the few points thrown far away
    const look = (m, last, deep) => { for (const i of [1, 0, 3]) { const l = (last + i) % 4, q = M.times(m, g[l]); if (deep) look(q, l, deep - 1); else for (const e of ends[l]) { const z = M.at(q, ...e); sample[0].push(z[0]); sample[1].push(z[1]); } } };
    for (let l = 0; l < 4; l++) look(g[l], l, 5); const [mx, my] = sample.map(v => { v.sort((p, q) => p - q); const at = t => v[Math.round(t * (v.length - 1))], wide = at(.985) - at(.015); return [Math.max(v[0], at(.015) - .25 * wide), Math.min(v[v.length - 1], at(.985) + .25 * wide)]; });
    c.fit(mx[0] - .03 * (mx[1] - mx[0]), mx[1] + .03 * (mx[1] - mx[0]), my[0] - .03 * (my[1] - my[0]), my[1] + .03 * (my[1] - my[0]));
    for (const sketch of c.fast ? [true] : [true, false]) { // a coarse curve at once, then the fine one
    // every word in the order of the curve, until what follows it is smaller than a line is wide; the map of each length waits for its next letter
    const eps = (sketch ? 7 : 1.7) / fine * c.hair, most = sketch ? 24 : 90, limit = sketch ? 3e4 : 4e5, todo = [3, 0, 1, 2].map(l => [1, l, l / 3, 1, 1]), xs = [], ts = []; maps[0] = maps[6] = 1; let n = 0;
    const image = (o, e) => { const x = e[0], y = e[1], u = maps[o] * x - maps[o + 1] * y + maps[o + 2], U = maps[o] * y + maps[o + 1] * x + maps[o + 3], v = maps[o + 4] * x - maps[o + 5] * y + maps[o + 6], V = maps[o + 4] * y + maps[o + 5] * x + maps[o + 7], k = 1 / (v * v + V * V || 1e-300); return [(u * v + U * V) * k, (U * v - u * V) * k]; };
    while (todo.length && n < limit) {
      const [deep, l, t, w, W] = todo.pop(), o = 8 * deep, f = o - 8, q = g[l];
      for (let i = 0; i < 8; i += 4) for (let j = 0; j < 4; j += 2) { maps[o + i + j] = maps[f + i] * q[j] - maps[f + i + 1] * q[j + 1] + maps[f + i + 2] * q[j + 4] - maps[f + i + 3] * q[j + 5]; maps[o + i + j + 1] = maps[f + i] * q[j + 1] + maps[f + i + 1] * q[j] + maps[f + i + 2] * q[j + 5] + maps[f + i + 3] * q[j + 4]; }
      const [p, m, r] = ends[l].map(e => image(o, e));
      if (deep >= most || Math.hypot(p[0] - m[0], p[1] - m[1]) < eps && Math.hypot(r[0] - m[0], r[1] - m[1]) < eps) { n++; if (Math.hypot(p[0] - r[0], p[1] - r[1]) < 30 * eps) { xs.push(p[0], p[1], m[0], m[1], r[0], r[1]); ts.push(t / W); } }
      else for (const k of [3, 0, 1]) { const next = (l + k) % 4; todo.push([deep + 1, next, t + w * share * next / 3, w * share, W + w * share]); }
      if (!(n & 1023) && c.late()) { c.progress(Math.min(.7, n / 3e5)); yield; }
    }
    if (!sketch) c.wipe(); G.lineWidth = Math.min(1.5, 1.25 / Math.sqrt(fine)) * c.hair * (sketch ? 1.6 : 1); let tone = -1; const N = ts.length;
    for (let i = 0; i < N; i++) { const k = Math.round(63 * (colour === 3 ? 1 - Math.abs(2 * i / N - 1) : ts[i])), j = 6 * i; if (k !== tone) { if (tone >= 0) G.stroke(); G.beginPath(); G.strokeStyle = c.ink(.3 + .7 * k / 63); tone = k; } G.moveTo(xs[j], xs[j + 1]); G.lineTo(xs[j + 2], xs[j + 3]); G.lineTo(xs[j + 4], xs[j + 5]); if (!(i & 4095)) { G.stroke(); tone = -1; if (c.late()) { c.progress(.7 + .3 * i / N); yield; } } }
    if (tone >= 0) G.stroke();
    }
  },
});
/** Where the group of "limit-dust" stops being discrete: x along the edge, for y from 0.1 to 0.8, found by watching when its limit set reaches the point 0 (sandbox, 29 December 2026). */
const EDGE = { 3: [-.044, -.103, -.179, -.27, -.325, -.372, -.442, -.489, -.519, -.565, -.589, -.589, -.589, -.583, -.565], 4: [.056, .026, -.003, -.035, -.091, -.125, -.19, -.208, -.21, -.222, -.225, -.25, -.265, -.27, -.25], 5: [.126, .11, .075, .07, .06, .02, .003, -.026, -.08, -.08, -.045, -.04, -.012, -.012, -.009] };
figure({
  id: "limit-dust", name: "Limit set, the dust", family: "Fractals", kind: "plane", palette: "spectrum",
  text: "A half turn about the centre, a third of a turn about another point: one point, moved by both in every order, falls on this dust. Each cluster is two smaller ones, turned.",
  tex: "z\\mapsto-z,\\qquad\\frac{w-1}{w-q}=\\mathrm e^{2\\mathrm i\\pi/n}\\,\\frac{z-1}{z-q}", source: "Henri Poincaré, 1883",
  params: { n: [3, 3, 5, 1, "The other turn", ["A third", "A quarter", "A fifth"]], y: [.35, .1, .8, .005, "Second centre, height of q"], open: [.01, -.12, .2, .005, "Opening: 0 at the edge"], blend: [.38, .1, .9, .02, "Colours, from fine grain to large parts"], points: [4, .1, 12, .01, "Points, in millions"], grain: [1, 1, 3, .5, "Size of a point"] },
  play: "y", log: ["points"],
  lucky: r => ({ n: 3 + Math.floor(3 * r()), y: .15 + .6 * r(), open: -.03 + .08 * r(), blend: .2 + .5 * r(), points: 4, grain: 1 }),
  *draw(c) {
    const { n, y, open, blend, points, grain } = c.p, k = (y - .1) / .05, i0 = Math.min(13, Math.floor(k)), Q = [EDGE[n][i0] + (k - i0) * (EDGE[n][i0 + 1] - EDGE[n][i0]) + open, y], turns = [...Array(n - 1)].map((_, j) => [Math.cos(TAU * (j + 1) / n), Math.sin(TAU * (j + 1) / n)]);
    let x = .3, h = .2, t = .5; const next = () => { // turn about 1 and q, then, one time in two on the way out, half a turn about 0
      const j = Math.floor(c.random() * (n - 1)), [L, l] = turns[j], a = x - 1, b = x - Q[0], d = h - Q[1], m = b * b + d * d || 1e-300, u = (a * b + h * d) / m, v = (h * b - a * d) / m, U = L * u - l * v, V = L * v + l * u, p = 1 - U * Q[0] + V * Q[1], P = -U * Q[1] - V * Q[0], q = 1 - U, s = q * q + V * V || 1e-300; x = -(p * q - P * V) / s; h = -(P * q + p * V) / s; t = 1 - ((1 - blend) * t + blend * j / (n - 2)); };
    for (let i = 0; i < 60; i++) next(); const far = []; for (let i = 0; i < 6000; i++) { next(); far.push(Math.hypot(x, h)); } far.sort((a, b) => a - b); const r = Math.min(1.08 * far[5999], 1.12 * far[Math.floor(.975 * 6000)]); c.fit(-r, r, -r, r);
    const plate = c.cloud(), total = Math.min(c.fast ? 2.5e5 : Infinity, Math.round(points * 1e6)), step = 1 / c.k, wide = Math.max(1, Math.round(grain * Math.sqrt(Math.max(1, c.mega)) * (c.fast ? 1.4 : 1)));
    for (let i = 0; i < total; i++) { next(); const back = c.random() < .5, X = back ? -x : x, Y = back ? -h : h, T = back ? 1 - t : t; for (let a = 0; a < wide; a++) for (let b = 0; b < wide; b++) plate.add(X + a * step, Y - b * step, T); if (!(i & 8191) && c.late()) { c.progress(i / total); if (!(i & 1048575)) plate.show({ even: true, ground: .34 }); yield; } }
    plate.show({ even: true, ground: .34 });
  },
});

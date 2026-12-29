// SPDX-License-Identifier: Apache-2.0
"use strict";
figure({
  id: "penrose-tiling", name: "Penrose tiling", family: "Tilings and numbers", kind: "plane", palette: "dusk",
  text: "Two tiles that cover the plane and never repeat. For one thin rhombus there are φ thick ones, the golden ratio.",
  tex: "\\frac{\\text{thick}}{\\text{thin}}\\longrightarrow\\varphi=\\frac{1+\\sqrt5}2", source: "Roger Penrose, 1974; division into triangles: Raphael Robinson",
  params: { depth: [6, 2, 8, 1, "Divisions"], kites: [0, 0, 1, 1, "Tiles", ["Rhombi", "Kites and darts"]], joint: [1, 0, 3, .1, "Joints"], mix: [.35, 0, 1, .05, "Variety of the colours"] },
  *draw(c) {
    const { depth, kites, joint, mix } = c.p, G = (1 + Math.sqrt(5)) / 2, g = c.g, cut = (a, b, k) => [a[0] + (b[0] - a[0]) / k, a[1] + (b[1] - a[1]) / k]; let list = []; // a triangle: kind, apex, two other corners
    for (let i = 0; i < 10; i++) { const p = k => [Math.cos((2 * k - 1) * Math.PI / 10), Math.sin((2 * k - 1) * Math.PI / 10)], b = p(i), d = p(i + 1); list.push(kites ? [0, ...(i % 2 ? [d, [0, 0], b] : [b, [0, 0], d])] : [0, [0, 0], ...(i % 2 ? [b, d] : [d, b])]); }
    for (let n = 0; n < depth; n++) { const next = []; for (const [t, A, B, C] of list) if (kites) { if (!t) { const Q = cut(A, B, G), R = cut(B, C, G); next.push([1, R, Q, B], [0, Q, A, R], [0, C, A, R]); } else { const P = cut(C, A, G); next.push([1, B, P, A], [0, P, C, B]); } } else if (!t) { const P = cut(A, B, G); next.push([0, C, P, B], [1, P, C, A]); } else { const Q = cut(B, A, G), R = cut(B, C, G); next.push([1, R, C, A], [1, Q, R, B], [0, R, Q, A]); } list = next; if (c.late()) yield; }
    c.fit(-.66, .66, -.66, .66); const side = kites ? 0 : Math.hypot(list[0][1][0] - list[0][2][0], list[0][1][1] - list[0][2][1]); g.lineWidth = joint * 1.6 * c.hair;
    for (let i = 0; i < list.length; i++) { // each half with its mirror image: whole tiles, so that no diagonal shows
      const [t, A, B, C] = list[i], [M, U, V] = kites ? [C, A, B] : [A, B, C], far = kites ? null : [U[0] + V[0] - M[0], U[1] + V[1] - M[1]], quad = kites ? kite(t, A, B, C) : [M, U, far, V], x = quad.reduce((s, p) => s + p[0], 0) / 4, y = quad.reduce((s, p) => s + p[1], 0) / 4; if (Math.max(Math.abs(x), Math.abs(y)) > 1.4) continue;
      const way = Math.atan2(quad[2][1] - quad[0][1], quad[2][0] - quad[0][0]), shade = (t ? .36 : .76) + mix * .22 * Math.sin(5 * way) ; g.beginPath(); quad.forEach((p, k) => k ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = c.ink(shade); g.fill(); if (joint) { g.strokeStyle = c.ink(.02); g.stroke(); } if (!(i & 127) && c.late()) { c.progress(i / list.length); yield; }
    }
    function kite(t, A, B, C) { const over = (P, Q, R) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], k = ((R[0] - P[0]) * dx + (R[1] - P[1]) * dy) / (dx * dx + dy * dy); return [2 * (P[0] + k * dx) - R[0], 2 * (P[1] + k * dy) - R[1]]; }; return t ? [A, C, B, over(A, B, C)] : [B, C, A, over(B, A, C)]; }
  },
});
figure({
  id: "hyperbolic-tiling", name: "Tiling of the hyperbolic plane", family: "Tilings and numbers", kind: "shader", palette: "lagoon", view: { x: 0, y: 0, width: 2.1, height: 2.1 },
  text: "In a world whose edge can never be reached, all these tiles have the same size. Escher's angels and devils live there.",
  tex: "\\{p,q\\}:\\qquad\\frac1p+\\frac1q<\\frac12,\\qquad\\mathrm ds=\\frac{2\\,|\\mathrm dz|}{1-|z|^2}", source: "Eugenio Beltrami, 1868; Henri Poincaré, 1882; M. C. Escher, 1960",
  params: { sides: [7, 3, 12, 1, "Sides of a tile p"], more: [0, 0, 6, 1, "Tiles round a corner, above the least"], look: [0, 0, 2, 1, "Show", ["Triangles", "Tiles", "Lines"]], shift: [0, 0, .9, .01, "Walk away from the centre"] },
  glsl: `vec3 paint(vec2 z) {
    float r2 = dot(z, z); if (r2 > .9995) return ink(.0); float edge = pixel * 2. / (1. - r2);
    { float a = shift; vec2 n = z - vec2(a, 0), d = vec2(1, 0) - a * z; z = divc(n, d); }                     // a walk is a map of the disc onto itself
    float p = sides, q = floor(2. * p / (p - 2.)) + 1. + more, cp = cos(PI / p), sp = sin(PI / p), cq = cos(PI / q); // the least q for which 1/p + 1/q < 1/2
    float s = 1. / sqrt(cq * cq - sp * sp), c = cq * s, rr = sp * s, flips = 0., near = 1e9, turns = 0.;          // the side of the central tile: circle of centre c, radius rr
    for (int i = 0; i < 90; i++) {
      float a = atan(z.y, z.x), w = TAU / p, k = floor(a / w + .5); a -= k * w; z = length(z) * vec2(cos(a), abs(sin(a))); if (a < 0.) flips++;
      vec2 d = z - vec2(c, 0); float l = dot(d, d); if (l >= rr * rr) break; z = vec2(c, 0) + d * rr * rr / l; flips++; turns++;
    }
    vec2 d = z - vec2(c, 0); float m = 2. / (1. - dot(z, z)), side = (length(d) - rr) * m, spoke = abs(z.y) * m, half_ = abs(dot(z, vec2(-sin(PI / p), cos(PI / p)))) * m;
    float depth = 1. - exp(-.42 * turns);
    if (look < .5) { float t = mod(flips, 2.) < .5 ? .84 - .22 * depth : .3 - .16 * depth; float ln = min(side, min(spoke, half_)); return mix(ink(.0), ink(t), smoothstep(.0, 1.4, ln / edge)); }
    if (look < 1.5) { float t = .3 + .6 * fract(turns * .381966 + .55); return mix(ink(.0), ink(t) * (.82 + .3 * min(1., side)), smoothstep(.02, .05 + edge, side)); }
    float ln = min(side * .7, min(spoke, half_) * 1.6); return mix(ink(.12 + .2 * depth), ink(1.), exp(-pow(ln / (.035 + edge), 2.)) );
  }`,
});
figure({
  id: "quasicrystal", name: "Quasicrystal of waves", family: "Tilings and numbers", kind: "shader", palette: "glacier", play: "phase", view: { x: 0, y: 0, width: 2, height: 2 },
  text: "Plane waves from evenly spaced directions, added. With five, seven or more, order without repetition. The alloy of Dan Shechtman has the symmetry of five.",
  tex: "I(\\mathbf r)=\\sum_{j=1}^N\\cos(\\mathbf k_j\\cdot\\mathbf r+\\varphi_j)", source: "Dan Shechtman, 1982, for the crystals", seen: "Idea seen in Math Art Gallery (MIT).",
  params: { waves: [7, 3, 15, 1, "Waves N"], scale: [44, 8, 90, 1, "Fineness"], phase: [0, 0, 6.28, .02, "Phase"], folds: [1, .5, 5, .1, "Folds of the colours"] },
  glsl: `vec3 paint(vec2 p) { float s = 0.; for (float j = 0.; j < waves; j++) { float a = PI * j / waves; s += cos(scale * dot(p, vec2(cos(a), sin(a))) + phase * (mod(j, 2.) < .5 ? 1. : -1.)); } s /= sqrt(waves);
    return ink(.5 + .5 * sin(folds * s * 1.25)); }`,
});
figure({
  id: "impossible-triangle", name: "Impossible triangle", family: "Tilings and numbers", kind: "plane", palette: "copper", view: { x: 0, y: 0, width: 2.3, height: 2.3 },
  text: "Each corner is right, the whole is not. The eye builds the object corner by corner and never notices.",
  tex: "\\text{Three bars, each perpendicular to the next: }\\ \\hat x\\to\\hat y\\to\\hat z\\to\\hat x", source: "Oscar Reutersvärd, 1934; Lionel and Roger Penrose, 1958",
  params: { width: [.24, .06, .32, .01, "Thickness of the bars"], sides: [3, 3, 8, 1, "Sides"], angle: [0, 0, 120, 1, "Turn, in degrees"], joint: [1, 0, 3, .1, "Lines"] },
  *draw(c) {
    const { width, sides: n, joint } = c.p, g = c.g, turn = c.p.angle * Math.PI / 180 + Math.PI / 2, deep = Math.cos(Math.PI / n), w = width * deep;
    // side k of three nested polygons: the points at the distance deep - i w from the centre
    const side = (i, k) => { const a = turn + TAU * (k + .5) / n; return [Math.cos(a), Math.sin(a), deep - i * w]; };
    const meet = (i, k, j, m) => { const [a, b, u] = side(i, k), [d, e, v] = side(j, m), z = a * e - b * d; return [(u * e - v * b) / z, (a * v - d * u) / z]; };
    for (let k = 0; k < n; k++) { // one face: the outer strip of side k, then the inner strip of side k + 1
      const corner = meet(0, k - 1, 0, k), F = meet(0, k - 1, 1, k), B = meet(0, k, 1, k + 1), cut = Math.hypot(F[0] - corner[0], F[1] - corner[1]) / Math.hypot(B[0] - corner[0], B[1] - corner[1]), A = [corner[0] + cut * (B[0] - corner[0]), corner[1] + cut * (B[1] - corner[1])];
      const face = [A, B, meet(1, k + 1, 2, k + 2), meet(2, k + 1, 2, k + 2), meet(1, k, 2, k + 1), F];
      g.beginPath(); face.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.fillStyle = c.ink(.6 + .34 * Math.cos(TAU * k / n + .5)); g.fill(); g.lineJoin = "round"; g.lineWidth = (joint * 2.4 + .4) * c.hair; g.strokeStyle = joint ? c.ink(.03) : g.fillStyle; g.stroke();
    }
  },
});
figure({
  id: "truchet-tiles", name: "Truchet tiles", family: "Tilings and numbers", kind: "shader", palette: "orchid", view: { x: 0, y: 0, width: 2, height: 2 },
  text: "One square tile with two arcs, laid at random one way or the other. Nobody planned the paths.",
  tex: "\\text{Two positions a tile: }2^{N}\\text{ drawings}", source: "Sébastien Truchet, 1704; arcs by Cyril Stanley Smith, 1987", seen: "Idea seen in Generative Art with Math (MIT).",
  params: { tiles: [9, 3, 30, 1, "Tiles across"], width: [.34, .06, .7, .02, "Width of the paths"], order: [.5, 0, 1, .02, "Share of each position"], lines: [3, 1, 7, 1, "Lines in a path"] },
  glsl: `vec3 paint(vec2 p) { p = p * tiles / 2. + 100.; vec2 i = floor(p), f = p - i; if (hash(i) < order) f.x = 1. - f.x; float s = (f.x + f.y < 1. ? length(f) : length(f - 1.)) - .5, e = pixel * tiles / 2.;
    float a = abs(s), path = smoothstep(e, -e, a - width / 2.), stripe = lines < 1.5 ? 1. : .5 + .5 * cos(TAU * (a / width * (lines - 1.) + .5 * mod(lines + 1., 2.))); float shadow = smoothstep(.0, .22, a - width / 2.);
    return mix(ink(.12 * shadow), ink(.42 + .5 * stripe), path); }`,
});
figure({
  id: "voronoi-cells", name: "Voronoi cells", family: "Tilings and numbers", kind: "plane", palette: "moss", view: { x: .5, y: .5, width: 1, height: 1 },
  text: "To each seed the land closer to it than to any other. Giraffes, dried mud and foam draw such borders.",
  tex: "V_i=\\{x:\\ |x-s_i|\\le|x-s_j|\\ \\ \\forall j\\}", source: "Georgy Voronoi, 1908; evening out: Stuart Lloyd, 1957", seen: "Idea seen in Generative Art Gallery (MIT).",
  params: { seeds: [140, 10, 500, 10, "Seeds"], even: [2, 0, 12, 1, "Evening out"], joint: [.12, 0, .5, .01, "Joints"], bend: [.35, 0, 1, .05, "Round corners"] },
  *draw(c) {
    const { seeds, even, joint, bend } = c.p, g = c.g; let P = Array.from({ length: seeds }, () => [c.random(), c.random()]); const tone = P.map(() => c.random());
    const cells = () => { const all = [...P.map((p, i) => [...p, i])]; for (const [x, y] of P) { if (x < .35) all.push([-x, y, -1]); if (x > .65) all.push([2 - x, y, -1]); if (y < .35) all.push([x, -y, -1]); if (y > .65) all.push([x, 2 - y, -1]); } // the mirror images close the border cells
      return P.map(([x, y], i) => { let poly = [[x - 1, y - 1], [x + 1, y - 1], [x + 1, y + 1], [x - 1, y + 1]]; const near = all.filter(q => q[2] !== i).map(q => [(q[0] - x) ** 2 + (q[1] - y) ** 2, q[0], q[1]]).sort((a, b) => a[0] - b[0]).slice(0, 60);
        for (const [d2, u, v] of near) { const reach = poly.reduce((m, q) => Math.max(m, (q[0] - x) ** 2 + (q[1] - y) ** 2), 0); if (d2 > 4 * reach) break; const mx = (x + u) / 2, my = (y + v) / 2, nx = u - x, ny = v - y, out = []; for (let k = 0; k < poly.length; k++) { const a = poly[k], b = poly[(k + 1) % poly.length], sa = (a[0] - mx) * nx + (a[1] - my) * ny, sb = (b[0] - mx) * nx + (b[1] - my) * ny; if (sa <= 0) out.push(a); if (sa * sb < 0) { const t = sa / (sa - sb); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); } } poly = out; } return poly; }); };
    const heart = q => { let A = 0, X = 0, Y = 0; for (let i = 0; i < q.length; i++) { const [a, b] = q[i], [d, e] = q[(i + 1) % q.length], w = a * e - d * b; A += w; X += (a + d) * w; Y += (b + e) * w; } return [X / (3 * A), Y / (3 * A)]; };
    let V = cells(); for (let k = 0; k < even; k++) { P = V.map(heart); V = cells(); c.progress(.5 * k / even); yield; }
    const size = 1 / Math.sqrt(seeds); for (let i = 0; i < V.length; i++) { const m = heart(V[i]), k = 1 - joint, q = V[i].map(p => [m[0] + (p[0] - m[0]) * k, m[1] + (p[1] - m[1]) * k]), h = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], t = bend / 2, edge = (a, b) => Math.min(.5, t + 0); g.beginPath(); q.forEach((p, j) => { const a = q[(j + q.length - 1) % q.length], b = q[(j + 1) % q.length], from = h(p, a, edge(p, a)), to = h(p, b, edge(p, b)); j ? g.lineTo(...from) : g.moveTo(...from); g.quadraticCurveTo(...p, ...to); }); g.closePath(); g.fillStyle = c.ink(.32 + .62 * tone[i]); g.fill(); if (c.late()) { c.progress(.5 + .5 * i / V.length); yield; } }
    void size;
  },
});
figure({
  id: "gaussian-primes", name: "Gaussian primes", family: "Tilings and numbers", kind: "plane", palette: "gold",
  text: "Whole numbers with a second, imaginary part also have their primes. In the plane they make a snowflake with four axes.",
  tex: "a+b\\,\\mathrm i\\in\\mathbb Z[\\mathrm i]", source: "Carl Friedrich Gauss, 1832",
  params: { extent: [60, 12, 200, 2, "Extent"], size: [.92, .5, 1.3, .02, "Size of the dots"], round: [0, 0, 1, 1, "Show", ["Squares", "Discs"]], glow: [.6, 0, 1, .05, "Fading outwards"] },
  *draw(c) {
    const { extent: n, size, round, glow } = c.p, most = 2 * n * n + 2, prime = new Uint8Array(most + 1).fill(1); prime[0] = prime[1] = 0; for (let i = 2; i * i <= most; i++) if (prime[i]) for (let j = i * i; j <= most; j += i) prime[j] = 0; c.fit(-n - 1, n + 1, -n - 1, n + 1); const g = c.g;
    for (let r = 0; r <= n; r++) { for (let a = -r; a <= r; a++) for (const [x, y] of r ? [[a, r], [a, -r], ...(Math.abs(a) < r ? [[r, a], [-r, a]] : [])] : [[0, 0]]) { const m = x && y ? x * x + y * y : Math.abs(x + y), is = x && y ? prime[m] : prime[m] && m % 4 === 3; if (!is) continue; const d = Math.hypot(x, y) / n; g.fillStyle = c.ink(Math.max(.25, 1 - glow * .75 * d)); g.beginPath(); round ? g.arc(x, y, size / 2, 0, TAU) : g.rect(x - size / 2, y - size / 2, size, size); g.fill(); } if (c.late()) { c.progress(r / n); yield; } }
  },
});
figure({
  id: "sum-of-roots", name: "Roots of many polynomials", family: "Tilings and numbers", kind: "plane", palette: "ember", view: { x: 0, y: 0, width: 3.6, height: 3.6 },
  text: "All the polynomials whose coefficients are 1 or −1, and every one of their roots. The lace on the edge is made of dragons.",
  tex: "\\pm1\\pm z\\pm z^2\\pm\\dots\\pm z^n=0", source: "John Littlewood, 1966; pictures by Sam Derbyshire, 2009, after Dan Christensen",
  params: { degree: [13, 6, 15, 1, "Degree n"], turn: [0, 0, 1.57, .02, "Argument of the other coefficient"], glow: [.7, .4, 1.6, .05, "Contrast"] },
  *draw(c) {
    const { degree: n, turn, glow } = c.p, plate = c.cloud(), total = 2 ** n, zr = new Float64Array(n), zi = new Float64Array(n), co = -Math.cos(turn), si = Math.sin(turn), step = c.fast ? 7 : 1;
    for (let m = 0; m < total; m += step) { // Durand and Kerner: all the roots at once
      for (let k = 0; k < n; k++) { const a = TAU * (k + .37) / n; zr[k] = 1.05 * Math.cos(a); zi[k] = 1.05 * Math.sin(a); }
      for (let turnN = 0; turnN < 40; turnN++) { let worst = 0; for (let k = 0; k < n; k++) { let pr = 1, pi = 0; for (let j = 0; j < n; j++) { const u = pr * zr[k] - pi * zi[k], v = pr * zi[k] + pi * zr[k], b = m >> j & 1; pr = u + (b ? co : 1); pi = v + (b ? si : 0); } let qr = 1, qi = 0; for (let j = 0; j < n; j++) if (j !== k) { const a = zr[k] - zr[j], b = zi[k] - zi[j], t = qr * a - qi * b; qi = qr * b + qi * a; qr = t; } const d = qr * qr + qi * qi || 1e-30, dr = (pr * qr + pi * qi) / d, di = (pi * qr - pr * qi) / d; zr[k] -= dr; zi[k] -= di; worst = Math.max(worst, Math.abs(dr) + Math.abs(di)); } if (worst < 1e-5) break; }
      for (let k = 0; k < n; k++) { plate.add(zr[k], zi[k], .75); plate.add(-zr[k], -zi[k], .75); } if (!(m & 15) && c.late()) { c.progress(m / total); if (!(m & 1023)) plate.show({ power: glow }); yield; }
    }
    plate.show({ power: glow });
  },
});

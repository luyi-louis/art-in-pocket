// SPDX-License-Identifier: Apache-2.0
"use strict";
figure({
  id: "mobius-band", name: "Möbius band", family: "Surfaces", kind: "space", palette: "copper", turn: [.5, .55],
  text: "One side, one edge. An ant walking along the middle comes back on the other face.",
  tex: "\\left(\\begin{matrix}(1+v\\cos\\frac{nu}2)\\cos u\\\\(1+v\\cos\\frac{nu}2)\\sin u\\\\v\\sin\\frac{nu}2\\end{matrix}\\right)", source: "August Möbius and Johann Listing, 1858",
  params: { twists: [1, 0, 9, 1, "Half twists n"], width: [.42, .1, .8, .02, "Width"] },
  build(b) {
    const { twists: n, width } = b.p, at = (u, v) => { const r = 1 + v * Math.cos(n * u / 2); return [r * Math.cos(u), v * Math.sin(n * u / 2), r * Math.sin(u)]; };
    b.surface(at, [0, TAU, 360], [-width, width, 24], { tint: (u, v) => .5 + .4 * v / width });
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

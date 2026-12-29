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

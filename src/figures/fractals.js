// SPDX-License-Identifier: Apache-2.0
"use strict";
figure({
  id: "mandelbrot-set", name: "Mandelbrot set", family: "Fractals", kind: "shader", palette: "dusk",
  text: "Square, add c, begin again. The dark heart gathers the values of c for which the sequence never escapes.",
  tex: "z_{n+1}=z_n^2+c,\\qquad z_0=0", source: "Benoit Mandelbrot, 1980",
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

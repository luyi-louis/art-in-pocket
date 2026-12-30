// SPDX-License-Identifier: Apache-2.0
// The drawing engine. A figure is a plain object (docs/WRITING-A-FIGURE.md); `paint` turns it, with its settings, into a
// generator that draws on a 2D canvas a little at a time, so that the page never freezes and a picture of any size can be made.
"use strict";
const FIGURES = [], BY_ID = new Map();
/** Declare a figure. */
function figure(f) { if (BY_ID.has(f.id)) throw Error("two figures named " + f.id); FIGURES.push(f); BY_ID.set(f.id, f); }

/** The settings of a figure as it is first shown, or completed from partial ones. A parameter is [value, least, greatest, step, label], and the names of its values when it is a choice. A whole step holds; between two others, any number typed is kept. */
const WAYS = { own: "Its own", spectrum: "Along its values", across: "Across", centre: "From the centre", around: "Around" }; // the colours: those of the figure; or a gradient, the spectrum or two colours of one's own (`two`), laid along its values or spread over the picture
function settingsOf(f, given = {}) {
  const p = {}; for (const [k, [value, least, most, step]] of Object.entries(f.params ?? {})) {
    let v = Number(given.p?.[k] ?? value); if (!Number.isFinite(v)) v = value;
    v = Math.min(most, Math.max(least, v)); p[k] = Number((step % 1 ? v : Math.round((v - least) / step) * step + least).toFixed(6));
  }
  const n = (v, or) => Number.isFinite(Number(v ?? NaN)) ? Number(v) : or, turned = f.kind === "march" || f.kind === "space", way = given.way in WAYS ? given.way : f.way ?? "own";
  return { p, palette: given.palette in PALETTES ? given.palette : f.palette ?? "ember", way, two: way !== "own" && PAIR.test(given.two) ? given.two : "", angle: ((Math.round(n(given.angle, f.angle ?? 60)) % 360) + 360) % 360, seed: Math.abs(Math.trunc(n(given.seed, f.seed ?? 1))) % 1e6,
    view: { x: n(given.view?.x, turned ? f.turn?.[0] ?? .6 : 0), y: n(given.view?.y, turned ? f.turn?.[1] ?? .35 : 0), zoom: Math.min(f.deepest ?? (turned ? 12 : f.kind === "shader" ? 3e4 : 60), Math.max(.25, n(given.view?.zoom, 1))) } };
}
/** Other settings at random: every parameter within its range, or as the figure's own `lucky` says. */
function chance(f, random = Math.random) {
  const s = settingsOf(f), names = Object.keys(PALETTES);
  for (const [k, [, least, most]] of Object.entries(f.params ?? {})) s.p[k] = least + (most - least) * random();
  if (f.lucky) Object.assign(s.p, f.lucky(random));
  for (const [k, [, least, , step]] of Object.entries(f.params ?? {})) s.p[k] = Math.round((s.p[k] - least) / step) * step + least;
  s.way = random() < .5 ? "own" : Object.keys(WAYS)[1 + Math.floor(4 * random())]; s.angle = 15 * Math.floor(24 * random());
  const any = (l, c) => { const a = TAU * random(); return rgb([l, c * Math.cos(a), c * Math.sin(a)]).map(v => v.toString(16).padStart(2, "0")).join(""); }; s.two = random() < .4 ? any(.42, .15) + "-" + any(.85, .11) : ""; // a dark one, then a light one
  return settingsOf(f, { ...s, seed: Math.floor(random() * 1e6), palette: names[Math.floor(random() * names.length)] });
}
/** Numbers in [0, 1) that depend on the seed alone: xorshift-multiply on a counter. */
function randomFrom(seed) { let a = (seed * 2654435761 + 1013904223) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- graphics card, without a library: planes, ray marching, simulations
const card = { gl: null, canvas: null, programs: new Map(), ramp: null, lost: false };
function graphics() {
  if (card.gl && !card.lost) return card.gl;
  card.canvas = document.createElement("canvas"); card.programs.clear(); card.lost = false;
  const gl = card.canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
  if (!gl) throw Error("This device has no WebGL 2: figures drawn by the graphics card are not available.");
  card.canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); card.lost = true; });
  gl.bindVertexArray(gl.createVertexArray()); card.ramp = gl.createTexture(); card.floats = Boolean(gl.getExtension("EXT_color_buffer_float")); gl.getExtension("OES_texture_float_linear");
  return card.gl = gl;
}
const COMMON = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform vec2 size, offset, centre; uniform float pixel, samples, seed, zoom; uniform sampler2D ramp;
const float PI = 3.141592653589793, TAU = 6.283185307179586;
vec3 ink(float t) { return texture(ramp, vec2((clamp(t, 0., 1.) * 255. + .5) / 256., .5)).rgb; }          // the palette, linear light
vec3 hue(float turns) {                                                                                    // a colour circle of even lightness, for a phase: 0 orange, 1/4 green, 1/2 blue, 3/4 pink
  float a = TAU * turns + 1.0821; vec2 c = .14 * vec2(cos(a), sin(a)); vec3 m = vec3(.77) + vec3(.3963377774 * c.x + .2158037573 * c.y, -.1055613458 * c.x - .0638541728 * c.y, -.0894841775 * c.x - 1.291485548 * c.y); m *= m * m;
  return clamp(vec3(dot(m, vec3(4.0767416621, -3.3077115913, .2309699292)), dot(m, vec3(-1.2684380046, 2.6097574011, -.3413193965)), dot(m, vec3(-.0041960863, -.7034186147, 1.707614701))), 0., 1.); }
vec3 wheel(float t) { return ink(.12 + .88 * abs(2. * fract(t) - 1.)); }                                    // the same, there and back: for an angle, a count
vec3 coded(vec3 c) { c = clamp(c, 0., 1.); return mix(12.92 * c, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); }
float hash(vec2 p) { p = fract(p * vec2(.1031, .1030) + seed * .0137); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); }
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
vec2 mulc(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
vec2 divc(vec2 a, vec2 b) { return vec2(dot(a, b), a.y * b.x - a.x * b.y) / dot(b, b); }
`;
const VERTEX = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }`;
const PLANE_END = `
out vec4 result;
void main() { vec3 sum = vec3(0); int n = int(samples);
  for (int j = 0; j < n; j++) for (int i = 0; i < n; i++) sum += clamp(paint((offset + gl_FragCoord.xy + (vec2(i, j) + .5) / float(n) - .5 - size / 2.) * pixel + centre), 0., 1.);
  result = vec4(coded(sum / float(n * n)), 1.); }`;
// Ray marching along a lower bound of the distance (John C. Hart, "Sphere tracing", 1996): one lamp with its soft shadow, a sky, occlusion.
const MARCH_END = `
uniform float reach; out vec4 result;
vec3 slope(vec3 p, float e) { vec2 k = vec2(1, -1); return normalize(k.xyy * de(p + k.xyy * e) + k.yyx * de(p + k.yyx * e) + k.yxy * de(p + k.yxy * e) + k.xxx * de(p + k.xxx * e)); }
vec3 ground(vec2 at) { return vec3(0); }
vec3 seen(vec2 at) {
  float cy = cos(centre.x), sy = sin(centre.x), cp = cos(centre.y), sp = sin(centre.y), far = 3.2 * reach / zoom;
  vec3 w = vec3(sy * cp, sp, cy * cp), eye = w * far, u = vec3(cy, 0, -sy), v = cross(w, u), ray = normalize(-w * 2.7 + at.x * u + at.y * v);
  float b = dot(eye, ray), h = b * b - dot(eye, eye) + reach * reach; if (h < 0.) return ground(at);
  float t = max(0., -b - sqrt(h)), end = -b + sqrt(h), d = 0., e = pixel / 2.7; int i = 0;
  for (; i < 220; i++) { d = de(eye + ray * t); if (d < e * t * .7 || t > end) break; t += d; }
  if (t > end || i == 220 && d > 4. * e * t) return ground(at);
  vec3 p = eye + ray * t, n = slope(p, max(e * t, 1e-5)); if (dot(n, ray) > 0.) n = -n;
  vec3 lamp = normalize(w * .55 + u * -.55 + v * .75); float shade = 1., s = 4. * e * t + .004 * reach;
  for (int k = 0; k < 48 && s < reach * 1.6; k++) { float q = de(p + n * e * t * 2. + lamp * s); shade = min(shade, 9. * q / s); if (shade < .01) break; s += clamp(q, .006 * reach, .12 * reach); }
  float open = 0., part = 1.; for (int k = 1; k <= 5; k++) { float r = float(k) * float(k) * .011 * reach; open += part * max(0., r - de(p + n * r)) / r; part *= .72; } open = clamp(1. - .42 * open, 0., 1.);
  vec3 c = ink(tint(p, n)), half_ = normalize(lamp - ray); float lit = max(0., dot(n, lamp)) * clamp(shade, 0., 1.);
  float gloss = pow(max(0., dot(n, half_)), 48.) * lit, rim = pow(1. - max(0., -dot(n, ray)), 4.);
  return c * (1.75 * lit + open * (.34 + .26 * dot(n, v))) + vec3(.35) * gloss + ink(.9) * .18 * rim * open;
}
void main() { vec3 sum = vec3(0); int n = int(samples);
  for (int j = 0; j < n; j++) for (int i = 0; i < n; i++) sum += clamp(seen((offset + gl_FragCoord.xy + (vec2(i, j) + .5) / float(n) - .5 - size / 2.) * pixel), 0., 1.);
  result = vec4(coded(sum / float(n * n)), 1.); }`;
const uniformsOf = f => Object.keys(f.params ?? {}).map(k => `uniform float ${k};\n`).join("");
function program(key, source) {
  const gl = graphics(); if (card.programs.has(key)) return card.programs.get(key);
  const made = gl.createProgram();
  for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, source]]) {
    const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(`${key}: ${gl.getShaderInfoLog(s)}`);
    gl.attachShader(made, s);
  }
  gl.linkProgram(made); if (!gl.getProgramParameter(made, gl.LINK_STATUS) && !gl.isContextLost()) throw Error(`${key}: ${gl.getProgramInfoLog(made)}`);
  const at = {}; for (let i = gl.getProgramParameter(made, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const u = gl.getActiveUniform(made, i); at[u.name] = gl.getUniformLocation(made, u.name); }
  const got = { made, at }; card.programs.set(key, got); return got;
}
function use(prog, job, more = {}) {
  const gl = card.gl, { at } = prog, { s } = job; gl.useProgram(prog.made);
  const set = (k, v) => { if (at[k]) typeof v === "number" ? gl.uniform1f(at[k], v) : gl[`uniform${v.length}f`](at[k], ...v); };
  for (const [k, v] of Object.entries(s.p)) set(k, v);
  for (const [k, v] of Object.entries({ seed: s.seed, zoom: s.view.zoom, ...more })) set(k, v);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, card.ramp);
  const colours = ramp(s.palette), four = new Uint8Array(1024); for (let i = 0; i < 256; i++) four.set([colours[3 * i], colours[3 * i + 1], colours[3 * i + 2], 255], 4 * i);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, 256, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, four);
  for (const [k, v] of [["MIN", gl.LINEAR], ["MAG", gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}_FILTER`], v);
  for (const k of ["S", "T"]) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_WRAP_${k}`], gl.CLAMP_TO_EDGE);
  if (at.ramp) gl.uniform1i(at.ramp, 1); if (at.past) gl.uniform1i(at.past, 0);
}
/** The picture in tiles, each as large as the card draws in a few hundredths of a second: a long draw in one piece would be killed. */
function* tiles(job, prog, more) {
  const gl = card.gl, { w, h, g } = job, grain = job.fine; let side = job.tile ?? 160, x = 0, y = 0, high = 0; const probe = new Uint8Array(4);
  while (y < h) {
    const tw = Math.min(side, w - x); if (!x) high = Math.min(side, h - y); const th = high;
    if (card.canvas.width < tw || card.canvas.height < th) { card.canvas.width = Math.max(card.canvas.width, tw); card.canvas.height = Math.max(card.canvas.height, th); }
    const began = performance.now(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, tw, th);
    use(prog, job, { size: [w, h], offset: [x, h - y - th], samples: grain, ...more }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, probe);
    if (card.lost || gl.isContextLost()) throw Error("The graphics card gave up on this picture: try a smaller one.");
    g.drawImage(card.canvas, 0, card.canvas.height - th, tw, th, x, y, tw, th);
    const took = performance.now() - began; x += tw; if (x >= w) { x = 0; y += th; }
    if (!x) side = Math.round(Math.min(2048, Math.max(48, took < 12 ? side * 2 : took > 60 ? side / 2 : side))); job.tile = side; job.done = (y * w + x * high) / (w * h);
    if (job.late()) yield;
  }
}
function* paintShader(job) {
  graphics(); const { f, s, w, h } = job, v = f.view ?? { x: 0, y: 0, width: 2, height: 2 }, scale = Math.max(v.width / w, (v.height ?? v.width) / h) / s.view.zoom;
  yield* tiles(job, program(f.id, COMMON + uniformsOf(f) + f.glsl + PLANE_END), { pixel: scale, centre: [v.x + s.view.x, v.y + s.view.y], ...f.given?.(s.p) });
}
function* paintMarch(job) {
  graphics(); const { f, s, w, h } = job;
  yield* tiles(job, program(f.id, COMMON + uniformsOf(f) + f.glsl + MARCH_END), { pixel: 1.9 / Math.min(w, h), centre: [s.view.x, s.view.y], reach: f.reach ?? 1.5 });
}
// A simulation: a square of cells that wraps round, four numbers a cell, advanced by the card.
const STATE = `uniform sampler2D past; uniform float cells;
vec4 at(ivec2 c) { return texelFetch(past, c & (int(cells) - 1), 0); }
`;
const STEP_END = `
uniform float first, turn_; out vec4 result;
void main() { ivec2 c = ivec2(gl_FragCoord.xy); result = first > .5 ? start(c, gl_FragCoord.xy / cells) : step_(c, turn_); }`;
const SHOW_END = `
out vec4 result;
vec4 smooth_(vec2 q) { q = q * cells - .5; vec2 b = floor(q), f = q - b; ivec2 c = ivec2(b); vec2 g = 1. - f; // cubic B-spline: no grain, whatever the size
  vec2 w0 = g * g * g / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6., w2 = (4. - 6. * g * g + 3. * g * g * g) / 6., w3 = f * f * f / 6.; float wx[4] = float[4](w0.x, w1.x, w2.x, w3.x), wy[4] = float[4](w0.y, w1.y, w2.y, w3.y);
  vec4 sum = vec4(0); for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) sum += at(c + ivec2(i - 1, j - 1)) * wx[i] * wy[j]; return sum; }
void main() { vec2 q = (offset + gl_FragCoord.xy - size / 2.) * pixel + centre + .5; vec2 e = vec2(1. / cells, 0); vec4 m = smooth_(q);
  result = vec4(coded(paint(m, vec2(smooth_(q + e.xy).x - smooth_(q - e.xy).x, smooth_(q + e.yx).x - smooth_(q - e.yx).x) / 2., q)), 1.); }`;
function* paintSimulation(job) {
  const gl = graphics(), { f, s, w, h } = job, head = COMMON + uniformsOf(f) + STATE, n = job.brisk ? 128 : f.cells ?? 256; // a power of two
  if (!card.floats) throw Error("This device cannot run simulations on its graphics card (no float textures).");
  const step = program(f.id + ":step", head + f.glsl + STEP_END), show = program(f.id + ":show", head + f.glsl + SHOW_END), key = JSON.stringify([f.id, n, s.p, s.seed]);
  let run = card.run; // the state is kept: a change of colour, of view or of size does not start again
  if (!run || run.key !== key) {
    if (run) { run.textures.forEach(t => gl.deleteTexture(t)); run.frames.forEach(b => gl.deleteFramebuffer(b)); }
    const textures = [0, 1].map(() => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, n, n);
      for (const k of ["MIN_FILTER", "MAG_FILTER"]) gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + k], gl.NEAREST); return t; });
    const frames = textures.map(t => { const b = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, b); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return b; });
    run = card.run = { key, textures, frames, turn: 0, side: 0 };
  }
  const all = Math.round((typeof f.steps === "function" ? f.steps(s.p) : f.steps ?? 4000) / (job.brisk ? 8 : 1)), scale = 1 / Math.max(w, h) / s.view.zoom, bind = i => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, run.textures[i]); };
  const look = function* () { bind(run.side); const fine = job.fine; job.fine = 1; yield* tiles(job, show, { cells: n, pixel: scale, centre: [s.view.x, s.view.y] }); job.fine = fine; };
  const advance = first => { gl.bindFramebuffer(gl.FRAMEBUFFER, run.frames[1 - run.side]); gl.viewport(0, 0, n, n); bind(run.side); if (step.at.first) gl.uniform1f(step.at.first, first ? 1 : 0); if (step.at.turn_) gl.uniform1f(step.at.turn_, run.turn); gl.drawArrays(gl.TRIANGLES, 0, 3); run.side = 1 - run.side; if (!first) run.turn++; };
  const probe = new Float32Array(4), wait = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, probe);
  if (!run.turn && !run.begun) { use(step, job, { cells: n }); advance(true); run.begun = true; }
  let batch = 8;
  while (run.turn < all) {
    bind(run.side); use(step, job, { cells: n }); const began = performance.now(); for (let i = 0; i < batch && run.turn < all; i++) advance(false); wait();
    const took = performance.now() - began; batch = Math.max(2, Math.min(400, Math.round(batch * (took < 8 ? 1.6 : took > 25 ? .6 : 1)))); job.done = .97 * run.turn / all;
    if (card.lost) throw Error("The graphics card gave up on this simulation.");
    if (job.live && performance.now() - (job.shown ?? 0) > 60) { yield* look(); job.shown = performance.now(); } yield;
  }
  yield* look();
}

// ---------------------------------------------------------------- plane drawings: a generator of the figure's own, on a 2D canvas, in the units of the mathematics
function* paintPlane(job) {
  const { f, s, w, h, g } = job, colours = ramp(s.palette); let box = f.view ?? { x: 0, y: 0, width: 2, height: 2 };
  const c = { g, w, h, p: s.p, seed: s.seed, random: randomFrom(s.seed), mega: w * h / 1e6, fast: job.fast,
    /** The rectangle of the plane that must be seen whole. */
    fit(x0, x1, y0, y1) { box = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, width: x1 - x0, height: y1 - y0 }; place(); },
    ink: (t, alpha) => css(colours, t, alpha), wheel: (t, alpha) => css(colours, .15 + .85 * Math.abs(2 * (t - Math.floor(t)) - 1), alpha), late: job.late, progress(t) { job.done = t; },
    /** A line through points [x, y, x, y…]. */
    path(q, closed) { g.beginPath(); g.moveTo(q[0], q[1]); for (let i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); if (closed) g.closePath(); },
    /** A cloud of points, counted cell by cell, then developed like a photographic plate: brightness follows the logarithm of the count. */
    cloud() { const n = new Float32Array(w * h), k = c.k, x0 = c.x0, y0 = c.y0; let hue = null;
      return { n, add(x, y, t) { const i = Math.floor((x - x0) * k), j = Math.floor((y0 - y) * k); if (i < 0 || j < 0 || i >= w || j >= h) return; n[j * w + i]++; if (t !== undefined) { hue ??= new Float32Array(w * h); hue[j * w + i] += t; } },
        /** `even`: the colour is the mean of the `t` added there, whatever the count. */
        show({ power = 1, ground = 0, top = 1, even = false } = {}) {
          if (even) { const image = g.createImageData(w, h), d = image.data; for (let i = 0; i < n.length; i++) { const q = n[i] ? 3 * Math.round(255 * (ground + (top - ground) * Math.min(1, Math.max(0, hue ? hue[i] / n[i] : 1)))) : 0; d[4 * i] = colours[q]; d[4 * i + 1] = colours[q + 1]; d[4 * i + 2] = colours[q + 2]; d[4 * i + 3] = 255; } g.putImageData(image, 0, 0); return; }
          let count = 0, sum = 0; const step = Math.max(1, Math.floor(n.length / 60000)), some = []; for (let i = 0; i < n.length; i += step) if (n[i] > 0) some.push(n[i]); some.sort((a, b) => a - b); count = some.length; sum = count ? some[Math.min(count - 1, Math.floor(.995 * count))] : 1;
          const white = Math.log1p(Math.max(2, sum)), image = g.createImageData(w, h), d = image.data;
          for (let i = 0; i < n.length; i++) { const v = Math.min(1, Math.log1p(n[i]) / white) ** power, t = hue && n[i] ? ground + (top - ground) * v * (.35 + .65 * Math.min(1, Math.max(0, hue[i] / n[i]))) : ground + (top - ground) * v, q = 3 * Math.round(255 * t); d[4 * i] = colours[q]; d[4 * i + 1] = colours[q + 1]; d[4 * i + 2] = colours[q + 2]; d[4 * i + 3] = 255; }
          g.putImageData(image, 0, 0); } }; },
    /** A picture given cell by cell: values in [0, 1], `across` a row, the first row at the top, stretched over the whole box without smoothing. */
    cells(values, across, smooth = false) { const down = Math.floor(values.length / across), small = document.createElement("canvas"); small.width = across; small.height = down; const q = small.getContext("2d"), image = q.createImageData(across, down);
      for (let i = 0; i < across * down; i++) { const t = 3 * Math.round(255 * Math.min(1, Math.max(0, values[i]))); image.data.set([colours[t], colours[t + 1], colours[t + 2], 255], 4 * i); } q.putImageData(image, 0, 0);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = smooth; const k = c.k; g.drawImage(small, (box.x - box.width / 2 - c.x0) * k, (c.y0 - box.y - box.height / 2) * k, box.width * k, box.height * k); g.restore(); },
    wipe(t = 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = css(colours, t); g.fillRect(0, 0, w, h); g.restore(); } };
  function place() { const k = Math.min(w / box.width, h / box.height) * s.view.zoom, x = box.x + s.view.x, y = box.y + s.view.y; job.box = box; Object.assign(c, { k, x0: x - w / 2 / k, y0: y + h / 2 / k, hair: Math.min(w, h) / 1000 / k }); g.setTransform(k, 0, 0, -k, w / 2 - x * k, h / 2 + y * k); }
  g.save(); g.lineCap = g.lineJoin = "round"; place(); c.wipe();
  try { yield* f.draw(c); } finally { g.restore(); }
}

// ---------------------------------------------------------------- solids: three.js
const studio = { renderer: null };
function atelier() {
  if (studio.renderer && !studio.lost) return studio;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: "high-performance" }); studio.lost = false;
  renderer.domElement.addEventListener("webglcontextlost", () => { studio.lost = true; });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.12; renderer.setPixelRatio(1);
  // a room of three lamps, blurred by three.js into the light that surrounds the object
  const room = new THREE.Scene(); const panel = (x, y, z, a, b, power) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(a, b), new THREE.MeshBasicMaterial({ color: new THREE.Color(power, power, power), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m); };
  room.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(.32, .32, .34), side: THREE.BackSide }))); panel(-6, 7, 6, 7, 7, 6); panel(8, 2, 3, 3, 8, 2.2); panel(0, -8, 0, 10, 10, .12); panel(-3, 3, -9, 8, 3, 3);
  const maker = new THREE.PMREMGenerator(renderer); studio.light = maker.fromScene(room, .04).texture; maker.dispose(); studio.renderer = renderer; studio.scene = null; return studio;
}
/** What a figure of kind "space" receives: each call adds a part to the scene; `t` in [0, 1] chooses the colour in the palette. */
function builder(job) {
  const { s } = job, colours = ramp(s.palette), group = new THREE.Group(), tone = t => { const i = 3 * Math.round(255 * Math.min(1, Math.max(0, t))); return [colours[i], colours[i + 1], colours[i + 2]].map(v => toLinear(v / 255)); };
  // the shadow is looked up a little off the surface, on the side that is seen: else an open surface shades its own back
  const seenSide = shader => { shader.vertexShader = shader.vertexShader.replace("#include <shadowmap_vertex>", "if (dot(transformedNormal, mvPosition.xyz) > 0.) transformedNormal = -transformedNormal;\n#include <shadowmap_vertex>"); };
  const finish = (geometry, o = {}) => { const m = new THREE.Mesh(geometry, o.glow ? new THREE.MeshBasicMaterial({ vertexColors: true }) : new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: o.rough ?? .38, metalness: o.metal ?? 0, clearcoat: o.varnish ?? .35, clearcoatRoughness: .3, transparent: (o.clear ?? 0) > 0, opacity: 1 - (o.clear ?? 0), depthWrite: !(o.clear > 0) })); if (!o.glow) m.material.onBeforeCompile = seenSide; m.castShadow = !(o.clear > 0); m.receiveShadow = true; group.add(m); return m; };
  const made = (positions, normals, tints, index) => { const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(positions, 3)); geo.setAttribute("color", new THREE.BufferAttribute(tints, 3)); geo.setIndex(index); if (normals) geo.setAttribute("normal", new THREE.BufferAttribute(normals, 3)); else geo.computeVertexNormals(); return geo; };
  return { p: s.p, seed: s.seed, random: randomFrom(s.seed), group, tone, late: job.late, progress(t) { job.done = .9 * t; }, fast: job.fast,
    /** (u, v) → [x, y, z], over [least, greatest, steps] in u and in v. */
    surface(place, u, v, { tint = () => .7, ...look } = {}) {
      const [u0, u1, nu] = u, [v0, v1, nv] = v, n = (nu + 1) * (nv + 1), pos = new Float32Array(3 * n), nor = new Float32Array(3 * n), col = new Float32Array(3 * n), eu = (u1 - u0) * 1e-4, ev = (v1 - v0) * 1e-4, index = []; let k = 0;
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, k++) {
        const a = u0 + (u1 - u0) * i / nu, b = v0 + (v1 - v0) * j / nv, q = place(a, b); pos.set(q, 3 * k); col.set(tone(tint(a, b, q)), 3 * k);
        let m = [0, 0, 0], l = 0; for (const shift of [0, 1.7]) { const A = a + shift * eu, B = b + shift * ev, p1 = place(A + eu, B), p2 = place(A - eu, B), p3 = place(A, B + ev), p4 = place(A, B - ev), x = [0, 1, 2].map(c => p1[c] - p2[c]), y = [0, 1, 2].map(c => p3[c] - p4[c]); m = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]; l = Math.hypot(...m); if (l > 1e-7 * Math.hypot(...x) * Math.hypot(...y) && l > 0) break; }
        nor.set(l > 0 ? m.map(c => c / l) : [0, 0, 1], 3 * k);
        if (i < nu && j < nv) index.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1);
      }
      return finish(made(pos, nor, col, index), look);
    },
    /** A tube along points [[x, y, z]…]; parallel transport keeps it from twisting. */
    tube(points, radius, { tint = () => .7, closed = false, sides = 12, ...look } = {}) {
      const n = points.length, P = points.map(q => new THREE.Vector3(...q)), T = P.map((_, i) => P[closed ? (i + 1) % n : Math.min(n - 1, i + 1)].clone().sub(P[closed ? (i - 1 + n) % n : Math.max(0, i - 1)]).normalize());
      let N = new THREE.Vector3(0, 0, 1); if (Math.abs(T[0].z) > .9) N.set(1, 0, 0); N.addScaledVector(T[0], -N.dot(T[0])).normalize(); const frames = [N.clone()];
      for (let i = 1; i < n; i++) { N = N.clone().addScaledVector(T[i], -N.dot(T[i])).normalize(); frames.push(N); }
      let twist = 0; if (closed) { const back = N.clone().addScaledVector(T[0], -N.dot(T[0])).normalize(); twist = Math.atan2(back.clone().cross(frames[0]).dot(T[0]), back.dot(frames[0])); }
      const rings = closed ? n + 1 : n, pos = new Float32Array(3 * rings * (sides + 1)), nor = new Float32Array(pos.length), col = new Float32Array(pos.length), index = []; let k = 0;
      for (let r = 0; r < rings; r++) { const i = r % n, B = T[i].clone().cross(frames[i]), rad = typeof radius === "function" ? radius(r / (rings - 1)) : radius, shade = tone(tint(r / (rings - 1), points[i]));
        for (let j = 0; j <= sides; j++, k++) { const a = TAU * j / sides + (r < n ? twist * r / n : 0) + 0, d = frames[i].clone().multiplyScalar(Math.cos(a + (r === n ? 0 : 0))).addScaledVector(B, Math.sin(a)); pos.set([P[i].x + rad * d.x, P[i].y + rad * d.y, P[i].z + rad * d.z], 3 * k); nor.set([d.x, d.y, d.z], 3 * k); col.set(shade, 3 * k); if (r < rings - 1 && j < sides) index.push(k, k + 1, k + sides + 1, k + 1, k + sides + 2, k + sides + 1); } }
      return finish(made(pos, nor, col, index), look);
    },
    /** Triangles of one's own: points [x, y, z, x…], three indices each, one tint a point; `flat` keeps the edges. */
    mesh(points, index, tints, { flat = false, ...look } = {}) {
      const col = new Float32Array(points.length); for (let i = 0; i < points.length / 3; i++) col.set(tone(typeof tints === "function" ? tints(i) : tints[i]), 3 * i);
      let geo = made(Float32Array.from(points), null, col, Array.from(index)); if (flat) { geo = geo.toNonIndexed(); geo.computeVertexNormals(); } return finish(geo, look);
    },
    /** Balls: points [x, y, z, x…], a radius or one a point, a tint a point. */
    balls(points, radius, tints, look = {}) {
      const n = points.length / 3, ball = new THREE.IcosahedronGeometry(1, n > 4000 ? 1 : n > 600 ? 2 : 4), m = new THREE.InstancedMesh(ball, new THREE.MeshPhysicalMaterial({ roughness: look.rough ?? .4, metalness: look.metal ?? 0, clearcoat: look.varnish ?? .3 }), n), M = new THREE.Matrix4(), colour = new THREE.Color();
      for (let i = 0; i < n; i++) { const r = typeof radius === "number" ? radius : typeof radius === "function" ? radius(i) : radius[i]; M.makeScale(r, r, r).setPosition(points[3 * i], points[3 * i + 1], points[3 * i + 2]); m.setMatrixAt(i, M); m.setColorAt(i, colour.setRGB(...tone(typeof tints === "function" ? tints(i) : tints[i]))); }
      m.castShadow = m.receiveShadow = true; group.add(m); m.computeBoundingSphere(); return m;
    } };
}
const TAU = 2 * Math.PI, eyeAt = (x, y) => new THREE.Vector3(Math.sin(x) * Math.cos(y), Math.sin(y), Math.cos(x) * Math.cos(y));
/** How much closer than its bounding sphere the object may be seen: from its own first point of view, it fills nine tenths of the picture. */
function filling(group, [x, y], r) {
  const eye = eyeAt(x, y), look = new THREE.Matrix4().lookAt(eye, new THREE.Vector3(), new THREE.Vector3(0, 1, 0)).invert(), v = new THREE.Vector3(), m = new THREE.Matrix4(); let most = 0; group.updateMatrixWorld(true);
  group.traverse(o => { if (!o.geometry) return; if (o.isInstancedMesh) { for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); v.setFromMatrixPosition(m).applyMatrix4(o.matrixWorld).applyMatrix4(look); const a = m.getMaxScaleOnAxis(); most = Math.max(most, Math.abs(v.x) + a, Math.abs(v.y) + a); } return; }
    const q = o.geometry.attributes.position, step = Math.max(1, Math.floor(q.count / 20000)); for (let i = 0; i < q.count; i += step) { v.fromBufferAttribute(q, i).applyMatrix4(o.matrixWorld).applyMatrix4(look); most = Math.max(most, Math.abs(v.x), Math.abs(v.y)); } });
  return Math.min(2.2, Math.max(1, .94 * r / (most || r)));
}
function* paintSpace(job) {
  const { renderer, light } = atelier(), { f, s, w, h, g } = job, key = JSON.stringify([f.id, s.p, s.seed, s.palette, Boolean(job.fast && (f.coarse ??= /\.fast\b/.test(f.build)))]);
  if (studio.key !== key || !studio.scene) {
    if (studio.scene) studio.scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); o.dispose?.(); });
    const scene = new THREE.Scene(), b = builder(job), made = f.build(b); if (made?.next) yield* made;
    scene.environment = light; scene.environmentIntensity = .95; scene.add(b.group); const ball = new THREE.Box3().setFromObject(b.group).getBoundingSphere(new THREE.Sphere());
    b.group.position.copy(ball.center).negate(); const key_ = new THREE.DirectionalLight(0xffffff, 3), r = ball.radius || 1; key_.castShadow = true; key_.shadow.mapSize.set(2048, 2048); key_.shadow.radius = 4; key_.shadow.normalBias = .012 * r; key_.shadow.bias = -.0004;
    Object.assign(key_.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: r, far: 6 * r }); scene.add(key_, key_.target); Object.assign(studio, { scene, key, radius: r, lamp: key_, near: filling(b.group, f.turn ?? [.6, .35], r) });
  }
  const { scene, radius: r, lamp } = studio, eye = eyeAt(s.view.x, s.view.y), field = 24, far = r / Math.sin(field / 2 * Math.PI / 180) * 1.04;
  const camera = new THREE.PerspectiveCamera(field, 1, far * .2, far + 3 * r); if (w < h) camera.fov = 2 * Math.atan(Math.tan(field / 2 * Math.PI / 180) * h / w) * 180 / Math.PI; camera.aspect = w / h; camera.zoom = s.view.zoom * studio.near; camera.position.copy(eye).multiplyScalar(far); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(); camera.updateProjectionMatrix();
  lamp.position.set(-.55, .8, .75).applyMatrix4(new THREE.Matrix4().extractRotation(camera.matrixWorld)).normalize().multiplyScalar(3 * r); // the lamp follows the eye: the relief is always readable
  const piece = Math.min(2048, renderer.capabilities.maxTextureSize), fine = Math.max(1, Math.min(job.fine, 2)); renderer.setClearColor(0, 0);
  for (let y = 0; y < h; y += piece / fine) for (let x = 0; x < w; x += piece / fine) {
    const tw = Math.min(piece / fine, w - x), th = Math.min(piece / fine, h - y); renderer.setSize(tw * fine, th * fine, false); camera.setViewOffset(w * fine, h * fine, x * fine, y * fine, tw * fine, th * fine); scene.background = null; renderer.render(scene, camera);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(x, y, tw, th); g.clip(); g.fillStyle = "#000"; g.fillRect(x, y, tw, th); g.imageSmoothingQuality = "high"; g.drawImage(renderer.domElement, x, y, tw, th); g.restore(); job.done = .9 + .1 * ((y + th) * w) / (w * h); yield;
  }
}

// ---------------------------------------------------------------- the clockwork
/** A gradient laid over the picture: the figure is drawn in greys, then gives its light to the colours. It goes from one end of the light to the other, two hundredths of it left out at each end, so that both colours are seen whatever room the figure leaves around it. */
function veil(s, canvas) {
  const g = canvas.getContext("2d", { alpha: false }), { width: w, height: h } = canvas, a = s.angle * Math.PI / 180, colours = spread(s.two), x = w / 2, y = h / 2, across = s.way === "across";
  const half = across ? (Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a))) / 2 : Math.hypot(w, h) / 2, n = 96, small = Object.assign(document.createElement("canvas"), { width: n, height: n }), q = small.getContext("2d", { alpha: false, willReadFrequently: true }); q.imageSmoothingQuality = "medium";
  const place = (i, j) => { const u = ((i + .5) / n - .5) * w, v = (.5 - (j + .5) / n) * h; return across ? (1 + (u * Math.cos(a) + v * Math.sin(a)) / half) / 2 : Math.hypot(u, v) / half; }; // 0 to 1 along the gradient
  const ends = under => {
    q.drawImage(under, 0, 0, n, n); const d = q.getImageData(0, 0, n, n).data, light = new Float64Array(200); let all = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = d[4 * (j * n + i)]; if (v > 6) { light[Math.min(199, Math.floor(200 * place(i, j)))] += v; all += v; } }
    if (!all) return [0, 1]; let from = 0, to = 199, sum = 0; while ((sum += light[from]) < .02 * all) from++; sum = 0; while ((sum += light[to]) < .02 * all) to--; const middle = (from + to + 1) / 400, wide = Math.max(.05, (to + 1 - from) / 400); return [Math.max(0, middle - wide), middle + wide];
  };
  const laid = under => {
    const [from, to] = s.way === "around" ? [0, 1] : ends(under), at = t => (2 * t - 1) * half, over = across ? g.createLinearGradient(x + at(from) * Math.cos(a), y - at(from) * Math.sin(a), x + at(to) * Math.cos(a), y - at(to) * Math.sin(a)) : s.way === "centre" ? g.createRadialGradient(x, y, from * half, x, y, to * half) : g.createConicGradient(-a, x, y);
    for (let i = 0; i <= 64; i++) over.addColorStop(i / 64, css(colours, s.way === "around" ? 1 - Math.abs(2 * i / 64 - 1) : i / 64)); return over; // around: there and back, no seam
  };
  return under => { const over = laid(under); g.globalCompositeOperation = "copy"; g.drawImage(under, 0, 0); g.globalCompositeOperation = "multiply"; g.fillStyle = over; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "source-over"; };
}
const PAINTERS = { shader: paintShader, march: paintMarch, simulation: paintSimulation, plane: paintPlane, space: paintSpace };
/** Draw figure `f` with settings `s` on `canvas`, a slice of `slice` ms a frame. Resolves true when the picture is finished, false if stopped by `stop()`. */
function paint(f, s, canvas, { fine = 1, fast = false, live = false, brisk = false, slice = 14, progress } = {}) {
  const way = f.meant?.(s.p) ? "own" : s.way, glaze = way === "own" || way === "spectrum" ? null : veil(s, canvas), under = glaze ? Object.assign(document.createElement("canvas"), { width: canvas.width, height: canvas.height }) : canvas; if (way !== "own") s = { ...s, palette: glaze ? "ink" : s.two || "spectrum" };
  let deadline = 0, stopped = false, frame = 0, finish, fail; const g = under.getContext("2d", { alpha: false, willReadFrequently: false });
  const job = { f, s, g, w: canvas.width, h: canvas.height, fine, fast, live, brisk, done: 0, late: () => performance.now() > deadline }, work = PAINTERS[f.kind](job), ended = new Promise((ok, no) => { finish = ok; fail = no; });
  const turn = () => { frame = 0; if (stopped) return; deadline = performance.now() + slice; try { let r; do r = work.next(); while (!r.done && performance.now() < deadline); if (r.done || live) glaze?.(under); progress?.(r.done ? 1 : job.done); r.done ? finish(true) : frame = requestAnimationFrame(turn); } catch (error) { fail(error); } };
  frame = requestAnimationFrame(turn);
  return { job, ended, stop() { if (stopped) return; stopped = true; cancelAnimationFrame(frame); try { work.return(); } catch { /* the figure was between two strokes */ } finish(false); } };
}

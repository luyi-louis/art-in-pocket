// SPDX-License-Identifier: Apache-2.0
"use strict";
{ // what the figures of this file share stays between these braces
/** The colour of one wavelength, in nanometres: the CIE 1931 observer in the fit of Chris Wyman, Peter-Pike Sloan and Peter Shirley (2013), then the linear light of a screen. */
const lobe = (x, m, a, b) => Math.exp(-(((x - m) / (x < m ? a : b)) ** 2) / 2);
const eye = l => { const X = 1.056 * lobe(l, 599.8, 37.9, 31) + .362 * lobe(l, 442, 16, 26.7) - .065 * lobe(l, 501.1, 20.4, 26.2), Y = .821 * lobe(l, 568.8, 46.9, 40.5) + .286 * lobe(l, 530.9, 16.3, 31.1), Z = 1.217 * lobe(l, 437, 11.8, 36) + .681 * lobe(l, 459, 26, 13.8); return [3.2406 * X - 1.5372 * Y - .4986 * Z, -.9689 * X + 1.8758 * Y + .0415 * Z, .0557 * X - .204 * Y + 1.057 * Z]; };
/** `n` wavelengths from 390 to 710 nm and what each adds to a white made of all of them. */
const spectrum = n => { const l = Array.from({ length: n }, (_, i) => 390 + 320 * (i + .5) / n), c = l.map(eye), sum = [0, 1, 2].map(k => c.reduce((s, v) => s + v[k], 0)); return l.map((nm, i) => ({ nm, rgb: c[i].map((v, k) => v / sum[k]) })); };
const EYE = `const vec3 EYE[32] = vec3[32](${spectrum(32).map(s => `vec3(${s.rgb.map(v => v.toFixed(5))})`)}); // 390 to 710 nm, by tens; their sum is white
float nm(int i) { return 395. + 10. * float(i); }
vec3 shown(vec3 c) { float y = dot(c, vec3(.2126, .7152, .0722)), m = min(c.r, min(c.g, c.b)); return m < 0. ? mix(vec3(y), c, y / (y - m)) : c; } // a colour too pure for a screen is brought to its edge
`;
/** The Fourier transform of `n` complex numbers (a power of two), Σ u e^(∓2πi jk/n), by fours, from one pair of arrays to another and back into place (Stockham's order). */
const fourier = n => { const C = new Float64Array(n), S = new Float64Array(n), X = new Float64Array(n), Y = new Float64Array(n); for (let i = 0; i < n; i++) { C[i] = Math.cos(TAU * i / n); S[i] = Math.sin(TAU * i / n); }
  return (re, im, way = -1) => { let a = re, b = im, c = X, d = Y, left = n, s = 1; const h = n >> 2, swap = () => { let t = a; a = c; c = t; t = b; b = d; d = t; };
    for (; left >= 4; left >>= 2, s *= 4, swap()) for (let j = 0; j < h; j += s) { const w1 = C[j], z1 = way * S[j], w2 = C[2 * j], z2 = way * S[2 * j], w3 = C[3 * j], z3 = way * S[3 * j];
      for (let i = j, o = 4 * j; i < j + s; i++, o++) { const ar = a[i], ai = b[i], br = a[i + h], bi = b[i + h], cr = a[i + 2 * h], ci = b[i + 2 * h], dr = a[i + 3 * h], di = b[i + 3 * h], er = ar + cr, ei = ai + ci, fr = ar - cr, fi = ai - ci, gr = br + dr, gi = bi + di, hr = way * (di - bi), hi = way * (br - dr);
        c[o] = er + gr; d[o] = ei + gi; let x = fr + hr, y = fi + hi; c[o + s] = x * w1 - y * z1; d[o + s] = x * z1 + y * w1; x = er - gr; y = ei - gi; c[o + 2 * s] = x * w2 - y * z2; d[o + 2 * s] = x * z2 + y * w2; x = fr - hr; y = fi - hi; c[o + 3 * s] = x * w3 - y * z3; d[o + 3 * s] = x * z3 + y * w3; } }
    if (left === 2) { for (let i = 0, j = n >> 1; j < n; i++, j++) { c[i] = a[i] + a[j]; d[i] = b[i] + b[j]; c[j] = a[i] - a[j]; d[j] = b[i] - b[j]; } swap(); } if (a !== re) { re.set(a); im.set(b); } }; };
/** Every dot of the picture given by `colour(x, y, out)`, three numbers from 0 to 255; a third as fine under the finger. */
function* develop(c, colour) { const q = c.fast ? 3 : 1, w = Math.ceil(c.w / q), h = Math.ceil(c.h / q), image = c.g.createImageData(w, h), d = image.data, out = [0, 0, 0];
  for (let j = 0, k = 0; j < h; j++) { for (let i = 0; i < w; i++, k += 4) { colour(c.x0 + (i + .5) * q / c.k, c.y0 - (j + .5) * q / c.k, out); d[k] = out[0]; d[k + 1] = out[1]; d[k + 2] = out[2]; d[k + 3] = 255; } if (c.late()) { c.progress(.6 + .4 * j / h); yield; } }
  const small = Object.assign(document.createElement("canvas"), { width: w, height: h }); small.getContext("2d").putImageData(image, 0, 0); c.g.save(); c.g.setTransform(q, 0, 0, q, 0, 0); c.g.drawImage(small, 0, 0); c.g.restore(); }
/** The palette of a drawing, read between its 256 colours. */
const inks = c => { const all = Array.from({ length: 257 }, (_, i) => c.ink(Math.min(1, i / 255)).match(/\d+/g).slice(0, 3).map(Number)); return (t, out) => { const x = 255 * Math.min(1, Math.max(0, t)) || 0, i = Math.floor(x), f = x - i, a = all[i], b = all[i + 1]; out[0] = a[0] + f * (b[0] - a[0]); out[1] = a[1] + f * (b[1] - a[1]); out[2] = a[2] + f * (b[2] - a[2]); }; };
/** A grid of numbers read between its nodes by a cubic; zero outside. */
const between = (v, across, down) => (x, y) => { const i = Math.floor(x), j = Math.floor(y); if (i < 1 || j < 1 || i > across - 3 || j > down - 3) return 0; const f = x - i, g = y - j, a0 = ((2 - f) * f - 1) * f / 2, a1 = ((3 * f - 5) * f * f + 2) / 2, a2 = ((4 - 3 * f) * f + 1) * f / 2, a3 = (f - 1) * f * f / 2; let s = 0;
  for (let k = 0, o = (j - 1) * across + i - 1; k < 4; k++, o += across) s += (a0 * v[o] + a1 * v[o + 1] + a2 * v[o + 2] + a3 * v[o + 3]) * (k === 0 ? ((2 - g) * g - 1) * g : k === 1 ? (3 * g - 5) * g * g + 2 : k === 2 ? ((4 - 3 * g) * g + 1) * g : (g - 1) * g * g) / 2; return s; };
/** The value below which lies a share `q` of the numbers given. */
const share = (v, q) => { const some = [], step = Math.max(1, Math.floor(v.length / 40000)); for (let i = 0; i < v.length; i += step) some.push(v[i]); some.sort((a, b) => a - b); return some[Math.floor(q * (some.length - 1))]; };
/** The last long computation of a figure, kept: a change of colour or of view does not start it again. */
const keep = new Map(); const kept = (id, key) => { const k = keep.get(id); return k?.key === key ? k.value : null; }, keepIt = (id, key, value) => { keep.set(id, { key, value }); return value; };
figure({
  id: "soap-bubble", name: "Soap bubble", family: "Light and waves", kind: "shader", palette: "ink", seed: 4, view: { x: 0, y: 0, width: 2, height: 2 },
  text: "Light reflected by the two faces of a skin of soapy water. Each colour is a thickness; at the top, too thin to shine, it turns black.",
  tex: "\\begin{aligned}I(\\lambda)&\\propto\\sin^2\\!\\left(\\frac{2\\pi n h\\cos\\theta}{\\lambda}\\right)\\\\(X,Y,Z)&=\\int I(\\lambda)\\,(\\bar x,\\bar y,\\bar z)\\,\\mathrm d\\lambda\\end{aligned}", source: "Isaac Newton, 1704; Thomas Young, 1802",
  more: ["The two reflections add up or cancel according to the thickness, and one of them is reversed on the way: a skin much thinner than a wave of light sends nothing back. Water sinks, the bands of colour go down with it, and black spreads from the top, where in the end the skin may be 4 nanometres thick.",
    "Newton kept his bubbles under a clear glass, so that the air would not stir them. From Newton's measurements of thin layers of air, Thomas Young worked out the first wavelengths of light: for yellow, 577 nanometres."],
  links: [["Opticks, second book, Isaac Newton, 1704", "https://www.gutenberg.org/ebooks/33504", true],
    ["On the theory of light and colours, Thomas Young, 1802", "https://www.gutenberg.org/ebooks/79490", true]],
  params: { shape: [1, 0, 1, 1, "Show", ["Film in a ring", "Bubble"]], thick: [900, 300, 1800, 10, "Thickness at the bottom, in nanometres"], thin: [1.4, .5, 3, .05, "Drained by its weight"], stir: [2.8, 0, 4, .1, "Stirred"], whirls: [22, 1, 40, 1, "Whirls"] },
  lucky: r => ({ shape: r() < .6 ? 1 : 0, thick: 500 + 900 * r(), thin: .8 + 1.4 * r(), stir: 1 + 2.2 * r(), whirls: 6 + 22 * r() }),
  meant: () => true,
  // each whirl turns what lies near its centre and nothing beyond its edge: the film is stirred without being stretched, as water is
  glsl: EYE + `vec2 stirred(vec2 p) { for (float j = whirls; j >= 1.; j--) { float R = .8 * pow(j, -.36), a = TAU * hash(vec2(j, 3.)), d = (1. - R) * sqrt(hash(vec2(j, 7.))); vec2 c = d * vec2(cos(a), sin(a)), q = p - c; float s = 1. - dot(q, q) / (R * R); if (s > 0.) p = c + turn(stir * s * s * (hash(vec2(j, 13.)) < .5 ? -1. : 1.) * (.6 + .8 * hash(vec2(j, 19.))) * pow(R, .35)) * q; } return p; }
  vec3 paint(vec2 p) { p /= .97; float r2 = dot(p, p), edge = pixel / .97; if (r2 > 1.) return mix(ink(.45), ink(0.), smoothstep(1.012, 1.012 + edge, sqrt(r2))) * (shape > .5 ? 0. : 1.) + (shape > .5 ? ink(0.) : vec3(0));
    float c = shape > .5 ? sqrt(1. - r2 / (1.33 * 1.33)) : 1.; vec2 q = stirred(p); float h = thick * pow(clamp(.5 - .5 * q.y, 0., 1.), thin); vec3 sum = vec3(0); for (int i = 0; i < 32; i++) { float s = sin(TAU * 1.33 * h * c / nm(i)); sum += EYE[i] * s * s; }
    sum = clamp(shown(sum), 0., 1.); if (shape > .5) { float e = sqrt(1. - r2), a = (e - 1.33 * c) / (e + 1.33 * c), b = (1.33 * e - c) / (1.33 * e + c); sum *= pow(.5 * (a * a + b * b), .2); } // each face reflects more towards the rim (Fresnel), here toned down
    return sum; }`,
});
figure({
  id: "crystal-between-polarisers", name: "Crystal between polarisers", family: "Light and waves", kind: "shader", palette: "ink", view: { x: 0, y: 0, width: 2, height: 2 }, play: "turned",
  text: "A slice of crystal between two crossed polarisers, in a cone of white light. Each point is a direction; the two eyes are the optic axes.",
  tex: "\\begin{aligned}I&=\\sin^2 2\\psi\\;\\sin^2\\frac{\\pi\\,\\Gamma}{\\lambda}\\\\\\Gamma&=d\\,(n_\\gamma-n_\\alpha)\\,\\frac{\\sin\\theta_1\\sin\\theta_2}{\\cos\\theta}\\end{aligned}", source: "David Brewster, 1814; rules of Jean-Baptiste Biot",
  more: ["In a crystal, light parts into two polarisations with different speeds; the second polariser brings them back together, and the delay becomes a colour. Along the two optic axes there is no delay. John Herschel measured the coloured curves: for each, the product of the distances to the two eyes is the same, as on a lemniscate. The black brushes are the directions in which the crystal leaves the polarisation alone.",
    "Mineralogists read the angle between the axes from this figure. Brewster painted the rings of topaz in watercolours for the Royal Society; he was advised to submit his paper without them."],
  links: [["First set of rings, watercolour, David Brewster, 1813", "https://pictures.royalsociety.org/image-rs-20575", true],
    ["Phenomena of dipolarized light, William Whewell, 1858", "https://geology.19thcenturyscience.org/books/1858-Whewell-HistSci/Vol-II/PDFpages/1858-Whewell-HistSci-II-0082.pdf", true],
    ["Biaxial interference figures, Dexter Perkins, 2022", "https://geo.libretexts.org/Bookshelves/Geology/Mineralogy_(Perkins_et_al.)/05%3A_Optical_Mineralogy/5.06%3A_Interference_Figures/5.6.02%3A_Biaxial_Interference_Figures", true]],
  params: { axes: [38, 0, 90, 1, "Angle between the axes, in degrees"], delay: [4, 1, 30, .1, "Thickness, in micrometres of delay"], turned: [45, 0, 180, 1, "Turned, in degrees"], cone: [42, 15, 70, 1, "Half-angle of the cone, in degrees"], lamp: [0, 0, 1, 1, "Lamp", ["White", "One colour"]] },
  lucky: r => { const cone = 30 + 28 * r(), one = r() < .25; return { axes: r() < .2 ? 0 : 15 + 60 * r(), cone, delay: (one ? 5 + 7 * r() : 1 + 1.2 * r()) / Math.sin(cone * Math.PI / 180) ** 2, turned: 180 * r(), lamp: one ? 1 : 0 }; },
  meant: p => p.lamp < .5,
  glsl: EYE + `vec3 paint(vec2 p) { p /= .97; float r = length(p); if (r > 1.) return ink(0.); float b = turned * PI / 180., V = .5 * axes * PI / 180., k = sin(cone * PI / 180.); vec2 q = turn(b) * p * k; vec3 s = vec3(q, sqrt(1. - dot(q, q))), A = vec3(sin(V), 0, cos(V)), B = vec3(-A.x, 0, A.z);
    float sa = length(cross(s, A)), sb = length(cross(s, B)), g = 1000. * delay * sa * sb / s.z; // the delay, in nanometres
    float a = atan(q.y, q.x); vec3 u = r > 1e-5 ? vec3(cos(a) * s.z, sin(a) * s.z, -length(q)) : vec3(1, 0, 0), v = vec3(-sin(a), cos(a), 0); if (r <= 1e-5) { a = 0.; v = vec3(0, 1, 0); }
    vec2 ea = vec2(dot(A, u), dot(A, v)) / max(sa, 1e-6), eb = vec2(dot(B, u), dot(B, v)) / max(sb, 1e-6); float two = atan(ea.y, ea.x) + atan(eb.y, eb.x) + 2. * (a + b); // the vibration halves the angle between the planes of the two axes (Biot and Fresnel)
    float cross_ = sin(two); cross_ *= cross_; if (lamp > .5) { float w = sin(PI * g / 589.3); return ink(.98 * pow(cross_ * w * w, .7)); } vec3 sum = vec3(0); for (int i = 0; i < 32; i++) { float w = sin(PI * g / nm(i)); sum += EYE[i] * w * w; } return clamp(shown(sum) * cross_, 0., 1.); }`,
});
figure({
  id: "talbot-carpet", name: "Talbot carpet", family: "Light and waves", kind: "shader", palette: "orchid", view: { x: 0, y: 0, width: 2, height: 2 },
  text: "Light behind a row of slits, which stand on the left. Without any lens, the row is drawn again further on, and in finer rows on the way.",
  tex: "u(x,z)=\\sum_n c_n\\,\\mathrm e^{2\\pi\\mathrm i\\left(n\\frac xa-n^2\\frac z{z_T}\\right)},\\qquad z_T=\\frac{2a^2}\\lambda", source: "Henry Fox Talbot, 1836; Lord Rayleigh, 1881",
  more: ["Each order of diffraction turns its phase as the square of its number. At the distance 2a²/λ all have made whole turns, and the slits are back; half-way, they are back too, shifted by half a period; at simple fractions of the distance, several finer rows overlap. For slits half a millimetre apart, in the red light of a helium-neon laser, the distance is 79 centimetres.",
    "Talbot, a pioneer of photography, saw it through a magnifying glass; it was then forgotten for nearly half a century. If the edges of the slits are perfectly sharp, the graph of the light met along the way is a fractal, of dimension 7/4."],
  links: [["Integer, fractional and fractal Talbot effects, Michael Berry and S. Klein, 1996", "https://michaelberryphysics.wordpress.com/wp-content/uploads/2013/07/berry274.pdf", true],
    ["Quantum carpets, carpets of light, Michael Berry, Irene Marzoli and Wolfgang Schleich, 2001", "https://physicsworld.com/a/quantum-carpets-carpets-of-light/", true]],
  params: { slit: [.12, .03, .5, .01, "Opening of the slits, in periods"], across: [2, 1, 6, 1, "Slits seen"], length_: [1, .1, 2, .01, "Distance seen, in Talbot lengths"], soft: [.35, 0, 1, .05, "Softness of the edges"], glow: [1, .4, 2, .05, "Contrast"] },
  lucky: r => ({ slit: .05 + .15 * r(), across: 1 + 3 * r(), length_: r() < .5 ? 1 : .2 + .8 * r(), soft: .15 + .3 * r(), glow: .8 + .5 * r() }),
  glsl: `float carpet(float x, float z) { vec2 u = vec2(slit, 0); for (float n = 1.; n <= 48.; n++) { float w = PI * n * slit, c = 2. * slit * sin(w) / w * exp(-soft * soft * w * w * .12), f = TAU * fract(n * n * z); u += c * cos(TAU * n * x) * vec2(cos(f), -sin(f)); } return dot(u, u); }
  vec3 paint(vec2 p) { float x = .5 * p.y * across + .5 * mod(across + 1., 2.), z = (.5 * p.x + .5) * length_;
    return ink(.98 * pow(1. - exp(-carpet(x, z) * .55 / slit), 1.1 * glow)); }`,
});
figure({
  id: "fresnel-wave-surface", name: "Fresnel's wave surface", family: "Light and waves", kind: "space", palette: "dusk", turn: [.5, .28],
  text: "Where light gets to in a crystal, an instant after a flash at its centre. Two sheets, one for each polarisation; they touch at four points.",
  tex: "\\frac{a^2x^2}{r^2-a^2}+\\frac{b^2y^2}{r^2-b^2}+\\frac{c^2z^2}{r^2-c^2}=0", source: "Augustin Fresnel, 1822; William Rowan Hamilton, 1832",
  more: ["In water the light of a flash fills a sphere. In a crystal with two optic axes it has two speeds in each direction, one for each polarisation, and its front is this surface. The two sheets touch at four points only, like the two halves of a diabolo; the cut goes through all four.",
    "Hamilton understood in 1832 what must follow: a thin ray sent the right way opens into a hollow cone. Humphrey Lloyd saw it soon after in a crystal of aragonite. It may be the first phenomenon that mathematics announced before anyone had met it. In aragonite the speeds differ by a tenth; here, by much more."],
  links: [["Extract of a memoir on double refraction, Augustin Fresnel, 1825, translated by Gavin Putland", "https://zenodo.org/records/5442207", true],
    ["Conical diffraction: Hamilton's diabolical point at the heart of crystal optics, Michael Berry and Mike Jeffrey, 2007", "https://michaelberryphysics.wordpress.com/wp-content/uploads/2013/07/berry400.pdf", true]],
  params: { b: [.72, .5, 1, .01, "Middle speed b (the fastest: a = 1)"], c: [.45, .3, 1, .01, "Slowest speed c"], open: [180, 0, 270, 5, "Opening, in degrees"], clear: [0, 0, .8, .05, "Transparency of the outer sheet"], rim: [1, 0, 3, .1, "Thickness of the cut"] },
  lucky: r => ({ b: .62 + .25 * r(), c: .38 + .2 * r(), open: 90 + 100 * r(), clear: r() < .6 ? 0 : .5 * r(), rim: .6 + .8 * r() }),
  build(b) {
    const m = Math.min(b.p.b, 1), s = Math.min(b.p.c, m), A = 1, B = m * m, C = s * s, open = b.p.open * Math.PI / 180, fine = b.fast ? 60 : 200;
    const reach = (x, y, z, sheet) => { const X = x * x, Y = y * y, Z = z * z, P = A * X + B * Y + C * Z, Q = A * (B + C) * X + B * (C + A) * Y + C * (A + B) * Z; return Math.sqrt((Q + sheet * Math.sqrt(Math.max(0, Q * Q - 4 * P * A * B * C))) / (2 * P)); }; // along one direction the equation is of the second degree in r²
    const place = sheet => (f, v) => { const x = Math.sin(v) * Math.cos(f), y = Math.sin(v) * Math.sin(f), z = Math.cos(v), r = reach(x, y, z, sheet); return [r * x, r * z, r * y]; }, tone = q => .3 + .68 * (Math.hypot(...q) - s) / Math.max(.05, 1 - s);
    for (const sheet of [-1, 1]) { b.surface(place(sheet), [open, TAU, fine], [0, Math.PI, fine], { tint: (f, v, q) => tone(q), rough: .32, varnish: .5, clear: sheet > 0 ? b.p.clear : 0 });
      if (b.p.rim && open > 0) for (const f of [0, open]) { const line = Array.from({ length: 241 }, (_, i) => place(sheet)(f, Math.PI * i / 240)); b.tube(line, .009 * b.p.rim, { glow: true, tint: (t, q) => .12 + .88 * tone(q) }); } }
  },
});
figure({
  id: "catastrophes-of-light", name: "Catastrophes of light", family: "Light and waves", kind: "plane", palette: "ember", view: { x: 0, y: 0, width: 2, height: 2 }, play: "depth",
  text: "Light bent by a drop of water or a wavy pane draws the same few bright shapes, whatever the pane. Looked at closely, they are full of fringes.",
  tex: "\\psi=\\!\\int\\!\\mathrm e^{\\mathrm i\\Phi},\\ \\Phi=\\begin{cases}s^3-3st^2-z(s^2+t^2)-xs-yt\\\\s^3+t^3-zst-xs-yt\\\\s^5-zs^3+ys^2-xs\\end{cases}", source: "René Thom, 1972; Michael Berry, John Nye and Francis Wright, 1979",
  more: ["A wavy surface is a crowd of accidental lenses. None is perfect, so light gathers not in points but along caustics. René Thom's theory of catastrophes lists the few shapes that a small change of the surface cannot destroy; waves fill them with fringes.",
    "The three-cornered one was photographed behind a drop of water with a triangular rim. Inside, four rays meet, and the bright spots are stacked in space like the atoms of a crystal. Between them run threads where the light is exactly zero: they are the skeleton of the whole pattern."],
  links: [["The elliptic umbilic diffraction catastrophe, Michael Berry, John Nye and Francis Wright, 1979", "https://michaelberryphysics.wordpress.com/wp-content/uploads/2013/07/berry079.pdf", true],
    ["Integrals with coalescing saddles, Digital Library of Mathematical Functions, chapter 36", "https://dlmf.nist.gov/36", true]],
  params: { shape: [0, 0, 2, 1, "Shape", ["Elliptic", "Hyperbolic", "Swallowtail"]], depth: [4.6, 0, 6, .05, "Distance from the focus, z"], glow: [1, .4, 2, .05, "Contrast"] },
  lucky: r => ({ shape: 3 * r() - .5, depth: 2 + 4 * r(), glow: .8 + .5 * r() }),
  *draw(c) {
    const { shape, depth: z, glow } = c.p, key = JSON.stringify([shape, z, c.fast]); let K = kept("catastrophes", key);
    if (!K) {
      const half = [z * z + 5.5, .36 * z * z + 5, 9 + 1.6 * z][shape], shift = shape === 1 ? .3 * z * z : 0, far = half * 1.42 + shift, L1 = shape === 2 ? 1.2 + .28 * z : (z + Math.sqrt(z * z + 3 * far)) / 3 + .3, L = L1 + (shape === 2 ? 1 : 1.3), steep = shape === 2 ? 5 * L ** 4 + 3 * z * L * L + far * 2 * L : 3 * L * L + 2 * z * L + far, ds = Math.PI / steep / (c.fast ? .6 : 1.05), N = Math.ceil(2 * L / ds), M = 2 ** Math.ceil(Math.log2(2.6 * N)), dx = TAU / (M * ds), n = 2 * Math.ceil(half * 1.05 / dx) + 8, F = fourier(M), soft = r => { if (r <= L1) return 1; if (r >= L) return 0; const u = (r - L1) / (L - L1); return 1 / (1 + Math.exp(1 / (1 - u) - 1 / u)); };
      const field = new Float32Array(n * n), re = new Float64Array(M), im = new Float64Array(M), h = N >> 1;
      if (shape === 2) for (let j = 0; j < n; j++) { const y = (j - n / 2) * dx; re.fill(0); im.fill(0); for (let i = 0; i < N; i++) { const t = (i - h) * ds, f = t ** 5 - z * t ** 3 + y * t * t, a = soft(Math.abs(t)), k = (i - h + M) % M; re[k] = a * Math.cos(f); im[k] = a * Math.sin(f); } F(re, im); for (let i = 0; i < n; i++) { const k = (i - n / 2 + M) % M; field[i * n + j] = re[k] ** 2 + im[k] ** 2; } if (c.late()) { c.progress(.6 * j / n); yield; } }
      else { const R = new Float32Array(N * n), I = new Float32Array(N * n);
        for (let j = 0; j < N; j++) { const t = (j - h) * ds; re.fill(0); im.fill(0); for (let i = 0; i < N; i++) { const s = (i - h) * ds, a = soft(Math.hypot(s, t)); if (!a) continue; const f = shape ? (s ** 3 + 3 * s * t * t) / Math.SQRT2 - z * (s * s - t * t) / 2 - shift * s : s ** 3 - 3 * s * t * t - z * (s * s + t * t), k = (i - h + M) % M; re[k] = a * Math.cos(f); im[k] = a * Math.sin(f); } F(re, im); for (let i = 0; i < n; i++) { const k = (i - n / 2 + M) % M; R[i * N + j] = re[k]; I[i * N + j] = im[k]; } if (c.late()) { c.progress(.3 * j / N); yield; } }
        for (let i = 0; i < n; i++) { re.fill(0); im.fill(0); for (let j = 0; j < N; j++) { const k = (j - h + M) % M; re[k] = R[i * N + j]; im[k] = I[i * N + j]; } F(re, im); for (let j = 0; j < n; j++) { const k = (j - n / 2 + M) % M; field[i * n + j] = re[k] ** 2 + im[k] ** 2; } if (c.late()) { c.progress(.3 + .3 * i / n); yield; } } }
      K = keepIt("catastrophes", key, { field, n, dx, half, top: share(field, .995) }); }
    const { field, n, dx, half, top } = K, read = between(field, n, n), ink = inks(c); yield* develop(c, (x, y, out) => ink(.985 * (1 - Math.exp(-2.6 * Math.max(0, read(n / 2 + x * half / dx, n / 2 - y * half / dx)) / top)) ** (.95 * glow), out)); // x of the equation runs across the picture, or upwards
  },
});
figure({
  id: "swimming-pool", name: "Bottom of a swimming pool", family: "Light and waves", kind: "plane", palette: "lagoon", view: { x: 0, y: 0, width: 2, height: 2 }, play: "time",
  text: "The sun through a rippled surface. Each wave is a weak lens; where its rays crowd together, a net of light trembles on the floor.",
  tex: "\\begin{aligned}\\mathbf X&=\\mathbf x+h\\left(1-\\frac1n\\right)\\nabla\\eta(\\mathbf x)\\\\I(\\mathbf X)&=\\sum_{\\mathbf x\\to\\mathbf X}\\left|\\det\\frac{\\partial\\mathbf X}{\\partial\\mathbf x}\\right|^{-1}\\end{aligned}", source: "Michael Berry and John Nye, 1977",
  more: ["Every ray is bent by the slope of the water where it goes in. Crests gather the light into lines, hollows spread it out; none is lost, it has only moved.",
    "Three lines seem to meet at each knot of the net. Berry and Nye showed that this cannot be: seen closely a knot is a tangle of six lines, which the breadth of the sun, half a degree, blurs into three. They set the net beside others that nature draws with triple knots: cracks in mud, foams, and the markings on giraffes."],
  links: [["Fine structure in caustic junctions, Michael Berry and John Nye, 1977", "https://michaelberryphysics.wordpress.com/wp-content/uploads/2013/07/berry056.pdf", true],
    ["Catastrophe optics, Michael Berry and Colin Upstill, 1980", "https://michaelberryphysics.wordpress.com/wp-content/uploads/2022/02/berry089-1.pdf", true]],
  params: { depth: [1.45, .2, 3, .05, "Depth of the water"], size_: [5, 3, 16, .5, "Ripples across"], wind: [.25, 0, 1, .05, "One way, as under the wind"], time: [0, 0, 10, .05, "Time"], glow: [1.2, .4, 2, .05, "Contrast"] },
  lucky: r => ({ depth: .8 + 1.3 * r(), size_: 3.5 + 6 * r(), wind: .7 * r(), time: 10 * r(), glow: .9 + .6 * r() }),
  *draw(c) {
    const { depth, size_, wind, time, glow } = c.p, count = 44, W = []; for (let j = 0; j < count; j++) { const k = Math.PI * size_ * (.45 + 1.25 * Math.sqrt((j + c.random()) / count)), a = (c.random() - .5) * TAU * (1 - .8 * wind) + .6, w = 1.1 * Math.sqrt(k); W.push([k * Math.cos(a), k * Math.sin(a), TAU * c.random() - w * time, (.7 + .6 * c.random()) * Math.exp(-((k / (Math.PI * size_ * 1.05)) ** 4) / 3) / k]); }
    const push = 1.15 * depth / (size_ * Math.PI) / Math.sqrt(count) * 1.5, w = c.w, h = c.h, X0 = c.x0, Y0 = c.y0, k = c.k, X = w / k, Y = h / k, rim = 5 * push * Math.sqrt(count) * .5, G = Math.round((c.fast ? 90 : 380) * Math.max(.3, Math.min(1, size_ / 8 * (X + 2 * rim) / 2))), g = (X + 2 * rim) / G, H = Math.ceil((Y + 2 * rim) / g), U = new Float32Array((G + 1) * (H + 1)), V = new Float32Array((G + 1) * (H + 1));
    for (let j = 0, o = 0; j <= H; j++) { const y = Y0 - Y - rim + j * g; for (let i = 0; i <= G; i++, o++) { const x = X0 - rim + i * g; let u = 0, v = 0; for (const [a, b, f, m] of W) { const s = m * Math.sin(a * x + b * y + f); u += a * s; v += b * s; } U[o] = (x + push * u - X0) * k + .5; V[o] = (Y0 - y - push * v) * k + .5; } if (c.late()) { c.progress(.4 * j / H); yield; } }
    const wide = w + 2, light = new Float32Array(wide * (h + 2)), m = Math.max(1, Math.ceil(g * k * (c.fast ? 1 : 3.6))), part = (g * k / m) ** 2; // every ray carries the same light; it is shared between the four dots around the place where it lands
    for (let j = 0; j < H; j++) { for (let i = 0; i < G; i++) { const o = j * (G + 1) + i, q = o + G + 1, a = U[o], b = U[o + 1] - a, d = U[q] - a, e = U[q + 1] - a - b - d, A = V[o], B = V[o + 1] - A, D = V[q] - A, E = V[q + 1] - A - B - D;
        for (let s = 0; s < m; s++) { const f = (s + .5) / m; for (let r = 0; r < m; r++) { const t = (r + .5) / m, x = a + b * t + d * f + e * t * f, y = A + B * t + D * f + E * t * f, p = Math.floor(x), l = Math.floor(y); if (p < 0 || l < 0 || p > w || l > h) continue; const u = x - p, v = y - l, n = l * wide + p; light[n] += part * (1 - u) * (1 - v); light[n + 1] += part * u * (1 - v); light[n + wide] += part * (1 - u) * v; light[n + wide + 1] += part * u * v; } } } if (c.late()) { c.progress(.4 + .5 * j / H); yield; } }
    const ink = inks(c), image = c.g.createImageData(w, h), out = [0, 0, 0]; for (let i = 0; i < w * h; i++) { ink(.99 * (1 - Math.exp(-.62 * light[(Math.floor(i / w) + 1) * wide + i % w + 1])) ** (1.35 * glow), out); image.data[4 * i] = out[0]; image.data[4 * i + 1] = out[1]; image.data[4 * i + 2] = out[2]; image.data[4 * i + 3] = 255; } c.g.putImageData(image, 0, 0);
  },
});
figure({
  id: "soliton-fission", name: "Fission of a soliton", family: "Light and waves", kind: "plane", palette: "ember", view: { x: 0, y: 0, width: 2, height: 2 },
  text: "A flash of laser light climbs a glass fibre, breaks up, and comes out in a crowd of colours: short waves on the left, long ones on the right.",
  tex: "\\begin{aligned}\\partial_zA&=\\sum_{k\\ge2}\\frac{\\mathrm i^{k+1}\\beta_k}{k!}\\,\\partial_T^kA\\\\&+\\mathrm i\\gamma\\Big(1+\\frac{\\mathrm i}{\\omega_0}\\partial_T\\Big)A\\int_0^\\infty\\!R(t)\\,|A(T-t)|^2\\,\\mathrm dt\\end{aligned}", source: "Jinendra Ranka, Robert Windeler and Andrew Stentz, 2000; John Dudley, Goëry Genty and Stéphane Coen, 2006",
  more: ["A soliton is a flash that keeps its shape: light slows itself down in the glass, and so holds together what dispersion pulls apart. This one is sent with nearly nine times the amplitude it needs. It shrinks, then splits into several. Each slides towards the red, because it gives energy to the vibrations of the glass, and falls behind the others; each also sheds light of short wavelength.",
    "What comes out spans more than an octave, and is still a laser beam. The fibre, the 835 nanometres and the 10 kilowatts are those of the review of 2006; the number of photons is kept to within a thousandth."],
  links: [["Supercontinuum generation in photonic crystal fiber, John Dudley, Goëry Genty and Stéphane Coen, 2006", "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.78.1135", false],
    ["Looking at a soliton through the prism of optical supercontinuum, Dmitry Skryabin and Andrey Gorbach, 2010", "https://arxiv.org/abs/1005.2777", true]],
  params: { look: [1, 0, 1, 1, "Show", ["In time", "In wavelength"]], power: [10, 4, 14, .5, "Peak power, in kilowatts"], length_: [15, 8, 20, .5, "Fibre, in centimetres"], width: [50, 35, 80, 1, "Length of the flash at half its height, in femtoseconds"], range: [38, 20, 60, 1, "Faintest light seen, in decibels"] },
  lucky: r => ({ look: r() < .7 ? 1 : 0, power: 5 + 9 * r(), length_: 8 + 12 * r(), width: 42 + 35 * r(), range: 28 + 20 * r() }),
  *draw(c) {
    const { look, power, length_, width, range } = c.p, key = JSON.stringify([power, length_, width, c.fast]); let K = kept("fission", key);
    if (!K) {
      // picoseconds, metres, kilowatts; a grain of 1.6 femtoseconds: coarser, light of very different colours is mistaken for other light. Flashes that spread further need twice the room
      const wide = power * length_ * width > 8000, n = c.fast ? 2048 : wide ? 8192 : 4096, T = wide && !c.fast ? 12.8 : 6.4, dt = T / n, rows = c.fast ? 60 : 420, side = Math.round((c.fast ? 30 : 60) * T), F = fourier(n), w0 = TAU * 299792.458 / 835, wave = i => TAU / T * (i < n / 2 + side ? i : i - n), beta = [-1.183e-2, 8.1038e-5, -9.5205e-8, 2.0737e-10, -5.3943e-13, 1.3486e-15, -2.5495e-18, 3.0524e-21, -1.714e-24], gamma = 110;
      const make = () => new Float64Array(n), D = make(), G = make(); for (let i = 0; i < n; i++) { const w = wave(i); let f = 1, s = 0; beta.forEach((b, k) => { f *= k + 2; s += b * w ** (k + 2) / f; }); D[i] = s; G[i] = gamma * Math.max(0, 1 + w / w0); }
      let a = make(), b = make(); for (let i = 0; i < n; i++) a[i] = Math.sqrt(power) / Math.cosh((i * dt - .9) / (width / 1762.75)); F(a, b, 1); // the spectrum A(ω) = Σ A(t) e^(iωt), so that later is a slope in ω
      const time = new Float32Array(rows * n), colour = new Float32Array(rows * n), x = make(), y = make(); let top = 0; const p1 = 2 * Math.exp(-dt / .032) * Math.cos(dt / .0122), p2 = Math.exp(-dt / .016), p0 = .18 * (1 - p1 + p2); // the glass answers as a bell, .18 e^(-t/32 fs) sin(t/12.2 fs): each moment from the two before
      const push = (p, q, kr, ki) => { x.set(p); y.set(q); F(x, y, -1); let r1 = 0, r2 = 0, before = 0; top = 0; for (let i = 0; i < n; i++) { const u = x[i] / n, v = y[i] / n, r = p1 * r1 - p2 * r2 + p0 * before; before = u * u + v * v; if (before > top) top = before; r2 = r1; r1 = r; const m = .82 * before + r; x[i] = u * m; y[i] = v * m; } F(x, y, 1); for (let i = 0; i < n; i++) { kr[i] = -G[i] * y[i]; ki[i] = G[i] * x[i]; } };
      const save = r => { x.set(a); y.set(b); for (let i = 0; i < n; i++) colour[r * n + i] = a[i] * a[i] + b[i] * b[i]; F(x, y, -1); for (let i = 0; i < n; i++) time[r * n + i] = (x[i] * x[i] + y[i] * y[i]) / n / n; }; save(0);
      const [ar, ai, pr, pi, Ar, Ai, Br, Bi, Cr, Ci, Er, Ei, Nr, Ni, C, S] = Array.from({ length: 16 }, make), spin = (R, I) => { for (let m = 0; m < n; m++) { const p = R[m] * C[m] - I[m] * S[m]; I[m] = R[m] * S[m] + I[m] * C[m]; R[m] = p; } }, all = Math.sqrt(a.reduce((s, v, i) => s + v * v + b[i] * b[i], 0)); push(a, b, Nr, Ni);
      // Runge and Kutta in the frame that turns with the dispersion (Johan Hult, 2007); the fourth slope against the next first one tells how fine the next steps must be (Stéphane Balac and Fabrice Mahé, 2013)
      const row = length_ / 100 / (rows - 1), least = () => Math.ceil(gamma * top * row / (c.fast ? .55 : .7)); for (let r = 1, cut = least(), last = 0; r < rows; r++) { const h = row / cut; if (cut !== last) { for (let m = 0; m < n; m++) { C[m] = Math.cos(D[m] * h / 2); S[m] = Math.sin(D[m] * h / 2); } last = cut; } let worst = 0;
        for (let q = 0; q < cut; q++) { ar.set(a); ai.set(b); spin(ar, ai); Ar.set(Nr); Ai.set(Ni); spin(Ar, Ai); for (let m = 0; m < n; m++) { pr[m] = ar[m] + h / 2 * Ar[m]; pi[m] = ai[m] + h / 2 * Ai[m]; } push(pr, pi, Br, Bi); for (let m = 0; m < n; m++) { pr[m] = ar[m] + h / 2 * Br[m]; pi[m] = ai[m] + h / 2 * Bi[m]; } push(pr, pi, Cr, Ci); for (let m = 0; m < n; m++) { pr[m] = ar[m] + h * Cr[m]; pi[m] = ai[m] + h * Ci[m]; } spin(pr, pi); push(pr, pi, Er, Ei);
          for (let m = 0; m < n; m++) { a[m] = ar[m] + h / 6 * (Ar[m] + 2 * (Br[m] + Cr[m])); b[m] = ai[m] + h / 6 * (Ai[m] + 2 * (Bi[m] + Ci[m])); } spin(a, b); for (let m = 0; m < n; m++) { a[m] += h / 6 * Er[m]; b[m] += h / 6 * Ei[m]; } push(a, b, Nr, Ni); let e = 0; for (let m = 0; m < n; m++) e += (Er[m] - Nr[m]) ** 2 + (Ei[m] - Ni[m]) ** 2; worst = Math.max(worst, h / 10 * Math.sqrt(e) / all); if (c.late()) { c.progress(.6 * r / rows); yield; } }
        cut = Math.max(least(), Math.min(60, Math.ceil(1.05 * cut * (worst / (c.fast ? 3e-3 : wide ? 1e-4 : 3e-5)) ** .25))); save(r); }
      K = keepIt("fission", key, { n, rows, dt, T, side, time, colour, w0 }); }
    const { n, rows, dt, T, side, time, colour, w0 } = K, ink = inks(c), dot = (c.fast ? 3 : 1) / c.k / 2; let most = 0; const data = look ? colour : time; for (let i = 0; i < data.length; i += 3) if (data[i] > most) most = data[i];
    const mean = (r, a, b) => { let s = 0; const from = look ? side - n / 2 : 0; a = Math.floor(a); b = Math.max(a + 1, Math.ceil(b)); for (let i = a; i < b; i++) if (i >= from && i < from + n) s += data[r * n + (i + n) % n]; return s / (b - a); };
    yield* develop(c, (x, y, out) => { const r = Math.min(rows - 1.001, Math.max(0, (y + 1) / 2 * (rows - 1))), k = Math.floor(r), f = r - k; let a, b; if (look) { const l = q => { const nm = 885 + 415 * q; return (TAU * 299792.458 / nm - w0) * T / TAU; }; a = l(x + dot); b = l(x - dot); } else { const l = q => (.9 - .45 + 5.5 * (q + 1) / 2) / dt; a = l(x - dot); b = l(x + dot); }
      const nm = 885 + 415 * x, I = (look ? (835 / nm) ** 2 : 1) * ((1 - f) * mean(k, a, b) + f * mean(k + 1, a, b)); ink(.985 * Math.max(0, 1 + 10 * Math.log10(I / most + 1e-12) / range) ** 1.25, out); });
  },
});
figure({
  id: "rainbow-drop", name: "Rainbow in a drop", family: "Light and waves", kind: "plane", palette: "ink", view: { x: 0, y: 0, width: 2, height: 2 },
  text: "Sunlight falls from above on the edges of a drop, turns back inside, and crowds on leaving towards one direction, a different one for each colour.",
  tex: "\\begin{aligned}\\sin i&=n\\sin r,\\qquad D=2(i-r)+k(\\pi-2r)\\\\\\frac{\\mathrm dD}{\\mathrm di}&=0\\iff\\cos i=\\sqrt{\\frac{n^2-1}{k(k+2)}}\\end{aligned}", source: "René Descartes, 1637; Isaac Newton, 1704",
  more: ["Rays that enter side by side leave at different angles, but one angle is an extreme: near it they hardly differ and pile up, as the days hardly change at the solstices, wrote Newton. One reflection sends them 42 degrees from the shadow of your head, two send them to 51, with the colours in reverse order.",
    "Newton gave the rule for any number of reflections. Three send the bow round the sun, lost in its glare: the first photograph of it was published in 2011. Only the light that leaves after k reflections is drawn, and the spread of its colours is exaggerated; at 1, it is that of water."],
  links: [["Opticks, first book, part II, proposition IX, Isaac Newton, 1704", "https://www.gutenberg.org/ebooks/33504", true],
    ["Maths behind the rainbow, Marianne Freiberger, 2011", "https://plus.maths.org/content/rainbows", true],
    ["Triple rainbows exist, photo evidence shows, Optical Society of America, 2011", "https://www.sciencedaily.com/releases/2011/10/111005111001.htm", true]],
  params: { order: [2, 1, 5, 1, "Reflections inside, k"], ribbon: [.16, .02, .26, .02, "Width of the sunbeams, in radii"], spread: [5, 1, 12, .5, "Spread of the colours (water: 1)"], index: [1.333, 1.2, 1.8, .001, "Refractive index n"], room: [1.65, 1.15, 5, .05, "Radii seen"], glow: [1, .4, 2.5, .05, "Exposure"] },
  lucky: r => ({ order: 1 + 4 * r(), ribbon: .05 + .2 * r(), spread: 3 + 6 * r(), index: r() < .6 ? 1.333 : 1.3 + .35 * r(), room: 1.3 + .7 * r(), glow: 1 }),
  meant: () => true,
  *draw(c) {
    const { order, ribbon, spread, index, room, glow } = c.p, w = c.w, h = c.h, side = Math.min(w, h), across = w + 2, sum = new Float32Array(3 * across * (h + 2)), k = c.k / room, tones = spectrum(c.fast ? 24 : 180), edge = Math.sqrt(Math.max(0, 1 - (index * index - 1) / (order * (order + 2)))), from = Math.max(0, edge - ribbon / 2), to = Math.min(.9998, edge + ribbon / 2), rays = Math.ceil((c.fast ? .4 : 1 + 2 * Math.max(0, 1 - 2 * ribbon)) * k * (to - from)) + 60, X = w / 2, Y = h / 2 + (order % 4 === 1 || order % 4 === 2 ? 1 : -1) * k * Math.max(0, room - 1.08); // the drop leaves room to the side where its light goes
    const stroke = (x0, y0, x1, y1, [r, g, b], a) => { const flat = Math.abs(x1 - x0) > Math.abs(y1 - y0); if (!flat) [x0, y0, x1, y1] = [y0, x0, y1, x1]; if (x0 > x1) [x0, y0, x1, y1] = [x1, y1, x0, y0]; const L = x1 - x0, slope = (y1 - y0) / L, q = a * Math.hypot(1, slope), last = Math.min((flat ? w : h) + 1, Math.floor(x1 + .5)), most = (flat ? h : w) + 1, on = 3 * (flat ? 1 : across), aside = 3 * (flat ? across : 1); if (!(L > 0)) return; // one dot wide, column by column or row by row, in a picture with a margin of one dot: the same light for the same length, whatever the slope
      for (let u = Math.max(0, Math.ceil(x0 + .5)); u <= last; u++) { const y = y0 + .5 + (u - x0 - .5) * slope; if (y < 0 || y >= most) continue; const v = Math.floor(y), f = q * (y - v), e = q - f, o = u * on + v * aside, p = o + aside; sum[o] += e * r; sum[o + 1] += e * g; sum[o + 2] += e * b; sum[p] += f * r; sum[p + 1] += f * g; sum[p + 2] += f * b; } };
    for (let j = 0; j < rays; j++) { tones.forEach(({ nm, rgb }, m) => { const n = index + spread * (3046 / nm ** 2 - 3046 / 589.3 ** 2), u = (j + (m * .618034 + .37) % 1) / rays, soft = 1.3 * (1 - (2 * u - 1) ** 2), b = from + (to - from) * u, i = Math.asin(b), r = Math.asin(b / n); // how far from the axis; the index of water after Cauchy
        for (const side of [-1, 1]) { const go = (x0, y0, x1, y1) => stroke(X + side * x0 * k, Y - y0 * k, X + side * x1 * k, Y - y1 * k, rgb, soft); let t = Math.PI / 2 - i, x = Math.cos(t), y = Math.sin(t); go(x, 11, x, y);
          for (let q = 0; q <= order; q++) { t -= Math.PI - 2 * r; const u = Math.cos(t), v = Math.sin(t); go(x, y, u, v); x = u; y = v; } go(x, y, x + 11 * Math.cos(t - i), y + 11 * Math.sin(t - i)); } });
      if (c.late()) { c.progress(.95 * j / rays); yield; } }
    const image = c.g.createImageData(w, h), d = image.data, paper = c.ink(0).match(/\d+/g).slice(0, 3).map(v => toLinear(v / 255)), g = 1.1 * k * (to - from) / rays * glow; for (let i = 0; i < w * h; i++) { const o = 3 * ((Math.floor(i / w) + 1) * across + i % w + 1); let q = [sum[o], sum[o + 1], sum[o + 2]]; const l = .2126 * q[0] + .7152 * q[1] + .0722 * q[2], m = Math.min(...q); if (m < 0) q = q.map(v => l + l / (l - m) * (v - l));
      const top = Math.max(...q, 1e-9), a = (1 - Math.exp(-g * top)) ** 1.3; for (let m = 0; m < 3; m++) d[4 * i + m] = 255 * toCoded(c.light ? paper[m] * (1 - a) + a * .6 * Math.max(0, q[m] / top) ** 1.5 : a * q[m] / top); d[4 * i + 3] = 255; }
    c.g.putImageData(image, 0, 0); c.g.save(); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.beginPath(); c.g.arc(X, Y, k, 0, TAU); c.g.lineWidth = 2 * side / 1000; c.g.strokeStyle = c.ink(.55); c.g.stroke(); c.g.restore();
  },
});
figure({
  id: "photonic-crystal", name: "Light led round a corner", family: "Light and waves", kind: "simulation", palette: "glacier",
  text: "Rods in a square lattice let no light of this colour through. Leave a row out, and light follows it, even round right angles.",
  tex: "\\varepsilon(\\mathbf r)\\,\\partial_t^2E=c^2\\,\\nabla^2E", source: "Eli Yablonovitch; Sajeev John, 1987; Attila Mekis and others, 1996",
  more: ["Each rod scatters a little light. For a band of frequencies all these echoes cancel, whatever the direction, and the crystal is a mirror through and through; a missing row is then a road whose only way out is its end. Orange and blue are the two signs of the electric field, which points along the rods. Set the frequency outside the band: the light floods everything.",
    "Yablonovitch and John had the idea separately in 1987, and chose the name photonic crystal together. In 1996 a computation showed that a sharp corner can let 98 per cent of the light through, against 30 for an ordinary guide."],
  links: [["The birth of photonic crystals, David Lindley, 2013", "https://physics.aps.org/articles/v6/94", true],
    ["High transmission through sharp bends in photonic crystal waveguides, Attila Mekis and others, 1996", "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.3787", false]],
  params: { look: [0, 0, 1, 1, "Show", ["Field", "Mean light"]], path_: [3, 0, 3, 1, "Rows left out", ["Straight", "Corner", "Fork", "Step"]], tone: [.39, .25, .55, .002, "Frequency, in c/a (gap: 0.30 to 0.44)"], rod: [.18, .1, .3, .005, "Radius of the rods, in a"], time: [1, .2, 1.5, .02, "Time"] },
  lucky: r => ({ look: Math.floor(2 * r()), path_: Math.floor(4 * r()), tone: r() < .7 ? .34 + .09 * r() : .25 + .3 * r(), rod: .16 + .04 * r(), time: .8 + .7 * r() }),
  meant: p => p.look < .5, cells: 256, steps: p => Math.round(1600 * p.time),
  glsl: `float away(vec2 r) { vec2 m = round(r); bool gone = path_ < .5 ? m.y == 0. : path_ < 1.5 ? m.y == 0. && m.x <= 0. || m.x == 0. && m.y >= 0. : path_ < 2.5 ? m.y == 0. && m.x <= 0. || m.x == 0. : m.y == -3. && m.x <= 0. || m.x == 0. && abs(m.y) <= 3. || m.y == 3. && m.x >= 0.; return gone ? 1. : length(r - m); } // from the nearest rod, in periods
  float rods(vec2 q, float soft) { return 1. - smoothstep(rod - soft, rod + soft, away((q - .5) * 21.)); }
  vec4 start(ivec2 c, vec2 q) { return vec4(0, 0, 0, .5 / (1. + 10.56 * rods(q, 10.5 / cells))); } // the field, the field before, its mean square, and (c dt / dx)² / ε, which stays
  vec4 step_(ivec2 c, float n) { vec4 s = at(c); vec2 q = (vec2(c) + .5) / cells, r = (q - .5) * 21.; float l = (4. * (at(c + ivec2(1, 0)).x + at(c - ivec2(1, 0)).x + at(c + ivec2(0, 1)).x + at(c - ivec2(0, 1)).x) + at(c + ivec2(1, 1)).x + at(c - ivec2(1, 1)).x + at(c + ivec2(1, -1)).x + at(c - ivec2(1, -1)).x - 20. * s.x) / 6.;
    float next = 2. * s.x - s.y + s.w * l; if (r.x < -7.5) { float t = n * .70711 * 21. / cells, y0 = path_ > 2.5 ? -3. : 0.; next += .04 * sin(TAU * tone * t) * (1. - exp(-t * t / 90.)) * exp(-pow((r.y - y0) / .45, 2.) - pow((r.x + 9.) / .3, 2.)); } // the lamp, at the entrance
    vec2 b = min(q, 1. - q) * 21.; float k = 1. - .226 * 256. / cells * pow(clamp(1. - min(b.x, b.y) / 1.2, 0., 1.), 2.); return vec4(next * k, s.x * k, mix(s.z, next * next, .00566 * 256. / cells), s.w); }
  vec3 paint(vec4 s, vec2 slope, vec2 q) { float g = rods(q, .03); vec3 rod_ = ink(.3) * g * .6; if (max(abs(q.x - .5), abs(q.y - .5)) > .5) return ink(0.); if (look > .5) { float dim = exp(-s.z * 4.); vec3 c = ink(.98 * pow(1. - dim, .7)); return light > .5 ? mix(c, ink(.3), g * .6 * dim) : c + rod_ * dim; } float u = s.x, a = 1. - exp(-.55 * abs(u)); vec3 c = hue(u < 0. ? .5 : 0.); return light > .5 ? mix(mix(ink(0.), ink(.3), g * .6), c * .6, 1. - exp(-1.6 * abs(u))) : c * pow(a, 1.3) + rod_ * (1. - a); }`,
});
}

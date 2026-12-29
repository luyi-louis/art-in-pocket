# Writing a figure

A figure is one call to `figure({…})` in a file of `src/figures/`, one file a family, listed in `src/figures/list.js`. Nothing else changes: the gallery, the sliders, the colours, chance, saving at any size and the address that keeps the settings come from the object itself.

## What every figure says

| Key | Content |
|---|---|
| `id` | lower case, hyphens. Never changes: the pictures kept refer to it. |
| `name`, `family` | shown in the gallery |
| `kind` | how it is drawn: `shader`, `march`, `simulation`, `plane`, `space` |
| `text` | one or two short sentences: what one is looking at. British English, no praise. |
| `tex` | its equation in LaTeX, 24 em wide at most; several lines with `\begin{aligned}…\end{aligned}` |
| `source` | who found it, and when. Checked, never guessed. |
| `seen` | only if a figure of another project gave the idea: "Idea seen in Math Art Gallery (MIT)." |
| `params` | `name: [value, least, greatest, step, "Label"]`, at most six. `value` lies on a step counted from `least`. Names taken by the engine: `size`, `offset`, `centre`, `pixel`, `samples`, `seed`, `light`, `zoom`, `ramp`, `reach`, `cells` in a simulation. |
| `palette`, `light`, `seed` | at first showing; `ember`, dark ground and 1 otherwise |
| `lucky(random)` | optional: parameters drawn at random that are worth seeing, when the whole ranges are not |
| `play` | optional, plane kinds: the name of the parameter that the Play button moves |
| `view` | plane kinds: `{ x, y, width, height }`, the rectangle that must be seen whole |
| `turn` | solids: the first point of view, `[around, above]` in radians |

## The five kinds

**`shader`**: a colour for each point of the plane. `glsl` defines `vec3 paint(vec2 p)`, in linear light. Available: each parameter as a `float`, `ink(t)` the palette from its ground to its brightest colour, `wheel(t)` the same there and back with period 1, `pixel` the size of a dot, `zoom`, `seed`, `light`, `hash(vec2)`, `turn(angle)`, `mulc` and `divc` for complex numbers, `PI`, `TAU`.

**`march`**: a solid known by a distance. `glsl` defines `float de(vec3 p)`, a lower bound of the distance to the surface (for an implicit surface, |f| divided by the greatest slope of f), and `float tint(vec3 p, vec3 n)`, a place in the palette. Everything lies in the ball of radius `reach`.

**`simulation`**: a square of `cells` × `cells` (a power of two) that wraps round, four numbers a cell. `glsl` defines `vec4 start(ivec2 c, vec2 q)`, `vec4 step_(ivec2 c, float n)` which reads the past by `at(c + ivec2(1, 0))`, and `vec3 paint(vec4 s, vec2 slope, vec2 q)`. `steps`: a number, or a function of the parameters. Keep cells² × steps under 6·10⁸.

**`plane`**: strokes, points and cells on a 2D canvas, in the units of the mathematics, y upwards. `*draw(c)` is a generator: `if (c.late()) { c.progress(t); yield; }` in every loop that lasts. `c.g` the canvas context, `c.p` the parameters, `c.random()` numbers that depend on the seed alone, `c.ink(t, alpha)` and `c.wheel(t, alpha)` colours, `c.wipe(t)`, `c.fit(x0, x1, y0, y1)` the rectangle to be seen, `c.hair` a thousandth of the picture (line widths are multiples of it), `c.path([x, y, …], closed)`, `c.cloud()` for millions of points, `c.cells(values, across)` for a grid, `c.mega` the size of the picture in millions of dots, `c.fast` true for a sketch under the finger: do a tenth of the work.

**`space`**: a solid made of triangles, lit and turned by three.js. `build(b)` or `*build(b)` calls `b.surface(place, [u0, u1, steps], [v0, v1, steps], { tint })`, `b.tube(points, radius, { closed, tint })`, `b.mesh(points, indices, tints, { flat })`, `b.balls(points, radius, tints)`. `tint` gives a place in the palette; `rough`, `metal`, `varnish`, `clear` the material, `glow: true` for what shines by itself. y is upwards.

## Rules

1. The equation written is the one that is computed. A check of the mathematics goes with it when one is known: an invariant, a count, a limit.
2. No axes, no text in the picture.
3. The picture does not depend on its size: lines in `c.hair`, counts of points in `c.mega`. A sheet of paper and the gallery show the same drawing.
4. `Math.random` never; `c.random`, `b.random`, `hash` always.
5. Every setting within the ranges gives a picture: no void, no error, no picture of a single colour. The first one is the best.
6. Lightness carries the picture: it must read in the palette `ink`, on a dark and on a light ground.
7. A sketch in less than a twentieth of a second, a finished picture in a few seconds on a phone.
8. Written from the mathematics. Code of another project only with its licence and its name in `THIRD-PARTY.md`.

## Looking at it

```sh
node tools/draw.cjs <folder> --size 700x700 <id>              # as in the gallery
node tools/draw.cjs <folder> --lucky 6 --brisk <id>           # six at random
node tools/draw.cjs <folder> --set "palette=ink&light=1" <id> # on a light ground, without hues
node tools/thumbs.cjs <id>; node tools/typeset.cjs            # its small picture, its equation
node tests/check-figures.cjs <id>                             # what is checked by itself
```

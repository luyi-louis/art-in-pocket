# Art in Pocket

Pictures computed from equations, on a phone or in a browser: fractals, strange attractors, surfaces, curves, tilings, simulations. Choose a figure, move its sliders or type a value, lay a gradient of colours over it, save it at the size of a sheet of paper.

![Thirty-two of the figures: surfaces, attractors, tilings, fractals, light, nature](docs/gallery.webp)

Nothing is drawn by a generative model. Nothing is fetched from the network. The pictures are yours.

- **In a browser**: open `src/index.html`. No installation, no server.
- **On Android 8 or later**: build the package with `tools/build-android.sh`. The application asks for no permission. Pictures go to *Pictures/Art in Pocket*.

## What it does

- A gallery of a hundred and sixteen figures by family, with a search: surfaces, curves, tilings, fractals, chaos, light and waves, nature, matter and cosmos.
- For each figure: its parameters, by slider or by number; its own colours, a spectrum, or two colours of your choice and the gradient between them, along its values, across, from the centre or around; a black ground; one finger to move or turn, two to enlarge.
- **Surprise** draws the settings at random; the heart keeps them; the address of the page holds them all.
- **Save**: screen, square, 4K, A4 or A3 at 300 dots per inch, always computed again at that size, never stretched.
- The equation that is computed, who found it, a short note, and where to read more: free articles first.

The colours rise steadily in lightness: a picture can be read without telling its hues apart.

## How it is made

| | |
|---|---|
| `src/engine.js` | the five ways of drawing: plane by graphics card, ray marching, simulation, canvas, solids |
| `src/figures/`, `src/notes/` | the figures, one file a family, and what there is to know about them |
| `src/app.js` | the screens |
| `android/` | the wrapper: one screen, no permission |
| `tests/` | `check-figures.cjs` draws every figure at both ends of each parameter; `check-app.cjs` uses the screens |

Add a figure: [docs/WRITING-A-FIGURE.md](docs/WRITING-A-FIGURE.md).

## Thanks to

The application stands on one library, [three.js](https://github.com/mrdoob/three.js), and was prompted by five projects that were read before a line was written: [Math Art Gallery](https://github.com/jq6l43d1/math-art-gallery), [Generative Art Gallery](https://github.com/aljazfrancic/generative-art-gallery), [Generative Art with Math](https://github.com/tetunori/GenerativeArtWithMath-p5.js), [PyVista](https://github.com/pyvista/pyvista) and [vedo](https://github.com/marcomusy/vedo). What each one gave, and its licence: [THIRD-PARTY.md](THIRD-PARTY.md).

## The other projects

Art in Pocket was built with coding agents, after a handbook written along the way: [*Conduite agentique*](https://github.com/luyi-louis/conduite-agentique), a free book, in French. [What else it served to make](https://github.com/luyi-louis/conduite-agentique#ce-quil-a-servi-à-faire).

## Licence

Apache 2.0, by ℓouis. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

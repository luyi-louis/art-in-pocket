# Art in Pocket

Pictures computed from equations, on a phone or in a browser: fractals, strange attractors, surfaces, curves, tilings, simulations. Choose a figure, move its sliders, change its colours, save it at the size of a sheet of paper.

![Thirty-two of the eighty-five figures: surfaces, attractors, tilings, fractals, simulations](docs/gallery.webp)

Nothing is drawn by a generative model. Nothing is fetched from the network. The pictures are yours.

- **In a browser**: open `src/index.html`. No installation, no server.
- **On Android 8 or later**: `tools/build-android.sh`, or the package of the latest release. The application asks for no permission. Pictures go to *Pictures/Art in Pocket*.

## What it does

- A gallery of eighty-five figures by family, with a search.
- For each figure: its parameters, ten palettes, a dark or a light ground, one finger to move or turn, two to enlarge.
- **Surprise** draws the settings at random; the heart keeps them; the address of the page holds them all.
- **Save**: screen, square, 4K, A4 or A3 at 300 dots per inch, always computed again at that size, never stretched.
- The equation that is computed, and who found it.

The palettes rise steadily in lightness: a picture can be read without telling its hues apart.

## How it is made

| | |
|---|---|
| `src/engine.js` | the five ways of drawing: plane by graphics card, ray marching, simulation, canvas, solids |
| `src/figures/` | the figures, one file a family |
| `src/app.js` | the screens |
| `android/` | the wrapper: one screen, no permission |
| `tests/` | `check-figures.cjs` draws every figure at both ends of each parameter; `check-app.cjs` uses the screens |

Add a figure: [docs/WRITING-A-FIGURE.md](docs/WRITING-A-FIGURE.md).

## Thanks to

The application stands on one library, [three.js](https://github.com/mrdoob/three.js), and was prompted by five projects that were read before a line was written: [Math Art Gallery](https://github.com/jq6l43d1/math-art-gallery), [Generative Art Gallery](https://github.com/aljazfrancic/generative-art-gallery), [Generative Art with Math](https://github.com/tetunori/GenerativeArtWithMath-p5.js), [PyVista](https://github.com/pyvista/pyvista) and [vedo](https://github.com/marcomusy/vedo). What each one gave, and its licence: [THIRD-PARTY.md](THIRD-PARTY.md).

## Licence

Apache 2.0, by ℓouis. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

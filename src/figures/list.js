// SPDX-License-Identifier: Apache-2.0
// The files of figures, one a family; the order is that of the gallery.
"use strict";
for (const name of ["surfaces", "curves", "tilings", "fractals", "attractors", "physics"]) document.write(`<script src="${document.currentScript.src.replace(/list\.js$/, name + ".js")}"></${"script"}>`);

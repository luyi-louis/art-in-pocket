// SPDX-License-Identifier: Apache-2.0
// The files of figures, one a family; the order is that of the gallery.
"use strict";
for (const name of ["surfaces", "curves", "tilings", "fractals", "groups", "attractors", "physics", "light", "nature", "cosmos"]) document.write(`<script src="${document.currentScript.src.replace(/list\.js$/, name + ".js")}"></${"script"}>`);
/** What there is to know about a figure, kept apart from its drawing: sentences, then where to read more: [title, address, open access]. */
function note(id, more, links) { const f = BY_ID.get(id); if (!f) throw Error("a note without a figure: " + id); f.more = more; f.links = links; }
for (const name of ["forms", "chaos"]) document.write(`<script src="${document.currentScript.src.replace(/figures\/list\.js$/, `notes/${name}.js`)}"></${"script"}>`);

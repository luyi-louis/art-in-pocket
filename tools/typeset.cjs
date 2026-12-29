// Sets the equations of the figures once and for all, as drawings: src/equations.js. The application carries no formula engine.
// Usage: MATHJAX=<path of tex-svg-full.js, from the mathjax package, version 3 or 4> node tools/typeset.cjs [id …]     With ids: these are only checked, nothing is written.
// SPDX-License-Identifier: Apache-2.0
"use strict";
const fs = require("node:fs"), path = require("node:path"), { open } = require("../tests/browser.cjs"), root = path.resolve(__dirname, "..");
const engine = process.env.MATHJAX ?? path.join(root, "../mordicus/src/vendor/tex-svg-full.js"); if (!fs.existsSync(engine)) { console.error("MathJax not found: MATHJAX=<path of tex-svg-full.js>"); process.exit(2); }
(async () => {
  const b = await open({ page: path.join(root, "tools/bench.html") });
  await b.run("window.MathJax = { svg: { fontCache: 'none' }, options: { enableMenu: false }, startup: { typeset: false } }, 0");
  await b.run(`new Promise((ok, no) => { const s = document.createElement("script"); s.src = ${JSON.stringify("file://" + path.resolve(engine))}; s.onload = ok; s.onerror = no; document.head.append(s); }).then(() => MathJax.startup.promise).then(() => 0)`);
  const got = await b.run(`(async () => { const asked = ${JSON.stringify(process.argv.slice(2))}, out = {}, bad = []; for (const f of FIGURES.filter(f => !asked.length || asked.includes(f.id))) { if (!f.tex) { bad.push(f.id + ": no equation"); continue; } const n = await MathJax.tex2svgPromise(f.tex, { display: true }), svg = n.querySelector("svg"); if (/data-mml-node="merror"/.test(svg.outerHTML)) bad.push(f.id + ": " + (svg.querySelector("[data-mjx-error]")?.dataset.mjxError ?? "refused"));
    for (const e of svg.querySelectorAll("*")) for (const a of [...e.attributes]) if (/^(data-|aria-|role|class|focusable)/.test(a.name)) e.removeAttribute(a.name);
    const w = parseFloat(svg.getAttribute("width")) * .5, h = parseFloat(svg.getAttribute("height")) * .5; out[f.id] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + svg.getAttribute("viewBox") + '" style="width:' + w.toFixed(2) + 'em;height:' + h.toFixed(2) + 'em">' + svg.innerHTML.replace(/ (stroke|fill)="currentColor"/g, "").replace(/ stroke-width="0"/g, "").replace(/(\\.\\d\\d\\d)\\d+/g, "$1") + '</svg>'; } return { out, bad }; })()`);
  b.close(); if (got.bad.length) { console.error(got.bad.join("\n")); process.exit(1); }
  if (process.argv.length > 2) { console.log(Object.keys(got.out).join(', ') + ': set without a fault'); process.exit(0); }
  fs.writeFileSync(path.join(root, "src/equations.js"), `// SPDX-License-Identifier: Apache-2.0. Written by tools/typeset.cjs from the equations of the figures, with MathJax.\n"use strict";\nconst EQUATIONS = {\n${Object.entries(got.out).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n")}\n};\n`);
  console.log(Object.keys(got.out).length + " equations"); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });

// The texts of the application, to be translated elsewhere, then the file made from the translation. How it goes: docs/translation.md. As in Mordicus.
//   node --expose-internals tools/translation.mjs list [<folder>]                                  every text, in <folder>/texts.jsonl (build/translation by default)
//   node --expose-internals tools/translation.mjs pack <code> <name> <translation.jsonl> [--strict]   checks it and writes src/language-<code>.js; what is missing or damaged stays in English, and is listed
// One text a line: { id, kind, en, where, forms?, marks? }. A formula, a tag, a name to fill in are masked, ⟦1⟧, ⟦2⟧…, and listed in `marks`: a translator, even a small model, never sees nor breaks them.
// One translation a line: { id, to }, with the same marks; `to` is an object, { one, other, … }, for a text that depends on a number. The id is a print of the English: a sentence rewritten has another one, and its old translation is no longer used.
// SPDX-License-Identifier: Apache-2.0
import fs from "node:fs"; import path from "node:path"; import { createHash } from "node:crypto"; import { createRequire } from "node:module"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const { parse } = createRequire(import.meta.url)("internal/deps/acorn/acorn/dist/acorn"), root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), src = path.join(root, "src"), read = f => fs.readFileSync(path.join(src, f), "utf8");
const MASKED = /\\\(.*?\\\)|\$[^$]*\$|<[^>]+>|&#?\w+;|\{[^{}\s]+\}/gs, letters = t => /\p{L}{2}/u.test(t.replace(MASKED, " ")), print = t => createHash("sha256").update(t).digest("hex").slice(0, 12);

/** The figures as the page knows them, without a browser: the scripts run one after the other, what they ask of the page left out. */
function figures() {
  const files = ["palettes.js", "engine.js", "figures/list.js", ...["surfaces", "curves", "tilings", "fractals", "groups", "attractors", "physics", "light", "nature", "cosmos"].map(n => `figures/${n}.js`), "notes/forms.js", "notes/chaos.js"], any = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => "" : any, apply: () => any, construct: () => any });
  const context = vm.createContext({ document: { write() {}, currentScript: { src: "" }, createElement: () => any, documentElement: any }, THREE: any, console, performance, setTimeout, devicePixelRatio: 1 }); context.window = context; for (const f of files) vm.runInContext(read(f), context, { filename: f }); return vm.runInContext("({ FIGURES, WAYS })", context);
}
export function texts() {
  const found = new Map(), add = (en, kind, where, forms) => { if (!letters(en) || found.has(en)) return; const kept = []; const mask = t => t.replace(MASKED, m => { let k = kept.indexOf(m); if (k < 0) k = kept.push(m) - 1; return `⟦${k + 1}⟧`; }); found.set(en, { id: print(forms ? forms.join("\n") : en), kind, en: mask(en), ...(forms ? { forms: forms.map(mask) } : {}), where, kept, key: en }); };
  const literal = n => n?.type === "Literal" && typeof n.value === "string" ? n.value : null, called = (n, name) => n.type === "CallExpression" && n.callee.name === name;
  for (const file of ["engine.js", "say.js", "side.js", "app.js"]) (function walk(n) { // what the page itself says; a sentence of its own given to Error() is shown too
    if (!n || typeof n !== "object") return; if (Array.isArray(n)) return n.forEach(walk); if (!n.type) return;
    if ((called(n, "say") || file === "engine.js" && called(n, "Error")) && literal(n.arguments[0]) !== null) add(literal(n.arguments[0]), "interface", file);
    if (called(n, "many") && literal(n.arguments[1]) !== null) add(literal(n.arguments[1]), "plural", file, [literal(n.arguments[1]), literal(n.arguments[2])]);
    if (n.type === "VariableDeclarator" && n.id.name === "SIZES") for (const e of n.init.elements) add(literal(e.elements[0]), "interface", "sizes of a picture");
    if (n.type === "VariableDeclarator" && n.id.name === "THANKS") for (const e of n.init.elements) add(literal(e.properties.find(p => p.key.name === "what").value), "interface", "About, built with");
    for (const [k, v] of Object.entries(n)) if (k !== "type") walk(v);
  })(parse(read(file), { ecmaVersion: "latest", sourceType: "script" }));
  add("All the figures", "interface", "app.js");
  const body = read("index.html").split("<body>")[1].replace(/<script.*?<\/script>/gs, ""); for (const m of body.matchAll(/(?:aria-label|placeholder|title)="([^"]+)"|>([^<>]+)</g)) add((m[1] ?? m[2]).trim(), "interface", "index.html");
  const { FIGURES, WAYS } = figures(), { everyText } = new Function("window", read("say.js").split("/* In another language:")[0] + "; return { everyText };")({}); for (const w of Object.values(WAYS)) add(w, "interface", "where the colours go");
  for (const f of FIGURES) add(f.family, "name", "family"); for (const f of FIGURES) { const where = `${f.family}, ${f.name}`; everyText([f], t => { add(t, t === f.name ? "name" : "content", where); return t; }); }
  return [...found.values()];
}

export function pack(code, name, lines, all = texts()) { // [the words, what is wrong]
  const given = new Map(lines.map(l => [l.id, l.to])), words = {}, wrong = [], forms = new Intl.PluralRules(code).resolvedOptions().pluralCategories, marks = t => (t.match(/⟦\d+⟧/g) ?? []).sort().join();
  const back = (t, to) => to.replace(/⟦(\d+)⟧/g, (_, k) => t.kept[k - 1]);
  for (const t of all) {
    const to = given.get(t.id), said = `${t.id} « ${t.en.slice(0, 60)} »`; if (to === undefined || to === "") { wrong.push("missing: " + said); continue; }
    const fits = (x, model) => typeof x === "string" && x.trim() && [...new Set(marks(x).split(","))].join() === [...new Set(marks(model).split(","))].join() && !/[<>{}]/.test(x.replace(/⟦\d+⟧/g, "")) && (model.includes("\\") || !x.includes("\\"));
    if (t.kind === "plural") { if (typeof to !== "object" || forms.some(f => typeof to[f] !== "string" || !fits(to[f], f === "other" ? t.forms[1] : to[f]))) { wrong.push(`forms ${forms.join(", ")} expected: ${said}`); continue; } words[t.key] = Object.fromEntries(forms.map(f => [f, back(t, to[f])])); }
    else if (!fits(to, t.en)) wrong.push("marks lost, or a tag added: " + said); else words[t.key] = back(t, to);
  }
  return [{ code, name, words }, wrong];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [what, ...rest] = process.argv.slice(2).filter(a => !a.startsWith("--"));
  if (what === "list") {
    const all = texts(), folder = rest[0] ?? path.join(root, "build/translation"), kinds = {}; fs.mkdirSync(folder, { recursive: true }); for (const t of all) kinds[t.kind] = (kinds[t.kind] ?? 0) + 1;
    fs.writeFileSync(path.join(folder, "texts.jsonl"), all.map(({ kept, key, ...t }) => JSON.stringify(kept.length ? { ...t, marks: kept } : t)).join("\n") + "\n"); console.log(`${all.length} texts, ${Math.round(all.reduce((n, t) => n + t.en.length, 0) / 1000)} thousand signs: ${Object.entries(kinds).map(([k, n]) => `${n} ${k}`).join(", ")}\n${path.join(folder, "texts.jsonl")}`);
  } else if (what === "pack" && rest.length === 3) {
    const [code, name, file] = rest, [made, wrong] = pack(code, name, fs.readFileSync(file, "utf8").split("\n").filter(Boolean).map(l => JSON.parse(l)));
    fs.writeFileSync(path.join(src, `language-${code}.js`), `window.ART_LANGUAGE=${JSON.stringify(made)};\n`); console.log(`${Object.keys(made.words).length} texts in ${name}, ${wrong.length} left in English`); wrong.slice(0, 40).forEach(w => console.log("  - " + w)); process.exitCode = wrong.length && process.argv.includes("--strict") ? 1 : 0;
  } else { console.error("list [<folder>] | pack <code> <name> <translation.jsonl> [--strict]"); process.exitCode = 2; }
}

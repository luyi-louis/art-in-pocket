// SPDX-License-Identifier: Apache-2.0
// The words. English is the language the application is written in and the key of every text; a translation is one more file, language-<code>.js, read before this one (theme.js), and nothing else changes.
//   window.ART_LANGUAGE = { code: "fr", name: "Français", words: { "Gallery": "Galerie", "Search {n} figures": { one: "…", other: "Chercher parmi {n} figures" }, … } }
// No file, no word: the English is shown. There is no button for it yet. The list of the texts, and the file made from their translations: tools/translation.mjs; how it goes: docs/translation.md. As in Mordicus.
"use strict";
const TONGUE = window.ART_LANGUAGE ?? { code: "en-GB", words: null };
/* A name or a number put in its place; {n}, how many, keeps its word on the same line. */
const placed = (t, values) => values ? t.replace(/\{([^{}\s]+)\}( ?)/g, (all, k, gap) => k in values ? values[k] + (gap && k === "n" ? "\u00a0" : gap) : all) : t;
/* One text, whole sentences only: say("Saved in {folder}.", { folder }). Never two halves put together: another language has another order. */
const say = (t, values) => placed(TONGUE.words?.[t] ?? t, values);
/* A text that depends on a number: singular and plural in English; as many forms as it needs in another language (Arabic has six). */
const plural = new Intl.PluralRules(TONGUE.code);
function many(n, one, several, values) { const found = TONGUE.words?.[one]; return placed(!found ? (n === 1 ? one : several) : typeof found === "string" ? found : found[plural.select(n)] ?? found.other, { n: n.toLocaleString(TONGUE.code), ...values }); }

/* The texts that come with the figures, each given to `change` and replaced by what it returns. Not here: the families, which are keys and addresses and go through say() where they are shown; the titles of the articles, which are names. */
function everyText(figures, change) {
  for (const f of figures) { for (const k of ["name", "text", "source", "seen"]) if (f[k]) f[k] = change(f[k]); if (f.more) f.more = f.more.map(change);
    for (const p of Object.values(f.params ?? {})) { if (p[4]) p[4] = change(p[4]); if (p[5]) p[5] = p[5].map(change); } }
}

/* In another language: the figures, the page as it is written, its direction. */
if (TONGUE.words) everyText(FIGURES, t => say(t));
document.documentElement.lang = TONGUE.code; document.documentElement.dir = /^(ar|fa|he|ur)\b/.test(TONGUE.code) ? "rtl" : "ltr";
if (TONGUE.words) { const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n; (n = walk.nextNode());) if (n.data.trim() && !n.parentElement.closest("script")) n.data = n.data.replace(n.data.trim(), t => say(t));
  for (const e of document.body.querySelectorAll("[aria-label],[placeholder],[title]")) for (const a of ["aria-label", "placeholder", "title"]) if (e.hasAttribute(a)) e.setAttribute(a, say(e.getAttribute(a))); }

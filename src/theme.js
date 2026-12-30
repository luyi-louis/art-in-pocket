// SPDX-License-Identifier: Apache-2.0
// Before the first drawing of the page: the theme chosen, otherwise that of the device.
"use strict";
const store = { get(k, or) { try { return JSON.parse(localStorage.getItem("art." + k)) ?? or; } catch { return or; } }, set(k, v) { try { localStorage.setItem("art." + k, JSON.stringify(v)); return true; } catch { return false; } } };
const device = matchMedia("(prefers-color-scheme: dark)");
function applyTheme() { const t = store.get("theme", "device"), dark = t === "dark" || t === "device" && device.matches; document.documentElement.dataset.theme = dark ? "dark" : "light"; }
{ const code = store.get("language", "en"); if (/^[a-z]{2,3}$/.test(code) && code !== "en") document.write(`<script src="language-${code}.js"></${"script"}>`); } // a translation, the day there is one: say.js
device.addEventListener("change", () => { applyTheme(); tellTheme?.(); }); applyTheme();
var tellTheme;

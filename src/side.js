// SPDX-License-Identifier: Apache-2.0
// A computer's window, laid out as Vers sans blason and Mordicus: one header across, the families and their figures on the left, gone through with the arrows, the figure and its settings beside. Narrower than that, or on a phone, nothing here shows.
"use strict";
const SIDE = {
  wide: matchMedia("(min-width:960px) and (min-height:521px)"), get on() { return SIDE.wide.matches; }, to: null, wait: 0, // the entry the page is about to follow
  family: n => "#/family/" + encodeURIComponent(n),
  draw() {
    if ($("contents").firstChild) return;
    $("contents").innerHTML = `<a class="leaf all" href="#/">${say("All the figures")}</a>` + FAMILIES.map(n => `<details><summary tabindex="-1"><a href="${esc(SIDE.family(n))}">${esc(say(n))}</a></summary>${FIGURES.filter(f => f.family === n).map(f => `<a class="leaf" href="#/f/${f.id}">${esc(f.name)}</a>`).join("")}</details>`).join("");
  },
  /* Where one is: its branch opens, and closes again when one leaves, unless the reader opened it. */
  place(here) {
    if (!SIDE.on) return; SIDE.draw(); let mine = null; const led = new Set($("contents").querySelectorAll("[data-led]")), inside = document.activeElement?.closest("#contents a");
    for (const a of $("contents").querySelectorAll("a")) { if (a.getAttribute("href") !== here) { a.removeAttribute("aria-current"); continue; } a.setAttribute("aria-current", "page"); mine = a; const d = a.closest("details"); if (d) { if (!led.delete(d) && !d.open) d.dataset.led = 1; d.open = true; } }
    for (const d of led) { d.open = false; delete d.dataset.led; } if (SIDE.to === mine) SIDE.to = null; if (SIDE.to) return; if (inside) mine?.focus({ preventScroll: true }); mine?.scrollIntoView({ block: "nearest" });
  },
  /* The arrows. Down and up: every family and figure in turn, the page following; right: opens; left: goes up to the family, then closes it. What is passed quickly is not drawn, and « back » does not go through them all. */
  seen: () => [...$("contents").querySelectorAll("a")].filter(a => !a.closest("details:not([open])>:not(summary)")),
  open(d) { if (!d.open) { d.open = true; d.dataset.led = 1; delete d.dataset.shut; } },
  go(a, back) { // back: from below, a family is entered by its end; one the reader has shut is stepped over
    if (!a) return; const d = a.closest("summary")?.parentElement; if (d && back && !d.open && !d.dataset.shut) { SIDE.open(d); a = d.lastElementChild; } else if (d) SIDE.open(d);
    a.focus({ preventScroll: true }); a.scrollIntoView({ block: "nearest" }); clearTimeout(SIDE.wait); SIDE.to = null; const to = a.getAttribute("href"); if (to === location.hash) return;
    SIDE.to = a; SIDE.wait = setTimeout(() => { if (document.activeElement === a) location.replace(to); else SIDE.to = null; }, 160);
  },
  arrows(e) {
    const a = e.target.closest?.("#contents a") ?? e.target.closest?.("#contents summary")?.querySelector("a"); if (!a || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return false;
    const d = a.closest("details"), branch = a.closest("summary") && d, all = SIDE.seen(), at = all.indexOf(a), page = $("panel") ?? view, key = document.documentElement.dir === "rtl" ? { ArrowLeft: "ArrowRight", ArrowRight: "ArrowLeft" }[e.key] ?? e.key : e.key;
    switch (key) {
      case "ArrowDown": SIDE.go(all[at + 1]); return true;
      case "ArrowUp": SIDE.go(all[at - 1], branch || !d); return true;
      case "Home": SIDE.go(all[0]); return true; case "End": SIDE.go(all.at(-1), true); return true;
      case "ArrowRight": if (branch && !d.open) { d.open = true; delete d.dataset.led; delete d.dataset.shut; } else if (branch) SIDE.go(all[at + 1]); return true;
      case "ArrowLeft": if (branch && d.open) { d.open = false; delete d.dataset.led; d.dataset.shut = 1; } else if (!branch && d) SIDE.go(d.querySelector("a")); return true;
      case "PageDown": case "PageUp": case " ": page.scrollBy({ top: (key === "PageUp" ? -.85 : .85) * page.clientHeight }); return true;
      case "Enter": clearTimeout(SIDE.wait); SIDE.to = null; if (a.getAttribute("href") !== location.hash) location.replace(a.getAttribute("href")); view.focus({ preventScroll: true }); return true;
    }
    return false;
  },
  /* The header: contents folded or not, light or dark, size of the text */
  SCALES: [.85, 1, 1.15, 1.3, 1.5],
  scale(step) { const at = SIDE.SCALES.indexOf(store.get("size", 1)); store.set("size", step ? SIDE.SCALES[Math.min(SIDE.SCALES.length - 1, Math.max(0, (at < 0 ? 1 : at) + step))] : 1); SIDE.head(); },
  fold() { store.set("folded", !store.get("folded", false)); SIDE.head(); },
  head() {
    const folded = store.get("folded", false), size = store.get("size", 1), b = n => $("mast").querySelector(`[data-scale="${n}"]`); document.body.classList.toggle("folded", folded); $("fold").setAttribute("aria-expanded", String(!folded));
    document.documentElement.style.fontSize = SIDE.on && size !== 1 ? 100 * size + "%" : ""; b(0).textContent = size.toLocaleString(TONGUE.code, { style: "percent" }); b(-1).disabled = size <= SIDE.SCALES[0]; b(1).disabled = size >= SIDE.SCALES.at(-1);
  },
  start() {
    SIDE.head(); $("fold").onclick = SIDE.fold; $("light").onclick = () => { store.set("theme", document.documentElement.dataset.theme === "dark" ? "light" : "dark"); applyTheme(); tellTheme(); if (/^#\/about/.test(location.hash)) about(); };
    $("mast").addEventListener("click", e => { const b = e.target.closest("[data-scale]"); if (b) SIDE.scale(Number(b.dataset.scale)); }); SIDE.wide.addEventListener("change", () => { SIDE.head(); if (!/^#\/f\//.test(location.hash)) route(); else SIDE.place(location.hash.split("?")[0]); });
    $("side").addEventListener("click", e => { const s = e.target.closest("summary"), a = e.target.closest("a"); if (s) { delete s.parentElement.dataset.led; delete s.parentElement.dataset.shut; } if (!a) return; clearTimeout(SIDE.wait); SIDE.to = null; if (a.getAttribute("href") === location.hash) { e.preventDefault(); a.focus({ preventScroll: true }); if (s) s.parentElement.open = !s.parentElement.open; } });
    $("find").addEventListener("input", () => { wanted.text = $("find").value; wanted.family = ""; if (gallery.fill && /^#?\/?$/.test(location.hash)) gallery.fill(); else location.hash = "#/"; });
    addEventListener("keydown", e => {
      if (!SIDE.on || document.body.classList.contains("alone") || $("saving").open) return; const key = e.key.toLowerCase(), ctrl = (e.ctrlKey || e.metaKey) && !e.altKey, typing = e.target.closest?.("input:not([type=range]),textarea");
      if (SIDE.arrows(e)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
      if (ctrl && ["+", "=", "-", "0"].includes(e.key)) { e.preventDefault(); SIDE.scale(e.key === "0" ? 0 : e.key === "-" ? -1 : 1); }
      else if (ctrl && key === "b") { e.preventDefault(); SIDE.fold(); }
      else if (e.key === "/" && !typing || ctrl && (key === "k" || key === "f" && window.nw)) { e.preventDefault(); $("find").focus(); $("find").select(); }
      else if (e.target === $("find") && e.key === "Escape") { if ($("find").value) { $("find").value = ""; $("find").dispatchEvent(new Event("input")); } $("find").blur(); }
      else if (e.target === $("find") && e.key === "Enter") view.querySelector(".card")?.click();
    }, true);
  },
};

// SPDX-License-Identifier: Apache-2.0
// The screens: the gallery of all the figures, one figure with its settings, the pictures kept, the sources.
"use strict";
const VERSION = "0.4.0", PROJECT = "https://github.com/luyi-louis/art-in-pocket";
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const FAMILIES = [...new Set(FIGURES.map(f => f.family))], view = $("view"), root = document.currentScript.src.replace(/app\.js$/, "");
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
let leave = () => {}; // what the screen being left must stop

// ---------------------------------------------------------------- addresses: a figure and all its settings
function address(f, s) {
  const start = settingsOf(f), q = new URLSearchParams(); for (const [k, v] of Object.entries(s.p)) if (v !== start.p[k]) q.set(k, v);
  if (s.palette !== start.palette) q.set("palette", s.palette); if (s.way !== start.way) q.set("colours", s.way); if (s.way === "across" && s.angle !== start.angle) q.set("angle", s.angle); if (s.two) q.set("two", s.two); if (s.seed !== start.seed) q.set("seed", s.seed);
  for (const k of ["x", "y", "zoom"]) if (Math.abs(s.view[k] - start.view[k]) > 1e-9) q.set("view-" + k, Number(s.view[k].toPrecision(9)));
  const text = q.toString(); return `#/f/${f.id}${text ? "?" + text : ""}`;
}
function fromAddress(f, text) {
  const q = new URLSearchParams(text), p = {}, had = k => q.get(k) ?? undefined; for (const k of Object.keys(f.params ?? {})) if (q.has(k)) p[k] = q.get(k);
  return settingsOf(f, { p, palette: had("palette"), way: had("colours"), angle: had("angle"), two: had("two"), seed: had("seed"), view: { x: had("view-x"), y: had("view-y"), zoom: had("view-zoom") } });
}
function tell(text) { $("told").textContent = text; $("told").hidden = false; clearTimeout(tell.timer); tell.timer = setTimeout(() => { $("told").hidden = true; }, 3200); }

// ---------------------------------------------------------------- gallery
const wanted = { text: "", family: "" };
function gallery() {
  view.innerHTML = `<div class="page"><div class="find"><input type="search" aria-label="${say("Search the figures")}" placeholder="${many(FIGURES.length, "Search {n} figure", "Search {n} figures")}" value="${esc(wanted.text)}"><div class="chips" role="group" aria-label="${say("Families")}"><button data-family="" aria-pressed="${!wanted.family}">${say("All")}</button>${FAMILIES.map(n => `<button data-family="${esc(n)}" aria-pressed="${wanted.family === n}">${esc(say(n))}</button>`).join("")}</div></div><div id="found"></div></div>`;
  const fill = () => { const words = plain(wanted.text).split(/\s+/).filter(Boolean), list = FIGURES.filter(f => (!wanted.family || f.family === wanted.family) && words.every(w => plain([f.name, say(f.family), f.text, f.source].join(" ")).includes(w)));
    $("found").innerHTML = list.length ? FAMILIES.filter(n => list.some(f => f.family === n)).map(n => { const some = list.filter(f => f.family === n); return `<h2>${SIDE.on ? `<a href="${esc(SIDE.family(n))}">${esc(say(n))}</a>` : esc(say(n))}<small>${some.length}</small></h2><div class="wall">${some.map(f => `<a class="card" href="#/f/${f.id}"><img src="${root}thumbs/${f.id}.webp" alt="" loading="lazy" width="320" height="320"><span>${esc(f.name)}</span></a>`).join("")}</div>`; }).join("") : `<p class="note">${say("No figure of that name.")}</p>`; if ($("find") !== document.activeElement) $("find").value = wanted.text; view.scrollTop = 0; }; gallery.fill = fill;
  view.querySelector("input").addEventListener("input", e => { wanted.text = e.target.value; fill(); });
  view.querySelector(".chips").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; wanted.family = b.dataset.family; view.querySelectorAll(".chips button").forEach(o => o.setAttribute("aria-pressed", String(o === b))); fill(); view.scrollTop = 0; });
  fill();
}

// ---------------------------------------------------------------- one figure
const SIZES = [["Screen", () => { const k = devicePixelRatio || 1; return [Math.round(screen.width * k), Math.round(screen.height * k)]; }], ["Square", () => [2048, 2048]], ["Large square", () => [4096, 4096]], ["Landscape 4K", () => [3840, 2160]], ["A4 sheet, 300 dots per inch", () => [2480, 3508]], ["A3 sheet, 300 dots per inch", () => [3508, 4961]]];
const DECIMALS = step => (String(step).split(".")[1] ?? "").length;
/** A value as it is shown: the decimals of the step, and those that were typed. */
const shown = (v, step) => { const least = v.toFixed(DECIMALS(step)); return Number(least) === v ? least : String(v); };
function workshop(f, s) {
  const turned = f.kind === "march" || f.kind === "space"; let job = null, playing = 0, closed = false;
  view.classList.add("stage");
  view.innerHTML = `<div class="work"><div id="stage" role="img" aria-label="${esc(f.name)}"><canvas></canvas><canvas hidden></canvas><div id="gauge"><i></i></div><p id="failed" role="alert" hidden></p><button id="leave" aria-label="${say("Show the settings")}">${icon("M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5")}</button></div>
    <div id="panel"><div class="acts"><button data-act="chance">${icon("M4 7h3c5 0 5 10 10 10h3M4 17h3c5 0 5-10 10-10h3M17 4l3 3-3 3M17 14l3 3-3 3")}${say("Surprise")}</button><button data-act="play" aria-pressed="false">${icon("M8 5l11 7-11 7z")}<span>${turned ? say("Turn") : say("Play")}</span></button><button data-act="start">${icon("M5 5v5h5M5.5 10a7.5 7.5 0 1 1-1 5")}${say("Start")}</button><button data-act="save" class="main">${icon("M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14")}${say("Save")}</button></div>
    <div id="slides"></div>
    <div class="about">${EQUATIONS[f.id] ? `<div class="formula" role="img" aria-label="${esc(f.tex)}">${EQUATIONS[f.id]}</div>` : ""}<p>${esc(f.text)}</p>${(f.more ?? []).map(t => `<p>${esc(t)}</p>`).join("")}<p class="note">${esc(f.source)}</p>${f.links?.length ? `<ul class="links">${f.links.map(([name, at, open]) => `<li><a href="${esc(at)}" target="_blank" rel="noopener">${esc(name)}</a><small>${(site => open ? say("{site}, open access", { site }) : say("{site}, on subscription", { site }))(esc(new URL(at).hostname.replace(/^www\./, "")))}</small></li>`).join("")}</ul>` : ""}${f.seen ? `<p class="note">${esc(f.seen)}</p>` : ""}</div></div></div>`;
  const stage = $("stage"), layers = [...stage.querySelectorAll("canvas")], gauge = stage.querySelector("#gauge i"), playable = turned || f.play; if (!playable) view.querySelector("[data-act=play]").hidden = true;
  // a slider whose ends are far apart (`log`) goes by equal ratios: as far from 0.1 to 1 as from 1 to 10
  const ratios = k => f.log?.includes(k), spot = (k, v) => { const [, a, b] = f.params[k] ?? []; return ratios(k) ? Math.round(1000 * Math.log(v / a) / Math.log(b / a)) : v; }, valueAt = (k, x) => { const [, a, b] = f.params[k] ?? []; return ratios(k) ? Number((a * (b / a) ** (x / 1000)).toPrecision(2)) : Number(x.toFixed(6)); };
  let pair = PAIR.test(store.get("pair", "")) ? store.get("pair") : "6a1fb0-ffc08a"; const strip = () => { const b = $("slides").querySelector("[data-swap]"), c = spread(s.two); if (b) b.style.background = `linear-gradient(90deg,${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => css(c, i / 8))})`; };
  const wells = () => `<div class="wells">${s.two.split("-").map((v, i) => `<label><input type="color" data-well="${i}" value="#${v}"><span>${i ? say("Second colour") : say("First colour")}</span></label>`).join(`<button data-swap aria-label="${say("Swap the two colours")}"></button>`)}</div>`;
  const controls = () => {
    const slider = (k, least, most, step, label, v) => ratios(k) ? sliding(k, 0, 1000, 1, label, v, step) : sliding(k, least, most, step, label, v, step), sliding = (k, least, most, by, label, v, step) => `<div class="slide" data-of="${k}"><span id="name-${k}">${esc(label)}</span><div class="track"><input type="range" aria-labelledby="name-${k}" min="${least}" max="${most}" step="${by}" value="${spot(k, v)}"></div><input type="text" class="typed" inputmode="${least < 0 ? "text" : "decimal"}" autocomplete="off" enterkeyhint="done" aria-labelledby="name-${k}" value="${shown(v, step)}"></div>`;
    const choice = (k, label, names, now) => `<div class="pick"><span id="name-${k}">${esc(label)}</span><div class="chips" role="group" aria-labelledby="name-${k}">${names.map(([v, name]) => `<button data-pick="${k}" data-value="${v}" aria-pressed="${v === now}">${esc(name)}</button>`).join("")}</div></div>`;
    $("slides").innerHTML = Object.entries(f.params ?? {}).map(([k, [, least, most, step, label, names]]) => names ? choice(k, label, names.map((n, i) => [least + i * step, n]), s.p[k]) : slider(k, least, most, step, label, s.p[k])).join("") + (f.meant?.(s.p) ? "" : choice("lay", say("Colours"), [["own", say(WAYS.own)], ["spectrum", say("Spectrum")], ["two", say("Two colours")]], s.way === "own" ? "own" : s.two ? "two" : "spectrum") + (s.two ? wells() : "") + (s.way === "own" ? "" : choice("way", say("Laid"), Object.entries(WAYS).slice(1).map(([k, n]) => [k, say(n)]), s.way)) + (s.way === "across" ? slider("angle", 0, 359, 1, say("Direction, in degrees"), s.angle) : ""));
    strip();
  };
  const remember = () => { history.replaceState(null, "", address(f, s)); heart(); };
  const heart = () => $("keep").setAttribute("aria-pressed", String(store.get("kept", []).some(k => k.at === address(f, s))));
  /** Draw on the hidden layer, then show it; what draws itself slowly is shown while it does. */
  const draw = ({ draft = false } = {}) => {
    job?.stop(); const box = stage.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 3) * (draft ? f.kind === "march" ? .3 : .55 : 1), back = layers.find(c => c.hidden), front = layers.find(c => !c.hidden); if (!box.width) return Promise.resolve(false);
    back.width = Math.max(16, Math.round(box.width * k)); back.height = Math.max(16, Math.round(box.height * k)); back.style.transform = ""; back.seen = { ...s.view };
    const slow = !draft && (f.kind === "plane" || f.kind === "simulation"), began = performance.now(); let shown = false; const show = () => { if (shown) return; shown = true; back.hidden = false; front.hidden = true; if (!turned) slide(); };
    const mine = job = paint(f, s, back, { fine: draft ? 1 : f.kind === "simulation" ? 1 : 2, fast: draft, live: true, progress(t) { gauge.style.width = t < 1 && performance.now() - began > 300 ? 100 * t + "%" : "0"; if (slow && performance.now() - began > 180) show(); } });
    return mine.ended.then(done => { if (done && !closed) { show(); $("failed").hidden = true; } return done; }, error => { if (closed || job !== mine) return false; console.error(error); $("failed").textContent = say(error.message.split("\n")[0]); $("failed").hidden = false; return false; });
  };
  let busy = false, again = false; const draft = async () => { if (busy) { again = true; return; } busy = true; do { again = false; await draw({ draft: true }); } while (again && !closed); busy = false; };
  let wait = 0; const final = (ms = 0) => { clearTimeout(wait); wait = setTimeout(async () => { again = false; await draw(); }, ms); };
  const halt = () => { if (!playing) return; cancelAnimationFrame(playing); playing = 0; const b = view.querySelector("[data-act=play]"); b.setAttribute("aria-pressed", "false"); };
  // sliders: a quick sketch while the finger moves, the real picture when it stops
  const put = (k, v) => { if (k === "angle") s.angle = v; else s.p[k] = v; }, stepOf = k => k === "angle" ? 1 : f.params[k][3];
  const moving = k => { halt(); remember(); if (f.kind !== "simulation") draft(); final(350); };
  const paired = () => { pair = s.two; store.set("pair", pair); strip(); halt(); remember(); if (f.kind !== "simulation") draft(); final(350); };
  $("panel").addEventListener("input", e => { if ("well" in e.target.dataset) { s.two = [...$("slides").querySelectorAll("[data-well]")].map(i => i.value.slice(1).toLowerCase()).join("-"); paired(); return; }
    if (e.target.type !== "range") return; const row = e.target.closest(".slide"), k = row.dataset.of, v = valueAt(k, Number(e.target.value)); put(k, v); row.querySelector(".typed").value = shown(v, stepOf(k)); moving(k); });
  // a value typed: any within the range, the nearest end beyond it
  $("panel").addEventListener("change", e => { if (!e.target.matches(".typed")) return; const row = e.target.closest(".slide"), k = row.dataset.of, v = Number(e.target.value.trim().replace(",", ".").replace("\u2212", "-")); if (e.target.value.trim() !== "" && Number.isFinite(v)) put(k, v); s = settingsOf(f, s); const now = k === "angle" ? s.angle : s.p[k]; e.target.value = shown(now, stepOf(k)); row.querySelector("[type=range]").value = spot(k, now); moving(k); });
  $("panel").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches(".typed")) e.target.blur(); });
  $("panel").addEventListener("focusin", e => { if (e.target.matches(".typed")) e.target.select(); });
  // under a finger, a slider moves only when it is drawn sideways, from where it stands: scrolling the page or a mere touch changes nothing
  let drag = null; const release = () => { drag = null; };
  $("panel").addEventListener("pointerdown", e => { const track = e.target.closest(".track"); if (track && getComputedStyle(track.firstChild).pointerEvents === "none") { const i = track.firstChild; drag = { id: e.pointerId, x: e.clientX, i, from: Number(i.value), going: false }; } });
  $("panel").addEventListener("pointermove", e => { if (!drag || e.pointerId !== drag.id) return; const { i } = drag, dx = e.clientX - drag.x; if (!drag.going) { if (Math.abs(dx) < 6) return; drag.going = true; drag.x = e.clientX; try { i.parentNode.setPointerCapture(e.pointerId); } catch { /* a finger already gone */ } return; }
    const was = i.value; i.value = drag.from + dx / (i.clientWidth - 22) * (i.max - i.min); if (i.value !== was) i.dispatchEvent(new Event("input", { bubbles: true })); });
  for (const type of ["pointerup", "pointercancel"]) $("panel").addEventListener(type, release);
  $("panel").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if ("swap" in b.dataset) { s.two = s.two.split("-").reverse().join("-"); controls(); paired(); $("slides").querySelector("[data-swap]").focus({ preventScroll: true }); return; }
    if (b.dataset.pick) { const k = b.dataset.pick; if (k === "lay") { const to = b.dataset.value; s.two = to === "two" ? pair : ""; s.way = to === "own" ? "own" : s.way === "own" ? "spectrum" : s.way; } else if (k === "way") s.way = b.dataset.value; else s.p[k] = Number(b.dataset.value); halt(); controls(); remember(); final(); $("slides").querySelector(`[data-pick="${k}"][aria-pressed=true]`).focus({ preventScroll: true }); return; }
    if (b.dataset.act === "chance" || b.dataset.act === "start") { halt(); const at = b.dataset.act === "chance" && turned ? s.view : null; s = b.dataset.act === "chance" ? chance(f) : settingsOf(f); if (at) s.view = at; controls(); remember(); final(); }
    if (b.dataset.act === "save") { halt(); save(f, s); }
    if (b.dataset.act === "play") { if (playing) { halt(); final(); return; } b.setAttribute("aria-pressed", "true"); let last = performance.now(), way = 1; const step = now => { const dt = Math.min(.1, (now - last) / 1000); last = now;
      if (turned) s.view.x += .5 * dt; else { const [, least, most, grain] = f.params[f.play], v = s.p[f.play] + way * dt * (most - least) / 24; if (v >= most || v <= least) way = -way; s.p[f.play] = Math.min(most, Math.max(least, v)); const row = view.querySelector(`[data-of="${f.play}"]`); row.querySelector("[type=range]").value = s.p[f.play]; row.querySelector(".typed").value = s.p[f.play].toFixed(DECIMALS(grain)); }
      if (!busy) draft(); playing = requestAnimationFrame(step); }; playing = requestAnimationFrame(step); }
  });
  // fingers: one moves or turns, two enlarge
  const fingers = new Map(); let base = null; const box = () => stage.getBoundingClientRect(), v0 = f.view ?? { width: f.kind === "simulation" ? 1 : 2, height: f.kind === "simulation" ? 1 : 2 };
  const unit = () => { const b = box(), z = s.view.zoom, q = job?.job.box ?? v0; return f.kind === "simulation" ? 1 / Math.max(b.width, b.height) / z : Math.max(q.width / b.width, (q.height ?? q.width) / b.height) / z; };
  const hold = () => { const p = [...fingers.values()], b = box(); base = { x: p.reduce((n, q) => n + q.x, 0) / p.length - b.left - b.width / 2, y: p.reduce((n, q) => n + q.y, 0) / p.length - b.top - b.height / 2, gap: p.length > 1 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0, view: { ...s.view }, unit: unit() }; };
  const limit = z => settingsOf(f, { ...s, view: { ...s.view, zoom: z } }).view.zoom;
  /** Between two drawings, the picture on show follows the fingers. */
  const slide = () => { const front = layers.find(c => !c.hidden), at = front.seen; if (!at) return; const k = s.view.zoom / at.zoom, b = box(), u = unit(); front.style.transform = `translate(${(at.x - s.view.x) / u + b.width / 2 * (1 - k)}px,${(s.view.y - at.y) / u + b.height / 2 * (1 - k)}px) scale(${k})`; };
  const moved = () => { remember(); if (turned) draft(); else slide(); }, settle = () => final(turned ? 160 : 60);
  stage.addEventListener("pointerdown", e => { if (e.target.closest("button")) return; halt(); try { stage.setPointerCapture(e.pointerId); } catch { /* a finger already gone */ } fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); hold(); });
  stage.addEventListener("pointermove", e => { if (!fingers.has(e.pointerId)) return; fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); const p = [...fingers.values()], b = box(), x = p.reduce((n, q) => n + q.x, 0) / p.length - b.left - b.width / 2, y = p.reduce((n, q) => n + q.y, 0) / p.length - b.top - b.height / 2;
    const zoom = base.gap ? limit(base.view.zoom * Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) / base.gap) : base.view.zoom; if (turned) { s.view.x = base.view.x - (x - base.x) * 3.2 / b.width; s.view.y = Math.min(1.55, Math.max(-1.55, base.view.y + (y - base.y) * 3.2 / b.width)); } else { const u = base.unit * base.view.zoom / zoom; s.view.x = base.view.x + base.x * base.unit - x * u; s.view.y = base.view.y - base.y * base.unit + y * u; } s.view.zoom = zoom; moved(); });
  for (const type of ["pointerup", "pointercancel"]) stage.addEventListener(type, e => { if (!fingers.delete(e.pointerId)) return; if (fingers.size) hold(); else if (JSON.stringify(base.view) !== JSON.stringify(s.view)) settle(); });
  stage.addEventListener("wheel", e => { e.preventDefault(); halt(); const b = box(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2, u = unit(), zoom = limit(s.view.zoom * Math.exp(-e.deltaY * .0016)), n = u * s.view.zoom / zoom; if (!turned) { s.view.x += x * (u - n); s.view.y -= y * (u - n); } s.view.zoom = zoom; moved(); settle(); }, { passive: false });
  stage.addEventListener("dblclick", () => { s.view = settingsOf(f).view; remember(); final(); });
  $("leave").onclick = () => alone(false);
  const size = new ResizeObserver(() => final(60)); size.observe(stage);
  $("keep").onclick = async () => { const list = store.get("kept", []), at = address(f, s), i = list.findIndex(k => k.at === at); if (i >= 0) { list.splice(i, 1); store.set("kept", list); tell(say("No longer kept.")); heart(); return; }
    const small = Object.assign(document.createElement("canvas"), { width: 240, height: 240 }), front = layers.find(c => !c.hidden), side = Math.min(front.width, front.height); small.getContext("2d").drawImage(front, (front.width - side) / 2, (front.height - side) / 2, side, side, 0, 0, 240, 240);
    list.unshift({ at, id: f.id, small: small.toDataURL("image/webp", .8) }); tell(store.set("kept", list) ? say("Kept.") : say("No room left to keep it: remove some first.")); heart(); };
  controls(); heart(); workshop.now = () => ({ f, s, job });
  return () => { closed = true; halt(); clearTimeout(wait); job?.stop(); size.disconnect(); view.classList.remove("stage"); alone(false); };
}
function alone(on) { document.body.classList.toggle("alone", on); }

// ---------------------------------------------------------------- saving
function save(f, s) {
  const box = $("saving"); let job = null, gone = false;
  box.innerHTML = `<h2>${say("Save the picture")}</h2>${SIZES.map(([name, size], i) => { const [w, h] = size(); return `<button data-size="${i}"><span>${say(name)}</span><small>${w} × ${h}</small></button>`; }).join("")}<button data-close><span>${say("Cancel")}</span></button>`;
  box.onclick = async e => { const b = e.target.closest("button"); if (!b) return; if ("close" in b.dataset) { gone = true; job?.stop(); box.close(); return; }
    const [w, h] = SIZES[b.dataset.size][1](); box.innerHTML = `<h2>${esc(f.name)}</h2><p>${w} × ${h}</p><progress max="1" value="0"></progress><button data-close><span>${say("Cancel")}</span></button>`;
    try { const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h }); job = paint(f, s, canvas, { fine: 3, slice: 30, progress: t => { const p = box.querySelector("progress"); if (p) p.value = t; } }); if (!await job.ended || gone) return;
      const file = await new Promise(ok => canvas.toBlob(ok, "image/png")); if (!file) throw Error(say("This size is too large for this device.")); const name = `${f.id}-${w}x${h}-${Date.now().toString(36)}.png`; canvas.width = 0;
      if (window.Device) { const bytes = new Uint8Array(await file.arrayBuffer()), part = 3 * 2 ** 17; if (!Device.open(name)) throw Error(say("The picture could not be written.")); for (let i = 0; i < bytes.length; i += part) { let t = ""; const some = bytes.subarray(i, i + part); for (let j = 0; j < some.length; j += 8192) t += String.fromCharCode(...some.subarray(j, j + 8192)); if (!Device.write(btoa(t))) throw Error(say("The picture could not be written.")); } if (!Device.close()) throw Error(say("The picture could not be written.")); tell(say("Saved in Pictures, Art in Pocket.")); }
      else { const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(file), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); tell(say("Saved in your downloads.")); }
      box.close();
    } catch (error) { console.error(error); box.innerHTML = `<h2>${say("Not saved")}</h2><p>${esc(say(error.message))}</p><button data-close><span>${say("Close")}</span></button>`; } };
  box.oncancel = () => { gone = true; job?.stop(); }; box.showModal();
}

// ---------------------------------------------------------------- kept, about
function kept() {
  const list = store.get("kept", []).filter(k => BY_ID.has(k.id));
  view.innerHTML = `<div class="page">${list.length ? `<h2>${say("Pictures kept")}<small>${list.length}</small></h2><div class="wall">${list.map((k, i) => `<div class="card"><a class="card" href="${esc(k.at)}"><img src="${esc(k.small)}" alt=""><span>${esc(BY_ID.get(k.id).name)}</span></a><button class="drop" data-drop="${i}" aria-label="${say("Remove {figure}", { figure: esc(BY_ID.get(k.id).name) })}">${icon("M6 6l12 12M18 6L6 18")}</button></div>`).join("")}</div>` : `<p class="note">${say("Nothing kept yet. On a figure, touch the heart: its settings are kept here.")}</p>`}</div>`;
  view.onclick = e => { const b = e.target.closest("[data-drop]"); if (!b) return; const gone = list[b.dataset.drop], y = view.scrollTop; store.set("kept", store.get("kept", []).filter(k => k.at !== gone.at)); kept(); view.scrollTop = y; };
}
function about() {
  const now = store.get("theme", "device"), link = (at, text) => `<a href="${at}" target="_blank" rel="noopener">${text}</a>`;
  view.innerHTML = `<div class="page narrow"><h2>${say("Appearance")}</h2><div class="swap" role="group" aria-label="${say("Theme")}">${[["device", say("Device")], ["light", say("Light")], ["dark", say("Dark")]].map(([k, n]) => `<button data-theme-is="${k}" aria-pressed="${k === now}">${n}</button>`).join("")}</div>
    <h2>${say("The pictures")}</h2><p>${say("Every picture is computed on this device from its equation. None comes from a generative model, none from the network. They are yours: print them, publish them, sell them.")}</p>
    <h2>${say("Built with")}</h2><ul class="rows">${THANKS.map(t => `<li><b>${esc(t.name)}</b><small>${esc(say(t.what))}</small><small>${esc(t.licence)}</small>${link(t.at, t.at.replace("https://", ""))}</li>`).join("")}</ul>
    <h2>Art in Pocket</h2><p>${say("Version {number}. Apache 2.0 licence.", { number: VERSION })}</p><p>${link(PROJECT, PROJECT.replace("https://", ""))}</p></div>`;
  view.onclick = e => { const b = e.target.closest("[data-theme-is]"); if (!b) return; store.set("theme", b.dataset.themeIs); applyTheme(); tellTheme(); about(); };
}
const THANKS = [
  { name: "three.js", what: "Draws the solids. The only library in the application.", licence: "MIT, copyright 2010-2026 three.js authors", at: "https://github.com/mrdoob/three.js" },
  { name: "Math Art Gallery", what: "Ideas of figures. No code taken.", licence: "MIT", at: "https://github.com/jq6l43d1/math-art-gallery" },
  { name: "Generative Art Gallery", what: "Idea of the screen: sliders, chance, an address that keeps the settings. No code taken.", licence: "MIT", at: "https://github.com/aljazfrancic/generative-art-gallery" },
  { name: "Generative Art with Math, p5.js", what: "Ideas of tilings and symmetries. No code taken.", licence: "MIT", at: "https://github.com/tetunori/GenerativeArtWithMath-p5.js" },
  { name: "PyVista", what: "Consulted for its mathematical surfaces. No code taken.", licence: "MIT", at: "https://github.com/pyvista/pyvista" },
  { name: "vedo", what: "Consulted for its mathematical objects. No code taken.", licence: "MIT", at: "https://github.com/marcomusy/vedo" },
  { name: "MathJax", what: "Sets the equations, once, when the application is built.", licence: "Apache 2.0", at: "https://github.com/mathjax/MathJax" },
  { name: "CMU Bright", what: "The typeface.", licence: "SIL Open Font Licence 1.1", at: "https://ctan.org/pkg/cm-unicode" },
];

// ---------------------------------------------------------------- the way
tellTheme = () => { document.title = `Art in Pocket|${document.documentElement.dataset.theme}`; }; // the Android shell paints its bars after it
function route() {
  leave(); leave = () => {}; view.onclick = null; view.scrollTop = 0; $("saving").open && $("saving").close(); const [path, query = ""] = location.hash.slice(2).split("?"), [screen, id] = path.split("/"); let name = "Art in Pocket", tab = "gallery";
  if (screen === "surprise") { const f = FIGURES[Math.floor(Math.random() * FIGURES.length)]; location.replace(address(f, chance(f))); return; }
  const f = screen === "f" && BY_ID.get(id); for (const i of ["back", "keep", "wide"]) $(i).hidden = !f; document.body.dataset.at = f ? "figure" : screen || "gallery";
  if (f) { name = f.name; tab = ""; leave = workshop(f, fromAddress(f, query)); } else if (screen === "kept") { name = say("Kept"); tab = "kept"; kept(); } else if (screen === "about") { name = say("About"); tab = "about"; about(); } else { if (screen === "family") wanted.family = FAMILIES.find(n => n === decodeURIComponent(id ?? "")) ?? ""; else if (SIDE.on) wanted.family = ""; if (SIDE.on) name = say(wanted.family || "All the figures"); gallery(); if (route.at && screen !== "family") view.scrollTop = route.at; }
  $("title").textContent = name; document.querySelectorAll("[data-tab]").forEach(a => a.dataset.tab === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")); SIDE.place(f ? `#/f/${f.id}` : tab === "gallery" ? wanted.family ? SIDE.family(wanted.family) : "#/" : "");
}
view.addEventListener("click", e => { if (e.target.closest(".card") && /^(#\/?)?$/.test(location.hash)) route.at = view.scrollTop; }, true);
$("back").onclick = () => { if (history.length > 1) history.back(); else location.hash = "#/"; }; $("wide").onclick = () => alone(true);
addEventListener("keydown", e => { if (e.key === "Escape") alone(false); }); addEventListener("hashchange", route); document.addEventListener("visibilitychange", () => { if (document.hidden) view.querySelector("[data-act=play][aria-pressed=true]")?.click(); });
SIDE.start(); tellTheme(); route();
// the edition for Linux writes a picture itself, and says where
addEventListener("pocket-saved", e => { e.preventDefault(); tell(e.detail.error ? say("Not saved: {reason}", { reason: e.detail.error }) : say("Saved in {folder}.", { folder: e.detail.folder })); });

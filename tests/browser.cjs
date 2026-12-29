// A headless Chromium driven through its debugging pipe: no library, no network. One at a time on the computer; BROWSERS=2 for two, when it has nothing else to do.
// SPDX-License-Identifier: Apache-2.0
"use strict";
const fs = require("node:fs"), os = require("node:os"), path = require("node:path"), { spawn } = require("node:child_process");
const sleep = ms => new Promise(ok => setTimeout(ok, ms));
async function seat(count = Number(process.env.BROWSERS ?? 1)) { // a place among `count`, kept as a folder that holds the number of its process
  for (;;) { for (let i = 0; i < count; i++) { const at = path.join(os.tmpdir(), `art-in-pocket-browser-${i}`); try { fs.mkdirSync(at); fs.writeFileSync(path.join(at, "pid"), String(process.pid)); return at; } catch { let alive = true; try { process.kill(Number(fs.readFileSync(path.join(at, "pid"), "utf8")), 0); } catch (e) { alive = e.code === "ENOENT" ? Date.now() - (fs.statSync(at, { throwIfNoEntry: false })?.mtimeMs ?? Date.now()) < 5000 : e.code === "EPERM"; } if (!alive) fs.rmSync(at, { recursive: true, force: true }); } } await sleep(400); }
}
async function open({ width = 384, height = 832, scale = 2, mobile = true, page = path.resolve(__dirname, "../src/index.html") } = {}) {
  const bin = process.env.BROWSER ?? ["/usr/bin/chromium", "/snap/bin/chromium", "/usr/bin/google-chrome", "/usr/bin/brave-browser", "/snap/bin/brave"].find(p => fs.existsSync(p)); if (!bin) throw Error("No Chromium browser found: BROWSER=<path>");
  const place = await seat(), profile = fs.mkdtempSync(path.join(os.tmpdir(), "art-in-pocket-")), problems = [], pending = new Map(); let seq = 0, buffer = "", session;
  const child = spawn(bin, ["--headless", "--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-dev-shm-usage", "--disable-extensions", "--disable-background-networking", "--disable-component-update", "--disable-sync", "--no-first-run", "--allow-file-access-from-files", "--disable-background-timer-throttling",
    "--remote-debugging-pipe", "--host-resolver-rules=MAP * ~NOTFOUND", "--proxy-server=http://127.0.0.1:9", "--user-data-dir=" + profile, "about:blank"], { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });
  child.stdio[4].setEncoding("utf8").on("data", chunk => { buffer += chunk; let end; while ((end = buffer.indexOf("\0")) !== -1) { const m = JSON.parse(buffer.slice(0, end)); buffer = buffer.slice(end + 1);
    if (m.method === "Runtime.exceptionThrown") problems.push("exception: " + (m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text));
    if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) problems.push("console: " + m.params.args.map(a => a.value ?? a.description).join(" "));
    if (m.method === "Log.entryAdded" && m.params.entry.level === "error") problems.push("log: " + m.params.entry.text);
    const w = pending.get(m.id); if (w) { pending.delete(m.id); m.error ? w[1](Error(JSON.stringify(m.error))) : w[0](m.result); } } });
  const call = (method, params = {}) => new Promise((ok, no) => { const id = ++seq; pending.set(id, [ok, no]); child.stdio[3].write(JSON.stringify({ id, method, params, sessionId: session }) + "\0"); });
  const run = async e => { const r = await call("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text); return r.result.value; };
  const close = () => { try { child.kill("SIGKILL"); } catch { /* gone */ } fs.rmSync(place, { recursive: true, force: true }); for (let i = 0; i < 5; i++) try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); break; } catch { /* still writing */ } };
  process.on("exit", close); for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => process.exit(1));
  const { targetId } = await call("Target.createTarget", { url: "about:blank" }); session = (await call("Target.attachToTarget", { targetId, flatten: true })).sessionId;
  await call("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile }); for (const d of ["Page", "Runtime", "Log"]) await call(d + ".enable");
  await call("Page.navigate", { url: page.startsWith("data:") || page.startsWith("file:") ? page : "file://" + page }); for (let i = 0; i < 100; i++) { await sleep(60); if (await run("document.readyState === 'complete'").catch(() => false)) break; }
  return { call, run, close, problems, sleep, shot: async file => fs.writeFileSync(file, Buffer.from((await call("Page.captureScreenshot", { format: "png" })).data, "base64")) };
}
module.exports = { open, sleep };

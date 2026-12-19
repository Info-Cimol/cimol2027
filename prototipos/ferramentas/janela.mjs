// fotografa so a area visivel, depois de executar um js. uso: node janela.mjs <url> <LxA> <saida.png> <js>
import { spawn } from "node:child_process"; import { mkdtempSync, rmSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path";
const jobs = JSON.parse(process.argv[2]); const profile = mkdtempSync(join(tmpdir(), "jan-")); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn(process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsUrl = await new Promise((res) => { let b = ""; chrome.stderr.on("data", (d) => { b += d; const m = b.match(/listening on (ws:\S+)/); if (m) res(m[1]); }); });
const ws = new WebSocket(wsUrl); await new Promise((r) => (ws.onopen = r)); let id = 0; const pend = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m.result ?? m); pend.delete(m.id); } };
const send = (method, params = {}, sessionId) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
for (const j of jobs) {
  const { targetId } = await send("Target.createTarget", { url: "about:blank" }); const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const S = (m, p) => send(m, p, sessionId); const [w, h] = j.size.split("x").map(Number);
  await S("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await S("Page.enable");
  if (j.reduced) await S("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await S("Page.navigate", { url: j.url }); await sleep(1800);
  for (const step of j.steps ?? []) {
    if (step.key) { const k = { Tab: 9, Enter: 13, Space: 32, ArrowRight: 39, Escape: 27 }[step.key]; for (let n = 0; n < (step.n ?? 1); n++) { const t = step.key === "Enter" ? "\r" : step.key === "Space" ? " " : undefined; await S("Input.dispatchKeyEvent", { type: "keyDown", key: step.key === "Space" ? " " : step.key, code: step.key, windowsVirtualKeyCode: k, text: t }); await S("Input.dispatchKeyEvent", { type: "keyUp", key: step.key === "Space" ? " " : step.key, code: step.key, windowsVirtualKeyCode: k }); await sleep(60); } }
    if (step.click) { const r = await S("Runtime.evaluate", { expression: `(()=>{const e=document.querySelector(${JSON.stringify(step.click)});e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2])})()`, returnByValue: true }); const [x, y] = JSON.parse(r.result.value); await sleep(150); for (const t of ["mousePressed", "mouseReleased"]) await S("Input.dispatchMouseEvent", { type: t, x, y, button: "left", clickCount: 1 }); await sleep(400); }
    if (step.js) { const r = await S("Runtime.evaluate", { expression: step.js, awaitPromise: true, returnByValue: true }); console.log(`  [${j.out.split("/").pop()}]`, JSON.stringify(r.result?.value ?? r.exceptionDetails?.exception?.description)); }
    await sleep(step.wait ?? 250);
  }
  const { data } = await S("Page.captureScreenshot", { format: "png" }); writeFileSync(j.out, Buffer.from(data, "base64")); await send("Target.closeTarget", { targetId });
}
await send("Browser.close"); await sleep(500); try { rmSync(profile, { recursive: true, force: true }); } catch {} process.exit(0);

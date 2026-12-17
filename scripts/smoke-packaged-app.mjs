// Starts an installed/packaged Windows POS, checks it through its own preload
// API over DevTools, then closes it. Used by CI to test an upgrade in place.
//   node scripts/smoke-packaged-app.mjs <exe> <electronMajor> <seed|expect> [extra app args]
// "seed" saves marker settings; "expect" requires them to still be there.
// Uses the app's real data folder: run it only on a throwaway machine.
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const [exe, electronMajor, mode, ...extraArgs] = process.argv.slice(2);
const port = 9333;
const marker = { erpnextUrl: "https://upgrade-check.invalid", apiKey: "smoke-key", apiSecret: "smoke-secret", terminalId: "SMOKE-T1", posProfile: "Smoke", branch: "Smoke", warehouse: "Smoke", receiptPrinter: "" };
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const start = () => spawn(exe, [`--remote-debugging-port=${port}`, ...extraArgs], { stdio: ["ignore", "pipe", "pipe"] });
const exited = (child) => new Promise((resolve) => child.once("exit", (code) => resolve(code ?? 0)));

const app = start();
const appExit = exited(app);
let log = "";
app.stdout.on("data", (d) => (log += d));
app.stderr.on("data", (d) => (log += d));
try {
  let page;
  for (const end = Date.now() + 60_000; !page && Date.now() < end; await sleep(300)) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      page = targets.find((t) => t.type === "page" && /\/index\.html/.test(t.url));
    } catch { /* not listening yet */ }
  }
  assert.ok(page, `main window did not open\n${log.slice(-3000)}`);
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  const pending = new Map();
  const errors = [];
  let id = 0;
  ws.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) { pending.get(message.id)(message.result); pending.delete(message.id); }
    else if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text);
  };
  const send = (method, params = {}) => new Promise((resolve) => { pending.set(++id, resolve); ws.send(JSON.stringify({ id, method, params })); });
  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    assert.ok(!exceptionDetails, exceptionDetails?.exception?.description);
    return result.value;
  };
  await send("Runtime.enable");
  for (const end = Date.now() + 20_000; Date.now() < end && !(await evaluate("document.readyState === 'complete' && Boolean(window.posAPI)")); ) await sleep(200);

  const userAgent = await evaluate("navigator.userAgent");
  const database = await evaluate("posAPI.getDatabaseStatus()");
  if (mode === "seed") await evaluate(`posAPI.saveSettings(${JSON.stringify(marker)}).then(() => true)`);
  const settings = await evaluate("posAPI.loadSettings()");
  const printers = await evaluate("posAPI.listPrinters()");
  console.log(JSON.stringify({ electron: userAgent.match(/Electron\/[\d.]+/)?.[0], version: await evaluate("posAPI.getAppVersion()"), database, terminalId: settings.terminalId, hasApiSecret: settings.hasApiSecret, printers: printers.map((p) => p.name) }, null, 2));
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`smoke-${mode}.png`, Buffer.from(data, "base64"));

  assert.match(userAgent, new RegExp(`Electron/${electronMajor}\\.`));
  assert.equal(database.isReady, true);
  assert.equal(settings.erpnextUrl, marker.erpnextUrl);
  assert.equal(settings.terminalId, marker.terminalId);
  assert.equal(settings.hasApiSecret, true);
  if (mode === "expect") {
    const second = start();
    const code = await Promise.race([exited(second), sleep(20_000).then(() => "still running")]);
    if (code === "still running") second.kill();
    assert.equal(code, 0, "a second copy must exit by itself");
  }
  assert.deepEqual(errors, []);
  void send("Runtime.evaluate", { expression: "posAPI.closeWindow()" });
  assert.notEqual(await Promise.race([appExit, sleep(20_000).then(() => "still running")]), "still running", "app did not close");
  console.log(`${mode}: OK`);
} finally {
  app.kill();
}
process.exit(0);

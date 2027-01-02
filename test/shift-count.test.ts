import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createContext, runInContext } from "node:vm";
import ts from "typescript";
import { createPosSessionCore } from "../src/core/pos-session";
import type { PosCoreDeps } from "../src/core/types";

const text = readFileSync("src/renderer/renderer.ts", "utf8");
const source = ts.createSourceFile("renderer.ts", text, ts.ScriptTarget.Latest, true);
function load(names: string[], globals: object) {
  const found = source.statements.filter((n) => ts.isFunctionDeclaration(n) && n.name && names.includes(n.name.text));
  assert.equal(found.length, names.length);
  const context = createContext(globals);
  runInContext(ts.transpileModule(found.map((n) => n.getText(source)).join("\n"), { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText, context);
  return (js: string) => runInContext(js, context);
}

function core(reply: (url: string, init?: RequestInit) => Response | Promise<Response>) {
  const history: any[] = []; const calls = { held: 0, bodies: [] as any[] };
  const deps = {
    fetch: async (url: string, init?: RequestInit) => { if (init?.body) calls.bodies.push(JSON.parse(String(init.body))); return reply(String(url), init); },
    db: {
      loadSettings: () => ({ erpnextUrl: "https://erp.example", apiKey: "k", apiSecret: "s", posProfile: "Till 1" }),
      saveShiftHistory: (row: unknown) => history.push(row), deleteAllHeldSales: () => { calls.held++; },
    },
  } as unknown as PosCoreDeps;
  return { api: createPosSessionCore(deps), history, calls };
}
const json = (message: unknown, status = 200) => new Response(JSON.stringify({ message }), { status });
const input = { opening_entry: "OE-1", cashier_user: "c@example.com", opened_at: "2027-01-02 09:00:00", count: { card: 700 } };

test("an ERP without the count form keeps the supervisor close", async () => {
  const form = await core(() => json({}, 417)).api.getShiftCountForm();
  assert.equal(form.enabled, false); assert.equal(form.error, null);
});

test("an unreachable ERP never falls back to the close that shows figures", async () => {
  for (const reply of [() => { throw new TypeError("fetch failed"); }, () => json({}, 502)]) {
    const form = await core(reply).api.getShiftCountForm();
    assert.ok(form.error);
  }
});

test("a submitted count is stored without any system figure", async () => {
  const h = core(() => json({ count: "SHIFT-1", submitted_at: "2027-01-02 21:00:00" }));
  const result = await h.api.submitShiftCount(input);
  assert.equal(result.success, true);
  assert.deepEqual(h.calls.bodies[0], { opening_entry: "OE-1", cashier_user: "c@example.com", count: { card: 700 } });
  assert.equal(h.calls.held, 1);
  assert.equal(h.history[0].status, "Counted");
  assert.deepEqual([h.history[0].expectedCash, h.history[0].difference, h.history[0].netSales], [0, 0, 0]);
  assert.deepEqual(h.history[0].summary, { count: { card: 700 } });
});

test("a repeat does not record the second count as the one that was kept", async () => {
  const h = core(() => json({ count: "SHIFT-1", submitted_at: "x", already_submitted: true }));
  assert.equal((await h.api.submitShiftCount(input)).alreadySubmitted, true);
  assert.deepEqual(h.history[0].summary, {});
});

test("a failed submit keeps the shift, held sales and history untouched", async () => {
  const h = core(() => { throw new TypeError("fetch failed"); });
  assert.equal((await h.api.submitShiftCount(input)).success, false);
  assert.equal(h.calls.held, 0); assert.equal(h.history.length, 0);
});

test("offline bills round half to even like ERP, and only when enabled", () => {
  for (const [value, expected] of [[2312.4, 2312], [2312.6, 2313], [2312.5, 2312], [2313.5, 2314], [166, 166]])
    assert.equal(load(["roundedBill"], { roundsBill: true })(`roundedBill(${value})`), expected);
  assert.equal(load(["roundedBill"], { roundsBill: false })("roundedBill(2312.4)"), 2312.4);
});

test("count boxes accept plain amounts only", () => {
  const run = load(["countNumber"], {});
  const read = (value: string, whole = false) => run(`(()=>{const a={};const i={value:${JSON.stringify(value)},setAttribute:(k,v)=>{a[k]=v}};const n=countNumber(i,${whole});return n+"|"+a["aria-invalid"]})()`);
  assert.equal(read("1,250.50"), "1250.5|false"); assert.equal(read(""), "0|false");
  for (const bad of ["-5", "1e3", "12.345", "abc"]) assert.equal(read(bad), "0|true");
  assert.equal(read("2.5", true), "0|true");
});

test("the count screen asks ERP for no expected amount", () => {
  const start = text.indexOf("// --- Shift Count"), end = text.indexOf("// --- Shift History ----");
  assert.ok(start > 0 && end > start);
  assert.doesNotMatch(text.slice(start, end), /getShiftSummary|expected_?amount|netSales|net_sales/i);
});

test("every app screen is really hidden when its hidden attribute is set", () => {
  const css = readFileSync("src/renderer/styles.css", "utf8"), html = readFileSync("src/renderer/index.html", "utf8");
  // Screen classes set display:flex/grid, which beats the browser's own [hidden] rule.
  assert.match(css, /\.app-screen\[hidden\][^{}]*\{\s*display:\s*none\s*!important/);
  const screens = [...text.match(/const screenIds[^;]+;/)![0].matchAll(/"#([a-z-]+)"/g)].map((match) => match[1]);
  assert.ok(screens.includes("shift-count-screen"));
  for (const id of screens) assert.match(html, new RegExp(`id="${id}" class="app-screen[ "]`), id);
});

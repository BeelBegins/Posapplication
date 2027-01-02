import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createContext, runInContext } from "node:vm";
import ts from "typescript";
import { createPosSessionCore } from "../src/core/pos-session";
import type { PosCoreDeps } from "../src/core/types";

// A dropped connection once told cashiers "POS session is no longer active / fetch failed"
// and blocked the till instead of switching it to offline selling.
const source = ts.createSourceFile("renderer.ts", readFileSync("src/renderer/renderer.ts", "utf8"), ts.ScriptTarget.Latest, true);
const names = new Set(["isOnline", "markServerOffline", "failSession", "validateSession", "runSessionValidation", "revalidateLive",
  "showSessionInvalid", "clearSessionInvalid", "sessionCheckProblem", "showSessionProblem", "goToPos", "showCloseShift", "openPayment"]);
const functions = source.statements.filter(n => ts.isFunctionDeclaration(n) && n.name && names.has(n.name.text));
assert.equal(functions.length, names.size);
const code = ts.transpileModule(functions.map(n => n.getText(source)).join("\n"), { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;

const shift = { opening_entry: "POS-OPE-1", status: "Open", docstatus: 1, pos_profile: "Till 1", user: "cashier@example.com" };
const reply = (over: object) => ({ success: true, session: null, error: null, diagnosticReason: "", apiUser: "", requestedPosProfile: "Till 1", entries: [], ...over });
const good = reply({ session: shift });
const dropped = reply({ success: false, unreachable: true, error: "fetch failed", diagnosticReason: "fetch failed" });

function harness(replies: object[], connected: boolean) {
  const nodes = new Map<string, any>();
  const node = (selector: string) => {
    if (!nodes.has(selector)) nodes.set(selector, { hidden: selector !== "#pos-screen", textContent: "", value: "" });
    return nodes.get(selector);
  };
  node("#pos-server-status").textContent = "Online";
  const calls = { session: 0, screens: [] as string[], messages: [] as string[] };
  const noop = () => {};
  const context: any = createContext({
    sessionState: { openingEntry: "POS-OPE-1", valid: true, reason: "", failedClosing: "" }, sessionHasEntry: true, sessionCheckUnanswered: false,
    sessionCheckInFlight: null, pendingSwitchEntry: "", prevServerConnected: true, authenticatedUser: "", shiftClosed: false, closeShiftSupervisorToken: null,
    validatedCartVersion: 1, currentCartVersion: 1, activePreviewPromise: null,
    cashierSession: { user: "cashier@example.com", canCloseShift: true, canOfflineSale: false }, cartLines: [{}],
    document: { querySelector: node },
    window: { posAPI: {
      getActivePosSession: async () => replies[Math.min(calls.session++, replies.length - 1)],
      testServer: async () => ({ connected }),
      getShiftCountForm: async () => ({ enabled: false, notes: [], expenses: [], error: null }),
    } },
    setCartText: (selector: string, value: string) => { node(selector).textContent = value; },
    cartMessage: (message: string) => { calls.messages.push(message); },
    showScreen: (screen: string) => { calls.screens.push(screen); },
    showStartShift: () => { calls.screens.push("start-shift"); },
    txnInProgress: () => { throw new Error("close shift continued without a confirmed shift"); },
    matchingSessionEntry: () => null, activeEntriesReason: (_e: unknown, _p: unknown, _u: unknown, fallback: string) => fallback,
    sessionStr: (r: any, ...keys: string[]) => String(keys.map(k => r[k]).find(Boolean) ?? ""),
    previewNumber: (r: any, key: string) => r[key] ?? null, sameUser: (a: string, b: string) => a === b,
    offlineLocalBlocker: async () => "OFFLINE PATH", isPreviousDateSession: () => false,
    cashierRequest: noop, showSessionDiagnostics: noop, applySessionToHeader: noop, renderSessionInfo: noop, updateCompleteSaleState: noop,
    setOnlineIndicator: noop, showServerStatus: noop, updateOfflineUi: async () => {},
  });
  runInContext(code, context);
  return { context, calls, node, run: (js: string) => runInContext(js, context), popup: () => !node("#session-invalid-overlay").hidden };
}

for (const trigger of ["interval", "focus", "reconnect", "refresh"]) test(`${trigger} check goes offline without the popup when the server is unreachable`, async () => {
  const h = harness([dropped], false);
  await h.run(`revalidateLive("${trigger}")`);
  assert.equal(h.popup(), false);
  assert.equal(h.node("#pos-server-status").textContent, "Offline");
  assert.equal(h.context.prevServerConnected, false); // so the health poll syncs queued sales on reconnect
  assert.deepEqual([h.context.sessionState.valid, h.context.sessionState.openingEntry], [true, "POS-OPE-1"]);
});

test("a short blip is retried and stays online", async () => {
  const h = harness([dropped, good], true);
  assert.equal(await h.run(`validateSession("interval")`), true);
  assert.equal(h.calls.session, 2);
  assert.equal(h.node("#pos-server-status").textContent, "Online");
});

test("repeated failures with a reachable server keep the shift and show no popup", async () => {
  const h = harness([dropped], true);
  await h.run(`revalidateLive("interval")`);
  assert.deepEqual([h.popup(), h.context.sessionState.valid, h.calls.session], [false, true, 2]);
});

test("a real answer that the shift is gone still shows the popup", async () => {
  for (const answer of [reply({ diagnosticReason: "Shift closed" }), reply({ success: false, unreachable: false, diagnosticReason: "Shift closed" }), reply({ session: { ...shift, status: "Closed" } })]) {
    const h = harness([answer], true);
    await h.run(`revalidateLive("interval")`);
    assert.equal(h.popup(), true);
    assert.equal(h.context.sessionState.valid, false);
    assert.equal(h.node("#pos-server-status").textContent, "Online");
  }
});

test("a drop during F6 continues on the offline payment path", async () => {
  const h = harness([dropped], false);
  h.context.cashierSession.canOfflineSale = true;
  await h.run("openPayment()");
  assert.equal(h.popup(), false);
  assert.ok(h.calls.messages.some(m => m.includes("OFFLINE PATH")), h.calls.messages.join("|"));
});

test("a drop never lets Close Shift continue", async () => {
  const h = harness([dropped], false);
  await h.run("showCloseShift()");
  assert.equal(h.popup(), false);
  assert.deepEqual(h.calls.screens, ["pos"]);
  assert.match(h.calls.messages[0], /offline/i);
});

test("returning to POS during a drop does not ask for a new shift", async () => {
  const h = harness([dropped], false);
  await h.run("goToPos()");
  assert.deepEqual([h.calls.screens, h.popup()], [["pos"], false]);
});

test("the session request separates no answer from a server answer", async () => {
  const check = (fetch: () => Promise<Response>) => createPosSessionCore({
    db: { loadSettings: () => ({ erpnextUrl: "https://erp.example.com", apiKey: "k", apiSecret: "s", posProfile: "Till 1" }) }, fetch,
  } as unknown as PosCoreDeps).getActivePosSession({ cashier_user: "cashier@example.com" });
  assert.equal((await check(async () => { throw new Error("fetch failed"); })).unreachable, true);
  assert.equal((await check(async () => new Response("", { status: 502 }))).unreachable, true);
  assert.equal((await check(async () => new Response("{}", { status: 403 }))).unreachable, false);
  assert.equal((await check(async () => new Response(JSON.stringify({ message: {} }), { status: 200 }))).unreachable ?? false, false);
});

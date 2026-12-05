import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createContext, runInContext } from "node:vm";
import ts from "typescript";

const source = ts.createSourceFile("renderer.ts", readFileSync("src/renderer/renderer.ts", "utf8"), ts.ScriptTarget.Latest, true);
const names = new Set(["paymentDisplayMoney", "refreshPaymentSummary"]);
const functions = source.statements.filter(n => ts.isFunctionDeclaration(n) && n.name && names.has(n.name.text));
assert.equal(functions.length, names.size);
const code = ts.transpileModule(functions.map(n => n.getText(source)).join("\n"), { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;

function harness(rows: { method: string; amount: number }[] = []) {
  const text: Record<string, string> = {};
  const nodes = new Map<string, { hidden: boolean; value: string; dataset: Record<string, string> }>();
  const context = createContext({
    paymentRows: rows, changeDue: 520, appliedBenefits: { loyaltyPoints: 120 },
    payableAmount: () => 6480, paidAmount: () => rows.reduce((sum, r) => sum + r.amount, 0),
    money2: (n: number) => Math.round(n * 100) / 100,
    fbrTotalsView: () => ({ grandTotal: 6600, loyaltyAmount: 120, giftVoucherAmount: 0 }),
    setCartText: (selector: string, value: string) => { text[selector] = value; },
    refreshCashTenderHint: () => {},
    document: { querySelector: (selector: string) => {
      if (!nodes.has(selector)) nodes.set(selector, { hidden: false, value: "", dataset: {} });
      return nodes.get(selector);
    } },
  });
  runInContext(code, context);
  return { context, nodes, text, refresh: () => runInContext("refreshPaymentSummary()", context) };
}

test("split cash tender stays distinct from applied money without altering saved rows", () => {
  const rows = [{ method: "Credit Card", amount: 2000 }, { method: "Cash", amount: 5000 }];
  const h = harness(rows); h.refresh();
  assert.equal(h.text["#payment-tendered"], "7,000.00");
  assert.equal(h.text["#payment-allocated"], "6,480.00");
  assert.equal(h.text["#payment-remaining"], "0.00");
  assert.equal(h.text["#payment-change"], "520.00");
  assert.deepEqual(rows.map(r => r.amount), [2000, 5000]);
});

test("unsaved typed input is never displayed as saved tender", () => {
  const h = harness(); h.refresh();
  assert.equal(h.text["#payment-tendered"], "0.00");
  assert.equal(h.text["#payment-allocated"], "0.00");
  assert.equal(h.text["#payment-remaining"], "6,480.00");
  assert.equal(h.nodes.get("#payment-dialog")?.dataset.settled, "false");
});

test("partial payments cannot display a settled confirmation", () => {
  const h = harness([{ method: "Credit Card", amount: 2000 }]); h.refresh();
  assert.equal(h.text["#payment-remaining"], "4,480.00");
  assert.equal(h.nodes.get("#payment-dialog")?.dataset.settled, "false");
});

test("a new unsaved amount hides ready status without changing saved tender", () => {
  const h = harness([{ method: "Credit Card", amount: 2000 }, { method: "Cash", amount: 5000 }]);
  runInContext("document.querySelector('#payment-amount').value='12'", h.context);
  h.refresh();
  assert.equal(h.text["#payment-tendered"], "7,000.00");
  assert.equal(h.text["#payment-ready-label"], "Add the entered amount first");
  assert.equal(h.nodes.get("#payment-dialog")?.dataset.settled, "false");
});

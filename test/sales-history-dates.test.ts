import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = ts.createSourceFile("renderer.ts", readFileSync("src/renderer/renderer.ts", "utf8"), ts.ScriptTarget.Latest, true);
const declaration = source.statements.find(n => ts.isFunctionDeclaration(n) && n.name?.text === "historyDateRange");
assert.ok(declaration);
const code = ts.transpileModule(declaration.getText(source), { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;

function range(zone: string, from: string, to: string): { dateFrom: string; dateTo: string } {
  const before = process.env.TZ;
  process.env.TZ = zone;
  try { return { ...runInNewContext(`${code}; historyDateRange(${JSON.stringify(from)}, ${JSON.stringify(to)})`, { Date }) }; }
  finally { if (before === undefined) delete process.env.TZ; else process.env.TZ = before; }
}
const includes = (r: { dateFrom: string; dateTo: string }, at: string) => at >= r.dateFrom && at <= r.dateTo;

test("a sale at 12:40 AM in Karachi is listed under its local day", () => {
  const day = range("Asia/Karachi", "2026-12-18", "2026-12-18");
  assert.deepEqual(day, { dateFrom: "2026-12-17T19:00:00.000Z", dateTo: "2026-12-18T18:59:59.999Z" });
  assert.equal(includes(day, "2026-12-17T19:40:00.000Z"), true);
  assert.equal(includes(day, "2026-12-18T19:40:00.000Z"), false);
});

test("an evening sale west of UTC is listed under its local day", () => {
  const day = range("America/Los_Angeles", "2026-12-17", "2026-12-17");
  assert.equal(includes(day, "2026-12-18T02:00:00.000Z"), true);
  assert.equal(includes(day, "2026-12-17T02:00:00.000Z"), false);
});

test("empty date boxes leave the list unfiltered", () => {
  assert.deepEqual(range("Asia/Karachi", "", ""), { dateFrom: "", dateTo: "" });
});

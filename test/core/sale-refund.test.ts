import test from "node:test";
import assert from "node:assert/strict";
import { createSaleRefundCore } from "../../src/core/sale-refund";
import { createHttpCore } from "../../src/core/http";
import { createPosSessionCore } from "../../src/core/pos-session";
import type { PosCoreDeps } from "../../src/core/types";

interface FakeDb {
  meta: Map<string, string>;
  saleHistory: Map<string, { status: string; payload: Record<string, unknown>; response: Record<string, unknown> | null }>;
  refundLog: { returnInvoice: string; openingEntry: string; amount: number; mode: string }[];
}

function fakeDeps(fake: FakeDb, fetchImpl: typeof fetch): PosCoreDeps {
  return {
    fetch: fetchImpl,
    db: {
      loadSettings: () => ({ erpnextUrl: "https://example.com", apiKey: "key", apiSecret: "secret", terminalId: "T1", posProfile: "Main", branch: "Branch A", warehouse: "WH-A" }),
      getCachedPosSession: () => null,
      getOrCreateHardwareId: () => "hardware-test-1",
      getOpenTerminalInvoice: (terminalId: string, createId: () => string) => createId(),
      getMeta: (key: string) => fake.meta.get(key) ?? null,
      setMeta: (key: string, value: string) => { fake.meta.set(key, value); },
      saveSaleHistory: (id: string, status: string, payload: Record<string, unknown>, response: Record<string, unknown> | null = null) => {
        fake.saleHistory.set(id, { status, payload, response });
      },
      getQueueCounts: () => ({ queued: 0, failed: 0 }),
      getQueuedSales: () => [],
      setSaleHistoryStatus: () => {},
      logRefund: (returnInvoice: string, openingEntry: string, amount: number, mode = "") => {
        fake.refundLog.push({ returnInvoice, openingEntry, amount, mode });
      },
      getCachedReceiptHtml: () => null,
      cacheReceiptHtml: () => {}
    } as unknown as PosCoreDeps["db"]
  };
}

function freshFake(): FakeDb {
  return { meta: new Map(), saleHistory: new Map(), refundLog: [] };
}

function buildCore(fake: FakeDb, fetchImpl: typeof fetch) {
  const deps = fakeDeps(fake, fetchImpl);
  const http = createHttpCore(deps);
  const posSession = createPosSessionCore(deps);
  return createSaleRefundCore(deps, http, posSession);
}

const neverCalledFetch = (() => { throw new Error("fetch should not be called in this test"); }) as unknown as typeof fetch;

test("buildSalePayload fills defaults and mints a terminal invoice id when none is provided", () => {
  const core = buildCore(freshFake(), neverCalledFetch);
  const payload = core.buildSalePayload({ customer: "CUST-1", items: [{ item_code: "ITEM-A", qty: 1 }] });
  assert.equal(payload.customer, "CUST-1");
  assert.equal(payload.pos_profile, "Main");
  assert.equal(typeof payload.terminal_invoice_id === "string" && (payload.terminal_invoice_id as string).length > 0, true);
  assert.deepEqual(payload.items, [{ item_code: "ITEM-A", qty: 1 }]);
});

test("submitOnlineSale records Submitted status and returns the server response on success", async () => {
  const fake = freshFake();
  const stubFetch = (async () => ({
    ok: true, status: 200, statusText: "OK",
    text: async () => JSON.stringify({ message: { pos_invoice: "POS-INV-1", success: true } })
  })) as unknown as typeof fetch;
  const core = buildCore(fake, stubFetch);
  const result = await core.submitOnlineSale({ customer: "CUST-1", items: [] });
  assert.equal(result.success, true);
  assert.equal(result.queued, undefined);
  assert.equal(result.response?.pos_invoice, "POS-INV-1");
  const stored = [...fake.saleHistory.values()].find((row) => row.status === "Submitted");
  assert.equal(stored !== undefined, true);
});

test("submitOnlineSale falls back to the offline queue when the network request throws", async () => {
  const fake = freshFake();
  const throwingFetch = (async () => { throw new Error("network unreachable"); }) as unknown as typeof fetch;
  const core = buildCore(fake, throwingFetch);
  const result = await core.submitOnlineSale({ customer: "CUST-1", items: [], estimated_total: 500 });
  assert.equal(result.success, true);
  assert.equal(result.queued, true);
  assert.equal(result.response?.provisional, true);
  const queued = [...fake.saleHistory.values()].find((row) => row.status === "Queued");
  assert.equal(queued !== undefined, true);
  assert.equal(queued?.payload.stock_sale_mode, "offline_replay");
});

test("submitOnlineSale marks the sale Failed and does not queue on a non-network HTTP error", async () => {
  const fake = freshFake();
  const stubFetch = (async () => ({
    ok: false, status: 417, statusText: "Expectation Failed",
    text: async () => JSON.stringify({ message: "Insufficient stock" })
  })) as unknown as typeof fetch;
  const core = buildCore(fake, stubFetch);
  const result = await core.submitOnlineSale({ customer: "CUST-1", items: [] });
  assert.equal(result.success, false);
  assert.match(result.error ?? "", /Insufficient stock/);
  const failed = [...fake.saleHistory.values()].find((row) => row.status === "Failed");
  assert.equal(failed !== undefined, true);
});

test("submitPosRefund logs the refund amount and payment mode locally on a successful response", async () => {
  const fake = freshFake();
  let submittedBody: Record<string, unknown> = {};
  const stubFetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
    submittedBody = JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>;
    return {
    ok: true, status: 200, statusText: "OK",
    text: async () => JSON.stringify({
      message: {
        success: true,
        invoice: { name: "RET-INV-1", grand_total: -150 },
        payments: [{ mode_of_payment: "Cash" }]
      }
    })
    };
  }) as unknown as typeof fetch;
  const core = buildCore(fake, stubFetch);
  const result = await core.submitPosRefund({ pos_opening_entry: "OE-1", payments: [{ mode_of_payment: "Cash" }] });
  assert.equal(result.error, null);
  assert.equal(fake.refundLog.length, 1);
  assert.equal(fake.refundLog[0].returnInvoice, "RET-INV-1");
  assert.equal(fake.refundLog[0].amount, 150);
  assert.equal(fake.refundLog[0].mode, "Cash");
  assert.equal(submittedBody.pos_profile, "Main");
});

test("getInvoiceForRefund sends an exact cross-terminal bill reference", async () => {
  const fake = freshFake();
  let requestedUrl = "";
  const stubFetch = (async (input: RequestInfo | URL) => {
    requestedUrl = String(input);
    return {
      ok: true, status: 200, statusText: "OK",
      json: async () => ({ message: { original_invoice: "ACC-PSINV-2026-00001", any_remaining: true, items: [] } })
    };
  }) as unknown as typeof fetch;
  const core = buildCore(fake, stubFetch);
  const result = await core.getInvoiceForRefund(" FBR-2026-00001 ");
  assert.equal(result.error, null);
  assert.match(requestedUrl, /invoice_reference=FBR-2026-00001/);
  assert.equal(result.data?.original_invoice, "ACC-PSINV-2026-00001");
});

test("syncSaleQueue lowers a card row left above the bill after a void and replays once", async () => {
  const fake = freshFake();
  const posted: Record<string, unknown>[] = [];
  const fetchImpl = (async (url: string, init?: RequestInit) => {
    if (!String(url).includes("submit_online_sale")) return new Response(JSON.stringify({ message: "terminal@example.com" }), { status: 200 });
    const body = JSON.parse(String(init?.body)) as Record<string, unknown>;
    posted.push(body);
    const card = (body.payments as { amount: number }[])[0].amount;
    if (card > 405) return new Response(JSON.stringify({ exception: `frappe.exceptions.ValidationError: Non-cash payment 'Credit Card' of ${card} exceeds remaining payable 405.0` }), { status: 417 });
    return new Response(JSON.stringify({ message: { pos_invoice: "ACC-PSINV-1", grand_total: 405 } }), { status: 200 });
  }) as unknown as typeof fetch;
  const deps = fakeDeps(fake, fetchImpl);
  const queued = [{ terminalInvoiceId: "TI-1", createdAt: "", response: null, payload: { terminal_invoice_id: "TI-1", opening_entry: "POS-OPE-1", payments: [{ mode_of_payment: "Credit Card", amount: 500 }] } }];
  (deps.db as unknown as { getQueuedSales: () => unknown[] }).getQueuedSales = () => queued;
  const core = createSaleRefundCore(deps, createHttpCore(deps), createPosSessionCore(deps));
  const result = await core.syncSaleQueue();
  assert.equal(result.synced, 1);
  assert.equal(result.failed, 0);
  assert.deepEqual(posted.map((p) => (p.payments as { amount: number }[])[0].amount), [500, 405]);
  const saved = fake.saleHistory.get("TI-1");
  assert.equal(saved?.status, "Submitted");
  assert.deepEqual((saved?.response?.client_payment_adjustment as { adjustments: unknown[] }).adjustments, [{ mode: "Credit Card", from: 500, to: 405 }]);
});

test("syncSaleQueue does not touch payments for any other rejection", async () => {
  const fake = freshFake();
  let calls = 0;
  const fetchImpl = (async (url: string) => {
    if (!String(url).includes("submit_online_sale")) return new Response(JSON.stringify({ message: "terminal@example.com" }), { status: 200 });
    calls += 1;
    return new Response(JSON.stringify({ exception: "frappe.exceptions.ValidationError: Total payments 100 are less than the payable amount 200" }), { status: 417 });
  }) as unknown as typeof fetch;
  const deps = fakeDeps(fake, fetchImpl);
  (deps.db as unknown as { getQueuedSales: () => unknown[] }).getQueuedSales = () => [{ terminalInvoiceId: "TI-2", createdAt: "", response: null, payload: { terminal_invoice_id: "TI-2", opening_entry: "POS-OPE-1", payments: [{ mode_of_payment: "Credit Card", amount: 100 }] } }];
  const core = createSaleRefundCore(deps, createHttpCore(deps), createPosSessionCore(deps));
  const result = await core.syncSaleQueue();
  assert.equal(result.failed, 1);
  assert.equal(calls, 1);
});

 test("a voucher discrepancy stays queued and later completed sales still sync", async () => {
  const fake = freshFake();
  const posted: string[] = [];
  const fetchImpl = (async (url: string, init?: RequestInit) => {
    if (!String(url).includes("submit_online_sale")) return new Response(JSON.stringify({ message: "terminal@example.com" }), { status: 200 });
    const payload = JSON.parse(String(init?.body));
    posted.push(payload.terminal_invoice_id);
    return payload.terminal_invoice_id === "FIRST"
      ? new Response(JSON.stringify({ exception: "Gift voucher issuance requires supervisor review: sale values differ" }), { status: 417 })
      : new Response(JSON.stringify({ message: { pos_invoice: "INV-SECOND" } }), { status: 200 });
  }) as unknown as typeof fetch;
  const deps = fakeDeps(fake, fetchImpl);
  deps.db.getQueuedSales = () => ["FIRST", "SECOND"].map(id => ({ terminalInvoiceId: id, payload: { terminal_invoice_id: id, opening_entry: "OPEN", payments: [] }, response: null, createdAt: "" }));
  deps.db.setSaleHistoryStatus = () => { throw new Error("Do not hide unresolved queued sale"); };
  const core = createSaleRefundCore(deps, createHttpCore(deps), createPosSessionCore(deps));
  const result = await core.syncSaleQueue();
  assert.equal(result.failed, 1);
  assert.equal(result.synced, 1);
  assert.deepEqual(posted, ["FIRST", "SECOND"]);
  assert.equal(fake.saleHistory.get("SECOND")?.status, "Submitted");
  assert.match(result.error!, /supervisor review/);
});


test("online capture is explicit and a stock rejection remains Failed", async () => {
  const fake = freshFake();
  let sent: Record<string, unknown> = {};
  const fetcher = (async (_url, init) => {
    sent = JSON.parse(String(init?.body));
    return { ok: false, status: 417, statusText: "Expectation Failed", text: async () => JSON.stringify({ message: "Insufficient stock" }) };
  }) as typeof fetch;
  const core = buildCore(fake, fetcher);
  assert.equal(core.buildSalePayload({}).stock_sale_mode, "online");
  const result = await core.submitOnlineSale({ terminal_invoice_id: "BLOCKED", items: [] });
  assert.equal(result.success, false);
  assert.equal(sent.stock_sale_mode, "online");
  assert.equal(fake.saleHistory.get("BLOCKED")?.status, "Failed");
  assert.equal([...fake.saleHistory.values()].some(r => r.status === "Queued"), false);
});

test("offline capture stays distinct from an online-password cashier login", async () => {
  const fake = freshFake();
  const core = buildCore(fake, (async () => { throw new Error("must not call ERP"); }) as typeof fetch);
  const result = await core.queueSale({ terminal_invoice_id: "OFFLINE", offline_authenticated: false });
  assert.equal(result.queued, true);
  const saved = fake.saleHistory.get("OFFLINE")!;
  assert.equal(saved.payload.stock_sale_mode, "offline_replay");
  assert.equal(saved.payload.offline_authenticated, false);
});

test("a local save failure after an HTTP response never becomes offline success", async () => {
  const fake = freshFake();
  const deps = fakeDeps(fake, (async () => ({ok: false, status: 417, statusText: "Rejected", text: async () => JSON.stringify({message: "Insufficient stock"})})) as unknown as typeof fetch);
  const original = deps.db.saveSaleHistory;
  deps.db.saveSaleHistory = (...args) => {
    if (args[1] === "Failed") throw new Error("local disk failure");
    original(...args);
  };
  const core = createSaleRefundCore(deps, createHttpCore(deps), createPosSessionCore(deps));
  const result = await core.submitOnlineSale({terminal_invoice_id:"LOCAL-FAIL"});
  assert.equal(result.success, false);
  assert.match(result.error!, /Retry this same bill/);
  assert.equal([...fake.saleHistory.values()].some(r => r.status === "Queued"), false);
});


test("gateway outage queues and replays the same bill once", async () => {
  const fake = freshFake();
  const posted: Record<string, unknown>[] = [];
  const fetchImpl = (async (url: string, init?: RequestInit) => {
    if (!String(url).includes("submit_online_sale")) return new Response(JSON.stringify({ message: "terminal@example.com" }), { status: 200 });
    posted.push(JSON.parse(String(init?.body)));
    return posted.length === 1
      ? new Response('<html><div class="cf-host-status">Host Error</div></html>', { status: 502 })
      : new Response(JSON.stringify({ message: { pos_invoice: "INV-RECOVERED" } }), { status: 200 });
  }) as unknown as typeof fetch;
  const deps = fakeDeps(fake, fetchImpl);
  deps.db.getQueuedSales = () => [...fake.saleHistory.entries()].filter(([,row]) => row.status === "Queued").map(([id,row]) => ({ terminalInvoiceId: id, createdAt: "", payload: row.payload, response: row.response }));
  const core = createSaleRefundCore(deps, createHttpCore(deps), createPosSessionCore(deps));
  const result = await core.submitOnlineSale({ terminal_invoice_id: "T1:gateway-bill", opening_entry: "OPEN-1", estimated_total: 500, items: [] });
  assert.equal(result.success, true);
  assert.equal(result.queued, true);
  assert.equal(fake.saleHistory.get("T1:gateway-bill")?.status, "Queued");
  assert.equal(fake.saleHistory.get("T1:gateway-bill")?.payload.stock_sale_mode, "offline_replay");
  assert.equal((await core.syncSaleQueue()).synced, 1);
  assert.equal(fake.saleHistory.get("T1:gateway-bill")?.status, "Submitted");
  assert.equal((await core.syncSaleQueue()).synced, 0);
  assert.deepEqual(posted.map(p => p.terminal_invoice_id), ["T1:gateway-bill", "T1:gateway-bill"]);
});

test("only gateway outages queue; ERP and permission rejections stay failed", async () => {
  for (const [status, body, shouldQueue] of [
    [503, "<html>Unavailable</html>", true], [504, "timeout", true], [521, "origin down", true], [524, "timeout", true],
    [401, "<html>Unauthorized</html>", false], [403, "<html>Forbidden</html>", false],
    [417, JSON.stringify({ message: "Insufficient stock" }), false],
    [503, JSON.stringify({ message: "Permission denied" }), false], [500, "Server exception", false]
  ] as const) {
    const fake = freshFake();
    const core = buildCore(fake, (async () => new Response(body, { status })) as typeof fetch);
    const result = await core.submitOnlineSale({ terminal_invoice_id: "T1:reject-test", items: [] });
    assert.equal(Boolean(result.queued), shouldQueue, String(status));
    assert.equal(fake.saleHistory.get("T1:reject-test")?.status, shouldQueue ? "Queued" : "Failed");
    assert.doesNotMatch(result.error ?? "", /<html>/);
  }
});

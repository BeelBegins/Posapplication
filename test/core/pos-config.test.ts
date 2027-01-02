import test from "node:test";
import assert from "node:assert/strict";
import { createPosConfigCore } from "../../src/core/pos-config";
import { createHttpCore } from "../../src/core/http";
import type { PosCoreDeps } from "../../src/core/types";

function fakeDeps(): PosCoreDeps {
  return {
    fetch: (() => { throw new Error("not expected to be called"); }) as unknown as typeof fetch,
    db: {} as PosCoreDeps["db"]
  };
}

test("summarizePosConfiguration returns null when there is no pos_profile in the cached bundle", () => {
  const deps = fakeDeps();
  const core = createPosConfigCore(deps, createHttpCore(deps));
  assert.equal(core.summarizePosConfiguration({}), null);
});

test("summarizePosConfiguration returns null when the bundle has never been synced", () => {
  const deps = fakeDeps();
  const core = createPosConfigCore(deps, createHttpCore(deps));
  assert.equal(core.summarizePosConfiguration({ pos_profile: { name: "Main" } }), null);
});

test("summarizePosConfiguration maps a synced configuration bundle", () => {
  const deps = fakeDeps();
  const core = createPosConfigCore(deps, createHttpCore(deps));
  const summary = core.summarizePosConfiguration({
    pos_profile: { name: "Main", company: "Test Co", branch: "Branch A", warehouse: "WH-A", customer: "Walk-in", selling_price_list: "Standard", currency: "PKR" },
    tax_template: { name: "Std Tax", taxes: [{ rate: 18 }] },
    payment_modes: [{ name: "Cash" }, { name: "Card" }],
    synced_at: "2026-01-01T00:00:00.000Z"
  });
  assert.deepEqual(summary, {
    posProfile: "Main", company: "Test Co", branch: "Branch A", warehouse: "WH-A", defaultCustomer: "Walk-in",
    sellingPriceList: "Standard", currency: "PKR", taxTemplate: "Std Tax", taxRowsCount: 1, paymentMethodsCount: 2,
    allowItemSearch: true, allowClearCart: true, allowHeldSales: false, requireVoidReason: false,
    isFoodpandaProfile: false, foodpandaCreditMode: "", roundsBill: false,
    lastSynced: "2026-01-01T00:00:00.000Z", cacheStatus: "Ready"
  });
});

test("summarizePosConfiguration respects custom_allow_item_search when present", () => {
  const deps = fakeDeps();
  const core = createPosConfigCore(deps, createHttpCore(deps));
  const disabled = core.summarizePosConfiguration({
    pos_profile: { name: "Main", company: "Test Co", warehouse: "WH-A", customer: "Walk-in", selling_price_list: "Standard", currency: "PKR", custom_allow_item_search: 0 },
    tax_template: null,
    payment_modes: [],
    synced_at: "2026-01-01T00:00:00.000Z"
  });
  assert.equal(disabled?.allowItemSearch, false);
  const enabled = core.summarizePosConfiguration({
    pos_profile: { name: "Main", company: "Test Co", warehouse: "WH-A", customer: "Walk-in", selling_price_list: "Standard", currency: "PKR", custom_allow_item_search: 1 },
    tax_template: null,
    payment_modes: [],
    synced_at: "2026-01-01T00:00:00.000Z"
  });
  assert.equal(enabled?.allowItemSearch, true);
});

test("summarizePosConfiguration respects custom_allow_clear_cart when present", () => {
  const deps = fakeDeps();
  const core = createPosConfigCore(deps, createHttpCore(deps));
  const disabled = core.summarizePosConfiguration({
    pos_profile: { name: "Main", company: "Test Co", warehouse: "WH-A", customer: "Walk-in", selling_price_list: "Standard", currency: "PKR", custom_allow_clear_cart: 0 },
    tax_template: null,
    payment_modes: [],
    synced_at: "2026-01-01T00:00:00.000Z"
  });
  assert.equal(disabled?.allowClearCart, false);
  assert.equal(disabled?.allowItemSearch, true);
  const enabled = core.summarizePosConfiguration({
    pos_profile: { name: "Main", company: "Test Co", warehouse: "WH-A", customer: "Walk-in", selling_price_list: "Standard", currency: "PKR", custom_allow_clear_cart: 1 },
    tax_template: null,
    payment_modes: [],
    synced_at: "2026-01-01T00:00:00.000Z"
  });
  assert.equal(enabled?.allowClearCart, true);
});

test("summarizePosConfiguration defaults allowHeldSales to false and respects custom_allow_held_sales when present", () => {
  const deps = fakeDeps();
  const core = createPosConfigCore(deps, createHttpCore(deps));
  const legacy = core.summarizePosConfiguration({
    pos_profile: { name: "Main", company: "Test Co", warehouse: "WH-A", customer: "Walk-in", selling_price_list: "Standard", currency: "PKR" },
    tax_template: null,
    payment_modes: [],
    synced_at: "2026-01-01T00:00:00.000Z"
  });
  assert.equal(legacy?.allowHeldSales, false);
  const enabled = core.summarizePosConfiguration({
    pos_profile: { name: "Main", company: "Test Co", warehouse: "WH-A", customer: "Walk-in", selling_price_list: "Standard", currency: "PKR", custom_allow_held_sales: 1 },
    tax_template: null,
    payment_modes: [],
    synced_at: "2026-01-01T00:00:00.000Z"
  });
  assert.equal(enabled?.allowHeldSales, true);
});

test("summarizePosConfiguration derives Foodpanda credit behavior from profile configuration", () => {
  const deps = fakeDeps();
  const core = createPosConfigCore(deps, createHttpCore(deps));
  const summary = core.summarizePosConfiguration({
    pos_profile: {
      name: "S7 Food Panda",
      company: "Test Co",
      warehouse: "WH-S7",
      customer: "S7 Food Panda",
      selling_price_list: "S7 Foodpanda",
      currency: "PKR",
      custom_is_foodpanda_profile: 1,
      payments: [
        { mode_of_payment: "Cash", default: 0 },
        { mode_of_payment: "Branch Delivery Receivable", default: 1 }
      ]
    },
    tax_template: null,
    payment_modes: [],
    synced_at: "2026-01-01T00:00:00.000Z"
  });
  assert.equal(summary?.isFoodpandaProfile, true);
  assert.equal(summary?.defaultCustomer, "S7 Food Panda");
  assert.equal(summary?.foodpandaCreditMode, "Branch Delivery Receivable");
});

test("summarizePosConfiguration disables Foodpanda credit for ambiguous defaults", () => {
  const deps = fakeDeps();
  const core = createPosConfigCore(deps, createHttpCore(deps));
  const summary = core.summarizePosConfiguration({
    pos_profile: {
      name: "Delivery",
      customer: "Delivery Customer",
      custom_is_foodpanda_profile: 1,
      payments: [
        { mode_of_payment: "Receivable A", default: 1 },
        { mode_of_payment: "Receivable B", default: 1 }
      ]
    },
    synced_at: "2026-01-01T00:00:00.000Z"
  });
  assert.equal(summary?.isFoodpandaProfile, true);
  assert.equal(summary?.foodpandaCreditMode, "");
});

test("previewCart sends the human cashier identity to the server", async () => {
  const sentBodies: Record<string, unknown>[] = [];
  const deps: PosCoreDeps = {
    fetch: (async (_url: string | URL | Request, init?: RequestInit) => {
      sentBodies.push(JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>);
      return new Response(JSON.stringify({ message: { totals: {} } }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }) as typeof fetch,
    db: {
      loadSettings: () => ({
        erpnextUrl: "https://szl.example.com",
        apiKey: "terminal-key",
        apiSecret: "terminal-secret",
        posProfile: "S1GT Counter 1"
      })
    } as PosCoreDeps["db"]
  };
  const core = createPosConfigCore(deps, createHttpCore(deps));

  const result = await core.previewCart({
    customer: "Walk In Customer",
    items: [{ item_code: "ITEM-1", qty: 1 }],
    cashier_user: "smir@aimatic.tech"
  });

  assert.equal(result.error, null);
  assert.equal(sentBodies[0]?.cashier_user, "smir@aimatic.tech");
  assert.equal(sentBodies[0]?.pos_profile, "S1GT Counter 1");
});

test("summarizePosConfiguration keeps the void reason step off unless the profile requires it", () => {
  const deps = fakeDeps();
  const core = createPosConfigCore(deps, createHttpCore(deps));
  const profile = { name: "Main", company: "Test Co", warehouse: "WH-A", customer: "Walk-in", selling_price_list: "Standard", currency: "PKR" };
  const summarize = (extra: Record<string, unknown>) => core.summarizePosConfiguration({ pos_profile: { ...profile, ...extra }, tax_template: null, payment_modes: [], synced_at: "2026-01-01T00:00:00.000Z" });
  assert.equal(summarize({})?.requireVoidReason, false);
  assert.equal(summarize({ custom_require_void_reason: 0 })?.requireVoidReason, false);
  assert.equal(summarize({ custom_require_void_reason: 1 })?.requireVoidReason, true);
});

test("summarizePosConfiguration rounds bills only when the profile says ERP does", () => {
  const core = createPosConfigCore(fakeDeps(), createHttpCore(fakeDeps()));
  const rounds = (profile: object) => core.summarizePosConfiguration({ pos_profile: { name: "Main", ...profile }, synced_at: "2026-01-01T00:00:00.000Z" })?.roundsBill;
  assert.equal(rounds({}), false);
  assert.equal(rounds({ disable_rounded_total: 0 }), false, "older ERP checks payments to the paisa");
  assert.equal(rounds({ disable_rounded_total: 1, custom_blind_shift_close: 0 }), false);
  assert.equal(rounds({ disable_rounded_total: 0, custom_blind_shift_close: 0 }), true);
});

test("syncPosConfiguration keeps settings saved while it was running and skips needless writes", async () => {
  let settings: any = { erpnextUrl: "https://erp.example", apiKey: "k", apiSecret: "s", posProfile: "Till 1", branch: "", terminalId: "", receiptCopies: 1 };
  const saves: any[] = []; const cached: any[] = []; let editDuringSync = true;
  const deps = {
    fetch: async (url: string) => {
      if (editDuringSync) { settings = { ...settings, receiptCopies: 2 }; editDuringSync = false; }
      const asked = new URL(String(url)).searchParams;
      const message = asked.get("doctype") === "POS Profile"
        ? { name: "Till 1", branch: "S2", custom_terminal_id: "T-1", payments: [{ mode_of_payment: "Cash" }, { mode_of_payment: "Online" }] }
        : { name: asked.get("name") };
      return new Response(JSON.stringify({ message }), { status: 200, headers: { "Content-Type": "application/json" } });
    },
    db: {
      loadSettings: () => settings,
      saveSettings: (next: any) => { saves.push(next); settings = next; },
      cachePosBootstrap: (_profile: string, configuration: any) => cached.push(configuration)
    }
  } as unknown as PosCoreDeps;
  const core = createPosConfigCore(deps, createHttpCore(deps));
  const first = await core.syncPosConfiguration();
  assert.equal(first.error, null);
  assert.equal(first.summary?.paymentMethodsCount, 2);
  assert.equal(settings.receiptCopies, 2);
  assert.equal(settings.branch, "S2");
  assert.equal((await core.syncPosConfiguration()).success, true);
  assert.equal(saves.length, 1);
  assert.equal(cached.length, 2);
});

import { contextBridge, ipcRenderer } from "electron";

interface AppSettings {
  erpnextUrl: string;
  apiKey: string;
  apiSecret: string;
  terminalId: string;
  posProfile: string;
  branch: string;
  warehouse: string;
  receiptPrinter: string;
  colorTheme?: string;
}

interface RendererSettings {
  erpnextUrl: string;
  apiKey: string;
  terminalId: string;
  posProfile: string;
  branch: string;
  warehouse: string;
  hasApiSecret: boolean;
  receiptPrinter: string;
  colorTheme: string;
}

contextBridge.exposeInMainWorld("posAPI", {
  getRuntimeInfo: () => ipcRenderer.invoke("app:runtime"),
  getDatabaseStatus: () => ipcRenderer.invoke("db:getStatus"),
  focusPosWindow: () => ipcRenderer.invoke("window:focus-pos"),
  onFocusScanner: (callback: () => void) => ipcRenderer.on("pos:focus-scanner", () => callback()),
  getWindowState: () => ipcRenderer.invoke("window:get-state"),
  minimizeWindow: () => ipcRenderer.invoke("window:minimize"),
  toggleMaximizeWindow: () => ipcRenderer.invoke("window:toggle-maximize"),
  closeWindow: () => ipcRenderer.invoke("window:close"),
  onWindowState: (callback: (state: { fullscreen: boolean; maximized: boolean; minimized: boolean }) => void) =>
    ipcRenderer.on("window:state", (_event, state) => callback(state)),
  saveSettings: (settings: AppSettings) => ipcRenderer.invoke("settings:save", settings),
  loadSettings: () => ipcRenderer.invoke("settings:load") as Promise<RendererSettings>,
  provisionCredentials: (input: { erpnextUrl: string; username: string; password: string }) =>
    ipcRenderer.invoke("settings:provisionCredentials", input) as Promise<{ success: boolean; apiKey: string; apiSecret: string; error: string | null }>,
  listPrinters: () => ipcRenderer.invoke("printer:list") as Promise<{ name: string; displayName: string }[]>,
  testServer: () => ipcRenderer.invoke("server:test"),
  testLogin: () => ipcRenderer.invoke("auth:test"),
  cashierLogin: (input: Record<string, unknown>) => ipcRenderer.invoke("cashier:login", input),
  cashierOfflineLogin: (input: Record<string, unknown>) => ipcRenderer.invoke("cashier:offline-login", input),
  getRememberedCashiers: () => ipcRenderer.invoke("cashier:remembered"),
  loadPosProfiles: () => ipcRenderer.invoke("pos-profiles:list"),
  loadPosProfile: () => ipcRenderer.invoke("pos-profile:load"),
  getPosProfileCacheStatus: () => ipcRenderer.invoke("pos-profile-cache:get-status"),
  syncGiftVoucherCriteria: () => ipcRenderer.invoke("gift-voucher-criteria:sync"),
  getGiftVoucherSyncState: () => ipcRenderer.invoke("gift-voucher-criteria:state"),
  syncPosConfiguration: () => ipcRenderer.invoke("pos-configuration:sync"),
  getCachedPosConfiguration: () => ipcRenderer.invoke("pos-configuration:get-cached"),
  syncPosSession: (input?: Record<string, unknown>) => ipcRenderer.invoke("pos-session:sync", input),
  getCachedPosSession: () => ipcRenderer.invoke("pos-session:get-cached")
  ,syncItemCatalog: (mode?: string) => ipcRenderer.invoke("catalog:sync", mode)
  ,syncBarcodesOnly: (mode?: string) => ipcRenderer.invoke("catalog:sync-barcodes", mode)
  ,resolveCatalogItem: (query: string) => ipcRenderer.invoke("catalog:resolve", query)
  ,getCatalogTotals: () => ipcRenderer.invoke("catalog:get-totals")
  ,syncFbrConfig: (mode?: string) => ipcRenderer.invoke("fbr:sync", mode)
  ,getFbrSyncState: () => ipcRenderer.invoke("fbr:state")
  ,searchCatalog: (query: string) => ipcRenderer.invoke("catalog:search", query)
  ,onCatalogProgress: (callback: (message: string) => void) => ipcRenderer.on("catalog:progress", (_event, message: string) => callback(message))
  ,lookupCatalog: (query: string) => ipcRenderer.invoke("catalog:lookup", query)
  ,getScaleRules: () => ipcRenderer.invoke("scale:get-rules")
  ,saveScaleRules: (rules: unknown) => ipcRenderer.invoke("scale:save-rules", rules)
  ,loadCart: () => ipcRenderer.invoke("cart:load")
  ,saveCart: (lines: unknown[]) => ipcRenderer.invoke("cart:save", lines)
  ,syncCustomers: (mode?: string) => ipcRenderer.invoke("customers:sync", mode)
  ,getCustomerSyncState: () => ipcRenderer.invoke("customers:state")
  ,searchCustomers: (query: string) => ipcRenderer.invoke("customers:search", query)
  ,loadCustomer: (name: string) => ipcRenderer.invoke("customers:load", name)
  ,getCustomerCreationOptions: () => ipcRenderer.invoke("customers:options")
  ,createCustomer: (input: Record<string, unknown>) => ipcRenderer.invoke("customers:create", input)
  ,previewCart: (input: Record<string, unknown>) => ipcRenderer.invoke("cart:preview", input)
  ,previewFbr: (input: Record<string, unknown>) => ipcRenderer.invoke("fbr:preview", input)
  ,getPaymentMethods: () => ipcRenderer.invoke("payments:methods")
  ,getPaymentMethodTypes: () => ipcRenderer.invoke("payments:methodTypes")
  ,loadPaymentDraft: () => ipcRenderer.invoke("payments:load")
  ,savePaymentDraft: (payments: unknown[]) => ipcRenderer.invoke("payments:save", payments)
  ,loadBenefitsDraft: () => ipcRenderer.invoke("benefits:load")
  ,saveBenefitsDraft: (benefits: Record<string, unknown>) => ipcRenderer.invoke("benefits:save", benefits)
  ,getCustomerBenefits: (customerName: string) => ipcRenderer.invoke("benefits:customer", customerName)
  ,validateCoupon: (couponCode: string) => ipcRenderer.invoke("benefits:validate-coupon", couponCode)
  ,listCustomerGiftVouchers: (customerName: string) => ipcRenderer.invoke("benefits:gift-vouchers", customerName)
  ,validateGiftVoucherCode: (voucherCode: string, customerName: string) => ipcRenderer.invoke("benefits:validate-gift-voucher", voucherCode, customerName)
  ,getTerminalInvoiceId: () => ipcRenderer.invoke("sale:terminal-id")
  ,submitSale: (input: Record<string, unknown>) => ipcRenderer.invoke("sale:submit", input)
  ,queueSale: (input: Record<string, unknown>) => ipcRenderer.invoke("sale:queue", input)
  ,syncSaleQueue: () => ipcRenderer.invoke("queue:sync")
  ,recordVoid: (input: Record<string, unknown>) => ipcRenderer.invoke("void-log:record", input)
  ,listVoidLog: (filter?: Record<string, unknown>) => ipcRenderer.invoke("void-log:list", filter ?? {})
  ,syncVoidLog: () => ipcRenderer.invoke("void-log:sync")
  ,getQueueStatus: () => ipcRenderer.invoke("queue:status")
  ,getActivePosSession: (input?: Record<string, unknown>) => ipcRenderer.invoke("pos-session:active", input)
  ,startPosSession: (input: Record<string, unknown>) => ipcRenderer.invoke("pos-session:start", input)
  ,onCompleteSaleShortcut: (callback: () => void) => ipcRenderer.on("pos:complete-sale-shortcut", () => callback())
  ,getReceipt: (posInvoice: string) => ipcRenderer.invoke("receipt:get", posInvoice)
  ,getDuplicateReceipt: (posInvoice: string) => ipcRenderer.invoke("receipt:get-duplicate", posInvoice)
  ,printReceipt: (html: string) => ipcRenderer.invoke("receipt:print", html)
  ,holdSale: (input: Record<string, unknown>) => ipcRenderer.invoke("held:save", input)
  ,listHeldSales: () => ipcRenderer.invoke("held:list")
  ,getHeldSale: (id: number) => ipcRenderer.invoke("held:get", id)
  ,deleteHeldSale: (id: number) => ipcRenderer.invoke("held:delete", id)
  ,renameHeldSale: (id: number, name: string) => ipcRenderer.invoke("held:rename", id, name)
  ,listSalesHistory: (filter: Record<string, unknown>) => ipcRenderer.invoke("history:list", filter)
  ,getSaleHistory: (id: string) => ipcRenderer.invoke("history:get", id)
  ,recordReprint: (id: string) => ipcRenderer.invoke("history:reprint", id)
  ,setSaleStatus: (id: string, status: string) => ipcRenderer.invoke("sale:set-status", id, status)
  ,getInvoiceForRefund: (invoiceName: string) => ipcRenderer.invoke("refund:get-invoice", invoiceName)
  ,submitPosRefund: (input: Record<string, unknown>) => ipcRenderer.invoke("refund:submit", input)
  ,getShiftSummary: (input?: Record<string, unknown>) => ipcRenderer.invoke("shift:summary", input)
  ,closeShift: (input: Record<string, unknown>) => ipcRenderer.invoke("shift:close", input)
  ,getShiftCountForm: () => ipcRenderer.invoke("shift:count-form")
  ,submitShiftCount: (input: Record<string, unknown>) => ipcRenderer.invoke("shift:count-submit", input)
  ,listShiftHistory: () => ipcRenderer.invoke("shift:history")
  ,getShiftHistory: (openingEntry: string) => ipcRenderer.invoke("shift:history-get", openingEntry)
  ,getAppVersion: () => ipcRenderer.invoke("update:current-version")
  ,checkForUpdate: () => ipcRenderer.invoke("update:check")
  ,downloadUpdate: () => ipcRenderer.invoke("update:download")
  ,installUpdate: () => ipcRenderer.invoke("update:install")
  ,saveUpdateToken: (token: string) => ipcRenderer.invoke("update:save-token", token)
  ,isUpdateTokenSet: () => ipcRenderer.invoke("update:token-set")
  ,onUpdateStatus: (callback: (payload: Record<string, unknown>) => void) => ipcRenderer.on("update:status", (_event, payload: Record<string, unknown>) => callback(payload))
  ,listReleases: () => ipcRenderer.invoke("releases:list")
  ,installRelease: (input: Record<string, unknown>) => ipcRenderer.invoke("releases:install", input)
  ,authorizeAdminAction: (input: Record<string, unknown>) => ipcRenderer.invoke("admin:authorize-action", input)
  ,consumeAdminAction: (input: Record<string, unknown>) => ipcRenderer.invoke("admin:consume-action", input)
  ,verifyOfflineSupervisorPin: (input: Record<string, unknown>) => ipcRenderer.invoke("admin:offline-supervisor-pin", input)
  ,resetCashierOfflinePin: (input: Record<string, unknown>) => ipcRenderer.invoke("cashier:reset-pin-with-authorization", input)
  ,pushCustomerDisplay: (payload: Record<string, unknown>) => ipcRenderer.send("customer-display:cart-update", payload)
  ,onCustomerDisplayUpdate: (callback: (payload: Record<string, unknown>) => void) => ipcRenderer.on("customer-display:render", (_event, payload: Record<string, unknown>) => callback(payload))
  ,onCustomerDisplayTheme: (callback: (theme: string) => void) => ipcRenderer.on("customer-display:theme", (_event, theme: string) => callback(theme))
  ,previewCustomerDisplay: () => ipcRenderer.invoke("customer-display:preview") as Promise<"opened-fullscreen" | "opened-windowed" | "focused" | "no-second-display">
});

interface DatabaseStatus {
  isReady: boolean;
  path: string;
  schemaVersion: string | null;
}

interface VoucherSyncState { ready: boolean; lastSynced: string | null; count: number; error: string | null; }

interface PosAPI {
  syncGiftVoucherCriteria: () => Promise<VoucherSyncState>;
  getGiftVoucherSyncState: () => Promise<VoucherSyncState>;
  getRuntimeInfo: () => Promise<{ platform: "electron" | "capacitor" | "web"; product: "pos" | "restaurant" | "sales"; capabilities: Record<string, boolean> }>;
  getDatabaseStatus: () => Promise<DatabaseStatus>;
  focusPosWindow: () => Promise<boolean>;
  onFocusScanner: (callback: () => void) => void;
  getWindowState: () => Promise<MainWindowState>;
  minimizeWindow: () => Promise<boolean>;
  toggleMaximizeWindow: () => Promise<MainWindowState>;
  closeWindow: () => Promise<boolean>;
  onWindowState: (callback: (state: MainWindowState) => void) => void;
  saveSettings: (settings: AppSettings) => Promise<void>;
  loadSettings: () => Promise<RendererSettings>;
  provisionCredentials: (input: { erpnextUrl: string; username: string; password: string }) => Promise<{ success: boolean; apiKey: string; apiSecret: string; error: string | null }>;
  listPrinters: () => Promise<{ name: string; displayName: string }[]>;
  testServer: () => Promise<{ connected: boolean }>;
  testLogin: () => Promise<{ success: boolean; loggedUser: string | null; rejected: boolean }>;
  cashierLogin: (input: Record<string, unknown>) => Promise<CashierLoginResult>;
  cashierOfflineLogin: (input: Record<string, unknown>) => Promise<CashierLoginResult>;
  getRememberedCashiers: () => Promise<string[]>;
  loadPosProfiles: () => Promise<{ success: boolean; profiles: PosProfileOption[]; error: string | null }>;
  loadPosProfile: () => Promise<{ success: boolean; profile: PosProfileDetails | null; error: string | null; syncedAt: string | null }>;
  getPosProfileCacheStatus: () => Promise<{ isReady: boolean; lastSynced: string | null }>;
  syncPosConfiguration: () => Promise<{ success: boolean; summary: PosConfigurationSummary | null; error: string | null }>;
  getCachedPosConfiguration: () => Promise<PosConfigurationSummary | null>;
  syncPosSession: (input?: Record<string, unknown>) => Promise<{ success: boolean; summary: PosSessionSummary; error: string | null }>;
  getCachedPosSession: () => Promise<PosSessionSummary>;
  syncItemCatalog: (mode?: "auto" | "full") => Promise<{ success: boolean; totals: CatalogTotals; barcodeError: string | null; error: string | null }>;
  syncBarcodesOnly: (mode?: "auto" | "full") => Promise<{ success: boolean; totals: CatalogTotals; barcodeError: string | null; error: string | null; skipped?: boolean }>;
  resolveCatalogItem: (query: string) => Promise<{ exact: CatalogSearchResult | null; error: string | null }>;
  syncFbrConfig: (mode?: "auto" | "full") => Promise<{ success: boolean; state: { serviceFee: number }; error: string | null }>;
  getFbrSyncState: () => Promise<{ itemCount: number; serviceFee: number; lastSynced: string | null; ready: boolean }>;
  getCatalogTotals: () => Promise<CatalogTotals>;
  searchCatalog: (query: string) => Promise<CatalogSearchResult[]>;
  onCatalogProgress: (callback: (message: string) => void) => void;
  lookupCatalog: (query: string) => Promise<{ exact: CatalogSearchResult | null; results: CatalogSearchResult[]; scaleError?: string }>;
  getScaleRules: () => Promise<{ rules: ScaleRuleView[]; managedByErp: boolean }>;
  saveScaleRules: (rules: ScaleRuleView[]) => Promise<{ ok: boolean; error: string | null; rules: ScaleRuleView[] }>;
  loadCart: () => Promise<{ cartKey: string; lines: CartLine[] }>;
  saveCart: (lines: CartLine[]) => Promise<void>;
  syncCustomers: (mode?: "auto" | "full") => Promise<{ success: boolean; state: {count:number;lastSynced:string|null}; error:string|null }>;
  getCustomerSyncState: () => Promise<{count:number;lastSynced:string|null}>;
  searchCustomers: (query:string) => Promise<CustomerResult[]>;
  loadCustomer: (name:string) => Promise<{customer: Record<string,unknown>|null;cached:boolean;error:string|null}>;
  getCustomerCreationOptions: () => Promise<{groups:string[];territories:string[];error:string|null}>;
  createCustomer: (input:Record<string,unknown>) => Promise<{customer:Record<string,unknown>|null;error:string|null}>;
  previewCart: (input:Record<string,unknown>) => Promise<{preview:Record<string,unknown>|null;error:string|null}>;
  previewFbr: (input:Record<string,unknown>) => Promise<Record<string,unknown>>;
  getPaymentMethods: () => Promise<string[]>;
  getPaymentMethodTypes: () => Promise<Record<string,string>>;
  loadPaymentDraft: () => Promise<PaymentRow[]>;
  savePaymentDraft: (payments: PaymentRow[]) => Promise<void>;
  getTerminalInvoiceId: () => Promise<string>;
  submitSale: (input: Record<string,unknown>) => Promise<{success:boolean;response:Record<string,unknown>|null;error:string|null;queued?:boolean}>;
  queueSale: (input: Record<string,unknown>) => Promise<{success:boolean;response:Record<string,unknown>|null;error:string|null;queued:boolean}>;
  syncSaleQueue: () => Promise<{synced:number;failed:number;remaining:number;error:string|null}>;
  getQueueStatus: () => Promise<{queued:number;failed:number}>;
  onCompleteSaleShortcut: (callback: () => void) => void;
  getActivePosSession: (input?: Record<string,unknown>) => Promise<{success:boolean;unreachable?:boolean;session:Record<string,unknown>|null;error:string|null;diagnosticReason:string;apiUser:string;requestedPosProfile:string;entries:Record<string,unknown>[]}>;
  startPosSession: (input: Record<string,unknown>) => Promise<{success:boolean;session:Record<string,unknown>|null;error:string|null}>;
  getCustomerBenefits: (customerName: string) => Promise<{ loyaltyProgram: string | null; availablePoints: number; conversionFactor: number; error: string | null }>;
  validateCoupon: (couponCode: string) => Promise<{ couponName: string | null; discountAmount: number; error: string | null }>;
  listCustomerGiftVouchers: (customerName: string) => Promise<{ vouchers: GiftVoucher[]; error: string | null }>;
  validateGiftVoucherCode: (voucherCode: string, customerName: string) => Promise<{ voucher: GiftVoucher | null; error: string | null }>;
  loadBenefitsDraft: () => Promise<AppliedBenefits | null>;
  saveBenefitsDraft: (benefits: AppliedBenefits) => Promise<void>;
  getReceipt: (posInvoice: string) => Promise<{ html: string | null; error: string | null }>;
  getDuplicateReceipt: (posInvoice: string) => Promise<{ html: string | null; error: string | null }>;
  printReceipt: (html: string) => Promise<{ success: boolean; error: string | null }>;
  holdSale: (input: Record<string, unknown>) => Promise<{ id: number; displayName: string }>;
  listHeldSales: () => Promise<HeldSaleSummary[]>;
  getHeldSale: (id: number) => Promise<HeldSaleDetail | null>;
  deleteHeldSale: (id: number) => Promise<void>;
  recordVoid: (input: Record<string, unknown>) => Promise<{ ok: boolean; eventId: string; error: string | null }>;
  listVoidLog: (filter?: Record<string, unknown>) => Promise<{ events: VoidEventView[]; summary: { count: number; amount: number }; pending: number }>;
  syncVoidLog: () => Promise<{ sent: number; remaining: number; error: string | null }>;
  renameHeldSale: (id: number, name: string) => Promise<void>;
  listSalesHistory: (filter: Record<string, unknown>) => Promise<SalesHistoryRow[]>;
  getSaleHistory: (id: string) => Promise<SalesHistoryRow | null>;
  recordReprint: (id: string) => Promise<{ reprintCount: number; lastReprintedAt: string }>;
  setSaleStatus: (id: string, status: string) => Promise<void>;
  getInvoiceForRefund: (invoiceName: string) => Promise<{ data: Record<string, unknown> | null; error: string | null }>;
  submitPosRefund: (input: Record<string, unknown>) => Promise<{ result: Record<string, unknown> | null; error: string | null }>;
  getShiftSummary: (input?: Record<string, unknown>) => Promise<{ success: boolean; summary: ShiftSummary | null; error: string | null }>;
  closeShift: (input: Record<string, unknown>) => Promise<{ success: boolean; closingEntry: string; response: Record<string, unknown> | null; error: string | null }>;
  getShiftCountForm: () => Promise<ShiftCountForm>;
  submitShiftCount: (input: Record<string, unknown>) => Promise<{ success: boolean; submittedAt: string; alreadySubmitted: boolean; error: string | null }>;
  listShiftHistory: () => Promise<ShiftHistoryRow[]>;
  getShiftHistory: (openingEntry: string) => Promise<ShiftHistoryRow | null>;
  getAppVersion: () => Promise<string>;
  checkForUpdate: () => Promise<{ ok: boolean; error: string | null }>;
  downloadUpdate: () => Promise<{ ok: boolean; error: string | null }>;
  installUpdate: () => Promise<void>;
  saveUpdateToken: (token: string) => Promise<{ ok: boolean }>;
  isUpdateTokenSet: () => Promise<boolean>;
  onUpdateStatus: (callback: (payload: Record<string, unknown>) => void) => void;
  listReleases: () => Promise<{ releases: ReleaseEntry[]; error: string | null }>;
  installRelease: (input: Record<string, unknown>) => Promise<{ ok: boolean; error: string | null }>;
  authorizeAdminAction: (input: Record<string, unknown>) => Promise<{ ok: boolean; token: string; error: string | null }>;
  consumeAdminAction: (input: Record<string, unknown>) => Promise<{ ok: boolean; error: string | null }>;
  verifyOfflineSupervisorPin: (input: Record<string, unknown>) => Promise<{ ok: boolean; user: string; fullName: string; error: string | null }>;
  resetCashierOfflinePin: (input: Record<string, unknown>) => Promise<{ ok: boolean; error: string | null }>;
  pushCustomerDisplay: (payload: Record<string, unknown>) => void;
  previewCustomerDisplay: () => Promise<"opened-fullscreen" | "opened-windowed" | "focused" | "no-second-display">;
}

interface ReleaseEntry { tag: string; version: string; name: string; notes: string; publishedAt: string; prerelease: boolean; exeName: string; exeUrl: string; exeApiUrl: string; }

interface ShiftPaymentRow { mode_of_payment: string; opening_amount: number; collected_amount: number; expected_amount: number; sale_amount?: number; refund_amount?: number; net_movement?: number; }
interface CashierLoginResult { success: boolean; user: string; fullName: string; roles: string[]; allowedPosProfiles: string[]; defaultPosProfile: string; canStartShift: boolean; canRefund: boolean; canCloseShift: boolean; canVoidItems: boolean; canOfflineSale: boolean; offlineLoginExpiresAt: string; requirePinSetup: boolean; offlineCached?: boolean; offlineLogin?: boolean; error: string | null; }
interface CashierSession extends CashierLoginResult { loginTime: string; }
interface ShiftSummary { openingEntry: string; posProfile: string; user: string; company: string; periodStart: string; postingDate: string; status: string; payments: ShiftPaymentRow[]; invoiceCount: number; netSales: number; refunds: number; totalOpening: number; totalExpected: number; isEstimate: boolean; systemSales?: number; collectedSales?: number; loyaltyAmount?: number; loyaltyPointsRedeemed?: number; loyaltyRedemptionCount?: number; unhonoredLoyaltyAmount?: number; unhonoredLoyaltyPoints?: number; unhonoredLoyaltyCount?: number; reconciliationGap?: number; otherAdjustment?: number; }
interface ShiftCountForm { enabled: boolean; notes: number[]; expenses: string[]; error: string | null }
interface ShiftCount { notes: { denomination: number; count: number }[]; coins: number; card: number; online: number; expenses: { name: string; amount: number; paid_to: string }[]; note: string; unsynced_sales: number }
interface ShiftHistoryRow { openingEntry: string; closingEntry: string | null; posProfile: string; cashier: string; company: string; openedAt: string | null; closedAt: string | null; openingCash: number; expectedCash: number; actualCash: number; difference: number; netSales: number; status: string; summary: Record<string, unknown> | null; createdAt: string; }

interface HeldSaleSummary { id: number; terminalInvoiceId: string; displayName: string; customer: string; customerName: string; posProfile: string; openingEntry: string; itemCount: number; estimatedTotal: number; createdAt: string; updatedAt: string; status: string; }
interface HeldSaleDetail extends HeldSaleSummary { company: string; branch: string; cart: unknown[]; payments: unknown[]; benefits: Record<string, unknown> | null; totals: Record<string, unknown> | null; validationSnapshot: Record<string, unknown> | null; }
interface SalesHistoryRow { terminalInvoiceId: string; posInvoice: string | null; status: string; createdAt: string; submittedAt: string | null; reprintCount: number; lastReprintedAt: string | null; payload: Record<string, unknown> | null; response: Record<string, unknown> | null; }

interface AppliedBenefits {
  loyaltyPoints: number;
  couponCode: string;
  giftVoucherCode?: string;
  cartKey?: string;
}

interface GiftVoucher {
  name?: string;
  voucher_code?: string;
  amount?: number;
  issue_date?: string;
  expiry_date?: string;
  branch?: string;
  minimum_redemption_value?: number;
}

interface PosProfileDetails {
  company: string;
  warehouse: string;
  branch: string;
  customer: string;
  priceList: string;
  currency: string;
  paymentMethodsCount: number;
}

interface PosProfileOption {
  name: string;
  company: string;
  warehouse: string;
}

interface PosConfigurationSummary {
  posProfile: string;
  company: string;
  branch: string;
  warehouse: string;
  defaultCustomer: string;
  sellingPriceList: string;
  currency: string;
  taxTemplate: string | null;
  taxRowsCount: number;
  paymentMethodsCount: number;
  allowItemSearch: boolean;
  allowClearCart: boolean;
  allowHeldSales: boolean;
  requireVoidReason?: boolean;
  isFoodpandaProfile: boolean;
  foodpandaCreditMode: string;
  roundsBill?: boolean;
  lastSynced: string;
  cacheStatus: "Ready";
}

interface PosSessionSummary {
  sessionStatus: "Open" | "Not Open";
  openingEntry: string;
  user: string;
  startDateTime: string;
  openingBalanceRowsCount: number;
  lastSynced: string | null;
}

interface CatalogTotals { items: number; prices: number; barcodes: number; stockRows: number; lastSynced: string | null; }
interface CatalogSearchResult { scaleQuantity?: number; scaleLabel?: string; itemCode: string; itemName: string; barcode: string | null; uom: string; conversionFactor: number; sellingPrice: number | null; currency: string | null; actualStock: number | null; warehouse: string | null; mrp: number | null; }
interface CartLine extends CatalogSearchResult { quantity: number; }
interface VoidEventView { eventId: string; kind: "line_void" | "clear_cart" | "held_sale_deleted"; createdAt: string; cashierUser: string; cashierName: string; openingEntry: string; customer: string; authorizedBy: string; approvedBy?: string; lines: Array<{ itemCode: string; itemName: string; uom: string; qty: number; rate: number; amount: number }>; totalAmount: number; reason?: string; syncedAt: string | null; }
interface ScaleRuleView { name: string; prefix: string; itemLength: number; valueLength: number; kind: "weight" | "price" | "count"; unit: "g" | "kg"; decimals: number; checkDigit: boolean; lookupPrefix: string; }
interface CustomerResult { name:string; customer_name:string; customer_group:string; mobile_no:string; email_id:string; tax_id:string; custom_legacy_customer_code?:string; }
interface PaymentRow { method:string; amount:number; }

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

interface MainWindowState {
  fullscreen: boolean;
  maximized: boolean;
  minimized: boolean;
}

interface Window {
  posAPI: PosAPI;
}

function isCapacitorRuntime(): boolean {
  return document.documentElement.dataset.platform === "capacitor";
}

async function showDatabaseStatus(): Promise<void> {
  const statusElement = document.querySelector<HTMLElement>("#sqlite-status");
  const pathElement = document.querySelector<HTMLElement>("#database-path");

  if (!statusElement || !pathElement) {
    return;
  }

  try {
    const status = await window.posAPI.getDatabaseStatus();
    statusElement.textContent = status.isReady ? "Ready" : "Not Initialized";
    pathElement.textContent = status.path || "Database path unavailable";
    pathElement.title = status.path;
  } catch {
    statusElement.textContent = "Unavailable";
    pathElement.textContent = "Unable to read database status";
  }
}

function formatDateTime(isoDate: string | null): string {
  return isoDate ? new Date(isoDate).toLocaleString() : "Not synced";
}

function showPosProfileCacheStatus(isReady: boolean, lastSynced: string | null): void {
  const statusElement = document.querySelector<HTMLElement>("#profile-cache-status");
  const syncedElement = document.querySelector<HTMLElement>("#profile-cache-synced");
  if (statusElement) {
    statusElement.textContent = isReady ? "Ready" : "Not Ready";
  }
  if (syncedElement) {
    syncedElement.textContent = formatDateTime(lastSynced);
  }
}

async function loadPosProfileCacheStatus(): Promise<void> {
  try {
    const status = await window.posAPI.getPosProfileCacheStatus();
    showPosProfileCacheStatus(status.isReady, status.lastSynced);
  } catch {
    showPosProfileCacheStatus(false, null);
  }
}

function showPosConfigurationSummary(summary: PosConfigurationSummary | null): void {
  const section = document.querySelector<HTMLElement>("#pos-configuration-summary");
  if (!summary) {
    isFoodpandaProfile = false;
    foodpandaCreditCustomer = "";
    foodpandaCreditMode = "";
    if (section) section.hidden = true;
    return;
  }
  allowItemSearch = summary.allowItemSearch !== false;
  allowClearCart = summary.allowClearCart !== false;
  allowHeldSales = summary.allowHeldSales === true;
  requireVoidReason = summary.requireVoidReason === true;
  roundsBill = summary.roundsBill === true;
  isFoodpandaProfile = summary.isFoodpandaProfile === true;
  foodpandaCreditCustomer = summary.defaultCustomer.trim();
  foodpandaCreditMode = summary.foodpandaCreditMode.trim();
  updateCartSearchUi();
  updateClearCartUi();
  updateHeldSalesUi();

  if (!section) return;

  const fields: Record<string, string> = {
    "#config-pos-profile": summary.posProfile,
    "#config-company": summary.company,
    "#config-branch": summary.branch,
    "#config-warehouse": summary.warehouse,
    "#config-customer": summary.defaultCustomer,
    "#config-price-list": summary.sellingPriceList,
    "#config-currency": summary.currency,
    "#config-tax-template": summary.taxTemplate ?? "Not configured",
    "#config-tax-count": String(summary.taxRowsCount),
    "#config-payment-count": String(summary.paymentMethodsCount),
    "#config-last-synced": formatDateTime(summary.lastSynced),
    "#config-cache-status": summary.cacheStatus
  };

  for (const [selector, value] of Object.entries(fields)) {
    const element = document.querySelector<HTMLElement>(selector);
    if (element) {
      element.textContent = value || "Not configured";
    }
  }
  section.hidden = false;
}

async function loadCachedPosConfiguration(): Promise<void> {
  try {
    showPosConfigurationSummary(await window.posAPI.getCachedPosConfiguration());
  } catch {
    showPosConfigurationSummary(null);
  }
}

function showPosSessionSummary(summary: PosSessionSummary): void {
  const fields: Record<string, string> = {
    "#session-status": summary.sessionStatus,
    "#session-opening-entry": summary.openingEntry || "No active POS Opening Entry",
    "#session-user": summary.user || "—",
    "#session-start": summary.startDateTime || "—",
    "#session-balance-count": String(summary.openingBalanceRowsCount),
    "#session-last-synced": formatDateTime(summary.lastSynced)
  };
  for (const [selector, value] of Object.entries(fields)) {
    const element = document.querySelector<HTMLElement>(selector);
    if (element) {
      element.textContent = value;
    }
  }
}
function showSessionDiagnostics(result:{diagnosticReason:string;apiUser:string;requestedPosProfile:string;entries:Record<string,unknown>[]}):void{setCartText("#session-api-user",result.apiUser||"—");setCartText("#session-requested-profile",result.requestedPosProfile||"—");setCartText("#session-diagnostic-reason",result.diagnosticReason);setCartText("#session-entry-count",String(result.entries.length));const box=document.querySelector<HTMLElement>("#session-entry-list");if(box)box.replaceChildren(...result.entries.map(entry=>{const p=document.createElement("p");p.textContent=`${String(entry.name??"—")} | User: ${String(entry.user??"—")} | Profile: ${String(entry.pos_profile??"—")} | Status: ${String(entry.status??"—")} | Docstatus: ${String(entry.docstatus??"—")}`;return p;}));}

async function loadCachedPosSession(): Promise<void> {
  try {
    showPosSessionSummary(await window.posAPI.getCachedPosSession());
  } catch {
    showPosSessionSummary({ sessionStatus: "Not Open", openingEntry: "", user: "", startDateTime: "", openingBalanceRowsCount: 0, lastSynced: null });
  }
}
// Offline cold start: optimistically trust the cached open shift so offline checkout is allowed.
// A reconnect revalidation (revalidateLive) will correct this if the shift was actually closed.
async function seedSessionFromCache(): Promise<boolean> {
  let summary: PosSessionSummary;
  try { summary = await window.posAPI.getCachedPosSession(); } catch { return false; }
  const entry = summary.openingEntry || "";
  if (!entry || summary.sessionStatus !== "Open") { sessionHasEntry = Boolean(entry); return false; }
  sessionHasEntry = true;
  sessionState = {
    openingEntry: entry, status: "Open", user: summary.user || authenticatedUser,
    posProfile: document.querySelector<HTMLSelectElement>("#pos-profile")?.value || sessionState.posProfile,
    company: document.querySelector<HTMLElement>("#config-company")?.textContent || sessionState.company,
    postingDate: "", periodStart: summary.startDateTime || "", lastChecked: Date.now(), lastError: "", valid: true, reason: "",
    failedClosing: "", failedClosingError: ""
  };
  applySessionToHeader(); renderSessionInfo(); updateCompleteSaleState();
  return true;
}
// Offline cold start: seed the POS Profile's default customer (online bootstrap normally does this) so checkout isn't blocked.
async function seedDefaultCustomerFromConfig(cfg: PosConfigurationSummary | null | undefined, force = false): Promise<void> {
  let defaultName = cfg?.defaultCustomer?.trim() || "";
  if (!defaultName) {
    const fromProfileUi = document.querySelector<HTMLElement>("#profile-customer")?.textContent?.trim() || "";
    if (fromProfileUi && fromProfileUi !== "—") defaultName = fromProfileUi;
  }
  if ((!force && selectedCustomer) || !defaultName) return;
  const base = { name: defaultName, customer_name: defaultName, customer_group: "", mobile_no: "", email_id: "", tax_id: "" };
  selectedCustomer = base;
  try {
    const c = await window.posAPI.loadCustomer(defaultName);
    if (c.customer) selectedCustomer = { ...base, customer_name: String(c.customer.customer_name ?? base.customer_name), customer_group: String(c.customer.customer_group ?? ""), mobile_no: String(c.customer.mobile_no ?? ""), email_id: String(c.customer.email_id ?? ""), tax_id: String(c.customer.tax_id ?? "") };
  } catch { /* offline: keep the cached default-customer base */ }
  showCustomer();
}

async function resetCustomerToProfileDefault(): Promise<void> {
  const cfg = await window.posAPI.getCachedPosConfiguration().catch(() => null);
  selectedCustomer = null;
  customerBenefits = { loyaltyProgram: "", availablePoints: 0, conversionFactor: 1 };
  benefitsOutdated = true;
  await seedDefaultCustomerFromConfig(cfg, true);
  if (!selectedCustomer) showCustomer();
}

function showCatalogTotals(totals: CatalogTotals): void {
  const fields: Record<string, string> = { "#catalog-items": String(totals.items), "#catalog-prices": String(totals.prices), "#catalog-barcodes": String(totals.barcodes), "#catalog-stock": String(totals.stockRows), "#catalog-synced": formatDateTime(totals.lastSynced) };
  for (const [selector, value] of Object.entries(fields)) {
    const element = document.querySelector<HTMLElement>(selector); if (element) element.textContent = value;
  }
  const barcodeCount = document.querySelector<HTMLElement>("#barcode-count");
  if (barcodeCount) barcodeCount.textContent = `Barcode count: ${totals.barcodes}`;
  const barcodeStatus = document.querySelector<HTMLElement>("#barcode-sync-status");
  if (barcodeStatus && totals.lastSynced) barcodeStatus.textContent = "Barcode Sync: Ready";
}

function showCatalogProgress(message: string): void { const element = document.querySelector<HTMLElement>("#catalog-progress"); if (element) element.textContent = message; }

function showCatalogResults(results: CatalogSearchResult[]): void {
  const container = document.querySelector<HTMLElement>("#catalog-results");
  if (!container) return;
  container.replaceChildren();
  for (const result of results) {
    const row = document.createElement("div"); row.className = "catalog-result";
    row.textContent = `${result.itemCode} — ${result.itemName} | Barcode: ${result.barcode ?? "—"} | UOM: ${result.uom} x${result.conversionFactor ?? 1} | Price: ${result.sellingPrice ?? "—"} ${result.currency ?? ""} | Stock: ${result.actualStock ?? "—"} | Warehouse: ${result.warehouse ?? "—"}`;
    container.append(row);
  }
}

let cartLines: CartLine[] = [];
let selectedCartIndex = -1;
let cartSearchResults: CatalogSearchResult[] = [];
let selectedSearchIndex = 0;
let selectedCustomer: CustomerResult | null = null;
let customerResults: CustomerResult[] = [];
let selectedCustomerIndex = 0;
let cartPreviewTimer: number | undefined;
let serverTotals: Record<string, unknown> | null = null;
// --- Server-validation state (version-tracked) ---
let currentCartVersion = 0;        // bumped on every cart / customer / coupon / loyalty change
let validatedCartVersion = -1;     // highest cart version confirmed by the server preview
let paymentPreparedVersion = -1;   // cart version the prepared payment belongs to
let previewStatus: "idle" | "local" | "validating" | "validated" | "applied" | "error" | "offline" = "idle";
let previewError = "";
let activePreviewPromise: Promise<void> | null = null;
let serverTaxRows: unknown[] | null = null;   // top-level tax rows returned by the server
let localFbrTotals: Record<string, unknown> | null = null;
// --- Receipt / submission state ---
let lastSaleResponse: Record<string, unknown> | null = null; // authoritative submission response, stored before any cart reset
let lastReceiptHtml: string | null = null;                   // server-rendered receipt HTML for printing
interface ReceiptSnapshotLine { name: string; code: string; barcode: string; uom: string; qty: number; rate: number; amount: number; }
interface ReceiptSnapshot { provisional: boolean; invoice: string; posting: string; cashier: string; customer: string; lines: ReceiptSnapshotLine[]; totals: FbrTotalsView; payments: PaymentRow[]; change: number; fbrStatus: string; fbrNumber: string; fbrApplicable: boolean; voucher: Record<string, unknown> | null; voucherWarning: string; }
let lastReceiptSnapshot: ReceiptSnapshot | null = null;      // sold-sale copy for the local (offline / server-unavailable) receipt
let receiptInvoice = "";                                     // POS Invoice name for (re)printing
let changeDue = 0;                                           // local estimate; server records gross cash tendered and returns authoritative change
let resumedHeldId: number | null = null;                     // id of the held sale currently resumed (removed after successful submit)
let receiptMode: "sale" | "history" | "refund" = "sale";     // sale = just submitted; history = duplicate/view; refund = return receipt
let receiptAutoPrintPending = false;
let receiptAutoPrintDone = false;
// --- Refund state ---
let refundData: Record<string, unknown> | null = null;       // server get_pos_invoice_for_refund payload
let refundTerminalId = "";                                   // persistent terminal_refund_id for the current refund operation
let salesHistoryRenderToken = 0;                              // guards a background refund-status patch from clobbering a newer search/filter render
let refundSubmitting = false;
let paymentMethods: string[] = [];
let paymentMethodTypes: Record<string, string> = {};
const PAYMENT_METHOD_GRID_COLUMNS = 3; // must match .payment-methods CSS grid-template-columns
let selectedPaymentMethodIndex = 0;
let paymentRows: PaymentRow[] = [];
let paymentsOutdated = false;
let prevServerConnected = false;
let cashierSession: CashierSession | null = null;
// "reset" is handled entirely by requestSupervisorPinSetup (a separate supervisor-
// authorized dialog), never by this in-form mode - see the #cashier-pin-reset handler.
type CashierPinMode = "login" | "setup" | "change";
let cashierPinMode: CashierPinMode = "login";
// Connectivity the cashier login form was last rendered for. Submit follows the visible form (password vs
// offline PIN) rather than re-reading the live status, which the 30s health poll can flip underneath it.
let cashierLoginFormOnline = false;
// --- POS session health ---
interface SessionState { openingEntry: string; status: string; user: string; posProfile: string; company: string; postingDate: string; periodStart: string; lastChecked: number; lastError: string; valid: boolean; reason: string; failedClosing: string; failedClosingError: string; }
let sessionState: SessionState = { openingEntry: "", status: "", user: "", posProfile: "", company: "", postingDate: "", periodStart: "", lastChecked: 0, lastError: "", valid: false, reason: "Not checked", failedClosing: "", failedClosingError: "" };
let authenticatedUser = "";
let sessionHasEntry = false;        // an opening entry was returned (even if invalid) — distinguishes "closed/mismatch" from "no shift"
let pendingSwitchEntry = "";        // a different active opening entry awaiting explicit confirmation to switch
let sessionCheckInFlight: Promise<boolean> | null = null;
let sessionCheckUnanswered = false; // the last check got no answer from the server, so it says nothing about the shift
let paymentEditIndex: number | null = null;
let terminalInvoiceId = "";
let submissionInProgress = false;
let startShiftInFlight = false;
let closeShiftInFlight = false;
let shiftClosed = false;          // set after a successful Close Shift; blocks F6/F9 until a new shift is started
let queueSyncInFlight = false;    // guards overlapping offline-queue sync runs
function emptyBenefits(): AppliedBenefits { return { loyaltyPoints: 0, couponCode: "", giftVoucherCode: "" }; }
function normalizeBenefits(value: AppliedBenefits | Record<string, unknown> | null | undefined): AppliedBenefits {
  return { loyaltyPoints: Number(value?.loyaltyPoints) || 0, couponCode: String(value?.couponCode ?? ""), giftVoucherCode: String(value?.giftVoucherCode ?? "") };
}
let appliedBenefits: AppliedBenefits = emptyBenefits();
let customerBenefits = { loyaltyProgram: "", availablePoints: 0, conversionFactor: 1 };
let benefitsOutdated = false;
// POS Profile.custom_allow_item_search (missing/legacy bootstrap => true).
let allowItemSearch = true;
// POS Profile.custom_allow_clear_cart (missing/legacy bootstrap => true).
let allowClearCart = true;
// POS Profile.custom_allow_held_sales (missing/legacy bootstrap => false; opt-in).
let allowHeldSales = false;
// POS Profile.disable_rounded_total is off: bills are paid in whole rupees.
let roundsBill = false;
// POS Profile.custom_require_void_reason (missing/legacy bootstrap => false). Retail skips the reason step.
let requireVoidReason = false;
// Foodpanda credit behavior comes entirely from the active cached POS Profile.
let isFoodpandaProfile = false;
let foodpandaCreditCustomer = "";
let foodpandaCreditMode = "";
let customerSearchTimer: number | undefined;
// Ignore overlapping wedge scans while a lookup runs and briefly after a hit.
const SCAN_SETTLE_MS = 120;
let scanBusy = false;
let scanReadyAt = 0;
let scannerFocusUntil = 0;
let scannerFocusTimer: number | undefined;
function cartInput(): HTMLInputElement | null { return document.querySelector<HTMLInputElement>("#cart-search"); }
function isScanInputBlocked(): boolean {
  return scanBusy || Date.now() < scanReadyAt;
}
function shouldFocusScanner(): boolean {
  const input = cartInput();
  const posScreen = document.querySelector<HTMLElement>("#pos-screen");
  return Boolean(input && !input.disabled && !posScreen?.hidden && !document.querySelector<HTMLDialogElement>("dialog[open]"));
}
function isEditableElement(element: Element | null): boolean {
  return element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement || Boolean(element?.closest("[contenteditable='true']"));
}
function isScannerTextKey(event: KeyboardEvent): boolean {
  // Accept any printable ASCII character a USB wedge scanner can emit.
  // Restricting to [A-Za-z0-9\-_.] dropped parentheses/date suffixes common in
  // shelf barcodes (e.g. 1024(09-27)), so the captured value never matched ERP.
  return !event.ctrlKey && !event.altKey && !event.metaKey
    && event.key.length === 1
    && event.key >= " "
    && event.key <= "~";
}
function captureScannerTextKey(event: KeyboardEvent): boolean {
  if (!isScannerTextKey(event) || !shouldFocusScanner() || isEditableElement(document.activeElement)) return false;
  // Swallow wedge characters during lookup/settle so a second scan cannot
  // concatenate onto the previous barcode and resolve the wrong item.
  if (isScanInputBlocked()) {
    event.preventDefault();
    event.stopPropagation();
    return true;
  }
  const input = cartInput();
  if (!input) return false;
  event.preventDefault();
  event.stopPropagation();
  applyScannerFocus();
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? input.value.length;
  input.value = `${input.value.slice(0, start)}${event.key}${input.value.slice(end)}`;
  const next = start + event.key.length;
  input.setSelectionRange(next, next);
  input.dispatchEvent(new Event("input", { bubbles: true }));
  return true;
}
function playBarcodeFailBeep(): void {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.value = 380;
    gain.gain.value = 0.09;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    window.setTimeout(() => { try { osc.stop(); void ctx.close(); } catch { /* ignore */ } }, 220);
  } catch { /* audio is optional */ }
}
function updateCartSearchUi(): void {
  const input = cartInput();
  if (!input) return;
  if (allowItemSearch) {
    input.placeholder = "Scan barcode or type / to search items";
    input.setAttribute("aria-label", "Scan barcode or search products");
  } else {
    input.placeholder = "Scan barcode (item search disabled)";
    input.setAttribute("aria-label", "Scan barcode");
  }
}
function updateClearCartUi(): void {
  const button = document.querySelector<HTMLButtonElement>("#cart-clear");
  if (button) button.hidden = !allowClearCart;
  const bar = document.querySelector<HTMLElement>("#pos-shortcut-bar");
  if (bar) {
    bar.textContent = allowClearCart
      ? "F2 Search · F3 Customer · F4 Change Qty · F6 Pay · F7 Benefits · F8 Void Item · F10 Clear Cart · F11 Fullscreen · ↑/↓ Select Row · +/- Change Qty · Esc Return to Scanner"
      : "F2 Search · F3 Customer · F4 Change Qty · F6 Pay · F7 Benefits · F8 Void Item · F11 Fullscreen · ↑/↓ Select Row · +/- Change Qty · Esc Return to Scanner";
  }
}
// Hides the entry points that CREATE a new hold when disabled. Resume/Rename/Delete
// (Held Sales screen) stay reachable regardless, so drafts held before an admin
// disabled this never get stranded.
function updateHeldSalesUi(): void {
  for (const id of ["hold-sale", "session-hold", "close-shift-hold"]) {
    const button = document.querySelector<HTMLButtonElement>(`#${id}`);
    if (button) button.hidden = !allowHeldSales;
  }
}
async function refreshItemSearchSetting(): Promise<void> {
  const cfg = await window.posAPI.getCachedPosConfiguration().catch(() => null);
  allowItemSearch = cfg?.allowItemSearch !== false;
  allowClearCart = cfg?.allowClearCart !== false;
  allowHeldSales = cfg?.allowHeldSales === true;
  requireVoidReason = cfg?.requireVoidReason === true;
  roundsBill = cfg?.roundsBill === true;
  updateCartSearchUi();
  updateClearCartUi();
  updateHeldSalesUi();
}
function applyScannerFocus(): boolean {
  const input = cartInput();
  if (!input || !shouldFocusScanner()) return false;
  input.focus({ preventScroll: true });
  const end = input.value.length;
  input.setSelectionRange(end, end);
  return document.activeElement === input;
}
function focusCart(sticky = false, nativeFocus = false): void {
  if (sticky) scannerFocusUntil = Date.now() + 800;
  if (nativeFocus) void window.posAPI.focusPosWindow();
  const tick = (): void => {
    const focused = applyScannerFocus();
    if (scannerFocusTimer !== undefined) {
      window.clearTimeout(scannerFocusTimer);
      scannerFocusTimer = undefined;
    }
    if ((!focused || Date.now() < scannerFocusUntil) && shouldFocusScanner()) {
      scannerFocusTimer = window.setTimeout(tick, 40);
    }
  };
  window.setTimeout(tick, 0);
  window.requestAnimationFrame(tick);
}
// POS confirmations/notices stay inside the renderer. Native alert()/confirm()
// can surrender the Windows foreground window and fail to return it, which is
// especially disruptive after Clear Cart because scanner input then appears
// dead until Alt+Tab. This modal never creates another OS window.
function showAppMessage(message: string, mode: "confirm" | "alert", titleText?: string): Promise<boolean> {
  const dialog = document.querySelector<HTMLDialogElement>("#app-message-dialog");
  const title = document.querySelector<HTMLElement>("#app-message-title");
  const text = document.querySelector<HTMLElement>("#app-message-text");
  const confirmButton = document.querySelector<HTMLButtonElement>("#app-message-confirm");
  const cancelButton = document.querySelector<HTMLButtonElement>("#app-message-cancel");
  if (!dialog || !title || !text || !confirmButton || !cancelButton) return Promise.resolve(mode === "alert");
  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  title.textContent = titleText ?? (mode === "confirm" ? "Confirm action" : "Notice");
  text.textContent = message;
  confirmButton.textContent = mode === "confirm" ? "Continue" : "OK";
  cancelButton.hidden = mode === "alert";
  return new Promise((resolve) => {
    let settled = false;
    const finish = (accepted: boolean): void => {
      if (settled) return;
      settled = true;
      confirmButton.removeEventListener("click", accept);
      cancelButton.removeEventListener("click", reject);
      dialog.removeEventListener("cancel", cancel);
      dialog.close();
      previousFocus?.focus({ preventScroll: true });
      if (!document.querySelector<HTMLElement>("#pos-screen")?.hidden) focusCart(true);
      resolve(accepted);
    };
    const accept = (): void => finish(true);
    const reject = (): void => finish(false);
    const cancel = (event: Event): void => { event.preventDefault(); finish(mode === "alert"); };
    confirmButton.addEventListener("click", accept);
    cancelButton.addEventListener("click", reject);
    dialog.addEventListener("cancel", cancel);
    dialog.showModal();
    window.setTimeout(() => confirmButton.focus(), 0);
  });
}
function appConfirm(message: string): Promise<boolean> {
  return showAppMessage(message, "confirm");
}
async function appAlert(message: string, titleText = "Notice"): Promise<void> {
  await showAppMessage(message, "alert", titleText);
}

function updateWindowMaximizeButton(state: MainWindowState): void {
  const button = document.querySelector<HTMLButtonElement>("#window-maximize");
  if (!button) return;
  const maximized = state.fullscreen || state.maximized;
  button.textContent = maximized ? "❐" : "□";
  button.title = maximized ? "Restore window" : "Maximize window";
  button.setAttribute("aria-label", button.title);
}

async function initializeWindowControls(): Promise<void> {
  const runtime = await window.posAPI.getRuntimeInfo();
  document.documentElement.dataset.platform = runtime.platform;
  document.documentElement.dataset.product = runtime.product;
  if (runtime.platform !== "electron") return;
  updateWindowMaximizeButton(await window.posAPI.getWindowState());
  window.posAPI.onWindowState(updateWindowMaximizeButton);
  document.querySelector<HTMLButtonElement>("#window-minimize")?.addEventListener("click", () => void window.posAPI.minimizeWindow());
  document.querySelector<HTMLButtonElement>("#window-maximize")?.addEventListener("click", async () => updateWindowMaximizeButton(await window.posAPI.toggleMaximizeWindow()));
  document.querySelector<HTMLButtonElement>("#window-close")?.addEventListener("click", () => void window.posAPI.closeWindow());
}
function cartMessage(message: string): void { const e = document.querySelector<HTMLElement>("#cart-message"); if (e) e.textContent = message; }
function clearCartSearch(): void { cartSearchResults = []; selectedSearchIndex = 0; const input = cartInput(); if (input) input.value = ""; document.querySelector<HTMLElement>("#cart-search-results")?.replaceChildren(); }
type PosScreen = "pos" | "settings" | "cashier-login" | "start-shift" | "close-shift" | "shift-count" | "shift-history" | "held-sales" | "sales-history" | "refund";
const screenIds: Record<PosScreen, string> = { pos: "#pos-screen", settings: "#settings-screen", "cashier-login": "#cashier-login-screen", "start-shift": "#start-shift-screen", "close-shift": "#close-shift-screen", "shift-count": "#shift-count-screen", "shift-history": "#shift-history-screen", "held-sales": "#held-sales-screen", "sales-history": "#sales-history-screen", refund: "#refund-screen" };
// Switches the visible view without touching cart/customer/payment state.
function showScreen(screen: PosScreen): void {
  for (const [key, selector] of Object.entries(screenIds)) { const el = document.querySelector<HTMLElement>(selector); if (el) el.hidden = key !== screen; }
  if (screen === "pos") focusCart(true);
}
function cashierDisplay(): string { return cashierSession ? (cashierSession.fullName || cashierSession.user) : ""; }
function cashierRequest(): Record<string, unknown> { return cashierSession ? { cashier_user: cashierSession.user } : {}; }
function sameUser(a: string, b: string): boolean { return a.trim().toLowerCase() === b.trim().toLowerCase(); }
function matchingSessionEntry(entries: Record<string, unknown>[], selectedProfile: string, cashierUser: string): Record<string, unknown> | null {
  const matches = entries.filter((entry) => {
    const status = String(entry.status ?? "Open");
    const docstatus = entry.docstatus === undefined || entry.docstatus === null || entry.docstatus === "" ? 1 : Number(entry.docstatus);
    const profile = String(entry.pos_profile ?? "");
    const user = String(entry.user ?? "");
    return status === "Open"
      && docstatus === 1
      && (!profile || !selectedProfile || sameUser(profile, selectedProfile))
      && (!user || sameUser(user, cashierUser));
  });
  return matches.length === 1 ? matches[0] : null;
}
function activeEntriesReason(entries: Record<string, unknown>[], selectedProfile: string, cashierUser: string, fallback: string): string {
  const active = entries.filter((entry) => {
    const status = String(entry.status ?? "Open");
    const docstatus = entry.docstatus === undefined || entry.docstatus === null || entry.docstatus === "" ? 1 : Number(entry.docstatus);
    return status === "Open" && docstatus === 1;
  });
  if (!active.length) return fallback;
  const summary = active.slice(0, 3).map((entry) => {
    const name = String(entry.name ?? entry.opening_entry ?? "unknown");
    const user = String(entry.user ?? "unknown user");
    const profile = String(entry.pos_profile ?? "unknown profile");
    return `${name} | ${user} | ${profile}`;
  }).join("; ");
  return `Active shift exists but is not available for cashier ${cashierUser} on profile ${selectedProfile}. ${summary}. Login as that cashier or close that shift in ERP.`;
}
// Reads the (already-set-elsewhere) textContent of the three header status
// fields and reflects it as a data-state attribute for CSS badge coloring —
// purely a presentation layer on top of existing state, no new state of its
// own, so it's safe to call opportunistically rather than threading it
// through every place that currently sets these fields' text.
function refreshHeaderStatusBadges(): void {
  const server = document.querySelector<HTMLElement>("#pos-server-status");
  if (server) { const text = server.textContent ?? ""; server.dataset.state = text === "Online" ? "ok" : text === "Reconnecting" ? "warn" : "err"; }
  const sync = document.querySelector<HTMLElement>("#pos-sync-status");
  if (sync) { const text = sync.textContent ?? ""; sync.dataset.state = text === "Ready" ? "ok" : text === "Session Invalid" ? "err" : text && text !== "—" ? "warn" : "neutral"; }
  const queue = document.querySelector<HTMLElement>("#pos-queue-status");
  if (queue) queue.dataset.state = queue.classList.contains("queue-pending") ? "warn" : "ok";
}
function updatePosHeader(): void { const set = (id: string, value: string) => { const e = document.querySelector<HTMLElement>(id); if (e) e.textContent = value || "—"; }; set("#pos-branch", (document.querySelector<HTMLInputElement>("#branch")?.value ?? "")); set("#pos-profile-name", document.querySelector<HTMLSelectElement>("#pos-profile")?.value ?? ""); set("#pos-terminal", document.querySelector<HTMLInputElement>("#terminal-id")?.value ?? ""); set("#pos-cashier", cashierDisplay()); set("#pos-opening-entry", document.querySelector<HTMLElement>("#session-opening-entry")?.textContent ?? ""); refreshHeaderStatusBadges(); }
function showCustomer(): void { const e=document.querySelector<HTMLElement>("#pos-customer"); if(e)e.textContent=selectedCustomer?`${selectedCustomer.customer_name || selectedCustomer.name}${navigator.onLine?"":" (Cached)"}`:"—"; }
function textSpan(className: string, text: unknown): HTMLSpanElement { const span = document.createElement("span"); span.className = className; span.textContent = String(text ?? ""); return span; }
function customerInput(): HTMLInputElement | null { return document.querySelector<HTMLInputElement>("#customer-search"); }
async function selectCustomer(customer: CustomerResult): Promise<void> {
  // Commit the selection before the detail fetch: offline, that fetch waits for its network timeout and
  // must not delay (or appear to cancel) choosing a customer from the synced list.
  selectedCustomer = customer;
  showCustomer();
  // mark payment and benefits allocation outdated when customer changes
  if (paymentRows.length) paymentsOutdated = true;
  appliedBenefits = emptyBenefits();
  benefitsOutdated = true;
  customerBenefits = { loyaltyProgram: "", availablePoints: 0, conversionFactor: 1 };
  scheduleCartPreview();
  document.querySelector<HTMLDialogElement>("#customer-dialog")?.close();
  focusCart();
  const result = await window.posAPI.loadCustomer(customer.name);
  if (selectedCustomer !== customer) return; // cashier picked another customer while this loaded
  void loadCustomerBenefits().then(() => {
    const detail = document.querySelector<HTMLElement>("#customer-detail");
    if (!detail) return;
    const data = result.customer;
    const name = data ? String(data.customer_name ?? customer.customer_name) : customer.customer_name;
    const mobile = data ? String(data.mobile_no ?? customer.mobile_no ?? "") : (customer.mobile_no || "");
    const program = customerBenefits.loyaltyProgram || (data ? String(data.loyalty_program ?? "") : "");
    const pointsPart = !isOnline()
      ? "Points unavailable offline"
      : program
        ? `${program} · ${customerBenefits.availablePoints} pts`
        : "Not enrolled in loyalty";
    detail.textContent = `${name} · ${mobile || "—"} · ${pointsPart}${result.cached ? " (Cached)" : ""}`;
  });
  const detail = document.querySelector<HTMLElement>("#customer-detail");
  if (detail) {
    const data = result.customer;
    detail.textContent = data
      ? `${String(data.customer_name ?? customer.customer_name)} · ${String(data.mobile_no ?? customer.mobile_no ?? "—")} · Loading points…`
      : (result.error ?? "Customer unavailable");
  }
}
async function searchCustomer(preserveSelection = false): Promise<void> {
  const query = customerInput()?.value.trim() ?? "";
  customerResults = await window.posAPI.searchCustomers(query);
  if (!preserveSelection) selectedCustomerIndex = 0;
  selectedCustomerIndex = Math.min(selectedCustomerIndex, Math.max(0, customerResults.length - 1));
  const box = document.querySelector<HTMLElement>("#customer-results");
  if (!box) return;
  box.replaceChildren(...customerResults.map((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `secondary-button search-result${i === selectedCustomerIndex ? " selected" : ""}`;
    const mobile = c.mobile_no || "—";
    const legacy = (c.custom_legacy_customer_code || "").trim();
    const code = legacy || c.name;
    // Customer names can come from walk-in creation or Sales: never parse them as HTML.
    b.append(textSpan("search-name", c.customer_name), textSpan("search-meta", mobile), textSpan("search-code", code));
    b.onclick = () => void selectCustomer(c);
    return b;
  }));
  box.querySelector<HTMLElement>(".selected")?.scrollIntoView({ block: "nearest" });
}
function scheduleCustomerSearch(): void {
  if (customerSearchTimer) window.clearTimeout(customerSearchTimer);
  customerSearchTimer = window.setTimeout(() => { void searchCustomer(); }, 200);
}
function openCustomerSearch(): void { const dialog=document.querySelector<HTMLDialogElement>("#customer-dialog"); if(!dialog)return; dialog.showModal(); const createButton=document.querySelector<HTMLButtonElement>("#new-customer"); if(createButton)createButton.disabled=!isOnline(); const detail=document.querySelector<HTMLElement>("#customer-detail"); if(detail)detail.textContent=isOnline()?"":"Online connection required to create a customer."; const input=customerInput(); if(input){input.value="";input.focus();} void searchCustomer(); }
function isOnline(): boolean { return document.querySelector<HTMLElement>("#pos-server-status")?.textContent === "Online"; }
function fmtMoney(value: number): string { return money2(value).toFixed(2); }
function setText(id: string, value: string): void { const e = document.querySelector<HTMLElement>(id); if (e) e.textContent = value || "—"; }

async function offlineLocalBlocker(requirePayment = false): Promise<string | null> {
  const [cfg, totals, methods] = await Promise.all([
    window.posAPI.getCachedPosConfiguration().catch(() => null),
    window.posAPI.getCatalogTotals().catch(() => ({ items: 0, prices: 0, barcodes: 0, stockRows: 0, lastSynced: null })),
    window.posAPI.getPaymentMethods().catch(() => [] as string[])
  ]);
  if (!cfg) return "No cached POS configuration.";
  if (!methods.length) return "No cached payment methods.";
  if (!totals.items || !totals.prices) return "No local item/price data.";
  if (!selectedCustomer) return "Missing Customer.";
  if (!cartLines.length) return "Cart is empty.";
  if (cartLines.some((line) => line.sellingPrice === null || line.sellingPrice === undefined)) return "Missing local item price.";
  // Recalculate when ERP drops after online validation; offline checkout needs
  // a complete local estimate for this exact cart, including every item's tax.
  if (previewStatus !== "offline" || validatedCartVersion !== currentCartVersion) {
    if (previewStatus !== "local" || !activePreviewPromise) scheduleCartPreview();
    if (activePreviewPromise) await activePreviewPromise;
  }
  if (previewStatus !== "offline" || validatedCartVersion !== currentCartVersion || !localFbrTotals) {
    return previewError || "Local tax calculation is not ready. Sync item tax configuration and try again.";
  }
  if (appliedBenefits.giftVoucherCode) return "Gift voucher redemption requires ERP online validation. Remove voucher to sell offline.";
  if (requirePayment && !isFoodPandaCreditPrepared() && remainingAmount() > 0.0001) return "Payment is incomplete.";
  if (requirePayment && paymentPreparedVersion !== currentCartVersion) return "Payment not prepared for current cart.";
  if (requirePayment && paymentsOutdated) return "Payment draft is outdated.";
  return null;
}

// --- Offline sale queue UI ---------------------------------------------------
// Reflect connectivity + pending-queue count in the header badge and the OFFLINE banner.
async function updateOfflineUi(): Promise<void> {
  const online = isOnline();
  let counts = { queued: 0, failed: 0 };
  try { counts = await window.posAPI.getQueueStatus(); } catch { /* DB not ready — leave zeros */ }
  const queueEl = document.querySelector<HTMLElement>("#pos-queue-status");
  if (queueEl) { queueEl.textContent = counts.queued > 0 ? `${counts.queued} pending` : (online ? "Synced" : "—"); queueEl.className = counts.queued > 0 ? "queue-pending" : ""; }
  refreshHeaderStatusBadges();
  const banner = document.querySelector<HTMLElement>("#pos-offline-banner");
  const text = document.querySelector<HTMLElement>("#pos-offline-text");
  const show = !online || counts.queued > 0;
  if (banner) banner.hidden = !show;
  if (text) text.textContent = !online
    ? `Offline Session — Sales Queued${counts.queued ? ` (${counts.queued} pending)` : ""}.`
    : counts.queued ? `Back online — ${counts.queued} queued sale(s) pending sync.` : "";
  const syncBtn = document.querySelector<HTMLButtonElement>("#pos-sync-queue");
  if (syncBtn) syncBtn.disabled = !online || counts.queued === 0;
}
// Replay the offline queue to the server. Called on reconnect and from the manual "Sync Now" button.
async function syncQueueNow(manual = false): Promise<void> {
  if (!isOnline()) { if (manual) cartMessage("Still offline — queued sales will sync when the server returns."); return; }
  if (queueSyncInFlight) return;
  queueSyncInFlight = true;
  try {
    void window.posAPI.syncVoidLog().catch(() => undefined);
    const r = await window.posAPI.syncSaleQueue();
    if (manual || r.synced || r.failed || r.error) cartMessage(r.error ? `Queue sync stopped: ${r.error}. ${r.remaining} sale(s) remain queued.` : `Queue sync: ${r.synced} synced${r.failed ? `, ${r.failed} failed` : ""}${r.remaining ? `, ${r.remaining} remaining` : ""}.`);
  } catch { if (manual) cartMessage("Queue sync failed — will retry on next reconnect."); }
  finally { queueSyncInFlight = false; await updateOfflineUi(); }
}

// --- Start Shift -------------------------------------------------------------
function updateOpeningTotal(): void {
  const total = [...document.querySelectorAll<HTMLInputElement>("#shift-opening-amounts input")].reduce((sum, input) => sum + (Number(input.value) || 0), 0);
  setText("#shift-opening-total", fmtMoney(total));
}
async function showStartShift(): Promise<void> {
  const online = isOnline();
  // Refresh POS Configuration (Terminal ID, branch, warehouse, payment modes, tax rows) before
  // showing this screen — reached both when starting a shift and right after closing one
  // (submitCloseShift routes back here). A terminal-side field like Terminal ID can be set on
  // the server between shifts, and the background refresh (SYNC_FRESH.config) may not have run
  // since, so do it unconditionally here.
  if (online) {
    const message = document.querySelector<HTMLElement>("#start-shift-message");
    if (message) message.textContent = "Refreshing configuration…";
    await syncConfigNow();
    const settings = await window.posAPI.loadSettings().catch(() => null);
    if (settings) populateSettingsForm(settings);
    if (message) message.textContent = "";
  }
  const dot = document.querySelector<HTMLElement>("#start-shift-online");
  if (dot) { dot.textContent = online ? "Online" : "Offline"; dot.className = `online-dot ${online ? "online" : "offline"}`; }
  setText("#shift-cashier", cashierDisplay());
  setText("#shift-company", document.querySelector<HTMLElement>("#config-company")?.textContent ?? "");
  setText("#shift-branch", document.querySelector<HTMLInputElement>("#branch")?.value ?? "");
  setText("#shift-profile", document.querySelector<HTMLSelectElement>("#pos-profile")?.value ?? "");
  setText("#shift-warehouse", document.querySelector<HTMLInputElement>("#warehouse")?.value ?? document.querySelector<HTMLElement>("#config-warehouse")?.textContent ?? "");
  setText("#shift-terminal", document.querySelector<HTMLInputElement>("#terminal-id")?.value ?? "");
  setText("#shift-datetime", new Date().toLocaleString());
  const message = document.querySelector<HTMLElement>("#start-shift-message");
  const box = document.querySelector<HTMLElement>("#shift-opening-amounts");
  const modes = await window.posAPI.getPaymentMethods();
  if (!modes.length) { if (message) message.textContent = "No payment methods loaded from POS Profile — run Force Full POS Configuration Sync in Settings."; if (box) box.replaceChildren(); }
  else {
    if (message) message.textContent = "";
    if (box) box.replaceChildren(...modes.map((mode) => {
      const row = document.createElement("div"); row.className = "shift-balance-row";
      const label = document.createElement("span"); label.textContent = mode;
      const input = document.createElement("input"); input.type = "number"; input.min = "0"; input.step = "0.01"; input.dataset.mode = mode; input.value = "0";
      input.addEventListener("input", updateOpeningTotal);
      row.append(label, input); return row;
    }));
  }
  updateOpeningTotal();
  showScreen("start-shift");
}
function isActiveSessionStartError(error: string | null | undefined): boolean {
  const message = (error ?? "").trim().toLowerCase();
  if (!message || message.includes("no active")) return false;
  return /active (session|shift|pos opening entry) found/.test(message)
    || /already (has )?(an )?(open|active) (pos )?(opening entry|shift|session)/.test(message)
    || /(pos opening entry|shift|session) (already )?(is )?(open|active)/.test(message);
}
async function startShift(): Promise<void> {
  const message = document.querySelector<HTMLElement>("#start-shift-message");
  const button = document.querySelector<HTMLButtonElement>("#start-shift");
  if (startShiftInFlight) return;                                          // prevent duplicate submission
  if (!cashierSession) { if (message) message.textContent = "Cashier login is required before starting shift."; showScreen("cashier-login"); return; }
  if (cashierSession.offlineLogin) { if (message) message.textContent = "Start Shift requires online cashier login."; return; }
  if (!cashierSession.canStartShift) { if (message) message.textContent = "This cashier is not allowed to start shift."; return; }
  if (!isOnline()) { if (message) message.textContent = "Online connection required to start shift"; return; }
  const balances = [...document.querySelectorAll<HTMLInputElement>("#shift-opening-amounts input")]
    .map((input) => ({ mode_of_payment: input.dataset.mode ?? "", opening_amount: Number(input.value) || 0 }))
    .filter((row) => Boolean(row.mode_of_payment));
  if (!balances.length) { if (message) message.textContent = "No payment methods loaded from POS Profile"; return; }
  startShiftInFlight = true;
  if (button) button.disabled = true;
  if (message) message.textContent = "Starting shift…";
  try {
    const result = await window.posAPI.startPosSession({ opening_balances: balances, cashier_user: cashierSession.user });
    if (!result.success || !result.session) {
      if (isActiveSessionStartError(result.error)) {
        if (message) message.textContent = "Active session found. Loading existing shift...";
        await refreshFromStartShift();
        return;
      }
      if (message) message.textContent = result.error ?? "Unable to start shift";
      return;
    }
    const s = result.session;
    showPosSessionSummary({ sessionStatus: "Open", openingEntry: String(s.opening_entry ?? s.name ?? ""), user: String(s.user ?? ""), startDateTime: String(s.period_start_date ?? s.creation ?? ""), openingBalanceRowsCount: Array.isArray(s.balance_details) ? s.balance_details.length : 0, lastSynced: new Date().toISOString() });
    // Server cached/returned the active Opening Entry (idempotent — never creates a duplicate); re-validate then open POS.
    shiftClosed = false;
    sessionState.openingEntry = "";
    const ok = await validateSession("start-shift");
    updatePosHeader();
    if (ok) { if (message) message.textContent = ""; showScreen("pos"); }
    else if (message) message.textContent = sessionCheckProblem() || "Session could not be validated after starting the shift.";
  } finally {
    startShiftInFlight = false;
    if (button) button.disabled = false;
  }
}

// Refresh Session from the Start Shift screen: adopt an already-active shift (if any) and jump to POS.
async function refreshFromStartShift(): Promise<void> {
  const message = document.querySelector<HTMLElement>("#start-shift-message");
  if (!isOnline()) { if (message) message.textContent = "Online connection required to refresh the session"; return; }
  if (message) message.textContent = "Refreshing session…";
  const previousEntry = sessionState.openingEntry;
  sessionState.openingEntry = "";
  const ok = await validateSession("start-shift-refresh");
  if (sessionCheckUnanswered) sessionState.openingEntry = previousEntry;
  updatePosHeader();
  if (ok) { shiftClosed = false; if (message) message.textContent = ""; showScreen("pos"); }
  else { await showStartShift(); if (message) message.textContent = sessionCheckProblem() || "No active POS Opening Entry found."; }
}

// --- Close Shift -------------------------------------------------------------
let closeShiftSummary: ShiftSummary | null = null;
let closeShiftVoids: { count: number; amount: number } = { count: 0, amount: 0 };
// Set by showCloseShift when the active cashier needed a supervisor step-up
// to even open this screen; passed through to close_pos_session, which
// consumes it server-side, atomically with the close itself. Null when the
// active session is already privileged (no token needed - see api.py).
// Cleared after every close attempt and whenever leaving the screen so a
// stale token from an earlier shift can never be reused for a later one.
let closeShiftSupervisorToken: string | null = null;
let refundSupervisorToken: string | null = null;
function shiftNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() && !Number.isNaN(Number(value))) return Number(value);
  return null;
}
function normalizeShiftSummary(summary: ShiftSummary): ShiftSummary {
  const payments = summary.payments.map((p) => {
    const opening = money2(shiftNumber(p.opening_amount) ?? 0);
    const collected = money2(shiftNumber(p.collected_amount) ?? 0);
    const saleRaw = shiftNumber(p.sale_amount);
    const refundRaw = shiftNumber(p.refund_amount);
    const sale = money2(saleRaw ?? Math.max(collected, 0));
    let refund = money2(refundRaw ?? Math.min(collected, 0));
    if (refund > 0) refund = -refund;
    const net = money2((saleRaw !== null || refundRaw !== null) ? sale + refund : (shiftNumber(p.net_movement) ?? (sale + refund)));
    const expected = money2(opening + net);
    return { ...p, opening_amount: opening, collected_amount: net, sale_amount: sale, refund_amount: refund, net_movement: net, expected_amount: expected };
  });
  const paymentCollected = money2(payments.reduce((sum, p) => sum + (p.net_movement ?? 0), 0));
  const explicitCollected = shiftNumber(summary.collectedSales);
  const collectedSales = money2(explicitCollected ?? paymentCollected);
  const explicitSystem = shiftNumber(summary.systemSales);
  const loyaltyAmount = money2(shiftNumber(summary.loyaltyAmount) ?? 0);
  const systemSales = money2(explicitSystem ?? (summary.systemSales === undefined ? collectedSales + loyaltyAmount : collectedSales));
  const reconciliationGap = money2(shiftNumber(summary.reconciliationGap) ?? (systemSales - collectedSales));
  const otherAdjustment = money2(shiftNumber(summary.otherAdjustment) ?? (reconciliationGap - loyaltyAmount));
  return {
    ...summary,
    payments,
    netSales: money2(payments.reduce((sum, p) => sum + (p.sale_amount ?? 0), 0)),
    refunds: money2(payments.reduce((sum, p) => sum + (p.refund_amount ?? 0), 0)),
    totalOpening: money2(payments.reduce((sum, p) => sum + p.opening_amount, 0)),
    totalExpected: money2(payments.reduce((sum, p) => sum + p.expected_amount, 0)),
    systemSales,
    collectedSales,
    loyaltyAmount,
    loyaltyPointsRedeemed: Math.round(shiftNumber(summary.loyaltyPointsRedeemed) ?? 0),
    loyaltyRedemptionCount: Math.round(shiftNumber(summary.loyaltyRedemptionCount) ?? 0),
    unhonoredLoyaltyAmount: money2(shiftNumber(summary.unhonoredLoyaltyAmount) ?? 0),
    unhonoredLoyaltyPoints: Math.round(shiftNumber(summary.unhonoredLoyaltyPoints) ?? 0),
    unhonoredLoyaltyCount: Math.round(shiftNumber(summary.unhonoredLoyaltyCount) ?? 0),
    reconciliationGap,
    otherAdjustment
  };
}
function reconRows(): { mode: string; expected: number; opening: number; actual: number }[] {
  return [...document.querySelectorAll<HTMLElement>("#close-recon-rows .close-recon-row")].map((row) => ({
    mode: row.dataset.mode ?? "",
    opening: Number(row.dataset.opening) || 0,
    expected: Number(row.dataset.expected) || 0,
    actual: Number(row.querySelector<HTMLInputElement>("input")?.value) || 0
  }));
}
function updateCloseDifferences(): void {
  let totalDiff = 0;
  for (const row of document.querySelectorAll<HTMLElement>("#close-recon-rows .close-recon-row")) {
    const expected = Number(row.dataset.expected) || 0;
    const actual = Number(row.querySelector<HTMLInputElement>("input")?.value) || 0;
    const diff = money2(actual - expected); totalDiff += diff;
    const diffEl = row.querySelector<HTMLElement>(".recon-diff");
    if (diffEl) { diffEl.textContent = fmtMoney(diff); diffEl.className = `recon-diff ${Math.abs(diff) < 0.005 ? "balanced" : diff > 0 ? "over" : "short"}`; }
  }
  const totalEl = document.querySelector<HTMLElement>("#close-total-difference");
  if (totalEl) { totalEl.textContent = fmtMoney(totalDiff); totalEl.className = Math.abs(totalDiff) < 0.005 ? "balanced" : "warn"; }
}
function shiftPrintStyle(): string {
  return `<style>
    @page{size:80mm auto;margin:0}
    *{box-sizing:border-box}
    @media print{html,body{width:80mm!important;max-width:80mm!important;margin:0!important;padding:0!important;background:#fff!important;overflow:visible!important}}
    html,body{width:80mm;max-width:80mm;margin:0;padding:0;color:#000!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .shift-summary{width:80mm;max-width:80mm;margin:0 auto;padding:2mm 2mm 3mm;font:700 12px/1.5 monospace;color:#000;overflow:visible}
    .shift-summary-line{display:flex;align-items:flex-start;gap:2mm;width:100%;min-width:0}
    .shift-summary-label{flex:1 1 auto;min-width:0;overflow-wrap:anywhere;word-break:break-word}
    .shift-summary-value{flex:0 0 auto;min-width:0;white-space:nowrap;text-align:right}
    .shift-summary hr{border:0;border-top:1px dotted #000;margin:2mm 0}
  </style>`;
}
// Thermal-receipt-width shift summary: opening, sales, refunds, actual, difference
// (+ amount received by mode, like Sales Dashboard payment mix, and per-mode difference).
function buildShiftSummaryHtml(): string {
  const s = closeShiftSummary;
  const rows = reconRows();
  const opening = rows.reduce((a, r) => a + r.opening, 0) || (s?.totalOpening ?? 0);
  const expected = rows.reduce((a, r) => a + r.expected, 0) || (s?.totalExpected ?? 0);
  const actual = rows.reduce((a, r) => a + r.actual, 0);
  const difference = money2(actual - expected);
  const sales = s?.netSales ?? 0;
  const refunds = s?.refunds ?? 0;
  const esc = (t: string) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c] ?? c));
  const branch = document.querySelector<HTMLInputElement>("#branch")?.value ?? "";
  const cashier = s?.user || (document.querySelector<HTMLElement>("#pos-cashier")?.textContent ?? "—");
  const opened = s?.periodStart ? new Date(s.periodStart).toLocaleString() : "—";
  const line = (label: string, value: number, bold = false) => `<div class="shift-summary-line" style="font-weight:${bold ? 900 : 700}"><span class="shift-summary-label">${esc(label)}</span><span class="shift-summary-value">${value.toFixed(2)}</span></div>`;
  // Payment mix by mode (Cash / Credit Card / …) — same split Sales Dashboard shows.
  const receivedByMode = (s?.payments ?? [])
    .map((p) => ({
      mode: p.mode_of_payment,
      amount: money2(p.net_movement ?? p.collected_amount)
    }))
    .filter((p) => p.mode);
  const receivedSection = receivedByMode.length
    ? `<hr/><div style="text-align:center;font-size:11px;font-weight:800">Amount Received by Mode</div>${receivedByMode.map((p) => line(p.mode, p.amount)).join("")}`
    : "";
  const perMode = rows.map((r) => line(r.mode, money2(r.actual - r.expected))).join("");
  // Keep shift summaries on the same constrained 80mm canvas as receipts.
  // Without an explicit border-box width, Chromium can lay out the body at
  // the full page width and the printer clips the rightmost amount digits.
  const style = shiftPrintStyle();
  const body = `<div class="shift-summary">
    <div style="text-align:center;font-weight:900"><strong>${esc(branch || "POS")}</strong><br/>SHIFT SUMMARY</div>
    <hr/>
    <div>Opening Entry: ${esc(s?.openingEntry ?? "—")}</div>
    <div>Cashier: ${esc(cashier)}</div>
    <div>POS Profile: ${esc(s?.posProfile ?? "—")}</div>
    <div>Opened: ${esc(opened)}</div>
    <div>Printed: ${new Date().toLocaleString()}</div>
    <hr/>
    ${line("Opening", opening)}
    ${line("System Sales", s?.systemSales ?? sales)}
    ${line("Loyalty Redeemed", s?.loyaltyAmount ?? 0)}
    ${line("Loyalty Points", s?.loyaltyPointsRedeemed ?? 0)}
    ${line("Collected Sales", s?.collectedSales ?? sales)}
    ${line("Refunds", refunds)}
    ${line("Expected", expected)}
    ${line("Actual (counted)", actual)}
    ${line("Difference", difference, true)}
    ${line("Other Adjustment", s?.otherAdjustment ?? 0)}
    ${receivedSection}
    <hr/>
    <div style="text-align:center;font-size:11px;font-weight:800">Voids this shift</div>
    <div style="display:flex;justify-content:space-between;font-weight:700"><span>Void events</span><span>${closeShiftVoids.count}</span></div>
    ${line("Void value (est.)", closeShiftVoids.amount)}
    <hr/>
    <div style="text-align:center;font-size:11px;font-weight:800">Difference by mode</div>
    ${perMode}
    ${s?.isEstimate ? '<hr/><div style="text-align:center;font-size:10px;font-weight:700">Local estimate — server is authoritative</div>' : ""}
  </div>`;
  return `<!doctype html><html><head><meta charset="utf-8">${style}</head><body>${body}</body></html>`;
}
async function printShiftSummary(): Promise<void> {
  const message = document.querySelector<HTMLElement>("#close-shift-message");
  if (!closeShiftSummary) { if (message) message.textContent = "Open Close Shift first to load the summary."; return; }
  const result = await window.posAPI.printReceipt(buildShiftSummaryHtml());
  if (message) message.textContent = result.success ? "Shift summary sent to printer." : `Print failed: ${result.error ?? "Unknown error"}`;
}

async function showCloseShift(): Promise<void> {
  const message = document.querySelector<HTMLElement>("#close-shift-message");
  if (!cashierSession) { cartMessage("Cashier login required."); await showCashierLogin("Cashier login required."); return; }
  if (cashierSession?.offlineLogin) { cartMessage("Close Shift requires online cashier login."); showScreen("pos"); return; }
  if (!isOnline()) { if (message) message.textContent = "Online connection required to close shift"; cartMessage("Online connection required to close shift"); showScreen("pos"); return; }
  closeShiftSupervisorToken = null;
  const countForm = await window.posAPI.getShiftCountForm();
  if (countForm.error) { cartMessage(countForm.error); showScreen("pos"); return; }
  if (countForm.enabled) { await showShiftCount(countForm); return; }
  if (!cashierSession.canCloseShift) {
    const auth = await requestSupervisorActionAuthorization("close_shift");
    if (!auth.ok) { showScreen("pos"); return; }
    closeShiftSupervisorToken = auth.token;
  }
  // Validate there is an active shift before opening the form.
  if (!(await validateSession("close-shift"))) { showScreen("pos"); showSessionProblem(); return; }
  if (txnInProgress()) {
    showScreen("pos");
    if (message) message.textContent = "";
    cartMessage(allowHeldSales
      ? "Finish or hold the current sale/payment before closing the shift."
      : "Finish the current sale/payment before closing the shift.");
    return;
  }
  // Drain any queued offline sales first so expected totals (server POS Invoices) include them.
  await syncQueueNow();
  const queue = await window.posAPI.getQueueStatus().catch(() => ({ queued: 0, failed: 0 }));
  const result = await window.posAPI.getShiftSummary({ opening_entry: sessionState.openingEntry, cashier_user: cashierSession.user });
  if (!result.success || !result.summary) { showScreen("pos"); cartMessage(result.error ?? "Unable to load shift summary"); return; }
  closeShiftSummary = normalizeShiftSummary(result.summary);
  closeShiftVoids = await window.posAPI.listVoidLog({ openingEntry: sessionState.openingEntry }).then((r) => r.summary).catch(() => ({ count: 0, amount: 0 }));
  const s = closeShiftSummary;
  setText("#close-opening-entry", s.openingEntry);
  setText("#close-cashier", s.user);
  setText("#close-profile", s.posProfile);
  setText("#close-opened-at", s.periodStart ? new Date(s.periodStart).toLocaleString() : "—");
  setText("#close-invoice-count", String(s.invoiceCount));
  setText("#close-net-sales", fmtMoney(s.netSales));
  setText("#close-system-sales", fmtMoney(s.systemSales ?? s.netSales));
  setText("#close-loyalty-redeemed", `${fmtMoney(s.loyaltyAmount ?? 0)} (${s.loyaltyPointsRedeemed ?? 0} pts)`);
  setText("#close-collected-sales", fmtMoney(s.collectedSales ?? s.netSales));
  setText("#close-other-adjustment", fmtMoney(s.otherAdjustment ?? 0));
  const note = document.querySelector<HTMLElement>("#close-estimate-note"); if (note) note.hidden = !s.isEstimate;
  const heldCount = await window.posAPI.listHeldSales().then((rows) => rows.length).catch(() => 0);
  if (message) message.textContent = queue.queued > 0
    ? `Warning: ${queue.queued} offline sale(s) could not be synced and are NOT included in expected totals. Sync the queue before closing if possible.`
    : `Review counted amounts carefully. Submit Close Shift will create the ERP POS Closing Entry, close this shift, print the summary, delete ${heldCount} held sale(s), and require a new shift before selling again.`;
  const box = document.querySelector<HTMLElement>("#close-recon-rows");
  const normalizedSummary = closeShiftSummary;
  if (box && normalizedSummary) box.replaceChildren(...normalizedSummary.payments.map((p) => {
    const row = document.createElement("div"); row.className = "close-recon-row";
    row.dataset.mode = p.mode_of_payment; row.dataset.opening = String(p.opening_amount); row.dataset.expected = String(p.expected_amount);
    const mode = document.createElement("span"); mode.textContent = p.mode_of_payment;
    const opening = document.createElement("span"); opening.textContent = fmtMoney(p.opening_amount);
    const sales = document.createElement("span"); sales.textContent = fmtMoney(p.sale_amount ?? Math.max(p.collected_amount, 0));
    const refunds = document.createElement("span"); refunds.textContent = fmtMoney(p.refund_amount ?? Math.min(p.collected_amount, 0));
    const net = document.createElement("span"); net.textContent = fmtMoney(p.net_movement ?? p.collected_amount);
    const expected = document.createElement("span"); expected.textContent = fmtMoney(p.expected_amount);
    const actualWrap = document.createElement("span");
    const input = document.createElement("input"); input.type = "number"; input.step = "0.01"; input.value = fmtMoney(p.expected_amount);
    input.addEventListener("input", updateCloseDifferences); actualWrap.append(input);
    const diff = document.createElement("span"); diff.className = "recon-diff balanced"; diff.textContent = "0.00";
    row.append(mode, opening, sales, refunds, net, expected, actualWrap, diff); return row;
  }));
  updateCloseDifferences();
  showScreen("close-shift");
}
function markShiftClosed(): void {
  shiftClosed = true;
  sessionState = { openingEntry: "", status: "Closed", user: "", posProfile: sessionState.posProfile, company: sessionState.company, postingDate: "", periodStart: "", lastChecked: Date.now(), lastError: "", valid: false, reason: "Shift closed", failedClosing: "", failedClosingError: "" };
  showPosSessionSummary({ sessionStatus: "Not Open", openingEntry: "", user: "", startDateTime: "", openingBalanceRowsCount: 0, lastSynced: new Date().toISOString() });
  applySessionToHeader(); renderSessionInfo(); updateCompleteSaleState();
}
async function submitCloseShift(): Promise<void> {
  const message = document.querySelector<HTMLElement>("#close-shift-message");
  const button = document.querySelector<HTMLButtonElement>("#close-shift-submit");
  if (closeShiftInFlight) return;
  if (!cashierSession) { if (message) message.textContent = "Cashier login required."; return; }
  // No canCloseShift re-check here - showCloseShift is the only path to this
  // screen (it's the only place that shows "close-shift") and already
  // required either the role or a fresh supervisor authorization to get
  // here, stashing the resulting token in closeShiftSupervisorToken below.
  if (!isOnline()) { if (message) message.textContent = "Online connection required to close shift"; return; }
  if (!closeShiftSummary) { if (message) message.textContent = "Shift summary not loaded"; return; }
  // Re-validate the session immediately before submitting.
  if (!(await validateSession("close-submit"))) { if (message) message.textContent = sessionCheckProblem() || "POS session is no longer active"; return; }
  const rows = reconRows();
  const totalDiff = rows.reduce((sum, r) => sum + (r.actual - r.expected), 0);
  const heldCount = await window.posAPI.listHeldSales().then((rows) => rows.length).catch(() => 0);
  if (!(await appConfirm(`Close Shift will submit an ERP POS Closing Entry, mark this shift closed, print the shift summary, delete ${heldCount} held sale(s), and block new sales until a new shift is opened. Continue?`))) return;
  if (Math.abs(totalDiff) >= 0.005 && !(await appConfirm(`There is a difference of ${fmtMoney(totalDiff)} between counted and expected amounts. Submit the closing entry anyway?`))) return;
  closeShiftInFlight = true;
  if (button) button.disabled = true;
  if (message) message.textContent = "Submitting closing entry…";
  try {
    const result = await window.posAPI.closeShift({
      opening_entry: closeShiftSummary.openingEntry,
      cashier_user: cashierSession?.user ?? "",
      closing_balances: rows.map((r) => ({ mode_of_payment: r.mode, opening_amount: r.opening, expected_amount: r.expected, closing_amount: money2(r.actual), difference: money2(r.actual - r.expected) })),
      notes: document.querySelector<HTMLTextAreaElement>("#close-notes")?.value ?? "",
      supervisor_token: closeShiftSupervisorToken ?? ""
    });
    if (!result.success) { if (message) message.textContent = result.error ?? "Unable to close shift"; return; }
    if (message) message.textContent = "Shift closed. Printing summary...";
    await window.posAPI.printReceipt(buildShiftSummaryHtml());
    // Shift closed: mark closed locally, drop the cached entry, clear held drafts, preserve Sales History, block F6/F9, go to Start Shift.
    closeShiftSummary = null;
    markShiftClosed();
    if (message) message.textContent = `Shift closed${result.closingEntry ? ` — ${result.closingEntry}` : ""}.`;
    await showStartShift();
    const startMsg = document.querySelector<HTMLElement>("#start-shift-message");
    if (startMsg) startMsg.textContent = `Previous shift closed${result.closingEntry ? ` (${result.closingEntry})` : ""}. Start a new shift to continue.`;
  } finally {
    closeShiftSupervisorToken = null;
    closeShiftInFlight = false;
    if (button) button.disabled = false;
  }
}

// --- Shift Count (close without figures) --------------------------------------
// The cashier counts first and never sees a system figure here: no expected amount, sales total
// or difference may be added to this screen, its printout or its history row.
let shiftCountEntry = "";
let shiftCountSent: ShiftCount | null = null;
function countInput(id: string): HTMLInputElement { return document.querySelector<HTMLInputElement>(`#${id}`)!; }
function countNumber(input: HTMLInputElement, whole = false): number {
  const text = input.value.replace(/[,\s]/g, "");
  const valid = text === "" || (whole ? /^\d+$/ : /^(\d+\.?\d{0,2}|\.\d{1,2})$/).test(text);
  input.setAttribute("aria-invalid", String(!valid));
  return valid ? Number(text || 0) : 0;
}
function countMoney(value: number): string { return value.toLocaleString("en-PK", { maximumFractionDigits: 2 }); }
function countField(label: string, decimal: boolean): HTMLInputElement {
  const input = document.createElement("input"); input.type = "text"; input.setAttribute("aria-label", label);
  if (decimal) input.inputMode = "decimal"; else input.maxLength = 140;
  return input;
}
function expenseRow(name: string | null): HTMLElement {
  const row = document.createElement("div"); row.className = "count-row count-expense";
  let first: HTMLElement;
  if (name === null) { const field = countField("Expense name", false); field.placeholder = "Expense name"; first = field; }
  else { row.dataset.expense = name; first = document.createElement("span"); first.textContent = name; }
  const paidTo = countField(`${name ?? "Other expense"} paid for or to`, false);
  paidTo.placeholder = "Paid for / to";
  row.append(first, countField(`${name ?? "Other expense"} amount`, true), paidTo);
  return row;
}
function buildShiftCountForm(form: ShiftCountForm): void {
  document.querySelector<HTMLFormElement>("#count-form")!.reset();
  document.querySelector("#count-notes")!.replaceChildren(...form.notes.map((note) => {
    const row = document.createElement("label"); row.className = "count-row count-note"; row.dataset.note = String(note);
    const name = document.createElement("span"); name.textContent = countMoney(note);
    const input = countField(`Number of ${note} notes`, true); input.inputMode = "numeric";
    const amount = document.createElement("span"); amount.textContent = "0";
    row.append(name, input, amount); return row;
  }));
  document.querySelector("#count-expenses")!.replaceChildren(...form.expenses.map((name) => expenseRow(name)));
  document.querySelector("#count-other-expenses")!.replaceChildren(expenseRow(null));
}
function readShiftCount(): { count: ShiftCount; cash: number; expenseTotal: number; problem: string | null } {
  const rows = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
  const notes = rows("#count-notes .count-row").map((row) => {
    const denomination = Number(row.dataset.note); const count = countNumber(row.querySelector("input")!, true);
    row.lastElementChild!.textContent = countMoney(denomination * count);
    return { denomination, count };
  });
  const coins = countNumber(countInput("count-coins")); setCartText("#count-coins-amount", countMoney(coins));
  const card = countNumber(countInput("count-card")); const online = countNumber(countInput("count-online"));
  let problem: string | null = null;
  const expenses = rows("#shift-count-screen .count-expense:not(.count-head)").map((row) => {
    const inputs = [...row.querySelectorAll("input")];
    const listed = row.dataset.expense;
    const nameInput = listed === undefined ? inputs.shift()! : null;
    const [amountInput, paidToInput] = inputs;
    const expense = { name: listed ?? nameInput!.value.trim(), amount: countNumber(amountInput), paid_to: paidToInput.value.trim() };
    if (amountInput.getAttribute("aria-invalid") !== "true" && !expense.amount && (expense.paid_to || (nameInput && expense.name))) problem ??= `Write the amount for ${expense.name || "the expense"}.`;
    if (nameInput) nameInput.setAttribute("aria-invalid", String(Boolean(expense.amount && !expense.name)));
    if (expense.amount && !expense.name) problem ??= `Write a name for the expense of ${countMoney(expense.amount)}.`;
    return expense;
  }).filter((expense) => expense.amount > 0);
  if (rows("#count-form [inputmode][aria-invalid=true]").length) problem = "Check the amounts marked in red. Use numbers only.";
  const cash = money2(notes.reduce((sum, row) => sum + row.denomination * row.count, 0) + coins);
  const expenseTotal = money2(expenses.reduce((sum, row) => sum + row.amount, 0));
  setCartText("#count-cash-total", countMoney(cash)); setCartText("#count-expense-total", countMoney(expenseTotal));
  const note = document.querySelector<HTMLTextAreaElement>("#count-note")!.value.trim();
  return { count: { notes: notes.filter((row) => row.count > 0), coins, card, online, expenses, note, unsynced_sales: 0 }, cash, expenseTotal, problem };
}
function countMessage(text: string): void { setCartText("#count-message", text); }
async function showShiftCount(form: ShiftCountForm): Promise<void> {
  if (!(await validateSession("close-shift"))) { showScreen("pos"); showSessionProblem(); return; }
  if (txnInProgress()) {
    showScreen("pos");
    cartMessage(allowHeldSales ? "Finish or hold the current sale/payment before closing the shift." : "Finish the current sale/payment before closing the shift.");
    return;
  }
  // Going back to POS and returning keeps what was typed for the same shift.
  if (shiftCountEntry !== sessionState.openingEntry) { buildShiftCountForm(form); shiftCountEntry = sessionState.openingEntry; }
  setCartText("#count-till", document.querySelector<HTMLSelectElement>("#pos-profile")?.value ?? "");
  setCartText("#count-cashier", `${cashierSession?.fullName || cashierSession?.user || ""}, ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`);
  document.querySelector<HTMLElement>("#count-form")!.hidden = false;
  document.querySelector<HTMLElement>("#count-intro")!.hidden = false;
  document.querySelector<HTMLElement>("#count-done")!.hidden = true;
  countMessage("Check your count first. You cannot change it after you submit.");
  readShiftCount();
  showScreen("shift-count");
  document.querySelector<HTMLInputElement>("#count-notes input")?.focus();
  void syncQueueNow();
}
async function submitShiftCount(): Promise<void> {
  if (closeShiftInFlight || !cashierSession) return;
  const { count, cash, expenseTotal, problem } = readShiftCount();
  if (problem) { countMessage(problem); document.querySelector<HTMLInputElement>("#count-form [aria-invalid=true]")?.focus(); return; }
  if (!isOnline()) { countMessage("You need to be online to close the shift. Your count stays on this screen."); return; }
  closeShiftInFlight = true;
  const button = document.querySelector<HTMLButtonElement>("#count-submit")!; button.disabled = true;
  try {
    await syncQueueNow();
    count.unsynced_sales = await window.posAPI.getQueueStatus().then((q) => q.queued + q.failed).catch(() => 0);
    const heldCount = await window.posAPI.listHeldSales().then((rows) => rows.length).catch(() => 0);
    const lines = [`Cash ${countMoney(cash)}, card ${countMoney(count.card)}, online ${countMoney(count.online)}, expenses ${countMoney(expenseTotal)}.`];
    if (count.unsynced_sales) lines.push(`${count.unsynced_sales} offline sale(s) have not reached ERP. Tell your manager.`);
    if (heldCount) lines.push(`${heldCount} held sale(s) will be deleted.`);
    lines.push("You cannot change this after you submit. Submit and close the shift?");
    if (!(await appConfirm(lines.join(" ")))) return;
    countMessage("Submitting your count…");
    const result = await window.posAPI.submitShiftCount({ opening_entry: shiftCountEntry, cashier_user: cashierSession.user, opened_at: sessionState.periodStart, count });
    if (!result.success) { countMessage(result.error ?? "Unable to submit the count."); return; }
    shiftCountSent = result.alreadySubmitted ? null : count;
    shiftCountEntry = "";
    markShiftClosed();
    document.querySelector<HTMLElement>("#count-form")!.hidden = true;
    document.querySelector<HTMLElement>("#count-intro")!.hidden = true;
    document.querySelector<HTMLElement>("#count-done")!.hidden = false;
    document.querySelector<HTMLElement>("#count-print")!.hidden = !shiftCountSent;
    const time = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    setCartText("#count-done-text", result.alreadySubmitted
      ? "Your count for this shift had already been sent to the manager. The first count was kept."
      : `Your count was sent to the manager at ${time}. Sales on this shift are now stopped.`);
    countInput("count-logout").focus();
  } finally { closeShiftInFlight = false; button.disabled = false; }
}
function shiftCountLines(count: ShiftCount): [string, string][] {
  const cash = count.notes.reduce((sum, row) => sum + row.denomination * row.count, 0) + count.coins;
  return [
    ...count.notes.map((row): [string, string] => [`${countMoney(row.denomination)} x ${row.count}`, countMoney(row.denomination * row.count)]),
    ...(count.coins ? [["Coins", countMoney(count.coins)] as [string, string]] : []),
    ["Cash counted", countMoney(money2(cash))], ["Card machine total", countMoney(count.card)], ["Online received", countMoney(count.online)],
    ...count.expenses.map((row): [string, string] => [`${row.name}${row.paid_to ? ` (${row.paid_to})` : ""}`, countMoney(row.amount)]),
    ["Expenses paid", countMoney(money2(count.expenses.reduce((sum, row) => sum + row.amount, 0)))]
  ];
}
async function printShiftCount(count: ShiftCount | null, title: string): Promise<void> {
  if (!count) return;
  const esc = (text: string) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] ?? c));
  const rows = shiftCountLines(count).map(([label, value]) => `<div class="shift-summary-line"><span class="shift-summary-label">${esc(label)}</span><span class="shift-summary-value">${esc(value)}</span></div>`).join("");
  const note = count.note ? `<hr/><div>Note: ${esc(count.note)}</div>` : "";
  await window.posAPI.printReceipt(`<!doctype html><html><head><meta charset="utf-8">${shiftPrintStyle()}</head><body><div class="shift-summary"><div style="text-align:center;font-weight:900">CASHIER COUNT</div><div>${esc(title)}</div><hr/>${rows}${note}</div></body></html>`);
}

// --- Shift History -----------------------------------------------------------
async function openShiftHistory(): Promise<void> { showScreen("shift-history"); await renderShiftHistory(); }
async function renderShiftHistory(): Promise<void> {
  const message = document.querySelector<HTMLElement>("#shift-history-message");
  const list = document.querySelector<HTMLElement>("#shift-history-list");
  if (!list) return;
  let rows: ShiftHistoryRow[] = [];
  try { rows = await window.posAPI.listShiftHistory(); } catch { if (message) message.textContent = "Unable to load shift history"; }
  if (!rows.length) { if (message) message.textContent = ""; list.replaceChildren(Object.assign(document.createElement("div"), { className: "op-empty", textContent: "No closed shifts recorded on this terminal yet." })); return; }
  if (message) message.textContent = "";
  list.replaceChildren(...rows.map((r) => {
    if (r.status === "Counted") return shiftCountHistoryCard(r);
    const card = document.createElement("div"); card.className = "op-card shift-history-card";
    const main = document.createElement("div"); main.className = "op-card-main";
    const title = document.createElement("div"); title.className = "op-card-title"; title.textContent = `${r.openingEntry}${r.closingEntry ? ` → ${r.closingEntry}` : ""}`;
    const diffClass = Math.abs(r.difference) < 0.005 ? "balanced" : r.difference > 0 ? "over" : "short";
    const meta1 = document.createElement("div"); meta1.className = "op-card-meta"; meta1.textContent = `Cashier: ${r.cashier || "—"} · ${r.posProfile || "—"} · ${r.status}`;
    const meta2 = document.createElement("div"); meta2.className = "op-card-meta"; meta2.textContent = `Opened ${r.openedAt ? new Date(r.openedAt).toLocaleString() : "—"} · Closed ${r.closedAt ? new Date(r.closedAt).toLocaleString() : "—"}`;
    const meta3 = document.createElement("div"); meta3.className = "op-card-meta";
    meta3.append(`Opening ${fmtMoney(r.openingCash)} · Expected ${fmtMoney(r.expectedCash)} · Actual ${fmtMoney(r.actualCash)} · Net ${fmtMoney(r.netSales)} · Diff `);
    const diffSpan = document.createElement("strong"); diffSpan.className = `recon-diff ${diffClass}`; diffSpan.textContent = fmtMoney(r.difference); meta3.append(diffSpan);
    main.append(title, meta1, meta2, meta3);
    const actions = document.createElement("div"); actions.className = "op-card-actions";
    const view = document.createElement("button"); view.type = "button"; view.className = "secondary-button"; view.textContent = "View Summary"; view.onclick = () => showShiftHistorySummary(r);
    const print = document.createElement("button"); print.type = "button"; print.className = "secondary-button"; print.textContent = "Print Shift Report"; print.onclick = () => printShiftReport(r);
    actions.append(view, print);
    card.append(main, actions); return card;
  }));
}
function shiftCountHistoryCard(r: ShiftHistoryRow): HTMLElement {
  const card = document.createElement("div"); card.className = "op-card shift-history-card";
  const main = document.createElement("div"); main.className = "op-card-main";
  const line = (className: string, text: string) => { const e = document.createElement("div"); e.className = className; e.textContent = text; main.append(e); };
  const count = (r.summary?.count ?? null) as ShiftCount | null;
  const title = `${r.posProfile}, ${r.cashier}, ${r.closedAt ? new Date(r.closedAt).toLocaleString() : ""}`;
  line("op-card-title", r.openingEntry); line("op-card-meta", title);
  line("op-card-meta", count ? shiftCountLines(count).filter(([label]) => ["Cash counted", "Card machine total", "Online received", "Expenses paid"].includes(label)).map((row) => row.join(" ")).join(" · ") : "Count sent to the manager.");
  card.append(main);
  if (count) {
    const actions = document.createElement("div"); actions.className = "op-card-actions";
    const print = document.createElement("button"); print.type = "button"; print.className = "secondary-button"; print.textContent = "Print Count"; print.onclick = () => void printShiftCount(count, title);
    actions.append(print); card.append(actions);
  }
  return card;
}
function shiftReportText(r: ShiftHistoryRow): string {
  const summary = (r.summary?.summary ?? null) as ShiftSummary | null;
  const lines = [
    `Shift Report`, `Opening Entry: ${r.openingEntry}`, `Closing Entry: ${r.closingEntry ?? "—"}`,
    `Cashier: ${r.cashier || "—"}`, `POS Profile: ${r.posProfile || "—"}`, `Company: ${r.company || "—"}`,
    `Opened: ${r.openedAt ? new Date(r.openedAt).toLocaleString() : "—"}`, `Closed: ${r.closedAt ? new Date(r.closedAt).toLocaleString() : "—"}`,
    `Status: ${r.status}`, ``, `Amount Received by Mode`
  ];
  for (const p of summary?.payments ?? []) {
    const received = money2(p.net_movement ?? p.collected_amount);
    lines.push(`${p.mode_of_payment.padEnd(18)} ${fmtMoney(received).padStart(10)}`);
  }
  lines.push(``, `Mode               Opening   Expected   Actual   Difference`);
  const closing = Array.isArray(r.summary?.closing_balances) ? r.summary!.closing_balances as Record<string, unknown>[] : [];
  const byMode = new Map(closing.map((c) => [String(c.mode_of_payment ?? ""), c]));
  for (const p of summary?.payments ?? []) {
    const c = byMode.get(p.mode_of_payment);
    const actual = c ? Number(c.closing_amount) || 0 : 0;
    lines.push(`${p.mode_of_payment.padEnd(18)} ${fmtMoney(p.opening_amount).padStart(8)} ${fmtMoney(p.expected_amount).padStart(9)} ${fmtMoney(actual).padStart(8)} ${fmtMoney(actual - p.expected_amount).padStart(11)}`);
  }
  lines.push(
    ``,
    `System Sales: ${fmtMoney(summary?.systemSales ?? r.netSales)}`,
    `Loyalty Redeemed: ${fmtMoney(summary?.loyaltyAmount ?? 0)} (${summary?.loyaltyPointsRedeemed ?? 0} pts)`,
    `Collected Sales: ${fmtMoney(summary?.collectedSales ?? r.netSales)}`,
    `Other Adjustment: ${fmtMoney(summary?.otherAdjustment ?? 0)}`,
    `Cash Difference: ${fmtMoney(r.difference)}`
  );
  return lines.join("\n");
}
function showShiftHistorySummary(r: ShiftHistoryRow): void { void appAlert(shiftReportText(r)); }
function printShiftReport(r: ShiftHistoryRow): void {
  const html = `<pre style="font:13px monospace;padding:16px;white-space:pre-wrap">${shiftReportText(r).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c] ?? c))}</pre>`;
  void window.posAPI.printReceipt(html);
}
async function openNewCustomer(): Promise<void> { const error=document.querySelector<HTMLElement>("#customer-detail"); if(!isOnline()){if(error)error.textContent="Online connection required to create a customer.";return;} const options=await window.posAPI.getCustomerCreationOptions(); if(options.error){if(error)error.textContent=options.error;return;} const fill=(id:string,values:string[])=>{const select=document.querySelector<HTMLSelectElement>(id);if(select)select.replaceChildren(...values.map(v=>new Option(v,v)));}; fill("#new-customer-group",options.groups);fill("#new-customer-territory",options.territories);document.querySelector<HTMLDialogElement>("#new-customer-dialog")?.showModal();document.querySelector<HTMLInputElement>("#new-customer-name")?.focus(); }
async function persistCart(): Promise<void> { await window.posAPI.saveCart(cartLines); }
function previewNumber(data: Record<string, unknown> | null, ...keys: string[]): number | null { for(const key of keys){const value=data?.[key];if(typeof value==="number")return value;if(typeof value==="string"&&!Number.isNaN(Number(value)))return Number(value);}return null; }
function setCartText(id:string,value:string):void{const e=document.querySelector<HTMLElement>(id);if(e)e.textContent=value;}
function asTotalsRecord(value: unknown): Record<string, unknown> | null { return typeof value === "object" && value !== null && !Array.isArray(value) ? value as Record<string, unknown> : null; }
function previewLineSellingRate(row: Record<string, unknown>): number | null {
  const quantity = previewNumber(row, "quantity", "qty");
  const lineAmount = previewNumber(row, "line_amount");
  if (quantity !== null && quantity > 0 && lineAmount !== null) return money2(lineAmount / quantity);
  return previewNumber(row, "price_list_rate", "rate");
}

const FBR_TOTAL_KEYS = ["merchandise_total", "value_excluding_tax", "total_sales_tax", "fbr_pos_service_fee", "grand_total", "rounded_total"] as const;

// Unwrap a Frappe-style preview envelope: response.message, response.message.message, or an already-normalized object.
function normalizePreviewResponse(response: Record<string, unknown> | null): Record<string, unknown> | null {
  if (!response) return null;
  const inner = asTotalsRecord(response.message);
  if (inner) { const deep = asTotalsRecord(inner.message); return deep ?? inner; }
  return response;
}

// Map the local FBR engine result (camelCase totals) onto the snake_case keys used for display + comparison.
function normalizeLocalFbrTotals(local: Record<string, unknown> | null): Record<string, unknown> | null {
  if (local?.success === false || (Array.isArray(local?.errors) && local.errors.length)) return null;
  const totals = asTotalsRecord(local?.totals);
  if (!totals) return null;
  const merchandise = previewNumber(totals, "merchandiseTotal") ?? 0;
  const valueExcludingTax = previewNumber(totals, "totalValueExcludingTax") ?? 0;
  const salesTax = previewNumber(totals, "totalSalesTax") ?? 0;
  const serviceFee = previewNumber(totals, "serviceFee") ?? 0;
  const payable = previewNumber(totals, "customerPayable") ?? (merchandise + serviceFee);
  return {
    merchandise_total: merchandise,
    value_excluding_tax: valueExcludingTax,
    total_sales_tax: salesTax,
    fbr_pos_service_fee: serviceFee,
    grand_total: payable,
    rounded_total: payable,
    // Backward-compatible keys consumed by renderCart() / payableAmount().
    subtotal: merchandise,
    net_total: valueExcludingTax,
    total_taxes_and_charges: salesTax,
    payable_after_loyalty: payable
  };
}

function extractFbrTotals(src: Record<string, unknown> | null): Record<string, number> {
  const out: Record<string, number> = {};
  for (const key of FBR_TOTAL_KEYS) { const value = previewNumber(src, key); if (value !== null) out[key] = value; }
  return out;
}

// Compare only on totals the server actually returned, so a partial payload never forces a false mismatch.
function fbrTotalsDiffer(local: Record<string, unknown> | null, server: Record<string, unknown> | null): boolean {
  const localTotals = extractFbrTotals(local);
  const serverTotalsValues = extractFbrTotals(server);
  for (const key of FBR_TOTAL_KEYS) {
    if (key in serverTotalsValues && Math.abs(serverTotalsValues[key] - (localTotals[key] ?? 0)) > 0.001) return true;
  }
  return false;
}

function showPreviewStatus(text: string): void { setCartText("#cart-validation", text); }

function renderServerTaxRows(): void {
  const container = document.querySelector<HTMLElement>("#cart-tax-breakdown");
  if (!container) return;
  const rows = Array.isArray(serverTaxRows) ? serverTaxRows : [];
  container.replaceChildren(...rows.map((row) => {
    const record = asTotalsRecord(row);
    const description = String(record?.description ?? record?.account_head ?? "Tax");
    const amount = previewNumber(record, "tax_amount", "amount", "total") ?? 0;
    const line = document.createElement("div");
    line.className = "cart-tax-row";
    line.textContent = `${description}: ${amount.toFixed(2)}`;
    return line;
  }));
}

// Upgraded in place: keeps local FBR totals immediate, debounces + ignores stale server validation,
// then reconciles against the server. All existing callers keep the same zero-argument signature.
function scheduleCartPreview(): void {
  const version = ++currentCartVersion;
  // Any cart / customer / coupon / loyalty change invalidates a previously prepared payment.
  if (paymentRows.length) paymentsOutdated = true;

  if (!cartLines.length) {
    serverTotals = null; localFbrTotals = null; serverTaxRows = null;
    previewStatus = "idle"; previewError = "";
    validatedCartVersion = version; // an empty cart needs no server validation
    activePreviewPromise = null;
    setCartText("#cart-calculating", "");
    showPreviewStatus("");
    renderServerTaxRows();
    renderCart();
    return;
  }

  activePreviewPromise = runCartPreview(version);
}

async function runCartPreview(version: number): Promise<void> {
  // 1) Local FBR totals — computed via secure IPC and shown immediately, before any debounce.
  setCartText("#cart-calculating", "");
  previewStatus = "local"; previewError = "";
  validatedCartVersion = -1;
  localFbrTotals = null; serverTotals = null; serverTaxRows = null;
  let localError = "Local tax calculation is unavailable. Sync item tax configuration and try again.";
  try {
    const local = await window.posAPI.previewFbr({
      items: cartLines.map((line) => ({ item_code: line.itemCode, uom: line.uom, qty: line.quantity, rate: line.sellingPrice ?? 0, conversion_factor: line.conversionFactor ?? 1 }))
    });
    if (version !== currentCartVersion) return; // a newer change superseded us
    const normalized = normalizeLocalFbrTotals(local);
    if (normalized) { localFbrTotals = normalized; serverTotals = { ...normalized }; }
    else if (Array.isArray(local.errors) && local.errors.length) localError = local.errors.map(String).join("; ");
  } catch (error) {
    localError = error instanceof Error ? error.message : localError;
  }
  if (version !== currentCartVersion) return;
  // Offline: the local FBR engine is authoritative for checkout. Accept the cart as validated and skip the server round-trip.
  if (!isOnline()) {
    if (!localFbrTotals) {
      previewStatus = "error"; previewError = localError;
      showPreviewStatus(previewError);
      renderServerTaxRows(); renderCart();
      return;
    }
    validatedCartVersion = version;
    previewStatus = "offline"; previewError = "";
    showPreviewStatus("Offline — Local FBR Estimate");
    renderServerTaxRows(); renderCart();
    return;
  }
  previewStatus = "validating";
  showPreviewStatus("Validating…");
  renderCart();

  // 2) Debounce the server round-trip; older versions no-op via the stale guard below.
  await new Promise<void>((resolve) => { cartPreviewTimer = window.setTimeout(resolve, 350); });
  if (version !== currentCartVersion) return;

  // 3) Validate the exact cart / customer / coupon / loyalty / voucher state with the server.
  const previewInput: Record<string, unknown> = {
    customer: selectedCustomer?.name ?? "",
    items: cartLines.map((line) => ({ item_code: line.itemCode, uom: line.uom, qty: line.quantity })),
    cashier_user: cashierSession?.user ?? ""
  };
  if (appliedBenefits.loyaltyPoints > 0) { previewInput.redeem_loyalty_points = appliedBenefits.loyaltyPoints; previewInput.loyalty_points = appliedBenefits.loyaltyPoints; }
  if (appliedBenefits.couponCode) previewInput.coupon_code = appliedBenefits.couponCode;
  if (appliedBenefits.giftVoucherCode) previewInput.gift_voucher_code = appliedBenefits.giftVoucherCode;

  const result = await window.posAPI.previewCart(previewInput);
  if (version !== currentCartVersion) return; // ignore stale responses

  setCartText("#cart-calculating", "");
  if (!result.preview) {
    // Failure: retain the local FBR totals and surface the actual error.
    previewStatus = "error";
    previewError = result.error ?? "Offline Estimate — Not Server Validated";
    if (/shift close failed/i.test(previewError)) {
      sessionState.failedClosing = sessionState.failedClosing || "Failed";
      sessionState.failedClosingError = previewError;
      showSessionInvalid(previewError);
      updateCompleteSaleState();
    }
    showPreviewStatus(previewError);
    renderCart();
    return;
  }

  const preview: Record<string, unknown> = normalizePreviewResponse(result.preview) ?? result.preview;
  const previewTotals = asTotalsRecord(preview.totals);
  const merged: Record<string, unknown> = { ...preview, ...(previewTotals ?? {}) };
  const differs = fbrTotalsDiffer(localFbrTotals, merged);

  // Apply server item FBR values (per-line price/rate).
  const items = Array.isArray(preview.items) ? preview.items : Array.isArray(preview.rows) ? preview.rows : [];
  for (const item of items) {
    const row = asTotalsRecord(item);
    if (!row) continue;
    const code = String(row.item_code ?? "");
    const uom = String(row.uom ?? "");
    const line = cartLines.find((x) => x.itemCode === code && (!uom || x.uom === uom));
    const rate = previewLineSellingRate(row);
    if (line && rate !== null) line.sellingPrice = rate;
  }

  // Apply server totals — keep the server's own fields and supplement the display keys from the FBR totals.
  const serverFbr = extractFbrTotals(merged);
  if ("merchandise_total" in serverFbr && merged.subtotal === undefined) merged.subtotal = serverFbr.merchandise_total;
  if ("value_excluding_tax" in serverFbr && merged.net_total === undefined) merged.net_total = serverFbr.value_excluding_tax;
  if ("total_sales_tax" in serverFbr && merged.total_taxes_and_charges === undefined) merged.total_taxes_and_charges = serverFbr.total_sales_tax;
  serverTotals = merged;

  // Store top-level server tax rows.
  serverTaxRows = Array.isArray(preview.taxes) ? preview.taxes as unknown[]
    : Array.isArray(preview.tax_rows) ? preview.tax_rows as unknown[]
    : Array.isArray(preview.fbr_taxes) ? preview.fbr_taxes as unknown[]
    : null;

  const availFromPreview = previewNumber(preview, "available_loyalty_points");
  if (availFromPreview !== null) customerBenefits.availablePoints = availFromPreview;

  validatedCartVersion = version;
  previewStatus = differs ? "applied" : "validated";
  showPreviewStatus(differs ? "Server Values Applied" : "Server Validated");
  renderServerTaxRows();
  renderCart();
}
function money2(value: number): number { return Math.round((Number.isFinite(value) ? value : 0) * 100) / 100; }

// Single source of truth for the displayed totals. Uses authoritative server values when validated,
// local FBR values otherwise. Grand total always includes the FBR POS service fee.
// Sum the server tax rows whose description matches a pattern (e.g. the FBR sales-tax or POS service-fee rows).
function taxRowAmount(pattern: RegExp): number | null {
  if (!Array.isArray(serverTaxRows)) return null;
  let sum = 0; let found = false;
  for (const row of serverTaxRows) {
    const record = asTotalsRecord(row); if (!record) continue;
    const description = String(record.description ?? record.account_head ?? "").toLowerCase();
    if (pattern.test(description)) { const amount = previewNumber(record, "tax_amount", "amount", "total"); if (amount !== null) { sum += amount; found = true; } }
  }
  return found ? money2(sum) : null;
}

// ERP rounds the bill half-to-even (System Settings "Banker's Rounding").
function roundedBill(value:number):number{
  if(!roundsBill)return value;
  const floor=Math.floor(value);
  return Math.abs(value-floor-0.5)<0.000001?floor+(floor%2):Math.round(value);
}
interface FbrTotalsView { merchandise: number; saleBeforeTax: number; salesTax: number; serviceFee: number; loyaltyAmount: number; giftVoucherAmount: number; giftVoucherError: string; grandTotal: number; payable: number; }
function fbrTotalsView(): FbrTotalsView {
  const linesSum = money2(cartLines.reduce((sum, line) => sum + (line.sellingPrice ?? 0) * line.quantity, 0));
  // Tax-inclusive goods: prefer FBR merchandise (server, then local), then line sum.
  // ERP preview doc.grand_total / rounded_total often stay 0 after inclusive-tax + FBR rows.
  const serverMerch = previewNumber(serverTotals, "merchandise_total");
  const localMerch = previewNumber(localFbrTotals, "merchandise_total");
  const merchandise = (serverMerch !== null && serverMerch > 0)
    ? serverMerch
    : (localMerch !== null && localMerch > 0) ? localMerch : linesSum;
  // Tax / fee: server tax rows first, then FBR totals on server/local preview.
  const salesTax = taxRowAmount(/sales tax|gst/i)
    ?? previewNumber(serverTotals, "total_sales_tax")
    ?? previewNumber(localFbrTotals, "total_sales_tax")
    ?? 0;
  const serviceFee = taxRowAmount(/service fee|pos fee/i)
    ?? previewNumber(serverTotals, "fbr_pos_service_fee")
    ?? previewNumber(localFbrTotals, "fbr_pos_service_fee")
    ?? 0;
  const saleBeforeTax = previewNumber(serverTotals, "value_excluding_tax")
    ?? previewNumber(localFbrTotals, "value_excluding_tax")
    ?? money2(merchandise - salesTax);
  const loyaltyAmount = previewNumber(serverTotals, "loyalty_amount", "loyalty_points_redeemed", "loyaltyAmount") ?? 0;
  const giftVoucherAmount = previewNumber(serverTotals, "gift_voucher_amount") ?? 0;
  const giftVoucherError = String(serverTotals?.gift_voucher_error ?? "");
  const fbrGrandTotal = money2(merchandise + serviceFee); // fee sits on top of tax-inclusive goods
  const serverGrandTotal = previewNumber(serverTotals, "rounded_total", "grand_total");
  const grandTotal = Math.max(0, money2(serverGrandTotal !== null && serverGrandTotal > 0 ? serverGrandTotal : roundedBill(fbrGrandTotal)));
  // amount_due is authoritative only when positive. Preview often sends 0 because it is
  // derived from doc.grand_total (also 0) — treating that as payable left cashiers with
  // Payable/Remaining 0 while line rates and the printed bill were correct.
  const amountDue = previewNumber(serverTotals, "amount_due");
  const fallbackPayable = Math.max(0, money2(grandTotal - loyaltyAmount - giftVoucherAmount));
  const payable = Math.max(0, money2(amountDue !== null && amountDue > 0 ? amountDue : fallbackPayable));
  return { merchandise, saleBeforeTax, salesTax, serviceFee, loyaltyAmount, giftVoucherAmount, giftVoucherError, grandTotal, payable };
}
function payableAmount():number{ return fbrTotalsView().payable; }
async function persistPayments():Promise<void>{await window.posAPI.savePaymentDraft(paymentRows);}
const MAX_PKR_CASH_NOTE = 5000;
function maxCashTender(payable:number):number{
  const amount=Math.max(0,Number.isFinite(payable)?payable:0);
  return amount>0?Math.ceil(amount/MAX_PKR_CASH_NOTE)*MAX_PKR_CASH_NOTE:0;
}
function cashTenderLimitMessage(payable:number, tendered:number):string{
  return `Cash tender ${tendered.toFixed(2)} exceeds the maximum allowed ${maxCashTender(payable).toFixed(2)} for payable ${payable.toFixed(2)}.`;
}
function validateCashTenderRows():string|null{
  const payable=payableAmount();
  const cashTotal=paymentRows.filter((row)=>((paymentMethodTypes[row.method]??"").toLowerCase()==="cash")).reduce((sum,row)=>sum+row.amount,0);
  return cashTotal>maxCashTender(payable)+0.0001?cashTenderLimitMessage(payable,cashTotal):null;
}
function refreshCashTenderHint():void{
  const hint=document.querySelector<HTMLElement>("#payment-amount-hint");
  if(!hint)return;
  const payable=payableAmount(),remaining=remainingAmount(),method=paymentMethods[selectedPaymentMethodIndex]??"";
  hint.textContent=((paymentMethodTypes[method]??"").toLowerCase()==="cash")?`Remaining: ${remaining.toFixed(2)} · Cash limit: ${maxCashTender(payable).toFixed(2)}`:`Remaining: ${remaining.toFixed(2)}`;
}
// Same row-order rule as the server (and src/domain/non-cash-overpay.ts): a card/bank
// row may never exceed what is still payable after the rows before it. Catches a card
// amount left above the bill after a void/quantity change, which the server rejects.
function nonCashOverpayMessage():string|null{
  const payable=payableAmount();let paid=0;
  for(const row of paymentRows){
    if((paymentMethodTypes[row.method]??"").toLowerCase()!=="cash"&&!(row.amount===0&&row.method===foodpandaCreditMode)){
      const remaining=money2(payable-paid);
      if(row.amount>remaining+0.005)return `${row.method} ${row.amount.toFixed(2)} is more than the bill (${Math.max(0,remaining).toFixed(2)} payable). Edit the payment.`;
    }
    paid=money2(paid+row.amount);
  }
  return null;
}
function paidAmount():number{return paymentRows.reduce((s,x)=>s+x.amount,0);}
function remainingAmount():number{return Math.max(0,money2(payableAmount()-paidAmount()));}
// Display only: saved tender is distinct from money applied and unsaved input.
function paymentDisplayMoney(value:number):string{return value.toLocaleString("en-PK",{minimumFractionDigits:2,maximumFractionDigits:2});}
function refreshPaymentSummary():void{
  const payable=payableAmount(),paid=paidAmount(),remaining=Math.max(0,money2(payable-paid));
  setCartText("#payment-payable",paymentDisplayMoney(payable));
  setCartText("#payment-tendered",paymentDisplayMoney(paid));
  setCartText("#payment-allocated",paymentDisplayMoney(Math.min(payable,paid)));
  setCartText("#payment-remaining",paymentDisplayMoney(remaining));
  setCartText("#payment-change",paymentDisplayMoney(changeDue));
  const totals=fbrTotalsView();
  setCartText("#payment-cart-total",paymentDisplayMoney(totals.grandTotal));
  const loyaltyRow=document.querySelector<HTMLElement>("#payment-loyalty-row");
  if(loyaltyRow)loyaltyRow.hidden=!(appliedBenefits.loyaltyPoints>0&&totals.loyaltyAmount>0.009);
  setCartText("#payment-loyalty-amount",`−${paymentDisplayMoney(totals.loyaltyAmount)}`);
  const voucherRow=document.querySelector<HTMLElement>("#payment-voucher-row");
  if(voucherRow)voucherRow.hidden=!(totals.giftVoucherAmount>0.009);
  setCartText("#payment-voucher-amount",`−${paymentDisplayMoney(totals.giftVoucherAmount)}`);
  const empty=document.querySelector<HTMLElement>("#payment-empty");if(empty)empty.hidden=paymentRows.length>0;
  const pendingAmount=Boolean(document.querySelector<HTMLInputElement>("#payment-amount")?.value.trim());
  const settled=remaining<=0.0001&&paymentRows.length>0&&!pendingAmount;
  const dialog=document.querySelector<HTMLDialogElement>("#payment-dialog");if(dialog)dialog.dataset.settled=String(settled);
  setCartText("#payment-ready-label",pendingAmount?"Add the entered amount first":settled?"Ready to complete":"Add a payment to continue");
  refreshCashTenderHint();
}
function renderPayments():void{
  refreshPaymentSummary();
  const box=document.querySelector<HTMLElement>("#payment-rows");if(!box)return;
  box.replaceChildren();
  for(const [i,row] of paymentRows.entries()){
    const container=document.createElement("div");container.className="payment-row";
    const method=document.createElement("strong");method.className="payment-row-method";method.textContent=row.method;
    const amount=document.createElement("span");amount.className="payment-row-amount";amount.textContent=`Rs ${paymentDisplayMoney(row.amount)}`;
    const actions=document.createElement("div");actions.className="payment-row-actions";
    const edit=document.createElement("button");edit.type="button";edit.className="secondary-button";edit.textContent="Edit";edit.setAttribute("aria-label",`Edit ${row.method} payment`);
    edit.onclick=()=>{paymentEditIndex=i;const index=paymentMethods.findIndex(m=>m.toLowerCase()===row.method.toLowerCase());if(index>=0)selectedPaymentMethodIndex=index;renderPaymentMethods();const input=document.querySelector<HTMLInputElement>("#payment-amount");if(input){input.value=String(row.amount);input.focus();input.select();}};
    const remove=document.createElement("button");remove.type="button";remove.className="secondary-button payment-row-remove";remove.textContent="Remove";remove.setAttribute("aria-label",`Remove ${row.method} payment`);
    remove.onclick=async()=>{paymentRows.splice(i,1);changeDue=0;await persistPayments();renderPayments();};
    actions.append(edit,remove);container.append(method,amount,actions);box.append(container);
  }
}

async function addPayment():Promise<void>{
  const input=document.querySelector<HTMLInputElement>("#payment-amount");
  const msg=document.querySelector<HTMLElement>("#payment-message");
  const entered=Number(input?.value);
  const method=paymentMethods[selectedPaymentMethodIndex]??"";
  if(!method.trim()){if(msg)msg.textContent="Choose a payment method, or use Credit Sale for Foodpanda.";input?.focus();return;}
  const isCash=(paymentMethodTypes[method]??"").toLowerCase()==="cash";
  if(!Number.isFinite(entered)||entered<=0){if(msg)msg.textContent="Enter a valid amount.";input?.focus();return;}
  // Remaining owed, excluding the row this entry will replace (edited row, or an existing same-method row).
  const targetIndex=paymentEditIndex!==null?paymentEditIndex:paymentRows.findIndex(row=>row.method.toLowerCase()===method.toLowerCase());
  const allocatedOthers=paymentRows.reduce((sum,row,i)=> i===targetIndex ? sum : sum+row.amount, 0);
  const remaining=Math.max(0,money2(payableAmount()-allocatedOthers));
  // Non-cash can never exceed the bill (no advance/extra payment on card etc.). Cash may be
  // tendered above the bill — the full tendered amount is sent to the server as-is (matching
  // ERP's own paid_amount semantics: gross tendered, change tracked separately), which
  // computes and returns the authoritative change_amount rather than this local estimate.
  if(!isCash && entered>remaining+0.0001){if(msg)msg.textContent="Amount exceeds the bill. No advance or extra payment allowed.";input?.focus();return;}
  if(isCash && entered>maxCashTender(payableAmount())+0.0001){if(msg)msg.textContent=cashTenderLimitMessage(payableAmount(),entered);input?.focus();return;}
  const applied=entered;
  changeDue=isCash?money2(entered-Math.min(entered,remaining)):0;
  if(targetIndex>=0)paymentRows[targetIndex]={method,amount:applied};else paymentRows.push({method,amount:applied});
  paymentEditIndex=null;
  await persistPayments();renderPayments();refreshCashTenderHint();if(input)input.value="";refreshPaymentSummary();
  // Once fully covered, stop short of auto-closing the dialog — leave it open on a
  // "Payment Ready" state and require one more explicit Complete Payment (F6 or
  // click) so a mistyped last split leg has a beat to be caught/edited before it
  // actually submits, instead of instantly vanishing the moment remaining hits 0.
  if(remainingAmount()<=0.0001){if(msg)msg.textContent="";document.querySelector<HTMLButtonElement>("#payment-complete")?.focus();return;}
  if(msg)msg.textContent="";if(input)input.focus();}

// "Exact Amount" immediately adds whatever is still owed.
async function addExactAmount():Promise<void>{const input=document.querySelector<HTMLInputElement>("#payment-amount");if(input)input.value=remainingAmount().toFixed(2);await addPayment();}

// F6 / Complete Payment: require any typed amount to be explicitly Added first
// (never silently commit half-typed text as a payment row on the same keypress
// that's meant to finish the sale), then prepare the payment once fully covered.
async function completePaymentAllocation():Promise<void>{
  const input=document.querySelector<HTMLInputElement>("#payment-amount");
  const msg=document.querySelector<HTMLElement>("#payment-message");
  if(input?.value.trim()){if(msg)msg.textContent="Press Enter or Add to save this amount first, then Complete Payment.";input.focus();return;}
  if(!isFoodPandaCreditPrepared()&&remainingAmount()>0.0001){if(msg)msg.textContent="Remaining amount must be zero.";return;}
  const overpay=nonCashOverpayMessage();
  if(overpay){if(msg)msg.textContent=overpay;return;}
  const cashError=validateCashTenderRows();
  if(cashError){if(msg)msg.textContent=cashError;return;}
  await finalizePaymentReady();
}

// Mark the prepared payment for this exact cart version, then immediately submit —
// pressing/clicking Complete Payment when the amount is already fully covered (the
// "Payment Ready" state) IS the cashier's explicit confirmation; a separate F9 press
// right after was a redundant extra step. If submission is blocked for an unrelated
// reason (session, customer, etc.) submitCurrentSale() reports it and leaves focus on
// Complete Sale & Print, same as before, so F9 still works as a manual fallback/retry.
async function finalizeFoodPandaCreditSale(): Promise<void> {
  const msg = document.querySelector<HTMLElement>("#payment-message");
  if (!isFoodPandaCreditProfile()) {
    if (msg) msg.textContent = "Credit Sale requires the configured customer and payment mode for this Foodpanda profile.";
    return;
  }
  if (!cartLines.length) {
    if (msg) msg.textContent = "Cart is empty.";
    return;
  }
  // A gift voucher / coupon / loyalty redemption applied earlier in this same cart
  // (e.g. the cashier started ringing it up as a normal sale before switching to
  // Credit Sale) would otherwise still ride along in the submit payload. The server
  // rejects a Food Panda Credit submission that carries a gift voucher outright, and
  // silently falls through to the ordinary "payments don't cover the total" check for
  // stray payment/coupon state — surfacing as a confusing failure right when the
  // cashier expects the zero-amount credit marker to just go through. Clear all of it
  // here so Credit Sale always submits clean.
  if (appliedBenefits.loyaltyPoints || appliedBenefits.couponCode || appliedBenefits.giftVoucherCode) {
    appliedBenefits = emptyBenefits();
    await saveBenefitsDraft();
  }
  paymentRows = [{ method: foodpandaCreditMode, amount: 0 }];
  changeDue = 0;
  await persistPayments();
  paymentsOutdated = false;
  paymentPreparedVersion = currentCartVersion;
  renderPayments();
  renderCart();
  if (msg) msg.textContent = "Credit Sale Ready";
  document.querySelector<HTMLDialogElement>("#payment-dialog")?.close();
  void window.posAPI.focusPosWindow();
  window.setTimeout(() => void submitCurrentSale(), 0);
}

async function finalizePaymentReady():Promise<void>{
  await persistPayments();
  paymentsOutdated=false;
  paymentPreparedVersion=currentCartVersion;
  renderPayments();
  renderCart(); // reflect Paid / Change on the totals panel
  const msg=document.querySelector<HTMLElement>("#payment-message");
  if(msg)msg.textContent="Payment Ready";
  updateCompleteSaleState();
  document.querySelector<HTMLDialogElement>("#payment-dialog")?.close();
  void window.posAPI.focusPosWindow();
  window.setTimeout(()=>document.querySelector<HTMLButtonElement>("#complete-sale")?.focus(),0);
  void submitCurrentSale();
}

function closePaymentDialog():void{ document.querySelector<HTMLDialogElement>('#payment-dialog')?.close(); focusCart(true); }
// Single source of truth for why the sale cannot be completed (null === ready).
function blockedSaleReason():string|null{
  const opening=document.querySelector<HTMLElement>("#session-opening-entry")?.textContent??"";
  const terminal=document.querySelector<HTMLInputElement>("#terminal-id")?.value??"";
  const profile=document.querySelector<HTMLSelectElement>("#pos-profile")?.value??"";
  const online=isOnline();
  const giftVoucherError=fbrTotalsView().giftVoucherError;
  const creditReady=isFoodPandaCreditPrepared();
  return (online&&shiftClosed)?"Shift is closed — start a new shift"
    :(online&&sessionState.failedClosing)?(sessionState.failedClosingError || "Shift close failed — fix the error, then retry Close Shift. New sales and refunds are blocked.")
    :(online&&!sessionState.valid)?(sessionState.reason||"POS session is no longer active")
    :(online&&(!opening||opening==="No active POS Opening Entry"))?"No active POS Opening Entry"
    :(online&&isPreviousDateSession())?"Shift was opened on a previous date. Close shift before new sales"
    :!cartLines.length?"Cart is empty"
    :(validatedCartVersion!==currentCartVersion)?(previewError?`Cart not validated — ${previewError}`:"Validating cart…")
    :(online&&appliedBenefits.giftVoucherCode&&giftVoucherError)?giftVoucherError
    :(isFoodPandaCreditProfile()&&!creditReady)?"Use Credit Sale for this Foodpanda customer"
    :paymentRows.some((row)=>!row.method.trim())?"Choose a payment method"
    :(!creditReady&&remainingAmount()>0.0001)?"Payment is incomplete"
    :paymentPreparedVersion!==currentCartVersion?"Payment not prepared for current cart"
    :paymentsOutdated?"Payment draft is outdated"
    :(!creditReady&&nonCashOverpayMessage())?(nonCashOverpayMessage() as string)
    :!terminal?"Missing Terminal ID — assign a Terminal ID to this POS Profile on the server"
    :!profile?"Missing POS Profile"
    :!selectedCustomer?"Missing Customer"
    :null;
}

// Keep the fixed Complete Sale & Print button and its blocked-reason caption in sync with state.
function updateCompleteSaleState():void{
  const button=document.querySelector<HTMLButtonElement>("#complete-sale");
  const reasonEl=document.querySelector<HTMLElement>("#complete-sale-reason");
  if(submissionInProgress){if(button)button.disabled=true;if(reasonEl){reasonEl.textContent="Submitting Sale…";reasonEl.classList.remove("ready");}return;}
  const reason=blockedSaleReason();
  if(button)button.disabled=reason!==null;
  if(reasonEl){reasonEl.textContent=reason??"Ready — press F9 to complete";reasonEl.classList.toggle("ready",reason===null);}
}

async function submitCurrentSale():Promise<void>{
  if(submissionInProgress)return;
  if(document.querySelector<HTMLDialogElement>("#receipt-dialog")?.open)return; // already submitted; awaiting receipt close
  if(document.querySelector<HTMLDialogElement>("#void-reason-dialog")?.open)return; // a void is mid-decision; finish or cancel it first
  if(!cashierSession){cartMessage("Cashier login required.");await showCashierLogin("Cashier login required.");return;}
  if(cashierSession.offlineLogin&&!cashierSession.canOfflineSale){cartMessage("Cashier is not allowed to sell offline.");return;}
  let online=isOnline();
  if(online&&cashierSession.offlineLogin){cartMessage("Online cashier login required for live sales.");await showCashierLogin("Internet is online. Login with ERP cashier password to continue live sales.");return;}
  // F9 gate: online requires a live POS session; offline uses local cache/payment checks only.
  if(online&&!(await validateSession("submit"))){
    online=isOnline(); // a dropped connection continues below as an offline sale
    if(online){showSessionProblem();cartMessage(sessionCheckProblem());return;}
  }
  if(!online){
    // Mid-shift ERP drop: an already-authenticated online session may keep selling
    // when canOfflineSale is set (offline-pos-rules.md). Cold start still uses PIN
    // login, which sets offlineLogin + canOfflineSale from the PIN cache.
    if(!cashierSession.canOfflineSale){cartMessage("Cashier is not allowed to sell offline.");updateCompleteSaleState();return;}
    const offlineBlocker=await offlineLocalBlocker(true);
    if(offlineBlocker){cartMessage(offlineBlocker);updateCompleteSaleState();return;}
  }
  const reason=blockedSaleReason();
  if(reason){cartMessage(reason);updateCompleteSaleState();return;}
  const terminal=document.querySelector<HTMLInputElement>("#terminal-id")?.value??"";
  const profile=document.querySelector<HTMLSelectElement>("#pos-profile")?.value??"";
  const opening=document.querySelector<HTMLElement>("#session-opening-entry")?.textContent??"";
  const customer=selectedCustomer!;
  if(!terminalInvoiceId)terminalInvoiceId=await window.posAPI.getTerminalInvoiceId();
  submissionInProgress=true;cartMessage(online?"Submitting Sale…":"Saving offline sale…");updateCompleteSaleState();
  // Submission payload unchanged; terminal_invoice_id is preserved across retries (only regenerated after Close & Start New Sale).
  const checkoutTotals=fbrTotalsView();
  // Voucher brackets use grand_total, before whole-unit payment rounding.
  const voucherBase=money2((previewNumber(serverTotals,"grand_total")??(checkoutTotals.merchandise+checkoutTotals.serviceFee))-checkoutTotals.loyaltyAmount-checkoutTotals.giftVoucherAmount);
  const salePayload={voucher_issuance_total:voucherBase,terminal_invoice_id:terminalInvoiceId,terminal_id:terminal,pos_profile:profile,opening_entry:opening,customer:customer.name,items:cartLines.map(x=>({item_code:x.itemCode,qty:x.quantity,uom:x.uom,barcode:x.barcode??undefined})),payments:paymentRows.map(x=>({mode_of_payment:x.method,amount:x.amount})),coupon_code:appliedBenefits.couponCode,gift_voucher_code:appliedBenefits.giftVoucherCode,redeem_loyalty_points:appliedBenefits.loyaltyPoints>0,loyalty_points:appliedBenefits.loyaltyPoints,estimated_total:fbrTotalsView().payable,cashier_user:cashierSession.user,cashier_full_name:cashierSession.fullName||cashierSession.user,offline_authenticated:!online&&cashierSession.offlineLogin===true,offline_auth_method:!online&&cashierSession.offlineLogin===true?"cashier_pin":""};
  // Offline → queue locally with a provisional receipt; online → submit (a mid-submit drop auto-queues server-side).
  const result=online?await window.posAPI.submitSale(salePayload):await window.posAPI.queueSale(salePayload);
  submissionInProgress=false;
  const queued=Boolean(result.queued);
  if(!result.success||(!queued&&!result.response?.pos_invoice)){
    const submitError=result.error??"Missing POS Invoice";
    cartMessage(`Submission Failed: ${submitError}`);
    // The server can reject a still-"Open" entry as outdated/closed at submit time, even though
    // get_active_pos_session reported it active. Surface the Start Shift / refresh path (cart preserved).
    if(/outdated|opening entry|create a new pos opening|no open pos opening|opening shift|pos closing/i.test(submitError)){
      failSession(submitError);
      showSessionInvalid(submitError);
    }
    updateCompleteSaleState();
    return;
  }
  // Success: store authoritative (or provisional) response first, then open the
  // receipt preview (which copies cart rows into the dialog and releases the
  // sold workspace so lines cannot linger as the next bill).
  lastSaleResponse=result.response;
  // For an online sale, render exactly what ERP persisted rather than the
  // renderer's provisional payment/change calculation. This prevents receipt
  // preview drift if server-side rounding or payment rules adjust either value.
  if(!queued&&result.response){
    const responsePayments=Array.isArray(result.response.payments)?result.response.payments:[];
    const authoritativePayments=responsePayments.map((raw)=>asTotalsRecord(raw)).filter((raw):raw is Record<string,unknown>=>raw!==null).map((raw)=>({method:String(raw.mode_of_payment??""),amount:previewNumber(raw,"amount")??0})).filter((row)=>row.method&&row.amount>0);
    if(authoritativePayments.length)paymentRows=authoritativePayments;
    const authoritativeChange=previewNumber(result.response,"change_amount");
    if(authoritativeChange!==null)changeDue=Math.max(0,money2(authoritativeChange));
  }
  // Only after a confirmed successful submission/queue: remove the resumed held draft so it can't be resumed again.
  if(resumedHeldId!==null){try{await window.posAPI.deleteHeldSale(resumedHeldId);}catch{/* non-fatal: held draft cleanup */}resumedHeldId=null;}
  cartMessage(queued?"Sale saved offline — queued for FBR sync":"Sale Submitted");
  updateCompleteSaleState();
  await openReceiptPreview(result.response??{},queued);
  void updateOfflineUi();
}

// --- FBR status interpretation ---
function isValidFbrValue(value:unknown):boolean{const s=String(value??"").trim().toLowerCase();return s!==""&&!["not available","n/a","na","null","none","undefined","-"].includes(s);}
function pickString(record:Record<string,unknown>,keys:string[]):string{for(const key of keys){if(key in record){const value=record[key];if(value!==null&&value!==undefined&&String(value).trim()!=="")return String(value).trim();}}return "";}
function interpretFbr(response:Record<string,unknown>):{accepted:boolean;statusText:string;invoiceNumber:string;qr:string;applicable:boolean}{
  const nested=asTotalsRecord(response.fbr)??asTotalsRecord(response.fbr_response)??asTotalsRecord(response.fbr_invoice)??{};
  const src:Record<string,unknown>={...nested,...response};
  const invoiceRaw=pickString(src,["fbr_invoice_number","fbr_invoice_no","custom_fbr_invoice_number","fbrinvoicenumber","fbr_inv_num","fbr_ref_no","invoice_number"]);
  const invoiceNumber=isValidFbrValue(invoiceRaw)?invoiceRaw:"";
  const code=pickString(src,["fbr_response_code","response_code","fbr_code","fbr_status_code"]);
  const statusRaw=pickString(src,["fbr_status","fbr_validation_status","fbr_message","status"]);
  const statusLower=statusRaw.toLowerCase();
  // HTTP 200 alone is NOT acceptance: require a real FBR invoice number AND an explicit FBR success signal.
  const codeOk=["100","000","00","0"].includes(code)||/success|approved|valid|accept/.test(statusLower);
  const accepted=Boolean(invoiceNumber)&&codeOk;
  const qr=pickString(src,["fbr_qr","fbr_qr_code","qr_code","qr_data","qr"]);
  // No status, no invoice number, no code at all -- FBR was never attempted for this sale
  // (e.g. POS Profile.custom_fbr_optional sales with no FBR Integration Settings configured),
  // distinct from a real submission that failed. Callers hide the FBR UI in that case instead
  // of showing a misleading "Not Accepted".
  const applicable=Boolean(statusRaw)||Boolean(invoiceNumber)||Boolean(code);
  const statusText=accepted?"Accepted":(statusRaw||(invoiceNumber?"Pending":"Not Accepted"));
  return {accepted,statusText,invoiceNumber,qr,applicable};
}

async function openReceiptPreview(response:Record<string,unknown>,provisional=false):Promise<void>{
  receiptMode="sale";
  receiptAutoPrintPending=true;
  receiptAutoPrintDone=false;
  setCartText("#receipt-title",provisional?"POS Receipt — Offline Queued":"Receipt Preview");
  document.querySelector<HTMLButtonElement>("#receipt-print")?.removeAttribute("hidden");
  const dupBtn=document.querySelector<HTMLButtonElement>("#receipt-duplicate"); if(dupBtn)dupBtn.hidden=true;
  const closeBtn=document.querySelector<HTMLButtonElement>("#receipt-close"); if(closeBtn)closeBtn.textContent="Close and Start New Sale";
  const totals=fbrTotalsView();
  const posInvoice=String(response.pos_invoice??response.name??"");
  receiptInvoice=posInvoice;
  setCartText("#receipt-invoice",posInvoice||"—");
  setCartText("#receipt-posting",pickString(response,["posting_datetime","posting_date","creation"])||new Date().toLocaleString());
  setCartText("#receipt-cashier",document.querySelector<HTMLElement>("#pos-cashier")?.textContent??"—");
  setCartText("#receipt-customer",selectedCustomer?(selectedCustomer.customer_name||selectedCustomer.name):"—");
  const sortedLines=receiptSortedLines(cartLines);
  const itemsBox=document.querySelector<HTMLElement>("#receipt-items");
  if(itemsBox)itemsBox.replaceChildren(...sortedLines.map(line=>{const row=document.createElement("div");row.className="receipt-item";const amount=(line.sellingPrice??0)*line.quantity;[`${line.itemCode} — ${line.itemName}${line.barcode?`\nBarcode: ${line.barcode}`:""}`,String(line.quantity),(line.sellingPrice??0).toFixed(2),amount.toFixed(2)].forEach(text=>{const span=document.createElement("span");span.textContent=text;row.append(span);});return row;}));
  // Snapshot the sale now: releaseSoldCartWorkspace() below empties cart/payments before the local receipt is built.
  const fbrView=interpretFbr(response);
  lastReceiptSnapshot={
    provisional,
    invoice:posInvoice||terminalInvoiceId,
    posting:pickString(response,["posting_datetime","posting_date","creation"])||receiptNow(),
    cashier:(document.querySelector<HTMLElement>("#pos-cashier")?.textContent??"").trim(),
    customer:selectedCustomer?(selectedCustomer.customer_name||selectedCustomer.name):"",
    lines:sortedLines.map(line=>({name:line.itemName||line.itemCode,code:line.itemCode,barcode:line.barcode??"",uom:line.uom,qty:line.quantity,rate:line.sellingPrice??0,amount:money2((line.sellingPrice??0)*line.quantity)})),
    totals,
    payments:paymentRows.map(row=>({method:row.method,amount:row.amount})),
    change:changeDue,
    fbrStatus:provisional?"Pending":fbrView.statusText,
    fbrNumber:provisional?"":fbrView.invoiceNumber,
    fbrApplicable:provisional||fbrView.applicable,
    voucher:asTotalsRecord(response.gift_voucher_issued),
    voucherWarning:String(response.gift_voucher_warning??""),
  };
  const voucherBox=document.querySelector<HTMLElement>("#receipt-issued-voucher");
  if(voucherBox){
    const voucher=lastReceiptSnapshot.voucher;
    voucherBox.replaceChildren();
    if(voucher&&Number(voucher.amount)>0){
      const title=document.createElement("strong");title.textContent="Gift Voucher";voucherBox.append(title);
      for(const text of [`Code: ${String(voucher.voucher_code)}`,`Amount: ${receiptMoney(Number(voucher.amount))}`,`Valid until: ${String(voucher.expiry_date)}`,`Minimum next purchase: ${receiptMoney(Number(voucher.minimum_redemption_value||0))}`,provisional?"Redeem on a later sale after this till syncs with ERP.":"Redeem on a later sale. Excess value is forfeited."]){const line=document.createElement("p");line.textContent=text;voucherBox.append(line);}
    }else if(lastReceiptSnapshot.voucherWarning){voucherBox.textContent=lastReceiptSnapshot.voucherWarning;}
    voucherBox.hidden=!voucherBox.childNodes.length;
  }
  setCartText("#receipt-before-tax",totals.saleBeforeTax.toFixed(2));
  setCartText("#receipt-sales-tax",totals.salesTax.toFixed(2));
  setCartText("#receipt-service-fee",totals.serviceFee.toFixed(2));
  setCartText("#receipt-grand-total",totals.grandTotal.toFixed(2));
  const payBox=document.querySelector<HTMLElement>("#receipt-payments");
  if(payBox)payBox.replaceChildren(...paymentRows.map(row=>{const p=document.createElement("p");const label=document.createElement("span");label.textContent=row.method;const value=document.createElement("strong");value.textContent=row.amount.toFixed(2);p.append(label,value);return p;}));
  setCartText("#receipt-change",changeDue.toFixed(2));
  const fbr=interpretFbr(response);
  // FBR was never attempted for this sale (POS Profile allows selling without FBR and none
  // is configured) -- hide the FBR section entirely rather than show a misleading status.
  const notApplicable=!provisional&&!fbr.applicable;
  const fbrBox=document.querySelector<HTMLElement>(".receipt-fbr");
  if(fbrBox)fbrBox.hidden=notApplicable;
  setCartText("#receipt-fbr-status",provisional?"Awaiting internet availability":fbr.statusText);
  setCartText("#receipt-fbr-number",provisional?"Pending":(fbr.invoiceNumber||"—"));
  document.querySelector<HTMLElement>("#receipt-fbr-offline-response")?.remove();
  if(provisional&&fbrBox){const p=document.createElement("p");p.id="receipt-fbr-offline-response";const a=document.createElement("span");a.textContent="FBR Response";const b=document.createElement("strong");b.textContent="Will submit automatically when ERP is online";p.append(a,b);fbrBox.append(p);}
  const badge=document.querySelector<HTMLElement>("#receipt-fbr-badge");
  if(badge){badge.hidden=notApplicable;badge.textContent=provisional?"Offline Queued":(fbr.accepted?"FBR Accepted":fbr.statusText);badge.className=`fbr-badge ${!provisional&&fbr.accepted?"ok":"warn"}`;}
  const qrBox=document.querySelector<HTMLElement>("#receipt-qr");
  if(qrBox){qrBox.replaceChildren();if(provisional){const code=document.createElement("code");code.textContent="Pending";qrBox.append(code);}else if(fbr.qr){if(fbr.qr.startsWith("data:image")){const img=document.createElement("img");img.src=fbr.qr;img.alt="FBR QR";img.className="receipt-qr-img";qrBox.append(img);}else{const code=document.createElement("code");code.textContent=fbr.qr;qrBox.append(code);}}}
  const printBtn=document.querySelector<HTMLButtonElement>("#receipt-print");
  const reprintBtn=document.querySelector<HTMLButtonElement>("#receipt-reprint");
  if(printBtn)printBtn.disabled=true;if(reprintBtn)reprintBtn.hidden=true;lastReceiptHtml=null;
  // Start on the structured fallback; the rendered receipt iframe replaces it once retrieval succeeds.
  const frame=document.querySelector<HTMLIFrameElement>("#receipt-frame");if(frame){frame.removeAttribute("srcdoc");frame.hidden=true;}
  const structured=document.querySelector<HTMLElement>("#receipt-structured");if(structured)structured.hidden=false;
  document.querySelector<HTMLDialogElement>("#receipt-dialog")?.showModal();
  // F6 Complete Payment (and F9) already submitted successfully before this runs.
  // Receipt dialog has copied cart/payment rows into its own DOM — release the sold
  // workspace now (not on receipt close) so the next bill cannot inherit sold lines.
  await releaseSoldCartWorkspace();
  if(provisional){
    // No server invoice yet — print the same structured receipt with offline FBR status text.
    const msg=document.querySelector<HTMLElement>("#receipt-message");
    if(msg)msg.textContent="Offline Session — Sales Queued";
    lastReceiptHtml=buildLocalReceiptHtml(posInvoice);
    const printBtn=document.querySelector<HTMLButtonElement>("#receipt-print");if(printBtn)printBtn.disabled=false;
    const reprintBtn=document.querySelector<HTMLButtonElement>("#receipt-reprint");if(reprintBtn)reprintBtn.hidden=true;
    await autoPrintReceiptOnce();
    return;
  }
  await retrieveReceipt(posInvoice);
}

// Build a printable provisional receipt from local cart/totals/payments when there is no server-rendered receipt yet.
function receiptPrintCss():string{
  return `<style>
    @page{size:80mm auto;margin:2mm 0.11mm}
    @media print{html,body{width:80mm!important;margin:0!important;padding:0!important;background:#fff!important}button,input,select,textarea,.btn,.print-toolbar,.page-head,.navbar,#navbar,.web-footer,footer,.print-actions,a[href*="download_pdf"],a[href*="pdf"]{display:none!important}.receipt-item-row,.receipt-item,.receipt-totals,.receipt-payments,.receipt-fbr,.receipt-footer,.rc-item,.rc-totals,.rc-fbr,.rc-footer{break-inside:avoid;page-break-inside:avoid}}
    *{box-sizing:border-box}body,.print-format,.pos-receipt{margin:0;padding:0;background:#fff!important;color:#000!important;font-family:Calibri,Arial,sans-serif!important;font-variant-numeric:tabular-nums}
    .print-format,.pos-receipt{width:80mm!important;max-width:80mm!important;margin:0 auto!important;padding:3mm 3mm 4mm!important;font-size:11px!important;line-height:1.35!important}
    .thermal-receipt{width:80mm;max-width:80mm;margin:0 auto;padding:3mm 3mm 4mm;color:#000;background:#fff;font:11px/1.35 Calibri,Arial,sans-serif}
    .receipt-company{font-size:18px;font-weight:800;text-align:center;color:#000}.receipt-title{font-size:15px;font-weight:800;text-align:center;border-top:1px solid #000;border-bottom:1px solid #000;margin:4px 0;padding:3px 0;color:#000}.receipt-label{font-size:15px;font-weight:900;text-align:center;border:2px solid #000;margin:0 0 5px;padding:5px;text-transform:uppercase;color:#000}
    .receipt-body{max-height:none!important;overflow:visible!important;margin:0!important;border:0!important;border-radius:0!important;padding:0!important;background:#fff!important;color:#000!important;font-family:Calibri,Arial,sans-serif!important;font-variant-numeric:tabular-nums!important}
    .receipt-meta{display:block!important;margin:5px 0 7px!important;font-size:11px!important;color:#000!important}.receipt-meta p,.receipt-meta div,.receipt-total-row,.receipt-payment-row,.receipt-fbr-row{display:flex!important;justify-content:space-between!important;gap:8px!important;align-items:flex-start!important;margin:2px 0!important;color:#000!important}.receipt-meta strong{font-weight:900!important;text-align:right!important;word-break:break-word!important}
    .receipt-items-head,.receipt-item{display:grid!important;grid-template-columns:minmax(0,1fr) 12mm 17mm 20mm!important;gap:1.4mm!important;align-items:start!important;width:100%!important;color:#000!important}
    .receipt-items-head{border-top:1px solid #000!important;border-bottom:1px solid #000!important;padding:3px 0!important;margin-top:4px!important;font-size:10px!important;font-weight:900!important}.receipt-items-head span:not(:first-child){text-align:right!important}
    .receipt-items{display:block!important;width:100%!important;margin-top:0!important}.receipt-item{padding:3px 0!important;border-bottom:1px dotted #999!important;font-size:10px!important;font-weight:800!important}.receipt-item span:first-child{font-size:11px!important;font-weight:900!important;white-space:pre-line!important;overflow-wrap:anywhere!important;line-height:1.2!important}.receipt-item span:not(:first-child){text-align:right!important;white-space:nowrap!important;font-variant-numeric:tabular-nums!important}
    table.receipt-items{width:100%;border-collapse:collapse;margin-top:4px;table-layout:fixed}table.receipt-items th{font-size:10px;font-weight:800;color:#000;border-top:1px solid #000;border-bottom:1px solid #000;padding:3px 0;text-align:right}table.receipt-items th:first-child{text-align:left}table.receipt-items td{font-size:10px;font-weight:700;color:#000;padding:3px 0;text-align:right;vertical-align:top;border-bottom:1px dotted #999}table.receipt-items td:first-child{font-size:11px;font-weight:800;text-align:left;white-space:normal;overflow-wrap:anywhere}table.receipt-items .desc{width:auto}table.receipt-items .qty{width:12mm}table.receipt-items .rate{width:17mm}table.receipt-items .amount{width:20mm}
    .receipt-totals{border-top:1px solid #000!important;margin-top:5px!important;padding-top:4px!important}.receipt-totals p,.receipt-total-row{display:flex!important;justify-content:space-between!important;gap:8px!important;font-size:12px!important;font-weight:800!important;color:#000!important;margin:3px 0!important}.receipt-totals .grand-total,.receipt-total-row.grand{font-size:16px!important;font-weight:900!important;border-top:2px solid #000!important;margin-top:4px!important;padding-top:4px!important}
    .receipt-payments{border:1px solid #000!important;margin-top:5px!important;padding:4px!important}.receipt-payments p,.receipt-payment-row{display:flex!important;justify-content:space-between!important;gap:8px!important;margin:2px 0!important;font-size:11px!important;font-weight:800!important;color:#000!important}.receipt-payment-title{font-size:10px;font-weight:900;text-transform:uppercase}
    .receipt-body>p{display:flex!important;justify-content:space-between!important;gap:8px!important;font-size:11px!important;font-weight:800!important;color:#000!important;margin:4px 0!important}.receipt-body>p strong{font-weight:900!important;text-align:right!important}
    .receipt-fbr{border:1px solid #000!important;margin-top:5px!important;padding:4px!important}.receipt-fbr p{display:flex!important;justify-content:space-between!important;gap:8px!important;margin:3px 0!important;font-size:11px!important;font-weight:800!important;color:#000!important}.receipt-fbr strong{font-weight:900!important;text-align:right!important;word-break:break-word!important}.receipt-fbr-title{font-size:12px;font-weight:900;text-align:center}.receipt-fbr-row,.receipt-fbr-invoice{font-size:11px;font-weight:800;color:#000}.receipt-fbr-invoice{text-align:center;word-break:break-all;margin:4px 0}.receipt-footer{font-size:10px;font-weight:700;text-align:center;border-top:1px dashed #000;margin-top:6px;padding-top:5px;color:#000}
    .rc-company{font-size:18px!important;font-weight:800!important;color:#000!important}.rc-title{font-size:15px!important;font-weight:800!important;color:#000!important}.rc-meta,.rc-meta-row,.rc-fbr-row,.rc-fbr-inv{font-size:11px!important;color:#000!important;font-weight:700!important}
    .rc-meta-lbl,.rc-item-code,.rc-item-nums .c-desc,.rc-terms,.rc-footer{color:#000!important}.rc-col-hdr,.rc-item-nums{display:grid!important;grid-template-columns:minmax(0,1fr) 16mm 20mm 22mm!important;gap:1.5mm!important;color:#000!important}.rc-col-hdr{font-size:10px!important;font-weight:800!important}.rc-item-nums{font-size:10px!important;font-weight:700!important}
    .rc-item{padding:2px 1px!important;border-bottom:1px dotted #999!important}.rc-item-code{display:block!important;font-size:10px!important;font-weight:700!important;white-space:normal!important;overflow-wrap:anywhere!important;margin-top:1px!important}.rc-item-name{font-size:11px!important;font-weight:800!important;color:#000!important;overflow:visible!important;display:block!important;line-height:1.2!important}.rc-item-nums .c-num,.rc-col-hdr .c-num{text-align:right!important;white-space:nowrap!important}.rc-item-tax{margin-top:1px!important;padding:1px 2px!important;border-left:0!important;background:transparent!important;font-size:9.5px!important;line-height:1.15!important;color:#000!important;font-weight:800!important}.rc-item-tax-3rd,.rc-item-disc{display:none!important}
    .rc-tot-row{font-size:12px!important;color:#000!important;font-weight:700!important}.rc-tot-row.grand{font-size:16px!important;font-weight:900!important;color:#000!important}.rc-tot-amt{white-space:nowrap!important}.rc-fbr-title{font-size:12px!important;font-weight:900!important;color:#000!important}.rc-fbr-inv b,.rc-fbr-row span:last-child{font-weight:900!important;color:#000!important}.rc-footer{font-size:10px!important;color:#000!important}
    .rc-fbr-qr img,.receipt-qr-img{width:100px!important;height:100px!important;image-rendering:crisp-edges}.duplicate-copy,.return-copy{text-align:center!important;font:900 15px Calibri,Arial,sans-serif!important;border:2px solid #000!important;color:#000!important;background:#fff!important;padding:5px!important;margin:4px 0 6px!important;letter-spacing:1px!important;text-transform:uppercase!important}
  </style>`;
}
// Receipt lines print A-Z by item name (case-insensitive, like the server "POS 80x3276 v2" format);
// Array.prototype.sort is stable, so duplicate names keep scan order.
function receiptSortedLines(lines:CartLine[]):CartLine[]{
  return [...lines].sort((a,b)=>(a.itemName||a.itemCode).localeCompare(b.itemName||b.itemCode,"en",{sensitivity:"base"}));
}
function receiptNow():string{
  const d=new Date();const p=(n:number)=>String(n).padStart(2,"0");
  return `${p(d.getDate())}-${p(d.getMonth()+1)}-${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function receiptMoney(value:number):string{
  return money2(value).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
}
function receiptQty(qty:number,uom:string):string{
  const n=Number.isInteger(qty)?String(qty):String(Number(qty.toFixed(3)));
  return uom&&uom!=="Nos"?`${n} ${uom}`:n;
}
function receiptEsc(value:string):string{
  return String(value??"").replace(/[&<>"']/g,(c)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]??c));
}
// Dedicated 80mm layout for the local receipt; independent of the on-screen dialog styles.
function localReceiptCss():string{
  return `<style>
    @page{size:80mm auto;margin:2mm 0}
    *{box-sizing:border-box}
    html,body{margin:0;padding:0;background:#fff;color:#000}
    .lr{width:80mm;max-width:80mm;margin:0 auto;padding:2mm 3mm 4mm;font:11px/1.3 Calibri,Arial,sans-serif;color:#000;font-variant-numeric:tabular-nums}
    .lr-center{text-align:center}
    .lr-company{font-size:17px;font-weight:900;text-align:center;letter-spacing:.3px}
    .lr-branch{font-size:10.5px;font-weight:700;text-align:center;margin-top:1px}
    .lr-banner{border:2px solid #000;margin:5px 0 4px;padding:3px 2px;text-align:center}
    .lr-banner b{display:block;font-size:14px;font-weight:900;letter-spacing:1px}
    .lr-banner span{display:block;font-size:9.5px;font-weight:700;margin-top:1px}
    .lr-row{display:flex;justify-content:space-between;gap:6px;margin:1px 0}
    .lr-row>span:first-child{font-weight:700;white-space:nowrap}
    .lr-row>span:last-child{text-align:right;font-weight:800;overflow-wrap:anywhere}
    .lr-meta{margin:3px 0 4px;font-size:10.5px}
    .lr-cols,.lr-nums{display:grid;grid-template-columns:minmax(0,1fr) 13mm 16mm 18mm;gap:1mm}
    .lr-cols span:not(:first-child),.lr-nums span:not(:first-child){text-align:right;white-space:nowrap}
    .lr-cols{border-top:1.5px solid #000;border-bottom:1.5px solid #000;padding:2px 0;font-size:9.5px;font-weight:900;text-transform:uppercase}
    .lr-item{padding:2.5px 0;border-bottom:1px dotted #777;break-inside:avoid;page-break-inside:avoid}
    .lr-name{font-size:11px;font-weight:900;line-height:1.2;overflow-wrap:anywhere}
    .lr-nums{font-size:10.5px;font-weight:700;margin-top:1px}
    .lr-nums .lr-code{font-size:9px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .lr-count{display:flex;justify-content:space-between;font-size:10px;font-weight:800;padding:3px 0;border-bottom:1.5px solid #000}
    .lr-totals{margin-top:3px;font-size:11.5px}
    .lr-grand{border-top:2px solid #000;border-bottom:2px solid #000;margin:4px 0;padding:3px 0;font-size:16px}
    .lr-grand>span{font-weight:900!important}
    .lr-box{border:1px solid #000;margin-top:5px;padding:3px 4px;font-size:11px;break-inside:avoid;page-break-inside:avoid}
    .lr-box-title{font-size:9.5px;font-weight:900;text-transform:uppercase;letter-spacing:.5px;text-align:center;border-bottom:1px solid #000;margin-bottom:2px;padding-bottom:1px}
    .lr-note{font-size:9.5px;font-weight:700;text-align:center;margin-top:2px}
    .lr-footer{border-top:1px dashed #000;margin-top:6px;padding-top:4px;font-size:10px;font-weight:700;text-align:center}
  </style>`;
}
function buildLocalReceiptHtml(posInvoice:string):string{
  const s=lastReceiptSnapshot;
  const company=(sessionState.company||document.querySelector<HTMLElement>("#config-company")?.textContent||document.querySelector<HTMLInputElement>("#branch")?.value||"POS").trim();
  const profile=(document.querySelector<HTMLSelectElement>("#pos-profile")?.value||sessionState.posProfile||"").trim();
  const row=(label:string,value:string)=>`<div class="lr-row"><span>${receiptEsc(label)}</span><span>${receiptEsc(value)}</span></div>`;
  const head=`<div class="lr-company">${receiptEsc(company)}</div>${profile?`<div class="lr-branch">${receiptEsc(profile)}</div>`:""}`;
  if(!s){
    return `<!doctype html><html><head><meta charset="utf-8">${localReceiptCss()}</head><body><div class="lr">${head}<div class="lr-banner"><b>OFFLINE RECEIPT</b><span>FBR invoice pending</span></div><div class="lr-meta">${row("Invoice",posInvoice||terminalInvoiceId)}</div><div class="lr-note">Sale is saved and will be sent to ERP automatically when online.</div></div></body></html>`;
  }
  const banner=s.provisional
    ?`<div class="lr-banner"><b>OFFLINE RECEIPT</b><span>FBR invoice pending — submits automatically when online</span></div>`
    :`<div class="lr-banner"><b>SALE RECEIPT</b><span>Local copy — reprint for the ERP receipt</span></div>`;
  const meta=[row("Invoice",s.invoice||posInvoice||"—"),row("Date",s.posting),s.cashier?row("Cashier",s.cashier):"",s.customer?row("Customer",s.customer):""].join("");
  const items=s.lines.map(l=>`<div class="lr-item"><div class="lr-name">${receiptEsc(l.name)}</div><div class="lr-nums"><span class="lr-code">${receiptEsc(l.barcode||l.code)}</span><span>${receiptEsc(receiptQty(l.qty,l.uom))}</span><span>${receiptMoney(l.rate)}</span><span>${receiptMoney(l.amount)}</span></div></div>`).join("");
  const t=s.totals;
  const totals=[
    row("Sale Before Tax",receiptMoney(t.saleBeforeTax)),
    t.salesTax>0?row("Sales Tax",receiptMoney(t.salesTax)):"",
    t.serviceFee>0?row("FBR POS Service Fee",receiptMoney(t.serviceFee)):"",
  ].join("");
  const grand=`<div class="lr-row lr-grand"><span>GRAND TOTAL</span><span>${receiptMoney(t.grandTotal)}</span></div>`;
  const deductions=[
    t.loyaltyAmount>0?row("Loyalty Redeemed",`-${receiptMoney(t.loyaltyAmount)}`):"",
    t.giftVoucherAmount>0?row("Gift Voucher",`-${receiptMoney(t.giftVoucherAmount)}`):"",
    (t.loyaltyAmount>0||t.giftVoucherAmount>0)?row("Payable",receiptMoney(t.payable)):"",
  ].join("");
  const paid=s.payments.filter(p=>p.method);
  const payments=paid.length||s.change>0
    ?`<div class="lr-box"><div class="lr-box-title">Payment</div>${paid.map(p=>row(p.method,receiptMoney(p.amount))).join("")}${s.change>0?row("Change",receiptMoney(s.change)):""}</div>`
    :"";
  const fbr=s.fbrApplicable
    ?`<div class="lr-box"><div class="lr-box-title">FBR</div>${row("Status",s.provisional?"Pending (offline)":s.fbrStatus)}${row("FBR Invoice No",s.fbrNumber||"Pending")}${s.provisional?`<div class="lr-note">Will be submitted to FBR automatically when the till is back online.</div>`:""}</div>`
    :"";
  const voucher=s.voucher&&Number(s.voucher.amount)>0
    ?`<div class="lr-box"><div class="lr-box-title">Gift Voucher</div>${row("Code",String(s.voucher.voucher_code))}${row("Amount",receiptMoney(Number(s.voucher.amount)))}${row("Valid until",String(s.voucher.expiry_date))}${row("Minimum next purchase",receiptMoney(Number(s.voucher.minimum_redemption_value||0)))}<div class="lr-note">${s.provisional?"Redeem on a later sale after this till syncs with ERP.":"Redeem on a later sale."} Excess value is forfeited.</div></div>`
    :s.voucherWarning?`<div class="lr-note">${receiptEsc(s.voucherWarning)}</div>`:"";
  return `<!doctype html><html><head><meta charset="utf-8">${localReceiptCss()}</head><body><div class="lr">${head}${banner}<div class="lr-meta">${meta}</div><div class="lr-cols"><span>Item</span><span>Qty</span><span>Rate</span><span>Amount</span></div>${items}<div class="lr-count"><span>Items: ${s.lines.length}</span></div><div class="lr-totals">${totals}${grand}${deductions}</div>${payments}${fbr}${voucher}<div class="lr-footer">Thank you for shopping with us!</div></div></body></html>`;
}

function sanitizeReceiptHtml(html:string):string{
  const chromeSelector=".print-toolbar,.page-head,.navbar,#navbar,.web-footer,footer,.btn-print-preview,.print-preview-select,.print-preview-toolbar,.print-actions";
  try{
    const doc=new DOMParser().parseFromString(html,"text/html");
    doc.querySelectorAll(chromeSelector).forEach((el)=>el.remove());
    doc.querySelectorAll("a,button").forEach((el)=>{
      const text=(el.textContent||"").trim().toLowerCase();
      const href=el instanceof HTMLAnchorElement?el.href.toLowerCase():"";
      if(text==="print"||text==="get pdf"||text.includes("get pdf")||href.includes("download_pdf")||href.includes("pdf"))el.remove();
    });
    doc.head.insertAdjacentHTML("beforeend",receiptPrintCss());
    return `<!doctype html>${doc.documentElement.outerHTML}`;
  }catch{
    const css=receiptPrintCss();
    return /<\/head>/i.test(html)?html.replace(/<\/head>/i,`${css}</head>`):css+html;
  }
}

function decorateReceiptHtml(html:string):string{
  const title=document.querySelector<HTMLElement>("#receipt-title")?.textContent??"";
  if(!/^REFUND \/ RETURN/i.test(title))return html;
  const banner=`<div class="return-copy">${title}</div>`;
  return /<body[^>]*>/i.test(html)?html.replace(/(<body[^>]*>)/i,`$1${banner}`):banner+html;
}

// Pull the server-rendered receipt for printing. Failure never resubmits — the sale is already in Sales History.
async function retrieveReceipt(posInvoice:string):Promise<void>{
  const msg=document.querySelector<HTMLElement>("#receipt-message");
  const printBtn=document.querySelector<HTMLButtonElement>("#receipt-print");
  const reprintBtn=document.querySelector<HTMLButtonElement>("#receipt-reprint");
  if(!posInvoice){if(msg)msg.textContent="No POS Invoice to retrieve.";return;}
  const frame=document.querySelector<HTMLIFrameElement>("#receipt-frame");
  const structured=document.querySelector<HTMLElement>("#receipt-structured");
  if(msg)msg.textContent="Retrieving receipt…";
  try{
    const result=await window.posAPI.getReceipt(posInvoice);
    if(result.html){
      lastReceiptHtml=decorateReceiptHtml(sanitizeReceiptHtml(result.html));
      if(frame){frame.srcdoc=lastReceiptHtml;frame.hidden=false;}      // show the authoritative rendered receipt
      if(structured)structured.hidden=true;
      if(printBtn)printBtn.disabled=false;if(reprintBtn)reprintBtn.hidden=true;
      if(msg)msg.textContent=receiptAutoPrintPending?"Receipt ready. Printing automatically...":"Receipt ready to print.";
      await autoPrintReceiptOnce();
    }else{
      lastReceiptHtml=receiptMode==="sale"?buildLocalReceiptHtml(posInvoice):null;
      if(frame){frame.removeAttribute("srcdoc");frame.hidden=true;}
      if(structured)structured.hidden=false;                        // fall back to the structured summary
      if(printBtn)printBtn.disabled=lastReceiptHtml===null;if(reprintBtn)reprintBtn.hidden=false;
      if(msg)msg.textContent=lastReceiptHtml
        ? `Server receipt unavailable: ${result.error??"Unknown error"}. Local receipt is printable; server receipt can be reprinted after sync.`
        : `Receipt retrieval failed: ${result.error??"Unknown error"}. Sale is saved in Sales History.`;
      await autoPrintReceiptOnce();
    }
  }catch(error){
    lastReceiptHtml=receiptMode==="sale"?buildLocalReceiptHtml(posInvoice):null;
    if(frame){frame.removeAttribute("srcdoc");frame.hidden=true;}
    if(structured)structured.hidden=false;
    if(printBtn)printBtn.disabled=lastReceiptHtml===null;if(reprintBtn)reprintBtn.hidden=false;
    if(msg)msg.textContent=lastReceiptHtml
      ? `Server receipt unavailable: ${error instanceof Error?error.message:"Unknown error"}. Local receipt is printable; server receipt can be reprinted after sync.`
      : `Receipt retrieval failed: ${error instanceof Error?error.message:"Unknown error"}. Sale is saved in Sales History.`;
    await autoPrintReceiptOnce();
  }
}

async function autoPrintReceiptOnce():Promise<void>{
  if(!receiptAutoPrintPending||receiptAutoPrintDone||receiptMode!=="sale"||!lastReceiptHtml)return;
  receiptAutoPrintPending=false;
  receiptAutoPrintDone=true;
  const msg=document.querySelector<HTMLElement>("#receipt-message");
  if(msg)msg.textContent="Receipt ready. Printing automatically...";
  await printReceiptNow();
}

// Clears cart/payments/benefits UI state without touching receipt fields.
// Called only after a successful F6 / Complete Payment → submit (or F9 submit):
// once the receipt dialog has copied cart rows into its own DOM. Also mints the
// next terminal_invoice_id immediately (sale history is already Submitted/Queued,
// so getTerminalInvoiceId issues a fresh Open id) — closes the residual risk of
// looking "ready" while still holding the sold id if receipt-close reset fails.
async function releaseSoldCartWorkspace(): Promise<void> {
  cartLines = [];
  selectedCartIndex = -1;
  paymentRows = [];
  appliedBenefits = emptyBenefits();
  changeDue = 0;
  serverTotals = null;
  localFbrTotals = null;
  serverTaxRows = null;
  validatedCartVersion = -1;
  paymentPreparedVersion = -1;
  previewStatus = "idle";
  previewError = "";
  paymentsOutdated = false;
  benefitsOutdated = false;
  currentCartVersion += 1;
  renderServerTaxRows();
  renderCart();
  try {
    await persistCart();
    await persistPayments();
    await saveBenefitsDraft();
    terminalInvoiceId = await window.posAPI.getTerminalInvoiceId();
  } catch (error) {
    cartMessage(
      error instanceof Error
        ? `Sale complete — next bill id pending: ${error.message}`
        : "Sale complete — next bill id pending"
    );
  }
}

async function printReceiptNow():Promise<void>{
  const msg=document.querySelector<HTMLElement>("#receipt-message");
  if(!lastReceiptHtml){if(msg)msg.textContent="No receipt available. Use Reprint Receipt.";return;}
  const result=await window.posAPI.printReceipt(lastReceiptHtml);
  if(msg)msg.textContent=result.success?"Sent to printer.":`Print failed: ${result.error??"Unknown error"}`;
}

// Clears the active sale UI/state and issues a fresh terminal_invoice_id for the next sale.
// Paint the empty cart synchronously before any await — if getTerminalInvoiceId /
// resetCustomerToProfileDefault throws, a stale cart DOM previously left Clear Cart
// no-op'ing (cartLines already []) while sold items still appeared on screen.
async function clearActiveSale(message:string):Promise<void>{
  cartLines=[];selectedCartIndex=-1;paymentRows=[];appliedBenefits=emptyBenefits();changeDue=0;
  serverTotals=null;localFbrTotals=null;serverTaxRows=null;
  validatedCartVersion=-1;paymentPreparedVersion=-1;previewStatus="idle";previewError="";
  paymentsOutdated=false;benefitsOutdated=false;
  lastSaleResponse=null;lastReceiptHtml=null;receiptInvoice="";resumedHeldId=null;
  currentCartVersion+=1;
  renderServerTaxRows();renderCart();cartMessage(message);
  try{
    await persistCart();await persistPayments();await saveBenefitsDraft();
    terminalInvoiceId=await window.posAPI.getTerminalInvoiceId();
    await resetCustomerToProfileDefault();
  }catch(error){
    cartMessage(error instanceof Error?`${message} — ${error.message}`:message);
  }finally{
    renderServerTaxRows();renderCart();focusCart();
  }
}
async function startNewSaleAfterReceipt():Promise<void>{
  document.querySelector<HTMLDialogElement>("#receipt-dialog")?.close();
  await clearActiveSale("Ready for next sale");
}
// Receipt close behaves differently for a just-completed sale vs. a duplicate viewed from history.
async function closeReceiptDialog():Promise<void>{
  if(receiptMode==="history"){document.querySelector<HTMLDialogElement>("#receipt-dialog")?.close();focusCart();return;}
  if(receiptMode==="refund"){document.querySelector<HTMLDialogElement>("#receipt-dialog")?.close();await openSalesHistory();return;}
  await startNewSaleAfterReceipt();
}

// Electron does not support window.prompt(); use a small modal input instead. Listeners are added per-call and removed on close.
function promptName(title:string,label:string,defaultValue:string):Promise<string|null>{
  return new Promise((resolve)=>{
    const dialog=document.querySelector<HTMLDialogElement>("#name-dialog");
    const input=document.querySelector<HTMLInputElement>("#name-dialog-input");
    const form=document.querySelector<HTMLFormElement>("#name-form");
    const cancel=document.querySelector<HTMLButtonElement>("#name-dialog-cancel");
    setCartText("#name-dialog-title",title); setCartText("#name-dialog-label",label);
    if(!dialog||!input||!form){resolve(null);return;}
    input.value=defaultValue;
    const cleanup=()=>{form.removeEventListener("submit",onSubmit);cancel?.removeEventListener("click",onCancel);dialog.removeEventListener("cancel",onCancel);};
    const onSubmit=(e:Event)=>{e.preventDefault();const value=input.value.trim();cleanup();dialog.close();resolve(value||null);};
    const onCancel=(e?:Event)=>{e?.preventDefault();cleanup();dialog.close();resolve(null);};
    form.addEventListener("submit",onSubmit);
    cancel?.addEventListener("click",()=>onCancel());
    dialog.addEventListener("cancel",onCancel);
    dialog.showModal();window.setTimeout(()=>{input.focus();input.select();},0);
  });
}

// ---------------- Phase 3: Hold / Resume ----------------
async function holdCurrentSale():Promise<void>{
  if(!allowHeldSales){cartMessage("Hold Sale is disabled for this POS Profile");return;}
  if(!cartLines.length){cartMessage("Cart is empty — nothing to hold");return;}
  const totals=fbrTotalsView();
  const time=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
  const customerName=selectedCustomer?(selectedCustomer.customer_name||selectedCustomer.name):"Walk-in";
  let count=1; try{count=(await window.posAPI.listHeldSales()).length+1;}catch{/* offline-safe */}
  const defaultName=`Hold ${String(count).padStart(3,"0")} — ${customerName} — ${time}`;
  const entered=await promptName("Hold Sale","Held sale name (optional)",defaultName);
  if(entered===null){cartMessage("Hold cancelled");return;}
  const name=entered.trim()||defaultName;
  const heldTerminalId=terminalInvoiceId;
  try{
    await window.posAPI.holdSale({
      terminalInvoiceId:heldTerminalId,displayName:name,
      customer:selectedCustomer?.name??"",customerName,
      posProfile:document.querySelector<HTMLSelectElement>("#pos-profile")?.value??"",
      company:document.querySelector<HTMLElement>("#config-company")?.textContent??"",
      branch:document.querySelector<HTMLInputElement>("#branch")?.value??"",
      openingEntry:sessionState.openingEntry,
      cart:cartLines,payments:paymentRows,benefits:{...appliedBenefits},
      totals:{grandTotal:totals.grandTotal,salesTax:totals.salesTax,serviceFee:totals.serviceFee,payable:totals.payable},
      validationSnapshot:{currentCartVersion,validatedCartVersion,paymentPreparedVersion,previewStatus},
      itemCount:cartLines.length,estimatedTotal:totals.grandTotal
    });
    // Free the held terminal id so the next sale gets a fresh UUID; the held record keeps the original.
    await window.posAPI.setSaleStatus(heldTerminalId,"Held");
    clearSessionInvalid();
    await clearActiveSale(`Held: ${name}`);
    showScreen("pos");
  }catch(error){cartMessage(error instanceof Error?`Hold failed: ${error.message}`:"Hold failed");}
}

async function openHeldSales():Promise<void>{ showScreen("held-sales"); await renderHeldSales(); }
async function renderHeldSales():Promise<void>{
  const list=document.querySelector<HTMLElement>("#held-list"); const msg=document.querySelector<HTMLElement>("#held-message"); if(!list)return;
  let rows:HeldSaleSummary[]=[]; try{rows=await window.posAPI.listHeldSales();}catch{if(msg)msg.textContent="Unable to load held sales.";}
  if(msg)msg.textContent=rows.length?"":"";
  if(!rows.length){list.replaceChildren(Object.assign(document.createElement("div"),{className:"op-empty",textContent:"No held sales."}));return;}
  list.replaceChildren(...rows.map((row)=>{
    const card=document.createElement("div");card.className="op-card";
    const main=document.createElement("div");main.className="op-card-main";
    const title=document.createElement("div");title.className="op-card-title";title.textContent=row.displayName||`Hold #${row.id}`;
    const meta=document.createElement("div");meta.className="op-card-meta";
    meta.textContent=`${new Date(row.createdAt).toLocaleString()} · ${row.customerName||"Walk-in"} · ${row.itemCount} item(s) · Est ${row.estimatedTotal.toFixed(2)} · ${row.posProfile} · Entry ${row.openingEntry||"—"}`;
    main.append(title,meta);
    const actions=document.createElement("div");actions.className="op-card-actions";
    const resume=document.createElement("button");resume.type="button";resume.textContent="Resume";resume.onclick=()=>void resumeHeldSale(row.id);
    const rename=document.createElement("button");rename.type="button";rename.className="secondary-button";rename.textContent="Rename";rename.onclick=()=>void renameHeldSaleUi(row.id,row.displayName);
    const del=document.createElement("button");del.type="button";del.className="secondary-button";del.textContent="Delete";del.onclick=()=>void deleteHeldSaleUi(row.id);
    actions.append(resume,rename,del);
    card.append(main,actions);return card;
  }));
}
async function renameHeldSaleUi(id:number,current:string):Promise<void>{ const name=await promptName("Rename Held Sale","New name",current); if(!name||!name.trim())return; await window.posAPI.renameHeldSale(id,name.trim()); await renderHeldSales(); }
// Deleting a held draft never asks a supervisor, so it is always logged as the cashier's
// own decision ("cashier_privilege"); logging it as "supervisor_prompt" would hide it
// from the no-supervisor review in ERP.
async function deleteHeldSaleUi(id:number):Promise<void>{ if(!(await appConfirm("Delete this held draft? Submitted invoices are never affected.")))return; const held=await window.posAPI.getHeldSale(id).catch(()=>null); const hasLines=Boolean(held&&Array.isArray(held.cart)&&held.cart.length); const reason=hasLines?await askVoidReason("delete this held sale"):""; if(reason===null)return; if(held&&hasLines){ const lines=(held.cart as Array<Record<string,unknown>>).map((l)=>({...l,quantity:Number(l.quantity)||0,sellingPrice:typeof l.sellingPrice==="number"?l.sellingPrice:0})) as unknown as CartLine[]; recordVoidEvent("held_sale_deleted",lines,"cashier_privilege",held.displayName||`Held #${id}`,reason); } await window.posAPI.deleteHeldSale(id); await renderHeldSales(); }

async function resumeHeldSale(id:number):Promise<void>{
  if(cartLines.length&&!(await appConfirm("Replace the current cart with the held sale?")))return;
  const held=await window.posAPI.getHeldSale(id); if(!held){cartMessage("Held sale not found");await renderHeldSales();return;}
  // Restore exact cart, customer, benefits and the ORIGINAL terminal_invoice_id.
  cartLines=Array.isArray(held.cart)?held.cart as CartLine[]:[];
  selectedCartIndex=cartLines.length?0:-1;
  paymentRows=Array.isArray(held.payments)?held.payments as PaymentRow[]:[];
  const benefits=held.benefits??{};
  appliedBenefits=normalizeBenefits(benefits);
  terminalInvoiceId=held.terminalInvoiceId;
  if(held.customer){selectedCustomer={name:held.customer,customer_name:held.customerName||held.customer,customer_group:"",mobile_no:"",email_id:"",tax_id:""};showCustomer();}
  // Reset validation; saved payments are outdated until re-prepared.
  serverTotals=null;localFbrTotals=null;serverTaxRows=null;
  currentCartVersion++;validatedCartVersion=-1;paymentPreparedVersion=-1;previewStatus="idle";previewError="";activePreviewPromise=null;
  paymentsOutdated=paymentRows.length>0;changeDue=0;
  resumedHeldId=id;
  // Re-open the held terminal id for idempotency, persist, and recompute.
  try{await window.posAPI.setSaleStatus(terminalInvoiceId,"Open");}catch{/* non-fatal */}
  await persistCart();await persistPayments();await saveBenefitsDraft();
  showScreen("pos");
  renderCart();
  scheduleCartPreview();        // immediate local FBR + automatic server preview when online
  void validateSession("resume");
  cartMessage(`Resumed: ${held.displayName||`Hold #${id}`} — prepare payment again`);
}

// ---------------- Phase 4: Sales History + Duplicate Print ----------------
function todayDateInputValue():string{
  const d=new Date();
  const m=String(d.getMonth()+1).padStart(2,"0");
  const day=String(d.getDate()).padStart(2,"0");
  return `${d.getFullYear()}-${m}-${day}`;
}
async function openSalesHistory():Promise<void>{
  showScreen("sales-history");
  const search=document.querySelector<HTMLInputElement>("#history-search");
  const from=document.querySelector<HTMLInputElement>("#history-from");
  const to=document.querySelector<HTMLInputElement>("#history-to");
  if(!search?.value.trim()&&from&&!from.value)from.value=todayDateInputValue();
  if(!search?.value.trim()&&to&&!to.value)to.value=todayDateInputValue();
  await renderSalesHistory();
}
type RefundHistoryStatus = "unknown" | "none" | "partial" | "complete";
function classifyRefundHistory(data:Record<string,unknown>|null):RefundHistoryStatus{
  if(!data)return "unknown";
  const rows=Array.isArray(data.items)?data.items as Record<string,unknown>[]:[];
  if(!rows.length)return "unknown";
  const returned=rows.some((row)=>(previewNumber(row,"already_returned_qty")??0)>0);
  const remaining=rows.some((row)=>(previewNumber(row,"remaining_qty")??0)>0);
  if(returned&&!remaining)return "complete";
  if(returned&&remaining)return "partial";
  return "none";
}
// Short-lived cache so the badge check (Sales History) and opening the refund
// screen for the same invoice a moment later don't both hit the server for
// identical data. Deliberately NOT used by submitRefund's pre-submit re-verify,
// which is a race guard against another refund landing in between and must
// always be a fresh fetch.
const refundInvoiceCache = new Map<string, { data: Record<string, unknown> | null; error: string | null; fetchedAt: number }>();
const REFUND_INVOICE_CACHE_TTL_MS = 30_000;
async function getInvoiceForRefundCached(invoice: string): Promise<{ data: Record<string, unknown> | null; error: string | null }> {
  const cached = refundInvoiceCache.get(invoice);
  if (cached && Date.now() - cached.fetchedAt < REFUND_INVOICE_CACHE_TTL_MS) return cached;
  const result = await window.posAPI.getInvoiceForRefund(invoice).catch(() => ({ data: null, error: "" }));
  refundInvoiceCache.set(invoice, { ...result, fetchedAt: Date.now() });
  return result;
}
async function loadRefundHistoryStatuses(rows:SalesHistoryRow[]):Promise<Map<string,RefundHistoryStatus>>{
  const statuses=new Map<string,RefundHistoryStatus>();
  if(!isOnline())return statuses;
  const invoices=[...new Set(rows.filter((row)=>row.posInvoice&&row.status==="Submitted").map((row)=>row.posInvoice as string))];
  await Promise.all(invoices.map(async(invoice)=>{
    const result=await getInvoiceForRefundCached(invoice);
    statuses.set(invoice,classifyRefundHistory(result.data));
  }));
  return statuses;
}
function buildHistoryRow(row:SalesHistoryRow,refundStatus:RefundHistoryStatus|undefined,checking:boolean):HTMLElement{
  const response=row.response??{}; const payload=row.payload??{};
  const fbr=interpretFbr(response);
  const grand=previewNumber(response,"grand_total","rounded_total")??previewNumber(asTotalsRecord(payload),"grand_total")??0;
  const card=document.createElement("div");card.className="op-card";
  const main=document.createElement("div");main.className="op-card-main";
  const queued=row.status==="Queued";
  const estTotal=grand||previewNumber(asTotalsRecord(payload),"estimated_total")||previewNumber(response,"estimated_total")||0;
  const title=document.createElement("div");title.className="op-card-title";title.textContent=row.posInvoice||(queued?"Queued (offline)":"(no invoice)");
  const meta=document.createElement("div");meta.className="op-card-meta";
  meta.textContent=`${new Date(row.submittedAt||row.createdAt).toLocaleString()} · ${String(payload.customer??"—")} · ${estTotal?`Total ${estTotal.toFixed(2)}`:row.status} · Term ${row.terminalInvoiceId.slice(0,12)}… · Reprints ${row.reprintCount}`;
  const fbrTag=document.createElement("span");
  if(queued){fbrTag.className="fbr-tag return";fbrTag.textContent="Queued — Offline (FBR pending)";}
  else{fbrTag.className=`fbr-tag ${fbr.accepted?"ok":"warn"}`;fbrTag.textContent=`FBR ${fbr.accepted?"Accepted":fbr.statusText}${fbr.invoiceNumber?` · ${fbr.invoiceNumber}`:""}`;}
  main.append(title,meta,fbrTag);
  if(refundStatus==="partial"||refundStatus==="complete"){
    const refundTag=document.createElement("span");
    refundTag.className=`fbr-tag ${refundStatus==="complete"?"return":"warn"}`;
    refundTag.textContent=refundStatus==="complete"?"Completely refunded":"Partially refunded";
    main.append(refundTag);
  }else if(checking&&row.posInvoice&&row.status==="Submitted"){
    const checkingTag=document.createElement("span");checkingTag.className="fbr-tag";checkingTag.textContent="Checking refund status…";
    main.append(checkingTag);
  }
  const actions=document.createElement("div");actions.className="op-card-actions";
  const view=document.createElement("button");view.type="button";view.className="secondary-button";view.textContent="View Receipt";view.onclick=()=>void viewHistoryReceipt(row);
  const dup=document.createElement("button");dup.type="button";dup.textContent="Print Duplicate";dup.disabled=!row.posInvoice;dup.onclick=()=>void printDuplicate(row);
  const refund=document.createElement("button");refund.type="button";refund.className="secondary-button";refund.textContent=refundStatus==="complete"?"Refunded":"Refund";
  const canRefund=Boolean(cashierSession?.canRefund);
  refund.disabled=!row.posInvoice||row.status!=="Submitted"||refundStatus==="complete";
  refund.title=canRefund?"":"Requires supervisor authorization.";
  refund.onclick=()=>void openRefund(row.posInvoice??"");
  actions.append(view,dup,refund);
  card.append(main,actions);return card;
}
let historyView:"sales"|"voids"=("sales" as "sales"|"voids");
function setHistoryView(view:"sales"|"voids"):void{
  historyView=view;
  document.querySelector("#history-tab-sales")?.setAttribute("aria-selected",String(view==="sales"));
  document.querySelector("#history-tab-voids")?.setAttribute("aria-selected",String(view==="voids"));
  const search=document.querySelector<HTMLInputElement>("#history-search"); if(search)search.placeholder=view==="voids"?"Cashier / item / customer":"Invoice / terminal / customer / FBR #";
  void renderSalesHistory();
}
const VOID_KIND_LABEL:Record<VoidEventView["kind"],string>={line_void:"Item voided",clear_cart:"Cart cleared",held_sale_deleted:"Held sale deleted"};
async function renderVoidHistory():Promise<void>{
  const list=document.querySelector<HTMLElement>("#history-list"); const msg=document.querySelector<HTMLElement>("#history-message"); if(!list)return;
  const search=(document.querySelector<HTMLInputElement>("#history-search")?.value.trim()??"").toLowerCase();
  const from=document.querySelector<HTMLInputElement>("#history-from")?.value??""; const to=document.querySelector<HTMLInputElement>("#history-to")?.value??"";
  if(msg)msg.textContent="Loading…";
  let result:Awaited<ReturnType<typeof window.posAPI.listVoidLog>>;
  try{result=await window.posAPI.listVoidLog({dateFrom:from?new Date(`${from}T00:00:00`).toISOString():"",dateTo:to?new Date(`${to}T23:59:59.999`).toISOString():""});}
  catch{if(msg)msg.textContent="Unable to load void log.";return;}
  const events=search?result.events.filter((e)=>[e.cashierUser,e.cashierName,e.customer,e.reason??"",...e.lines.flatMap((l)=>[l.itemCode,l.itemName])].join(" ").toLowerCase().includes(search)):result.events;
  const total=events.reduce((sum,e)=>sum+e.totalAmount,0);
  if(msg){msg.textContent=result.pending?`${result.pending} void record(s) not yet sent to ERP — they stay saved on this till.`:"";msg.style.color=result.pending?"var(--color-warning)":"";}
  const summary=document.createElement("p"); summary.className="void-summary"; summary.textContent=`${events.length} void(s) · estimated ${fmtMoney(total)}`;
  if(!events.length){list.replaceChildren(summary,Object.assign(document.createElement("div"),{className:"op-empty",textContent:"No voids in this period."}));return;}
  list.replaceChildren(summary,...events.map((e)=>{
    const row=document.createElement("div"); row.className="void-row"; row.dataset.sync=e.syncedAt?"synced":"pending";
    const head=document.createElement("div"); head.className="void-row-head";
    const title=document.createElement("span"); title.textContent=`${VOID_KIND_LABEL[e.kind]??e.kind} · ${fmtMoney(e.totalAmount)}`;
    const when=document.createElement("span"); when.textContent=new Date(e.createdAt).toLocaleString();
    head.append(title,when);
    const items=document.createElement("div"); items.className="void-row-meta"; items.textContent=e.lines.map((l)=>`${l.itemName||l.itemCode} × ${l.qty} ${l.uom}`).join(", ")||"—";
    const meta=document.createElement("div"); meta.className="void-row-meta";
    meta.append(`${e.cashierName||e.cashierUser} · ${e.authorizedBy==="supervisor_prompt"?`supervisor approved${e.approvedBy?` (${e.approvedBy})`:""}`:e.authorizedBy==="offline_supervisor_pin"?`offline supervisor PIN${e.approvedBy?` (${e.approvedBy})`:""}`:"cashier's own permission"}${e.openingEntry?` · ${e.openingEntry}`:""} · `);
    const sync=document.createElement("span"); sync.className="void-sync"; sync.textContent=e.syncedAt?"sent to ERP":"waiting to send"; meta.append(sync);
    if(e.reason){const why=document.createElement("div"); why.className="void-row-meta"; why.textContent=`Reason: ${e.reason}`; row.append(head,items,why,meta); return row;}
    row.append(head,items,meta); return row;
  }));
}
async function renderSalesHistory():Promise<void>{
  if(historyView==="voids"){await renderVoidHistory();return;}
  const list=document.querySelector<HTMLElement>("#history-list"); const msg=document.querySelector<HTMLElement>("#history-message"); if(!list)return;
  const search=document.querySelector<HTMLInputElement>("#history-search")?.value.trim()??"";
  const fromInput=document.querySelector<HTMLInputElement>("#history-from");
  const toInput=document.querySelector<HTMLInputElement>("#history-to");
  if(!search&&fromInput&&!fromInput.value)fromInput.value=todayDateInputValue();
  if(!search&&toInput&&!toInput.value)toInput.value=todayDateInputValue();
  const from=search?"":fromInput?.value??"";
  const to=search?"":toInput?.value??"";
  if(msg)msg.textContent="Loading…";
  let rows:SalesHistoryRow[]=[];
  try{rows=await window.posAPI.listSalesHistory({search,dateFrom:from?`${from}T00:00:00.000Z`:"",dateTo:to?`${to}T23:59:59.999Z`:"",limit:50,offset:0});}
  catch{if(msg)msg.textContent="Unable to load sales history.";return;}
  if(msg)msg.textContent="";
  if(!rows.length){list.replaceChildren(Object.assign(document.createElement("div"),{className:"op-empty",textContent:"No matching sales."}));return;}
  // Render immediately without waiting on refund-status checks (up to ~50 parallel
  // network calls) — the cashier can view/act on the list right away. Refund badges
  // patch in once the background check resolves, instead of blocking the whole list.
  const renderToken=++salesHistoryRenderToken;
  const online=isOnline();
  list.replaceChildren(...rows.map((row)=>buildHistoryRow(row,undefined,online)));
  if(!online)return;
  const refundStatuses=await loadRefundHistoryStatuses(rows);
  if(renderToken!==salesHistoryRenderToken)return; // a newer search/filter already superseded this one
  list.replaceChildren(...rows.map((row)=>buildHistoryRow(row,row.posInvoice?refundStatuses.get(row.posInvoice):undefined,false)));
}

async function viewHistoryReceipt(row:SalesHistoryRow):Promise<void>{
  receiptMode="history";
  const response=row.response??{}; const payload=row.payload??{};
  const posInvoice=row.posInvoice??"";
  receiptInvoice=posInvoice;
  setCartText("#receipt-title",`Receipt — ${posInvoice||"Unknown"}`);
  const printBtn=document.querySelector<HTMLButtonElement>("#receipt-print"); if(printBtn)printBtn.hidden=true;
  const dupBtn=document.querySelector<HTMLButtonElement>("#receipt-duplicate"); if(dupBtn){dupBtn.hidden=false;dupBtn.disabled=!posInvoice;dupBtn.onclick=()=>void printDuplicate(row);}
  const closeBtn=document.querySelector<HTMLButtonElement>("#receipt-close"); if(closeBtn)closeBtn.textContent="Close";
  // Structured fallback from stored payload/response (the iframe shows the authoritative receipt when retrieved).
  setCartText("#receipt-invoice",posInvoice||"—");
  setCartText("#receipt-posting",pickString(response,["posting_datetime","posting_date","creation"])||new Date(row.submittedAt||row.createdAt).toLocaleString());
  setCartText("#receipt-cashier",pickString(response,["owner","cashier","user"])||"—");
  setCartText("#receipt-customer",String(payload.customer??"—"));
  const items=Array.isArray(payload.items)?payload.items:[];
  const itemsBox=document.querySelector<HTMLElement>("#receipt-items");
  if(itemsBox)itemsBox.replaceChildren(...items.map((it)=>{const r=asTotalsRecord(it)??{};const div=document.createElement("div");div.className="receipt-item";[String(r.item_code??""),String(r.qty??r.quantity??""),"—","—"].forEach(t=>{const s=document.createElement("span");s.textContent=t;div.append(s);});return div;}));
  const fbrTotals={salesTax:previewNumber(response,"total_sales_tax")??0,serviceFee:previewNumber(response,"fbr_pos_service_fee")??0,grand:previewNumber(response,"grand_total","rounded_total")??0};
  setCartText("#receipt-before-tax",(fbrTotals.grand-fbrTotals.salesTax-fbrTotals.serviceFee>0?fbrTotals.grand-fbrTotals.salesTax-fbrTotals.serviceFee:0).toFixed(2));
  setCartText("#receipt-sales-tax",fbrTotals.salesTax.toFixed(2));
  setCartText("#receipt-service-fee",fbrTotals.serviceFee.toFixed(2));
  setCartText("#receipt-grand-total",fbrTotals.grand.toFixed(2));
  const payments=Array.isArray(payload.payments)?payload.payments:[];
  const payBox=document.querySelector<HTMLElement>("#receipt-payments");
  if(payBox)payBox.replaceChildren(...payments.map((p)=>{const r=asTotalsRecord(p)??{};const el=document.createElement("p");const a=document.createElement("span");a.textContent=String(r.mode_of_payment??"");const b=document.createElement("strong");b.textContent=(previewNumber(r,"amount")??0).toFixed(2);el.append(a,b);return el;}));
  setCartText("#receipt-change","0.00");
  const fbr=interpretFbr(response);
  const historyFbrBox=document.querySelector<HTMLElement>(".receipt-fbr");if(historyFbrBox)historyFbrBox.hidden=!fbr.applicable;
  setCartText("#receipt-fbr-status",fbr.statusText);setCartText("#receipt-fbr-number",fbr.invoiceNumber||"—");
  const badge=document.querySelector<HTMLElement>("#receipt-fbr-badge");if(badge){badge.hidden=!fbr.applicable;badge.textContent=fbr.accepted?"FBR Accepted":fbr.statusText;badge.className=`fbr-badge ${fbr.accepted?"ok":"warn"}`;}
  const qrBox=document.querySelector<HTMLElement>("#receipt-qr");if(qrBox)qrBox.replaceChildren();
  lastReceiptHtml=null;
  const frame=document.querySelector<HTMLIFrameElement>("#receipt-frame");if(frame){frame.removeAttribute("srcdoc");frame.hidden=true;}
  const structured=document.querySelector<HTMLElement>("#receipt-structured");if(structured)structured.hidden=false;
  document.querySelector<HTMLDialogElement>("#receipt-dialog")?.showModal();
  if(posInvoice&&row.status==="Submitted"&&!response.provisional)await retrieveReceipt(posInvoice); else { const msg=document.querySelector<HTMLElement>("#receipt-message"); if(msg)msg.textContent="Sale is saved locally. Server receipt will be available after successful sync."; }
}

// Duplicate print: never creates an invoice, never calls submit/FBR; just re-renders with a DUPLICATE COPY banner.
async function printDuplicate(row:SalesHistoryRow):Promise<void>{
  const msg=document.querySelector<HTMLElement>("#receipt-message");
  if(!row.posInvoice){if(msg)msg.textContent="No POS Invoice to reprint.";return;}
  try{
    const result=await window.posAPI.getDuplicateReceipt(row.posInvoice);
    if(!result.html){if(msg)msg.textContent=`Receipt retrieval failed: ${result.error??"Unknown error"}`;return;}
    const printResult=await window.posAPI.printReceipt(result.html);
    if(printResult.success){const rec=await window.posAPI.recordReprint(row.terminalInvoiceId);if(msg)msg.textContent=`Duplicate sent to printer (reprint #${rec.reprintCount}).`;}
    else if(msg)msg.textContent=`Print failed: ${printResult.error??"Unknown error"}`;
  }catch(error){if(msg)msg.textContent=error instanceof Error?`Reprint failed: ${error.message}`:"Reprint failed";}
}

// ---------------- Phase F: Online Refund / Return ----------------
function refundItemRows():Record<string,unknown>[]{ return Array.isArray(refundData?.items)?(refundData!.items as Record<string,unknown>[]):[]; }
function refundHasRemaining(data:Record<string,unknown>|null=refundData):boolean{
  const rows=Array.isArray(data?.items)?data.items as Record<string,unknown>[]:[];
  return rows.some((row)=>(previewNumber(row,"remaining_qty")??0)>0);
}

// Entry point from Sales History (an original submitted sale). Loads authoritative data from the server.
async function openRefund(posInvoice:string):Promise<void>{
  if(!posInvoice){cartMessage("No invoice selected");return;}
  if(!cashierSession){const hm=document.querySelector<HTMLElement>("#history-message");if(hm)hm.textContent="Cashier login required.";await showCashierLogin("Cashier login required.");return;}
  if(cashierSession?.offlineLogin){const hm=document.querySelector<HTMLElement>("#history-message");if(hm)hm.textContent="Refund requires online cashier login.";return;}
  if(!isOnline()){const hm=document.querySelector<HTMLElement>("#history-message");if(hm)hm.textContent="Online connection required for refunds.";return;}
  const hm=document.querySelector<HTMLElement>("#history-message");if(hm)hm.textContent="Loading invoice…";
  const result=await getInvoiceForRefundCached(posInvoice);
  if(!result.data){if(hm)hm.textContent=`Cannot open refund: ${result.error??"Unknown error"}`;return;}
  if(hm)hm.textContent="";
  refundData=result.data;
  refundTerminalId=crypto.randomUUID();  // one persistent id per refund operation (kept across retries)
  refundSupervisorToken=null;
  await renderRefundScreen();
  showScreen("refund");
}

async function findRemoteRefundInvoice():Promise<void>{
  const input=document.querySelector<HTMLInputElement>("#history-refund-reference");
  const reference=input?.value.trim()??"";
  const message=document.querySelector<HTMLElement>("#history-message");
  if(!reference){if(message)message.textContent="Enter the ERP invoice number, FBR invoice number, or terminal bill ID.";input?.focus();return;}
  await openRefund(reference);
}

async function renderRefundScreen():Promise<void>{
  if(!refundData)return;
  const d=refundData;
  const orig=document.querySelector<HTMLElement>("#refund-original");
  if(orig){const pair=(label:string,value:string)=>{const p=document.createElement("p");const a=document.createElement("span");a.textContent=label;const b=document.createElement("strong");b.textContent=value;p.append(a,b);return p;};
    orig.replaceChildren(
      pair("Original Invoice",String(d.original_invoice??"—")),
      pair("Posting",`${String(d.posting_date??"")} ${String(d.posting_time??"")}`),
      pair("Customer",String(d.customer_name??d.customer??"—")),
      pair("Original FBR #",String(d.fbr_invoice_number??"—")),
      pair("Original Grand Total",(previewNumber(d,"grand_total")??0).toFixed(2)),
      pair("Company",String(d.company??"—")));
  }
  const box=document.querySelector<HTMLElement>("#refund-items");
  if(box)box.replaceChildren(...refundItemRows().map((it)=>buildRefundRow(it)));
  const reason=document.querySelector<HTMLInputElement>("#refund-reason"); if(reason)reason.value="";
  const msg=document.querySelector<HTMLElement>("#refund-message"); if(msg)msg.textContent="";
  // Populate refund payment modes from the active POS Profile.
  const select=document.querySelector<HTMLSelectElement>("#refund-mode");
  if(select){const modes=await window.posAPI.getPaymentMethods();select.replaceChildren(...modes.map(m=>new Option(m,m)));const original=Array.isArray(d.payments)?d.payments:[];const firstMode=original.length?String((asTotalsRecord(original[0])??{}).mode_of_payment??""):"";if(firstMode&&modes.includes(firstMode))select.value=firstMode;}
  computeRefundTotal();
  const hasRemaining=refundHasRemaining();
  document.querySelector<HTMLButtonElement>("#refund-full")?.toggleAttribute("disabled",!hasRemaining);
  document.querySelector<HTMLButtonElement>("#refund-clear")?.toggleAttribute("disabled",!hasRemaining);
  document.querySelector<HTMLButtonElement>("#refund-submit")?.toggleAttribute("disabled",!hasRemaining);
  if(!hasRemaining&&msg)msg.textContent="This invoice is fully refunded. No refundable quantity remains.";
}

// --- Refund quantity helpers ---
function refundStep(input:HTMLInputElement):number{ return Number(input.dataset.step)||1; }
function refundRemaining(input:HTMLInputElement):number{ return Number(input.dataset.remaining)||0; }
function roundToStep(value:number, step:number):number{ return step>=1 ? Math.round(value) : Math.round(value*1000)/1000; }
function fmtQty(value:number, fractional:boolean):string{ return fractional ? value.toFixed(3) : String(Math.round(value)); }
function refundCellError(cell:Element|null, message:string):void{ const e=cell?.querySelector<HTMLElement>(".refund-error"); if(e){ if(message){ e.textContent=message; e.hidden=false; } else { e.textContent=""; e.hidden=true; } } }
// Step a row up/down by its UOM step, clamped to [0, remaining]. Never below 0, never above remaining.
function stepRefundQty(input:HTMLInputElement, direction:number):void{
  if(input.disabled) return;
  const step=refundStep(input), remaining=refundRemaining(input);
  let v=(Number(input.value)||0)+direction*step;
  v=roundToStep(Math.min(remaining, Math.max(0, v)), step);
  input.value=String(v);
  refundCellError(input.closest(".refund-qty-cell"), "");
  computeRefundTotal();
}
// Clamp/validate on BLUR only (not per keystroke) so typing + cursor stay stable. Shows an inline error when corrected.
function clampRefundInput(input:HTMLInputElement):void{
  const cell=input.closest(".refund-qty-cell");
  const remaining=refundRemaining(input), step=refundStep(input);
  const raw=input.value.trim();
  if(raw===""){ input.value="0"; refundCellError(cell,""); return; }
  const v=Number(raw);
  if(!Number.isFinite(v)||v<0){ input.value="0"; refundCellError(cell,"Invalid — reset to 0"); return; }
  if(v>remaining){ input.value=String(roundToStep(remaining,step)); refundCellError(cell,`Max refundable: ${fmtQty(remaining, step<1)}`); return; }
  input.value=String(roundToStep(v,step)); refundCellError(cell,"");
}

function buildRefundRow(it:Record<string,unknown>):HTMLElement{
  const sold=previewNumber(it,"sold_qty")??0;
  const alreadyReturned=previewNumber(it,"already_returned_qty")??0;
  const remaining=Math.max(0, previewNumber(it,"remaining_qty")??0);
  const rate=previewNumber(it,"rate")??0;
  const rowAmount=Math.abs(previewNumber(it,"amount")??0);
  const rowTax=Math.abs(previewNumber(it,"sales_tax")??0);
  const rowName=String(it.row_name??"");                 // preserve the original invoice child-row id
  const fractional=!Number.isInteger(sold)||!Number.isInteger(remaining);
  const step=fractional?0.001:1;                          // 1 for whole-number UOMs, 0.001 when fractional
  const refundable=remaining>0;                           // disable ONLY when nothing remains

  const container=document.createElement("div");container.className="refund-row";
  const text=(t:string)=>{const s=document.createElement("span");s.textContent=t;return s;};
  container.append(
    text(`${String(it.item_code??"")} — ${String(it.item_name??"")}`),
    text(fmtQty(sold,fractional)),
    text(fmtQty(alreadyReturned,fractional)),
    text(fmtQty(remaining,fractional)),
    text(rate.toFixed(2))
  );

  const qtyCell=document.createElement("span");qtyCell.className="refund-qty-cell";
  const controls=document.createElement("div");controls.className="refund-qty-controls";
  const minus=document.createElement("button");minus.type="button";minus.className="refund-step";minus.textContent="−";minus.tabIndex=-1;minus.disabled=!refundable;
  const plus=document.createElement("button");plus.type="button";plus.className="refund-step";plus.textContent="+";plus.tabIndex=-1;plus.disabled=!refundable;
  const input=document.createElement("input");
  input.type="number";input.className="refund-qty-input";input.value="0";
  input.min="0";input.max=String(remaining);input.step=String(step);
  input.dataset.rowName=rowName;input.dataset.remaining=String(remaining);input.dataset.rate=String(rate);input.dataset.step=String(step);input.dataset.sold=String(sold);input.dataset.rowAmount=String(rowAmount);input.dataset.rowTax=String(rowTax);
  input.disabled=!refundable;                             // never readonly; disabled only when remaining<=0
  minus.addEventListener("click",()=>stepRefundQty(input,-1));
  plus.addEventListener("click",()=>stepRefundQty(input,1));
  // Arrow keys step by UOM step (clamped); digits, decimal point, Backspace, Delete and selection stay native.
  input.addEventListener("keydown",(e)=>{ if(e.key==="ArrowUp"){ e.preventDefault(); stepRefundQty(input,1); } else if(e.key==="ArrowDown"){ e.preventDefault(); stepRefundQty(input,-1); } });
  input.addEventListener("input",()=>{ refundCellError(qtyCell,""); computeRefundTotal(); });   // no mid-type clamp
  input.addEventListener("blur",()=>{ clampRefundInput(input); computeRefundTotal(); });
  controls.append(minus,input,plus);
  const err=document.createElement("span");err.className="refund-error";err.hidden=true;
  qtyCell.append(controls,err);
  container.append(qtyCell);

  const est=document.createElement("span");est.className="refund-est";est.textContent="0.00";
  container.append(est);
  return container;
}

function computeRefundTotal():void{
  let total=0;let gst=0;
  document.querySelectorAll<HTMLInputElement>(".refund-qty-input").forEach((input)=>{
    const qty=Number(input.value)||0;const sold=Number(input.dataset.sold)||0;const rowAmount=Number(input.dataset.rowAmount)||0;const rowTax=Number(input.dataset.rowTax)||0;const ratio=sold>0?qty/sold:0;const est=qty>0?money2(rowAmount*ratio):0;const tax=qty>0?money2(rowTax*ratio):0;
    const estSpan=input.closest(".refund-row")?.querySelector<HTMLElement>(".refund-est");
    if(estSpan)estSpan.textContent=est.toFixed(2);
    total+=est;gst+=tax;
  });
  const fee=previewNumber(refundData??{},"fbr_pos_service_fee")??0;
  setCartText("#refund-merchandise",total.toFixed(2));
  setCartText("#refund-gst",gst.toFixed(2));
  setCartText("#refund-fbr-fee",fee.toFixed(2));
  setCartText("#refund-total",total.toFixed(2));
}

// Full Refund: every refundable row -> its remaining qty. Clear: every row -> 0.
function setRefundFull():void{ document.querySelectorAll<HTMLInputElement>(".refund-qty-input").forEach((input)=>{ if(input.disabled) return; input.value=String(roundToStep(refundRemaining(input),refundStep(input))); refundCellError(input.closest(".refund-qty-cell"),""); }); computeRefundTotal(); }
function clearRefundQty():void{ document.querySelectorAll<HTMLInputElement>(".refund-qty-input").forEach((input)=>{ input.value="0"; refundCellError(input.closest(".refund-qty-cell"),""); }); computeRefundTotal(); }

async function submitRefund():Promise<void>{
  if(refundSubmitting||!refundData)return;
  const msg=document.querySelector<HTMLElement>("#refund-message");
  if(!cashierSession){if(msg)msg.textContent="Cashier login required.";return;}
  if(!isOnline()){if(msg)msg.textContent="Online connection required to submit a refund.";return;}
  if(!(await validateSession("refund"))){if(msg)msg.textContent=sessionCheckProblem()||"POS session is not active.";return;}
  if(sessionState.failedClosing){if(msg)msg.textContent=sessionState.failedClosingError||"Shift close failed — fix the error, then retry Close Shift. Refunds are blocked until then.";return;}
  // Clamp any value typed but not yet blurred, then collect selected rows (qty>0) by original row id.
  document.querySelectorAll<HTMLInputElement>(".refund-qty-input").forEach((input)=>clampRefundInput(input));
  const items:{original_row_name:string;qty:number}[]=[];
  document.querySelectorAll<HTMLInputElement>(".refund-qty-input").forEach((input)=>{const qty=Number(input.value)||0;if(qty>0&&input.dataset.rowName)items.push({original_row_name:input.dataset.rowName,qty});});
  if(!items.length){if(msg)msg.textContent="Enter at least one refund quantity.";return;}
  const mode=document.querySelector<HTMLSelectElement>("#refund-mode")?.value??"";
  if(!mode){if(msg)msg.textContent="Select a refund mode of payment.";return;}
  const reason=document.querySelector<HTMLInputElement>("#refund-reason")?.value??"";
  const totalQty=items.reduce((sum,it)=>sum+it.qty,0);
  if(!(await appConfirm(`Refund ${totalQty} item(s) from ${String(refundData.original_invoice??"")}?`)))return;
  refundSupervisorToken=null;
  if(!cashierSession.canRefund){
    // Same dialog as void/clear_cart; consume happens inside submit_pos_refund
    // (close_shift pattern) so a failed refund does not burn the token.
    const auth=await requestSupervisorActionAuthorization("refund");
    if(!auth.ok){if(msg)msg.textContent="Supervisor authorization is required to refund.";return;}
    refundSupervisorToken=auth.token;
  }
  await verifyAndSubmitRefund(items,mode,reason,false);
}

// Split out from submitRefund so the quantity-conflict path can retry once with
// server-corrected quantities without re-scraping the DOM (which renderRefundScreen
// has already reset to reflect the fresh remaining amounts, not the cashier's
// original request) and without re-showing the confirm dialog a second time.
async function verifyAndSubmitRefund(items:{original_row_name:string;qty:number}[],mode:string,reason:string,isRetry:boolean):Promise<void>{
  if(!cashierSession||!refundData)return;
  const msg=document.querySelector<HTMLElement>("#refund-message");
  const btn=document.querySelector<HTMLButtonElement>("#refund-submit");if(btn)btn.disabled=true;
  // Re-fetch authoritative remaining quantities and block if another refund reduced availability.
  // Deliberately NOT the cached getInvoiceForRefundCached — this is a race guard and must be fresh.
  if(msg)msg.textContent="Verifying available quantities…";
  const fresh=await window.posAPI.getInvoiceForRefund(String(refundData.original_invoice??""));
  if(!fresh.data){refundSupervisorToken=null;if(msg)msg.textContent=`Unable to verify quantities: ${fresh.error??"Unknown error"}`;if(btn)btn.disabled=false;return;}
  const freshRemaining=new Map<string,number>();
  for(const raw of (Array.isArray(fresh.data.items)?fresh.data.items:[])){const r=asTotalsRecord(raw);if(r)freshRemaining.set(String(r.row_name??""),Math.max(0,previewNumber(r,"remaining_qty")??0));}
  const conflict=items.find((it)=>it.qty>(freshRemaining.get(it.original_row_name)??0)+1e-9);
  if(conflict){
    refundData=fresh.data;
    await renderRefundScreen();
    if(!refundHasRemaining(fresh.data)){
      refundSupervisorToken=null;
      if(msg)msg.textContent="This invoice is now fully refunded. Returning to Sales History.";
      window.setTimeout(()=>void openSalesHistory(),900);
      return;
    }
    if(!isRetry){
      // Auto-correct to the fresh remaining quantities and retry once, instead of
      // leaving the cashier to notice the message and resubmit manually.
      const correctedItems=items
        .map((it)=>({original_row_name:it.original_row_name,qty:Math.min(it.qty,freshRemaining.get(it.original_row_name)??0)}))
        .filter((it)=>it.qty>0.0001);
      if(!correctedItems.length){refundSupervisorToken=null;if(msg)msg.textContent="Available quantity changed — nothing left to refund on the requested rows.";if(btn)btn.disabled=false;return;}
      if(msg)msg.textContent="Available quantity changed — retrying with corrected quantities…";
      await verifyAndSubmitRefund(correctedItems,mode,reason,true);
      return;
    }
    refundSupervisorToken=null;
    if(msg)msg.textContent="Available quantity changed again — please review and submit manually.";
    if(btn)btn.disabled=false;
    return;
  }
  refundSubmitting=true;if(msg)msg.textContent="Submitting Refund…";
  // terminal_refund_id is NOT regenerated on retry — idempotency is server-enforced.
  const payload={terminal_refund_id:refundTerminalId,original_invoice:refundData.original_invoice,pos_profile:sessionState.posProfile,pos_opening_entry:sessionState.openingEntry,cashier_user:cashierSession.user,cashier_full_name:cashierSession.fullName||cashierSession.user,offline_authenticated:false,offline_auth_method:"",local_offline_session_id:"",reason,items,payments:[{mode_of_payment:mode,amount:0}],supervisor_token:refundSupervisorToken??""};
  const result=await window.posAPI.submitPosRefund(payload);
  refundSubmitting=false;if(btn)btn.disabled=false;
  const res=result.result;
  if(!res||res.success!==true){
    refundSupervisorToken=null;
    if(msg)msg.textContent=`Refund failed: ${result.error??"Unknown error"}`;
    return;
  }
  refundSupervisorToken=null;
  if(msg)msg.textContent=res.duplicate?"Refund already existed (idempotent) — showing existing return.":"Refund submitted.";
  await showRefundReceipt(res);
}

async function showRefundReceipt(res:Record<string,unknown>):Promise<void>{
  receiptMode="refund"; // close returns to refreshed Sales History
  const invoice=asTotalsRecord(res.invoice)??{};
  const returnName=String(invoice.name??"");
  receiptInvoice=returnName;
  setCartText("#receipt-title",`REFUND / RETURN — ${returnName||"Unknown"}`);
  const printBtn=document.querySelector<HTMLButtonElement>("#receipt-print"); if(printBtn)printBtn.hidden=false;
  const dupBtn=document.querySelector<HTMLButtonElement>("#receipt-duplicate"); if(dupBtn)dupBtn.hidden=true;
  const closeBtn=document.querySelector<HTMLButtonElement>("#receipt-close"); if(closeBtn)closeBtn.textContent="Close";
  setCartText("#receipt-invoice",returnName||"—");
  setCartText("#receipt-posting",`${String(invoice.posting_date??"")} ${String(invoice.posting_time??"")}`);
  setCartText("#receipt-cashier",document.querySelector<HTMLElement>("#pos-cashier")?.textContent??"—");
  setCartText("#receipt-customer",String(invoice.customer??"—"));
  const items=Array.isArray(res.items)?res.items:[];
  const itemsBox=document.querySelector<HTMLElement>("#receipt-items");
  if(itemsBox)itemsBox.replaceChildren(...items.map((it)=>{const r=asTotalsRecord(it)??{};const div=document.createElement("div");div.className="receipt-item";[String(r.item_code??""),(previewNumber(r,"qty")??0).toFixed(3),(previewNumber(r,"rate")??0).toFixed(2),(previewNumber(r,"amount")??0).toFixed(2)].forEach(t=>{const s=document.createElement("span");s.textContent=t;div.append(s);});return div;}));
  const grand=previewNumber(invoice,"grand_total")??0;
  const refundTotals=asTotalsRecord(res.refund_totals)??{};
  setCartText("#receipt-before-tax",(previewNumber(refundTotals,"merchandise_refund")??Math.abs(grand)).toFixed(2));
  setCartText("#receipt-sales-tax",(previewNumber(refundTotals,"gst_refund")??0).toFixed(2));
  setCartText("#receipt-service-fee",`Not refunded ${(previewNumber(refundTotals,"non_refundable_fbr_pos_fee")??0).toFixed(2)}`);
  setCartText("#receipt-grand-total",grand.toFixed(2));
  const payments=Array.isArray(res.payments)?res.payments:[];
  const payBox=document.querySelector<HTMLElement>("#receipt-payments");
  if(payBox)payBox.replaceChildren(...payments.map((p)=>{const r=asTotalsRecord(p)??{};const el=document.createElement("p");const a=document.createElement("span");a.textContent=String(r.mode_of_payment??"");const b=document.createElement("strong");b.textContent=(previewNumber(r,"amount")??0).toFixed(2);el.append(a,b);return el;}));
  setCartText("#receipt-change","0.00");
  const fbr=asTotalsRecord(res.fbr)??{};
  // No status and no invoice number at all -- FBR was never attempted for the original sale
  // (see interpretFbr's "applicable" note above), not a real submission that's still pending.
  const fbrApplicable=Boolean(fbr.status)||Boolean(fbr.invoice_number);
  const fbrStatus=String(fbr.status??"Pending");const fbrNumber=String(fbr.invoice_number??"");
  const refundFbrBox=document.querySelector<HTMLElement>(".receipt-fbr");if(refundFbrBox)refundFbrBox.hidden=!fbrApplicable;
  setCartText("#receipt-fbr-status",fbrStatus);setCartText("#receipt-fbr-number",fbrNumber||"—");
  const badge=document.querySelector<HTMLElement>("#receipt-fbr-badge");if(badge){badge.hidden=!fbrApplicable;const ok=fbrStatus==="Accepted";badge.textContent=`FBR ${fbrStatus}`;badge.className=`fbr-badge ${ok?"ok":"warn"}`;}
  const qrBox=document.querySelector<HTMLElement>("#receipt-qr");if(qrBox)qrBox.replaceChildren();
  lastReceiptHtml=null;
  const frame=document.querySelector<HTMLIFrameElement>("#receipt-frame");if(frame){frame.removeAttribute("srcdoc");frame.hidden=true;}
  const structured=document.querySelector<HTMLElement>("#receipt-structured");if(structured)structured.hidden=false;
  document.querySelector<HTMLDialogElement>("#receipt-dialog")?.showModal();
  if(returnName)await retrieveReceipt(returnName);
}

async function loadCustomerBenefits():Promise<void>{
  if(!selectedCustomer)return;
  if(!isOnline()){customerBenefits={loyaltyProgram:"",availablePoints:0,conversionFactor:1};pushCustomerDisplayUpdate(fbrTotalsView());return;}
  try{
    const result=await window.posAPI.getCustomerBenefits(selectedCustomer.name);
    customerBenefits={loyaltyProgram:result.loyaltyProgram??"",availablePoints:result.availablePoints,conversionFactor:result.conversionFactor||1};
  }catch{customerBenefits={loyaltyProgram:"",availablePoints:0,conversionFactor:1};}
  pushCustomerDisplayUpdate(fbrTotalsView());
}

function updateBenefitsLoyaltyStatus(online: boolean, loading = false): void {
  const status = document.querySelector<HTMLElement>("#benefits-loyalty-status");
  const loadingMsg = document.querySelector<HTMLElement>("#benefits-loading-message");
  if (loadingMsg) loadingMsg.hidden = !loading;
  if (!status) return;
  if (loading) { status.textContent = ""; return; }
  if (!online) { status.textContent = "Loyalty points require an online connection."; return; }
  if (!customerBenefits.loyaltyProgram) { status.textContent = "Customer is not enrolled in a loyalty program."; return; }
  if (customerBenefits.availablePoints <= 0) { status.textContent = "Enrolled — 0 points available to redeem."; return; }
  status.textContent = `${customerBenefits.availablePoints} points available.`;
}

// Deliberately does not fetch or list a customer's gift vouchers here for the
// cashier to browse/click - redemption must only happen when whoever's at the
// counter provides the actual voucher code (typed or scanned), proving they
// hold it, not merely that the sale is attributed to a customer who owns one.
// A browsable list let a cashier redeem any linked customer's voucher without
// that customer being present or aware - see the loyalty-gift-voucher skill.
function renderGiftVoucherList(): void {
  const list = document.querySelector<HTMLElement>("#benefits-gift-voucher-list");
  if (!list) return;
  const hint = document.createElement("p");
  hint.className = "card-meta";
  hint.textContent = "Enter or scan the customer's gift voucher code above - codes are never listed here.";
  list.replaceChildren(hint);
}

async function renderBenefits():Promise<void>{const dialog=document.querySelector<HTMLDialogElement>("#benefits-dialog");if(!dialog)return;const online=isOnline();const customerNameElem=document.querySelector<HTMLElement>("#benefits-customer");if(customerNameElem)customerNameElem.textContent=selectedCustomer?.customer_name??"—";const offlineMsg=document.querySelector<HTMLElement>("#benefits-offline-message");if(offlineMsg)offlineMsg.hidden=online;const loyaltySection=document.querySelector<HTMLElement>("#benefits-loyalty-section");const voucherSection=document.querySelector<HTMLElement>("#benefits-voucher-section");if(loyaltySection)loyaltySection.style.pointerEvents=online?"auto":"none";if(voucherSection)voucherSection.style.pointerEvents=online?"auto":"none";const programElem=document.querySelector<HTMLElement>("#benefits-loyalty-program");if(programElem)programElem.textContent=customerBenefits.loyaltyProgram||"—";const pointsElem=document.querySelector<HTMLElement>("#benefits-available-points");if(pointsElem)pointsElem.textContent=String(customerBenefits.availablePoints);const conversionElem=document.querySelector<HTMLElement>("#benefits-conversion-factor");if(conversionElem)conversionElem.textContent=String(customerBenefits.conversionFactor);const redeemInput=document.querySelector<HTMLInputElement>("#benefits-redeem-points");const maxBtn=document.querySelector<HTMLButtonElement>("#benefits-max-points");const couponInput=document.querySelector<HTMLInputElement>("#benefits-coupon-code");const applyBtn=document.querySelector<HTMLButtonElement>("#benefits-apply");const removeBtn=document.querySelector<HTMLButtonElement>("#benefits-remove");if(redeemInput){redeemInput.disabled=!online||!customerBenefits.loyaltyProgram;}if(maxBtn){maxBtn.disabled=!online||!customerBenefits.loyaltyProgram;}if(couponInput){couponInput.disabled=!online;}if(applyBtn){applyBtn.disabled=!online;}if(removeBtn){removeBtn.disabled=appliedBenefits.loyaltyPoints===0&&!appliedBenefits.couponCode;}const loyaltyValue=customerBenefits.conversionFactor>0?customerBenefits.availablePoints/customerBenefits.conversionFactor:0;const loyaltyElem=document.querySelector<HTMLElement>("#benefits-loyalty-value");if(loyaltyElem)loyaltyElem.textContent=loyaltyValue.toFixed(2); const redeemedPts=previewNumber(serverTotals,"redeemed_loyalty_points");const loyaltyAmt=previewNumber(serverTotals,"loyalty_amount"); const redeemedRow=document.querySelector<HTMLElement>("#benefits-redeemed-row");if(redeemedRow)redeemedRow.hidden=redeemedPts===null||redeemedPts===0; const redeemedElem=document.querySelector<HTMLElement>("#benefits-redeemed-points");if(redeemedElem)redeemedElem.textContent=redeemedPts!==null?String(redeemedPts):"0"; const loyaltyAmtRow=document.querySelector<HTMLElement>("#benefits-loyalty-amount-row");if(loyaltyAmtRow)loyaltyAmtRow.hidden=loyaltyAmt===null||loyaltyAmt===0; const loyaltyAmtElem=document.querySelector<HTMLElement>("#benefits-loyalty-amount");if(loyaltyAmtElem)loyaltyAmtElem.textContent=loyaltyAmt!==null?loyaltyAmt.toFixed(2):"0.00"; const appliedElem=document.querySelector<HTMLElement>("#benefits-applied");if(appliedElem){const parts:string[]=[];if(appliedBenefits.loyaltyPoints>0)parts.push(`Loyalty: ${appliedBenefits.loyaltyPoints} pts`);if(appliedBenefits.couponCode)parts.push(`Coupon: ${appliedBenefits.couponCode}`);appliedElem.textContent=parts.length?`Applied: ${parts.join(" + ")}`:"";}dialog.showModal();window.setTimeout(()=>document.querySelector<HTMLInputElement>("#benefits-redeem-points")?.focus(),0);}

async function applyBenefits():Promise<void>{const msg=document.querySelector<HTMLElement>("#benefits-message");try{const redeemInput=document.querySelector<HTMLInputElement>("#benefits-redeem-points");const couponInput=document.querySelector<HTMLInputElement>("#benefits-coupon-code");const redeemPoints=Number(redeemInput?.value)||0;const couponCode=(couponInput?.value??"").trim();if(redeemPoints>0&&redeemPoints>customerBenefits.availablePoints){if(msg)msg.textContent="Redeem points exceeds available points.";return;}appliedBenefits={loyaltyPoints:redeemPoints,couponCode:couponCode};await saveBenefitsDraft();if(msg)msg.textContent="Benefits applied — validating with server…";benefitsOutdated=false;if(paymentRows.length)paymentsOutdated=true;scheduleCartPreview();await renderBenefits();}catch(err){if(msg)msg.textContent=err instanceof Error?err.message:"Failed to apply benefits.";}}

async function removeBenefits():Promise<void>{appliedBenefits={loyaltyPoints:0,couponCode:""};await saveBenefitsDraft();const msg=document.querySelector<HTMLElement>("#benefits-message");if(msg)msg.textContent="Benefits removed.";if(paymentRows.length)paymentsOutdated=true;scheduleCartPreview();await renderBenefits();}

async function saveBenefitsDraft():Promise<void>{const draft:AppliedBenefits={...appliedBenefits,cartKey:cartLines.map(l=>l.itemCode).join("|")+"|"+cartLines.map(l=>l.quantity).join("|")};await window.posAPI.saveBenefitsDraft(draft);}

async function openBenefits():Promise<void>{await loadCustomerBenefits();appliedBenefits=await window.posAPI.loadBenefitsDraft()??{loyaltyPoints:0,couponCode:""};const redeemInput=document.querySelector<HTMLInputElement>("#benefits-redeem-points");if(redeemInput)redeemInput.value=String(appliedBenefits.loyaltyPoints);const couponInput=document.querySelector<HTMLInputElement>("#benefits-coupon-code");if(couponInput)couponInput.value=appliedBenefits.couponCode;await renderBenefits();}

async function renderBenefitsModern():Promise<void>{
  const dialog=document.querySelector<HTMLDialogElement>("#benefits-dialog");if(!dialog)return;
  const online=isOnline();
  updateBenefitsLoyaltyStatus(online, false);
  const customerNameElem=document.querySelector<HTMLElement>("#benefits-customer");if(customerNameElem)customerNameElem.textContent=selectedCustomer?.customer_name??"—";
  const offlineMsg=document.querySelector<HTMLElement>("#benefits-offline-message");if(offlineMsg)offlineMsg.hidden=online;
  const loyaltySection=document.querySelector<HTMLElement>("#benefits-loyalty-section");const voucherSection=document.querySelector<HTMLElement>("#benefits-voucher-section");
  if(loyaltySection)loyaltySection.style.pointerEvents=online?"auto":"none";if(voucherSection)voucherSection.style.pointerEvents=online?"auto":"none";
  const programElem=document.querySelector<HTMLElement>("#benefits-loyalty-program");if(programElem)programElem.textContent=customerBenefits.loyaltyProgram||"Not enrolled";
  const pointsElem=document.querySelector<HTMLElement>("#benefits-available-points");if(pointsElem)pointsElem.textContent=String(customerBenefits.availablePoints);
  const conversionElem=document.querySelector<HTMLElement>("#benefits-conversion-factor");if(conversionElem)conversionElem.textContent=String(customerBenefits.conversionFactor);
  const redeemInput=document.querySelector<HTMLInputElement>("#benefits-redeem-points");const maxBtn=document.querySelector<HTMLButtonElement>("#benefits-max-points");
  const couponInput=document.querySelector<HTMLInputElement>("#benefits-coupon-code");const giftInput=document.querySelector<HTMLInputElement>("#benefits-gift-voucher-code");
  const applyBtn=document.querySelector<HTMLButtonElement>("#benefits-apply");const removeBtn=document.querySelector<HTMLButtonElement>("#benefits-remove");
  const canRedeem=online&&Boolean(customerBenefits.loyaltyProgram)&&customerBenefits.availablePoints>0;
  if(redeemInput){redeemInput.disabled=!canRedeem;}if(maxBtn){maxBtn.disabled=!canRedeem;}
  if(couponInput){couponInput.disabled=!online;}if(giftInput){giftInput.disabled=!online;}if(applyBtn){applyBtn.disabled=!online;}
  if(removeBtn){removeBtn.disabled=appliedBenefits.loyaltyPoints===0&&!appliedBenefits.couponCode&&!appliedBenefits.giftVoucherCode;}
  const loyaltyValue=customerBenefits.conversionFactor>0?customerBenefits.availablePoints/customerBenefits.conversionFactor:0;const loyaltyElem=document.querySelector<HTMLElement>("#benefits-loyalty-value");if(loyaltyElem)loyaltyElem.textContent=loyaltyValue.toFixed(2);
  const redeemedPts=previewNumber(serverTotals,"redeemed_loyalty_points");const loyaltyAmt=previewNumber(serverTotals,"loyalty_amount");
  const redeemedRow=document.querySelector<HTMLElement>("#benefits-redeemed-row");if(redeemedRow)redeemedRow.hidden=redeemedPts===null||redeemedPts===0;
  const redeemedElem=document.querySelector<HTMLElement>("#benefits-redeemed-points");if(redeemedElem)redeemedElem.textContent=redeemedPts!==null?String(redeemedPts):"0";
  const loyaltyAmtRow=document.querySelector<HTMLElement>("#benefits-loyalty-amount-row");if(loyaltyAmtRow)loyaltyAmtRow.hidden=loyaltyAmt===null||loyaltyAmt===0;
  const loyaltyAmtElem=document.querySelector<HTMLElement>("#benefits-loyalty-amount");if(loyaltyAmtElem)loyaltyAmtElem.textContent=loyaltyAmt!==null?loyaltyAmt.toFixed(2):"0.00";
  renderGiftVoucherList();
  const totals=fbrTotalsView();
  const giftStatus=document.querySelector<HTMLElement>("#benefits-gift-voucher-status");if(giftStatus)giftStatus.textContent=appliedBenefits.giftVoucherCode?(totals.giftVoucherError||`Gift voucher amount: ${totals.giftVoucherAmount.toFixed(2)}`):"";
  const appliedElem=document.querySelector<HTMLElement>("#benefits-applied");
  if(appliedElem){const parts:string[]=[];if(appliedBenefits.loyaltyPoints>0)parts.push(`Loyalty: ${appliedBenefits.loyaltyPoints} pts`);if(appliedBenefits.couponCode)parts.push(`Coupon: ${appliedBenefits.couponCode}`);if(appliedBenefits.giftVoucherCode)parts.push(`Gift Voucher: ${appliedBenefits.giftVoucherCode}`);appliedElem.textContent=parts.length?`Applied: ${parts.join(" + ")}`:"";}
  dialog.showModal();
  window.setTimeout(()=>{
    if(canRedeem) document.querySelector<HTMLInputElement>("#benefits-redeem-points")?.focus();
    else document.querySelector<HTMLInputElement>("#benefits-coupon-code")?.focus();
  },0);
}

async function applyBenefitsModern():Promise<void>{
  const msg=document.querySelector<HTMLElement>("#benefits-message");
  try{
    const redeemInput=document.querySelector<HTMLInputElement>("#benefits-redeem-points");const couponInput=document.querySelector<HTMLInputElement>("#benefits-coupon-code");const giftInput=document.querySelector<HTMLInputElement>("#benefits-gift-voucher-code");
    const redeemPoints=Number(redeemInput?.value)||0;const couponCode=(couponInput?.value??"").trim();const giftVoucherCode=(giftInput?.value??"").trim();
    if(redeemPoints>0&&redeemPoints>customerBenefits.availablePoints){if(msg)msg.textContent="Redeem points exceeds available points.";return;}
    if(giftVoucherCode&&selectedCustomer){const validation=await window.posAPI.validateGiftVoucherCode(giftVoucherCode,selectedCustomer.name);if(msg)msg.textContent=validation.error??"Gift voucher validated.";}
    appliedBenefits={loyaltyPoints:redeemPoints,couponCode,giftVoucherCode};await saveBenefitsDraft();
    if(msg)msg.textContent=giftVoucherCode?"Benefits applied - validating voucher with cart...":"Benefits applied - validating with server...";
    benefitsOutdated=false;if(paymentRows.length)paymentsOutdated=true;scheduleCartPreview();await renderBenefitsModern();
  }catch(err){if(msg)msg.textContent=err instanceof Error?err.message:"Failed to apply benefits.";}
}

async function removeBenefitsModern():Promise<void>{appliedBenefits=emptyBenefits();await saveBenefitsDraft();const msg=document.querySelector<HTMLElement>("#benefits-message");if(msg)msg.textContent="Benefits removed.";if(paymentRows.length)paymentsOutdated=true;scheduleCartPreview();await renderBenefitsModern();}

async function openBenefitsModern():Promise<void>{
  const dialog=document.querySelector<HTMLDialogElement>("#benefits-dialog");
  if(dialog&&!dialog.open)dialog.showModal();
  updateBenefitsLoyaltyStatus(isOnline(), true);
  const customerNameElem=document.querySelector<HTMLElement>("#benefits-customer");if(customerNameElem)customerNameElem.textContent=selectedCustomer?.customer_name??"—";
  await loadCustomerBenefits();
  appliedBenefits=normalizeBenefits(await window.posAPI.loadBenefitsDraft());
  const redeemInput=document.querySelector<HTMLInputElement>("#benefits-redeem-points");if(redeemInput)redeemInput.value=String(appliedBenefits.loyaltyPoints);
  const couponInput=document.querySelector<HTMLInputElement>("#benefits-coupon-code");if(couponInput)couponInput.value=appliedBenefits.couponCode;
  const giftInput=document.querySelector<HTMLInputElement>("#benefits-gift-voucher-code");if(giftInput)giftInput.value=appliedBenefits.giftVoucherCode??"";
  await renderBenefitsModern();
}

function closeBenefitsDialog():void{document.querySelector<HTMLDialogElement>('#benefits-dialog')?.close();focusCart();}

// Cash is the most common tender at retail, so pin it first regardless of its
// position in the POS Profile's payments child table - rest stays server-order.
// Cash detection uses Mode of Payment.type (server-authoritative), not the display name,
// since ERP auto-suffixes names like "Cash - S1GT" when a plain "Cash" doc collides.
function sortPaymentMethodsCashFirst(methods: string[], types: Record<string, string>): string[] {
  const cashIndex = methods.findIndex((m) => (types[m] ?? "").toLowerCase() === "cash");
  if (cashIndex <= 0) return methods;
  const copy = methods.slice();
  const [cash] = copy.splice(cashIndex, 1);
  copy.unshift(cash);
  return copy;
}

function isFoodPandaCreditProfile(): boolean {
  return isFoodpandaProfile
    && Boolean(foodpandaCreditCustomer)
    && Boolean(foodpandaCreditMode)
    && selectedCustomer?.name === foodpandaCreditCustomer;
}
function isFoodPandaCreditPrepared(): boolean {
  return isFoodPandaCreditProfile()
    && paymentRows.length === 1
    && paymentRows[0].method === foodpandaCreditMode
    && paymentRows[0].amount === 0;
}

function renderPaymentMethods():void{
  const box=document.querySelector<HTMLElement>("#payment-methods");if(!box)return;
  box.replaceChildren(...paymentMethods.map((method,i)=>{
    const b=document.createElement("button");b.type="button";b.className=`secondary-button search-result${i===selectedPaymentMethodIndex?" selected":""}`;
    b.setAttribute("aria-pressed",String(i===selectedPaymentMethodIndex));
    const icon=document.createElement("span");icon.className="payment-method-icon";icon.setAttribute("aria-hidden","true");
    const name=method.toLowerCase();icon.dataset.icon=(paymentMethodTypes[method]??"").toLowerCase()==="cash"?"cash":name.includes("card")?"card":name.includes("bank")?"bank":name.includes("jazz")?"phone":"wallet";
    b.append(icon);
    if(i<9){const key=document.createElement("span");key.className="payment-method-key";key.textContent=String(i+1);key.setAttribute("aria-hidden","true");b.append(key);}
    const label=document.createElement("span");label.className="payment-method-name";label.textContent=method;b.append(label);
    b.onclick=()=>{selectedPaymentMethodIndex=i;renderPaymentMethods();document.querySelector<HTMLInputElement>("#payment-amount")?.focus();};return b;
  }));
  const method=paymentMethods[selectedPaymentMethodIndex]??"";
  setCartText("#payment-amount-label",(paymentMethodTypes[method]??"").toLowerCase()==="cash"?"Cash received":"Amount received");
  refreshCashTenderHint();
}

async function openPayment():Promise<void>{
  // F6 gate: validate the POS session, then require the current cart version to be server-validated.
  if(!cashierSession){cartMessage("Cashier login required.");await showCashierLogin("Cashier login required.");return;}
  let online=isOnline();
  if(online&&cashierSession.offlineLogin){cartMessage("Online cashier login required for live sales.");await showCashierLogin("Internet is online. Login with ERP cashier password to continue live sales.");return;}
  if(online&&shiftClosed){cartMessage("Shift is closed — start a new shift");return;}
  if(!cartLines.length){cartMessage("Cart is empty");return;}
  if(online){
    if(!(await validateSession("pay"))){
      online=isOnline(); // a dropped connection continues below as an offline payment
      if(online){showSessionProblem();return;}
    }
    if(isPreviousDateSession()){cartMessage("Shift was opened on a previous date. Close shift before new sales.");return;}
  }
  if(online){
    if(validatedCartVersion!==currentCartVersion&&!activePreviewPromise)scheduleCartPreview();
    const pending=activePreviewPromise; // wait for the current validation if one is running
    if(pending){showPreviewStatus("Validating…");await pending;}
    if(validatedCartVersion!==currentCartVersion){cartMessage(previewError?`Cannot open payment — ${previewError}`:"Cart is not server validated yet");return;}
  }else{
    // Same mid-shift rule as F9: online-authenticated cashiers with canOfflineSale
    // continue when ERP drops; do not force a PIN re-login mid-shift.
    if(!cashierSession.canOfflineSale){cartMessage("Cashier is not allowed to sell offline.");return;}
    if(validatedCartVersion!==currentCartVersion&&!activePreviewPromise)scheduleCartPreview();
    if(activePreviewPromise)await activePreviewPromise;
    const blocker=await offlineLocalBlocker(false);
    if(blocker){cartMessage(blocker);return;}
  }
  if(paymentsOutdated&&paymentRows.length){if(!(await appConfirm("Cart changed. Clear outdated payments?")))return;paymentRows=[];await persistPayments();paymentsOutdated=false;}paymentMethodTypes=await window.posAPI.getPaymentMethodTypes();paymentMethods=sortPaymentMethodsCashFirst((await window.posAPI.getPaymentMethods()).filter((mode)=>!foodpandaCreditMode||mode!==foodpandaCreditMode),paymentMethodTypes);paymentRows=await window.posAPI.loadPaymentDraft();changeDue=0;selectedPaymentMethodIndex=0;
  // A row left mid-"Edit" from a previous open of this dialog (e.g. the cashier
  // went back to add more items instead of finishing the edit) must not survive
  // into this fresh session — addPayment() would otherwise silently overwrite
  // that stale row instead of adding a new payment.
  paymentEditIndex=null;
  setCartText("#payment-profile",document.querySelector<HTMLElement>("#pos-profile-name")?.textContent??"");renderPaymentMethods();const creditButton=document.querySelector<HTMLButtonElement>("#payment-credit");if(creditButton)creditButton.hidden=!isFoodPandaCreditProfile();const amountInput=document.querySelector<HTMLInputElement>("#payment-amount");if(amountInput)amountInput.value="";const payMsg=document.querySelector<HTMLElement>("#payment-message");if(payMsg)payMsg.textContent="";renderPayments();document.querySelector<HTMLDialogElement>("#payment-dialog")?.showModal();window.setTimeout(()=>amountInput?.focus(),0);}
function renderCart(): void {
  const container = document.querySelector<HTMLElement>("#cart-rows"); if (!container) return; container.replaceChildren();
  cartLines.forEach((line, index) => { const row = document.createElement("div"); row.setAttribute("role", "button"); row.setAttribute("aria-label", `${line.itemName}, quantity ${line.quantity}, line total ${((line.sellingPrice ?? 0) * line.quantity).toFixed(2)}`); row.tabIndex = -1; const lowStock=line.actualStock !== null&&line.actualStock!==undefined&&line.quantity>line.actualStock; row.className = `cart-row${index === selectedCartIndex ? " selected" : ""}${lowStock?" stock-warning":""}`; const cells = [line.itemCode,line.itemName,line.uom,String(line.quantity),String(line.sellingPrice ?? 0),"0.00",((line.sellingPrice ?? 0) * line.quantity).toFixed(2),`${line.actualStock ?? "—"}${lowStock ? " ⚠" : ""}`,"Remove"]; cells.forEach((text,cellIndex) => { const cell=document.createElement("span");cell.textContent=text;if(cellIndex===7&&lowStock)cell.title="Requested quantity exceeds displayed stock";row.append(cell); }); row.onpointerdown = (event) => event.preventDefault(); row.onclick = () => { selectedCartIndex = index; renderCart(); focusCart(true); }; container.append(row); });
  // Keep the most recently scanned/selected line in view automatically -
  // cashiers on a compact 19" screen shouldn't have to scroll the cart list
  // by hand to see what was just rung up.
  if (selectedCartIndex >= 0) (container.children[selectedCartIndex] as HTMLElement | undefined)?.scrollIntoView({ block: "nearest" });
  const quantity = cartLines.reduce((sum, line) => sum + line.quantity, 0);
  const totals = fbrTotalsView();
  const paid = paymentRows.reduce((sum, row) => sum + row.amount, 0);
  (document.querySelector("#cart-item-count") as HTMLElement).textContent = String(cartLines.length);
  (document.querySelector("#cart-quantity") as HTMLElement).textContent = String(quantity);
  setCartText("#mobile-tab-count", String(cartLines.length));
  setCartText("#mobile-cart-count", `${quantity} item${quantity===1?"":"s"}`);
  setCartText("#mobile-cart-total", totals.grandTotal.toFixed(2));
  setCartText("#cart-sales-tax", totals.salesTax.toFixed(2));
  setCartText("#cart-service-fee", totals.serviceFee.toFixed(2));
  setCartText("#cart-grand-total", totals.grandTotal.toFixed(2)); // invoice grand total, before loyalty/voucher settlement
  setCartText("#cart-paid", paid.toFixed(2));
  setCartText("#cart-change", changeDue.toFixed(2));
  // Display loyalty redemption and coupon
  const loyaltyDisplayEl=document.querySelector<HTMLElement>("#cart-loyalty-display");
  if(loyaltyDisplayEl){loyaltyDisplayEl.textContent=appliedBenefits.loyaltyPoints>0?`Loyalty Redeemed: ${appliedBenefits.loyaltyPoints} pts (${totals.loyaltyAmount.toFixed(2)})`:"";}
  const couponDisplayEl=document.querySelector<HTMLElement>("#cart-coupon-display");
  if(couponDisplayEl){couponDisplayEl.textContent=appliedBenefits.couponCode?`Coupon: ${appliedBenefits.couponCode}`:"";}
  const giftVoucherDisplayEl=document.querySelector<HTMLElement>("#cart-gift-voucher-display");
  if(giftVoucherDisplayEl){
    giftVoucherDisplayEl.textContent=appliedBenefits.giftVoucherCode
      ? (totals.giftVoucherError ? `Gift Voucher: ${appliedBenefits.giftVoucherCode} - ${totals.giftVoucherError}` : `Gift Voucher: ${appliedBenefits.giftVoucherCode} (${totals.giftVoucherAmount.toFixed(2)})`)
      : "";
  }
  updateCompleteSaleState();
  pushCustomerDisplayUpdate(totals);
}
// Broadcasts the same lines/total the cashier's own screen just rendered to the
// (optional, dual-monitor) customer-facing display window — reuses whatever
// renderCart() already computed rather than recalculating pricing separately,
// so the two screens can never show different numbers.
function pushCustomerDisplayUpdate(totals: FbrTotalsView): void {
  const lines = cartLines.map((line) => ({
    itemName: line.itemName,
    quantity: line.quantity,
    rate: line.sellingPrice ?? 0,
    amount: (line.sellingPrice ?? 0) * line.quantity
  }));
  // MRP (pos_fbr_item_config.custom_mrp, synced for FBR Third Schedule tax
  // purposes) doubles as a "you saved X" figure whenever it's above the
  // actual selling price — a nice, reassuring thing to show a waiting
  // customer, not just tax plumbing.
  const totalSavings = cartLines.reduce((sum, line) => {
    const mrp = line.mrp ?? 0;
    const rate = line.sellingPrice ?? 0;
    return mrp > rate ? sum + (mrp - rate) * line.quantity : sum;
  }, 0);
  window.posAPI.pushCustomerDisplay({
    lines,
    itemCount: cartLines.length,
    grandTotal: totals.grandTotal,
    totalSavings,
    customerName: selectedCustomer?.customer_name || selectedCustomer?.name || "",
    companyName: sessionState.company || "",
    highlightedIndex: selectedCartIndex,
    // Walk-in / not enrolled → blank program → customer display hides the row.
    loyaltyProgram: customerBenefits.loyaltyProgram || "",
    availableLoyaltyPoints: customerBenefits.loyaltyProgram ? customerBenefits.availablePoints : undefined,
    // Total Due on the customer's own screen must show what they'll actually
    // pay, not the pre-discount grand total this payload used to send.
    payableTotal: totals.payable,
    loyaltyDiscountAmount: appliedBenefits.loyaltyPoints > 0 ? totals.loyaltyAmount : 0,
  });
}
async function afterCartMutation(message: string): Promise<void> {
  selectedCartIndex = cartLines.length ? Math.min(Math.max(selectedCartIndex, 0), cartLines.length - 1) : -1;
  clearCartSearch();
  paymentPreparedVersion = -1;
  if (cartLines.length) {
    if (paymentRows.length) paymentsOutdated = true;
  } else {
    paymentRows = [];
    paymentEditIndex = null;
    paymentsOutdated = false;
    changeDue = 0;
    appliedBenefits = emptyBenefits();
    await persistPayments();
    await saveBenefitsDraft();
    renderPayments();
  }
  await persistCart();
  serverTotals = null;
  serverTaxRows = null;
  localFbrTotals = null;
  scheduleCartPreview();
  renderCart();
  cartMessage(message);
  focusCart(true);
}

async function addToCart(item: CatalogSearchResult): Promise<void> { if (item.scaleQuantity) { const { scaleQuantity, ...row } = item; cartLines.push({ ...row, quantity: scaleQuantity }); selectedCartIndex = cartLines.length - 1; await afterCartMutation(`Scale item added: ${scaleQuantity} ${item.uom}`); return; } const index = cartLines.findIndex((line) => !line.scaleLabel && line.itemCode === item.itemCode && line.uom === item.uom); let message = "Item added"; if (index >= 0) { cartLines[index].quantity += 1; selectedCartIndex = index; message = "Quantity changed"; } else { cartLines.push({ ...item, quantity: 1 }); selectedCartIndex = cartLines.length - 1; } await afterCartMutation(message); }

// Single choke point for every path that fully removes a cart row (F8/Delete,
// the cart-remove button, quantity dropping to/being set to 0) - gates on a
// POS Supervisor authorizing the void when the active cashier session isn't
// itself privileged enough to skip the prompt (cashierSession.canVoidItems).
// Online-only by construction (requestSupervisorActionAuthorization refuses
// offline) - there is no offline fallback for this, by design. Authorizes
// then immediately consumes the token via a second server call before
// proceeding: a cart has no server document of its own to bind the
// authorization to (it's pure pre-sale client state), so actually redeeming
// the token here - not just trusting a locally successful dialog - is what
// proves a real supervisor password was checked *now*, not merely at some
// earlier moment for a different purpose.
// Asks for a void reason only when the POS Profile requires one. Returns "" when not
// required, the trimmed reason when given, or null when the cashier cancels (the void
// must then not happen). Asked before any supervisor prompt so a cancelled reason never
// burns a single-use supervisor authorization.
function askVoidReason(actionLabel: string): Promise<string | null> {
  if (!requireVoidReason) return Promise.resolve("");
  const dialog = document.querySelector<HTMLDialogElement>("#void-reason-dialog");
  const form = document.querySelector<HTMLFormElement>("#void-reason-form");
  const title = document.querySelector<HTMLElement>("#void-reason-title");
  const input = document.querySelector<HTMLTextAreaElement>("#void-reason-input");
  const message = document.querySelector<HTMLElement>("#void-reason-message");
  const cancelButton = document.querySelector<HTMLButtonElement>("#void-reason-cancel");
  // Fail closed: if the dialog is missing the void is refused, never logged without its reason.
  if (!dialog || !form || !title || !input || !message || !cancelButton) { cartMessage("A void reason is required but the reason form is unavailable."); return Promise.resolve(null); }
  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  title.textContent = `Reason: ${actionLabel}`;
  input.value = "";
  input.maxLength = 500;
  message.textContent = "";
  return new Promise((resolve) => {
    let settled = false;
    const finish = (value: string | null): void => {
      if (settled) return;
      settled = true;
      form.removeEventListener("submit", submit);
      input.removeEventListener("keydown", enterKey);
      input.removeEventListener("input", clearMessage);
      cancelButton.removeEventListener("click", cancel);
      dialog.removeEventListener("cancel", escape);
      if (dialog.open) dialog.close();
      previousFocus?.focus({ preventScroll: true });
      resolve(value);
    };
    const submit = (event: Event): void => {
      event.preventDefault();
      const reason = input.value.trim();
      if (!reason) { message.textContent = "Enter a reason to continue."; input.focus(); return; }
      finish(reason);
    };
    const cancel = (): void => finish(null);
    const escape = (event: Event): void => { event.preventDefault(); finish(null); };
    // Enter submits (cashier speed); Shift+Enter keeps a line break.
    const enterKey = (event: KeyboardEvent): void => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); form.requestSubmit(); } };
    const clearMessage = (): void => { message.textContent = ""; };
    input.addEventListener("keydown", enterKey);
    input.addEventListener("input", clearMessage);
    form.addEventListener("submit", submit);
    cancelButton.addEventListener("click", cancel);
    dialog.addEventListener("cancel", escape);
    dialog.showModal();
    window.setTimeout(() => input.focus(), 0);
  });
}
// Every void is written to the local void log (and sent to ERP when it can be) so a removed line
// leaves a trace. Fire-and-forget: a logging problem must never block the cashier or the cart.
type VoidAuthorizedBy = "supervisor_prompt" | "cashier_privilege" | "offline_supervisor_pin";
function recordVoidEvent(kind: VoidEventView["kind"], lines: CartLine[], authorizedBy: VoidAuthorizedBy, note = "", reason = "", approvedBy = ""): void {
  void window.posAPI.recordVoid({
    kind, authorizedBy, approvedBy, note, reason,
    cashierUser: cashierSession?.user ?? "", cashierName: cashierSession?.fullName ?? "",
    customer: selectedCustomer?.name ?? "",
    lines: lines.map((l) => ({ itemCode: l.itemCode, itemName: l.itemName, uom: l.uom, qty: l.quantity, rate: l.sellingPrice ?? 0 }))
  }).then(() => { if (isOnline()) void window.posAPI.syncVoidLog().catch(() => undefined); }).catch(() => undefined);
}
// Who may remove cart lines: the cashier's own role, else a supervisor - by ERP password online
// (single-use server token), or by Offline POS PIN when the till is offline. null = not approved.
async function approveCartRemoval(action: "void_item" | "clear_cart"): Promise<{ authorizedBy: VoidAuthorizedBy; approvedBy: string } | null> {
  if (cashierSession?.canVoidItems) return { authorizedBy: "cashier_privilege", approvedBy: "" };
  if (!navigator.onLine || !isOnline()) {
    const supervisor = await requestOfflineSupervisorPin(action);
    return supervisor ? { authorizedBy: "offline_supervisor_pin", approvedBy: supervisor } : null;
  }
  const auth = await requestSupervisorActionAuthorization(action);
  if (!auth.ok) return null;
  const consumed = await window.posAPI.consumeAdminAction({ token: auth.token, action });
  if (!consumed.ok) { cartMessage(consumed.error ?? "Supervisor authorization could not be verified."); return null; }
  return { authorizedBy: "supervisor_prompt", approvedBy: auth.user };
}
async function voidCartRow(index: number): Promise<void> {
  if (index < 0 || index >= cartLines.length) return;
  const line = cartLines[index];
  const reason = await askVoidReason(`remove ${line.itemName || line.itemCode}`);
  if (reason === null) return;
  // The cart may have changed while the reason dialog was open; void the same line or nothing.
  index = cartLines.indexOf(line);
  if (index < 0) return;
  const approval = await approveCartRemoval("void_item");
  if (!approval) return;
  index = cartLines.indexOf(line);
  if (index < 0) return;
  recordVoidEvent("line_void", [line], approval.authorizedBy, "", reason, approval.approvedBy);
  cartLines.splice(index, 1);
  await afterCartMutation("Item voided");
}

async function clearFullCart(): Promise<void> {
  if (!allowClearCart) { cartMessage("Clear Cart is disabled for this POS Profile"); return; }
  // Memory already empty but DOM still showing sold rows (failed post-sale reset):
  // re-run clearActiveSale to repaint and persist — do not early-return.
  if (!cartLines.length) {
    const staleRows = document.querySelectorAll("#cart-rows .cart-row").length;
    if (!staleRows) { cartMessage("Cart is empty"); return; }
    await clearActiveSale("Cart cleared");
    return;
  }
  if (!(await appConfirm("Clear the full cart?"))) return;
  const reason = await askVoidReason("clear the cart");
  if (reason === null) return;
  const approval = await approveCartRemoval("clear_cart");
  if (!approval) return;
  recordVoidEvent("clear_cart", [...cartLines], approval.authorizedBy, "", reason, approval.approvedBy);
  await clearActiveSale("Cart cleared");
}

async function changeCartQuantity(delta: number): Promise<void> {
  if (selectedCartIndex < 0) return;
  // A weighed line (1.250 Kg from a scale label) cannot step by whole units; edit the weight instead.
  if (cartLines[selectedCartIndex].scaleLabel) { cartMessage("Weighed item: enter the weight"); editSelectedQuantity(); return; }
  const nextQuantity = cartLines[selectedCartIndex].quantity + delta;
  if (nextQuantity <= 0) { await voidCartRow(selectedCartIndex); return; }
  cartLines[selectedCartIndex].quantity = nextQuantity;
  await afterCartMutation("Quantity changed");
}

async function removeSelectedCartRow(): Promise<void> { if (selectedCartIndex < 0) return; await voidCartRow(selectedCartIndex); }
function editSelectedQuantity(): void { if (selectedCartIndex < 0) return; const dialog = document.querySelector<HTMLDialogElement>("#quantity-dialog"); const input = document.querySelector<HTMLInputElement>("#quantity-input"); if (!dialog || !input) return; input.value = String(cartLines[selectedCartIndex].quantity); dialog.showModal(); window.setTimeout(() => { input.focus(); input.select(); }, 0); }
async function saveDialogQuantity(): Promise<void> {
  const dialog = document.querySelector<HTMLDialogElement>("#quantity-dialog");
  const input = document.querySelector<HTMLInputElement>("#quantity-input");
  const quantity = Number(input?.value);
  if (!Number.isFinite(quantity) || quantity < 0 || selectedCartIndex < 0) { dialog?.close(); focusCart(); return; }
  if (quantity === 0) { await voidCartRow(selectedCartIndex); dialog?.close(); return; }
  cartLines[selectedCartIndex].quantity = quantity;
  await afterCartMutation("Quantity changed");
  dialog?.close();
}

function showCartSearchResults(results: CatalogSearchResult[], preserveSelection = false): void { cartSearchResults = results.slice(0, 7); if (!preserveSelection) selectedSearchIndex = 0; selectedSearchIndex = Math.min(selectedSearchIndex, Math.max(0, cartSearchResults.length - 1)); const container = document.querySelector<HTMLElement>("#cart-search-results"); if (!container) return; container.replaceChildren(...cartSearchResults.map((item, index) => { const button = document.createElement("button"); button.type="button"; button.className=`secondary-button search-result${index === selectedSearchIndex ? " selected" : ""}`; const price = item.sellingPrice === null ? "—" : `${item.sellingPrice.toFixed(2)} ${item.currency ?? ""}`; const stock = item.actualStock === null ? "—" : String(item.actualStock); button.append(textSpan("search-code", item.itemCode), textSpan("search-name", item.itemName), textSpan("search-meta", `${item.uom} x${item.conversionFactor ?? 1} · ${price} · Stock ${stock}`)); button.onclick=()=>void addToCart(item); return button; })); container.querySelector<HTMLElement>(".selected")?.scrollIntoView({ block: "nearest" }); }
async function runSlashSearch(): Promise<void> {
  if (!allowItemSearch) { showCartSearchResults([]); cartMessage("Item search is disabled for this POS Profile"); return; }
  const query = (cartInput()?.value ?? "").slice(1).trim();
  if (!query) { showCartSearchResults([]); return; }
  const lookup = await window.posAPI.lookupCatalog(query);
  showCartSearchResults(lookup.exact ? [lookup.exact] : lookup.results);
  cartMessage(cartSearchResults.length ? "Search results" : "No active sales item found");
}
async function reportBarcodeFailed(query: string): Promise<void> {
  playBarcodeFailBeep();
  clearCartSearch();
  cartMessage("Barcode failed — press Enter / OK to continue");
  await appAlert(`Barcode not found:\n${query}\n\nPress Enter or OK, then scan again.`, "Barcode Failed");
  focusCart(true);
}
async function scanCartInput(): Promise<void> {
  if (isScanInputBlocked()) return;
  const input = cartInput();
  const query = input?.value.trim() ?? "";
  if (!query) return;
  if (query.startsWith("/")) {
    if (!allowItemSearch) {
      clearCartSearch();
      cartMessage("Item search is disabled for this POS Profile");
      await appAlert("Item search is disabled on this POS Profile. Scan a barcode or enter an exact item code.", "Search Disabled");
      focusCart(true);
      return;
    }
    if (cartSearchResults.length) await addToCart(cartSearchResults[selectedSearchIndex] ?? cartSearchResults[0]);
    else await runSlashSearch();
    return;
  }
  scanBusy = true;
  try {
    const lookup = await window.posAPI.lookupCatalog(query);
    if (lookup.exact) {
      await addToCart(lookup.exact);
      scanReadyAt = Date.now() + SCAN_SETTLE_MS;
      return;
    }
    if (lookup.scaleError) { playBarcodeFailBeep(); clearCartSearch(); await appAlert(lookup.scaleError, "Scale Label"); focusCart(true); scanReadyAt = Date.now() + SCAN_SETTLE_MS; return; }
    if (isOnline()) {
      const resolved = await window.posAPI.resolveCatalogItem(query);
      if (resolved.exact) {
        await addToCart(resolved.exact);
        scanReadyAt = Date.now() + SCAN_SETTLE_MS;
        return;
      }
    }
    // Scanner Enter is exact barcode/item-code only — never auto-pick fuzzy hits.
    await reportBarcodeFailed(query);
    scanReadyAt = Date.now() + SCAN_SETTLE_MS;
  } finally {
    scanBusy = false;
  }
}

function sessionStr(record: Record<string, unknown> | null, ...keys: string[]): string {
  for (const key of keys) { const value = record?.[key]; if (typeof value === "string" && value) return value; if (typeof value === "number") return String(value); }
  return "";
}
function dateOnly(value: string): string {
  if (!value) return "";
  const direct = value.match(/^(\d{4}-\d{2}-\d{2})/);
  if (direct) return direct[1];
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value.slice(0, 10);
  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function todayLocalDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function isPreviousDateSession(): boolean {
  const openedDate = dateOnly(sessionState.periodStart || sessionState.postingDate);
  return Boolean(sessionState.valid && openedDate && openedDate !== todayLocalDate());
}
function formatSessionAge(periodStart: string): string {
  const start = new Date(periodStart).getTime();
  if (!periodStart || Number.isNaN(start)) return "—";
  const minutes = Math.max(0, Math.floor((Date.now() - start) / 60000));
  const hours = Math.floor(minutes / 60);
  return hours > 0 ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
}
function renderSessionInfo(): void {
  setCartText("#pos-session-age", sessionState.valid ? formatSessionAge(sessionState.periodStart) : "—");
  const warning = document.querySelector<HTMLElement>("#pos-session-warning");
  if (warning) {
    const stale = isPreviousDateSession();
    warning.hidden = !stale;
    if (stale) warning.textContent = "Shift was opened on a previous date. Close it before new sales.";
  }
}
function applySessionToHeader(): void {
  setCartText("#session-opening-entry", !isOnline() && !sessionState.openingEntry ? "Offline Session — Sales Queued" : (sessionState.openingEntry || "No active POS Opening Entry"));
  if (sessionState.user) setCartText("#session-user", sessionState.user);
  updatePosHeader();
  const sync = document.querySelector<HTMLElement>("#pos-sync-status"); if (sync) sync.textContent = !isOnline() ? "Offline Session — Sales Queued" : (sessionState.valid ? "Ready" : "Session Invalid");
  refreshHeaderStatusBadges();
}
function showSessionInvalid(reason: string): void {
  setCartText("#session-invalid-reason", reason || sessionState.reason || "POS session is no longer active");
  const switchBtn = document.querySelector<HTMLButtonElement>("#session-switch"); if (switchBtn) switchBtn.hidden = !pendingSwitchEntry;
  const overlay = document.querySelector<HTMLElement>("#session-invalid-overlay"); if (overlay) overlay.hidden = false;
}
// Why the last check did not pass, in words the cashier can act on.
function sessionCheckProblem(): string {
  if (!sessionCheckUnanswered) return sessionState.reason;
  return isOnline() ? "Could not reach the server to confirm the shift. Please try again." : "Server is offline. This needs an online connection.";
}
// The "no longer active" popup is only for an answer from the server. No answer is a connection problem.
function showSessionProblem(): void {
  if (sessionCheckUnanswered) cartMessage(sessionCheckProblem());
  else showSessionInvalid(sessionState.reason);
}
function clearSessionInvalid(): void {
  const overlay = document.querySelector<HTMLElement>("#session-invalid-overlay"); if (overlay) overlay.hidden = true;
}
function failSession(reason: string, switchEntry = ""): boolean {
  sessionState.valid = false; sessionState.reason = reason; sessionState.lastError = reason; pendingSwitchEntry = switchEntry;
  applySessionToHeader(); renderSessionInfo(); updateCompleteSaleState();
  return false;
}
// Revalidate the active POS Opening Entry against the cached session. Never creates/replaces an entry silently.
async function validateSession(trigger: string): Promise<boolean> {
  if (sessionCheckInFlight) return sessionCheckInFlight;          // coalesce overlapping checks
  sessionCheckInFlight = runSessionValidation(trigger).finally(() => { sessionCheckInFlight = null; });
  return sessionCheckInFlight;
}
async function runSessionValidation(_trigger: string): Promise<boolean> {
  sessionState.lastChecked = Date.now();
  sessionCheckUnanswered = false;
  if (!isOnline()) { renderSessionInfo(); return sessionState.valid; } // offline: keep last known-good, don't invalidate
  if (!cashierSession) return failSession("Cashier login required.");
  let result = await window.posAPI.getActivePosSession(cashierRequest());
  if (!result.success) {
    const { connected } = await window.posAPI.testServer().catch(() => ({ connected: false }));
    // A short blip: the server is reachable again, so ask once more.
    if (connected && result.unreachable) result = await window.posAPI.getActivePosSession(cashierRequest());
    if (!connected || result.unreachable) {
      // No answer about the shift: keep the last known session and never report it as closed.
      sessionCheckUnanswered = true;
      if (!connected) { markServerOffline(); applySessionToHeader(); }
      renderSessionInfo(); updateCompleteSaleState();
      return false;
    }
  }
  showSessionDiagnostics(result);
  if (result.apiUser) authenticatedUser = result.apiUser;
  const selectedProfile = document.querySelector<HTMLSelectElement>("#pos-profile")?.value || sessionState.posProfile;
  const session = result.session && typeof result.session === "object"
    ? result.session as Record<string, unknown>
    : matchingSessionEntry(result.entries, selectedProfile, cashierSession.user);
  if (!session) {
    sessionHasEntry = false;
    const fallback = result.diagnosticReason || result.error || "No active POS Opening Entry";
    return failSession(activeEntriesReason(result.entries, selectedProfile, cashierSession.user, fallback));
  }
  sessionHasEntry = true;
  const name = sessionStr(session, "opening_entry", "name");
  const status = sessionStr(session, "status") || "Open";
  const docstatus = previewNumber(session, "docstatus");
  const profile = sessionStr(session, "pos_profile") || result.requestedPosProfile;
  const user = sessionStr(session, "user") || authenticatedUser;
  const company = sessionStr(session, "company");
  const postingDate = sessionStr(session, "posting_date");
  const periodStart = sessionStr(session, "period_start_date", "posting_date", "creation");
  const selectedCompany = document.querySelector<HTMLElement>("#config-company")?.textContent || sessionState.company;
  if (!name) return failSession("Opening Entry name is missing");
  if (docstatus !== null && docstatus !== 1) return failSession("Opening Entry is not submitted (docstatus ≠ 1)");
  if (status !== "Open") return failSession(`Shift status is ${status}`);
  if (selectedProfile && profile && profile !== selectedProfile) return failSession(`Active shift uses POS Profile ${profile}, not ${selectedProfile}`);
  if (cashierSession && user && !sameUser(user, cashierSession.user)) return failSession(`Active shift belongs to ${user}, not ${cashierSession.user}.`);
  if (selectedCompany && company && company !== selectedCompany) return failSession(`Active shift company ${company} does not match ${selectedCompany}`);
  if (sessionState.openingEntry && name !== sessionState.openingEntry) {
    // A different open entry is returned — never switch silently.
    if (cartLines.length) return failSession(`A different shift (${name}) is active. Confirm to switch.`, name);
    if (!(await appConfirm(`A different shift (${name}) is active. Switch to it?`))) return failSession(`A different shift (${name}) is active`, name);
  }
  sessionState = { openingEntry: name, status, user, posProfile: profile || selectedProfile, company: company || selectedCompany, postingDate, periodStart, lastChecked: Date.now(), lastError: "", valid: true, reason: "", failedClosing: sessionStr(session, "failed_closing"), failedClosingError: sessionStr(session, "failed_closing_error") || (sessionStr(session, "failed_closing") ? String(session.reason ?? "Shift close failed — retry Close Shift after fixing the error") : "") };
  pendingSwitchEntry = "";
  if (sessionState.failedClosing) {
    // Keep the session usable for Close Shift retry, but freeze checkout loudly.
    cartMessage(sessionState.failedClosingError);
    showSessionInvalid(sessionState.failedClosingError);
  } else {
    clearSessionInvalid();
  }
  applySessionToHeader(); renderSessionInfo(); updateCompleteSaleState();
  return true;
}
// Used by background triggers (interval/focus/reconnect): show the overlay only while the cashier is on the POS screen.
async function revalidateLive(trigger: string): Promise<void> {
  const ok = await validateSession(trigger);
  const posScreen = document.querySelector<HTMLElement>("#pos-screen");
  if (posScreen && !posScreen.hidden) { if (ok) clearSessionInvalid(); else if (!sessionCheckUnanswered) showSessionInvalid(sessionState.reason); }
}
async function switchToActiveShift(): Promise<void> {
  if (!pendingSwitchEntry) return;
  if (cartLines.length && !(await appConfirm("Switching shifts keeps the current cart, customer and payment. Continue?"))) return;
  const previousEntry = sessionState.openingEntry;
  sessionState.openingEntry = ""; // drop cached entry so the returned one is adopted
  const ok = await validateSession("switch");
  if (sessionCheckUnanswered) { sessionState.openingEntry = previousEntry; applySessionToHeader(); showSessionProblem(); return; }
  if (ok) {
    clearSessionInvalid(); showScreen("pos");
    // Changing the opening entry invalidates any prepared payment and requires re-validating the cart.
    if (paymentRows.length) paymentsOutdated = true;
    paymentPreparedVersion = -1;
    if (cartLines.length) scheduleCartPreview();
  }
}
async function goToPos(): Promise<void> {
  if (!cashierSession) { await showCashierLogin("Cashier login required."); return; }
  const ok = await validateSession("back-to-pos");
  if (ok) { clearSessionInvalid(); showScreen("pos"); }
  else if (sessionCheckUnanswered) showScreen("pos");
  else if (!sessionHasEntry) { void showStartShift(); }
  else { showScreen("pos"); showSessionInvalid(sessionState.reason); }
}

// ===================== Startup bootstrap + background sync orchestration =====================
type SetupStepState = "pending" | "running" | "complete" | "warning" | "failed";
type SetupStep = "settings" | "server" | "auth" | "profile" | "config" | "session" | "catalogue" | "customers" | "fbr";
const ALL_STEPS: SetupStep[] = ["settings", "server", "auth", "profile", "config", "session", "catalogue", "customers", "fbr"];
let setupCompleted = false;             // becomes true after the first successful bootstrap (renames the primary button)
let bootstrapPromise: Promise<void> | null = null;

// Freshness windows (ms) — drive both startup refresh and the background scheduler.
const SYNC_FRESH = { items: 15 * 60_000, barcodes: 30 * 60_000, customers: 30 * 60_000, fbr: 12 * 3_600_000, config: 5 * 60_000 } as const;
// Startup waits for a configuration refresh only when the cache is this old; the background
// refresh above brings it up to date without delaying the cashier's login.
const CONFIG_STARTUP_MAX_AGE = 12 * 3_600_000;
type SyncKey = "items" | "barcodes" | "customers" | "fbr" | "config";
const syncLocks: Record<SyncKey, boolean> = { items: false, barcodes: false, customers: false, fbr: false, config: false };
let backgroundSyncStarted = false;

function setStep(step: SetupStep, state: SetupStepState): void { const li = document.querySelector<HTMLElement>(`#setup-progress li[data-step="${step}"]`); if (li) li.dataset.state = state; }
function setOverallBadge(text: string, kind: "ok" | "warn" | "err" | "info"): void { const badge = document.querySelector<HTMLElement>("#setup-overall-badge"); if (badge) { badge.textContent = text; badge.className = `status-badge ${kind}`; } }
function setOnlineIndicator(online: boolean): void { const el = document.querySelector<HTMLElement>("#setup-online-indicator"); if (el) { el.textContent = online ? "Online" : "Offline"; el.className = `online-dot ${online ? "online" : "offline"}`; } const primary = document.querySelector<HTMLButtonElement>("#complete-setup"); if (primary) primary.textContent = setupCompleted ? "Refresh Setup" : "Save and Complete Setup"; }
function setLoggedUser(user: string): void { setCartText("#setup-logged-user", user || "—"); }
function ageMs(iso: string | null | undefined): number { if (!iso) return Number.POSITIVE_INFINITY; const t = new Date(iso).getTime(); return Number.isNaN(t) ? Number.POSITIVE_INFINITY : Date.now() - t; }
function relativeTime(iso: string | null | undefined): string { if (!iso) return "never"; const ms = ageMs(iso); if (!Number.isFinite(ms)) return "never"; const min = Math.floor(ms / 60000); if (min < 1) return "just now"; if (min < 60) return `${min}m ago`; const h = Math.floor(min / 60); if (h < 24) return `${h}h ago`; return new Date(iso).toLocaleDateString(); }

// True while a sale/refund/payment is being finalised — background full-syncs must not run then.
function txnInProgress(): boolean { return submissionInProgress || refundSubmitting || Boolean(document.querySelector<HTMLDialogElement>("#payment-dialog")?.open); }

// One lock per dataset so a manual click and the scheduler never run the same sync twice.
async function runGuardedSync(key: SyncKey, run: () => Promise<void>): Promise<void> {
  if (syncLocks[key] || !isOnline()) return;
  syncLocks[key] = true; void renderSyncStatus();
  try { await run(); } catch { /* keep existing cache; row will show the stale/error state */ } finally { syncLocks[key] = false; void renderSyncStatus(); }
}
async function syncConfigNow(refreshVouchers = true): Promise<void> { if (refreshVouchers) void syncVoucherRules(); await runGuardedSync("config", async () => { const r = await window.posAPI.syncPosConfiguration(); if (r.summary) showPosConfigurationSummary(r.summary); }); }
// mode "auto" (default, used by the background scheduler) = delta when a watermark exists, full every 24h.
// mode "full" (manual "Force Full" buttons) = full DELETE+INSERT reconciliation. Decision lives in main.ts (it owns app_meta).
async function syncItemsNow(mode: "auto" | "full" = "auto"): Promise<void> { await runGuardedSync("items", async () => { const r = await window.posAPI.syncItemCatalog(mode); showCatalogTotals(r.totals); }); }
async function syncBarcodesNow(mode: "auto" | "full" = "full"): Promise<void> {
  // Share the items lock so barcode replace cannot race catalog upserts.
  await runGuardedSync("items", async () => {
    const r = await window.posAPI.syncBarcodesOnly(mode);
    showCatalogTotals(r.totals);
  });
}
async function syncCustomersNow(mode: "auto" | "full" = "auto"): Promise<void> { await runGuardedSync("customers", async () => { await window.posAPI.syncCustomers(mode); }); }
async function syncFbrNow(mode: "auto" | "full" = "auto"): Promise<void> { await runGuardedSync("fbr", async () => { await window.posAPI.syncFbrConfig(mode); }); }

async function syncVoucherRules(): Promise<void> {
  try {
    const state=isOnline()?await window.posAPI.syncGiftVoucherCriteria():await window.posAPI.getGiftVoucherSyncState();
    const element=document.querySelector<HTMLElement>("#gift-voucher-sync-status");
    if(element)element.textContent=state.ready
      ?`Gift Voucher Criteria: ${state.count} active rules. Last synced ${new Date(state.lastSynced!).toLocaleString()}.${state.error||!isOnline()?" Using last synced rules; updates resume when connected.":" Updates automatically when rules change."}`
      :"Gift Voucher Criteria: Not synced. Connect to ERP to enable vouchers on offline receipts.";
  } catch { /* Next reconnect, focus or manual refresh retries. */ }
}

// Single background scheduler: triggers only datasets that are actually stale, never during a transaction.
// Staleness uses the unchanged SYNC_FRESH thresholds; "auto" mode then picks delta vs full (24h) inside main.ts.
async function backgroundSyncTick(): Promise<void> {
  if (!isOnline() || txnInProgress()) return;
  try {
    void syncQueueNow();
    const totals = await window.posAPI.getCatalogTotals(); if (ageMs(totals.lastSynced) > SYNC_FRESH.items) void syncItemsNow("auto");
    // Barcode-only full reconcile every 30m when idle (staleness checked inside syncBarcodesOnly auto).
    void syncBarcodesNow("auto");
    const cust = await window.posAPI.getCustomerSyncState(); if (ageMs(cust.lastSynced) > SYNC_FRESH.customers) void syncCustomersNow("auto");
    const fbr = await window.posAPI.getFbrSyncState(); if (ageMs(fbr.lastSynced) > SYNC_FRESH.fbr) void syncFbrNow("auto");
    const cfg = await window.posAPI.getCachedPosConfiguration(); if (!cfg || ageMs(cfg.lastSynced) > SYNC_FRESH.config) void syncConfigNow(false);
  } catch { /* ignore — next tick retries */ }
  void renderSyncStatus();
}
function startBackgroundSync(): void { if (backgroundSyncStarted) return; backgroundSyncStarted = true; void backgroundSyncTick(); window.setInterval(() => { void backgroundSyncTick(); }, 60_000); }

// --- App auto-update (electron-updater) UI ---------------------------------
function setupUpdateUi(): void {
  const statusEl = document.querySelector<HTMLElement>("#update-status");
  const checkBtn = document.querySelector<HTMLButtonElement>("#check-update");
  const dlBtn = document.querySelector<HTMLButtonElement>("#download-update");
  const installBtn = document.querySelector<HTMLButtonElement>("#install-update");
  // Login-screen mirror of the same updater state, so a cashier can install a pushed update without
  // Settings access. Installing there is safe: no cashier is logged in, so no sale is in progress, and
  // the cart, held sales and offline queue are all persisted locally before the restart.
  const loginUpdate = document.querySelector<HTMLElement>("#cashier-login-update");
  const loginCheckBtn = document.querySelector<HTMLButtonElement>("#cashier-login-check-update");
  const loginInstallBtn = document.querySelector<HTMLButtonElement>("#cashier-login-install-update");
  if (loginUpdate) loginUpdate.hidden = isCapacitorRuntime(); // Android updates ship as a new APK
  const setStatus = (msg: string) => { if (statusEl) statusEl.textContent = msg; setText("#cashier-login-update-status", msg); };
  window.posAPI.getAppVersion().then((v) => { setText("#app-version", v); setText("#cashier-login-version", v); }).catch(() => {/* ignore */});
  // Microsoft Store builds: the Store owns updates, so hide every self-update
  // control (check/download/install, version picker, GitHub token) and say so.
  void window.posAPI.getRuntimeInfo().then((runtime) => {
    if (runtime.capabilities.selfUpdate !== false || isCapacitorRuntime()) return;
    for (const sel of ["#check-update", "#download-update", "#install-update", "#show-releases", "#releases-list", "#update-notes", "#cashier-login-check-update", "#cashier-login-install-update"]) {
      const el = document.querySelector<HTMLElement>(sel); if (el) { el.hidden = true; el.style.display = "none"; }
    }
    const tokenBlock = document.querySelector<HTMLElement>("#update-token")?.closest<HTMLElement>("details"); if (tokenBlock) tokenBlock.style.display = "none";
    setStatus("Updates for this app are delivered by Microsoft Store.");
  }).catch(() => {/* ignore */});
  window.posAPI.isUpdateTokenSet().then((set) => setText("#update-token-status", set ? "A token is saved (private-repo mode)." : "No token saved (public repo).")).catch(() => {/* ignore */});

  window.posAPI.onUpdateStatus((p) => {
    const state = String(p.state ?? "");
    if (dlBtn) dlBtn.hidden = state !== "available";
    if (installBtn) installBtn.hidden = state !== "downloaded";
    if (loginInstallBtn) loginInstallBtn.hidden = state !== "downloaded";
    if (checkBtn) checkBtn.disabled = state === "checking" || state === "downloading";
    if (loginCheckBtn) loginCheckBtn.disabled = state === "checking" || state === "downloading" || state === "installing";
    switch (state) {
      case "checking": setStatus("Checking for updates…"); break;
      case "available": { const version=String(p.version??"");setStatus(`Update available: v${version}. Downloading automatically…`);cartMessage(`POS update v${version} is downloading. Install it from Settings when the current sale is finished.`);const n=document.querySelector<HTMLElement>("#update-notes");const notes=String(p.notes??"").trim();if(n){n.hidden=!notes;n.textContent=notes;}break; }
      case "not-available": setStatus("You're on the latest version."); break;
      case "downloading": setStatus(`Downloading update… ${String(p.percent ?? 0)}%`); break;
      case "downloaded": { const version=String(p.version??"");setStatus(`Update v${version} downloaded. Click Install & Restart.`);cartMessage(`POS update v${version} is ready. Finish the current sale, then log out and press Install Update on the login screen (or Settings → Install & Restart).`);break; }
      case "installing": setStatus("Installing update. The app will restart automatically..."); break;
      case "error": setStatus(`Update error: ${String(p.error ?? "unknown")}`); break;
      default: break;
    }
  });

  checkBtn?.addEventListener("click", async () => { setStatus("Checking for updates…"); const r = await window.posAPI.checkForUpdate(); if (!r.ok && r.error) setStatus(`Update check failed: ${r.error}`); });
  dlBtn?.addEventListener("click", async () => { setStatus("Starting download…"); if (dlBtn) dlBtn.disabled = true; const r = await window.posAPI.downloadUpdate(); if (dlBtn) dlBtn.disabled = false; if (!r.ok && r.error) setStatus(`Download failed: ${r.error}`); });
  installBtn?.addEventListener("click", () => { setStatus("Restarting to install…"); void window.posAPI.installUpdate(); });
  loginCheckBtn?.addEventListener("click", async () => { setStatus("Checking for updates…"); const r = await window.posAPI.checkForUpdate(); if (!r.ok && r.error) setStatus(`Update check failed: ${r.error}`); });
  loginInstallBtn?.addEventListener("click", () => void (async () => {
    if (cashierSession) { setStatus("Log out the cashier before installing the update."); return; }
    if (!(await appConfirm("Install the downloaded POS update now? The app will close and restart automatically."))) return;
    loginInstallBtn.disabled = true; setStatus("Restarting to install…"); void window.posAPI.installUpdate();
  })());
  document.querySelector<HTMLButtonElement>("#save-update-token")?.addEventListener("click", async () => {
    const input = document.querySelector<HTMLInputElement>("#update-token");
    const token = input?.value.trim() ?? "";
    await window.posAPI.saveUpdateToken(token);
    if (input) input.value = "";
    setText("#update-token-status", token ? "Token saved (private-repo mode)." : "Token cleared (public repo).");
  });
  document.querySelector<HTMLButtonElement>("#show-releases")?.addEventListener("click", () => void renderReleasesList());
}

// Lists every published release so the admin can install (or roll back to) a specific version.
async function renderReleasesList(): Promise<void> {
  const box = document.querySelector<HTMLElement>("#releases-list");
  if (!box) return;
  const empty = (text: string) => box.replaceChildren(Object.assign(document.createElement("div"), { className: "op-empty", textContent: text }));
  empty("Loading releases…");
  const result = await window.posAPI.listReleases();
  if (result.error) { empty(`Unable to load releases: ${result.error}`); return; }
  if (!result.releases.length) { empty("No published releases found. Publish a release on GitHub first."); return; }
  const current = await window.posAPI.getAppVersion().catch(() => "");
  box.replaceChildren(...result.releases.map((rel) => {
    const card = document.createElement("div"); card.className = "op-card";
    const main = document.createElement("div"); main.className = "op-card-main";
    const title = document.createElement("div"); title.className = "op-card-title";
    title.textContent = `${rel.name}${rel.version === current ? " — installed" : ""}${rel.prerelease ? " · pre-release" : ""}`;
    const meta = document.createElement("div"); meta.className = "op-card-meta";
    meta.textContent = `v${rel.version}${rel.publishedAt ? ` · ${new Date(rel.publishedAt).toLocaleDateString()}` : ""}`;
    main.append(title, meta);
    if (rel.notes.trim()) { const notes = document.createElement("pre"); notes.className = "update-notes"; notes.textContent = rel.notes.trim(); main.append(notes); }
    const actions = document.createElement("div"); actions.className = "op-card-actions";
    const install = document.createElement("button"); install.type = "button";
    install.textContent = rel.version === current ? "Reinstall" : "Install this version";
    install.onclick = async () => {
      install.disabled = true; install.textContent = "Downloading…";
      const r = await window.posAPI.installRelease({ version: rel.version, exeName: rel.exeName, exeUrl: rel.exeUrl, exeApiUrl: rel.exeApiUrl });
      if (!r.ok) { install.disabled = false; install.textContent = "Retry"; setText("#update-status", `Install failed: ${r.error ?? "unknown"}`); }
    };
    actions.append(install);
    card.append(main, actions); return card;
  }));
}

function buildSyncRow(key: SyncKey, name: string, detail: string, lastSynced: string | null, retry: () => void): HTMLElement {
  const has = lastSynced != null;
  const state: SetupStepState = syncLocks[key] ? "running" : !has ? "pending" : ageMs(lastSynced) > SYNC_FRESH[key] ? "warning" : "complete";
  const icon = state === "running" ? "⟳" : state === "complete" ? "✓" : state === "warning" ? "!" : "•";
  const row = document.createElement("div"); row.className = "sync-row"; row.dataset.state = state;
  const main = document.createElement("div"); main.className = "sync-row-main";
  const title = document.createElement("div"); title.className = "sync-row-title"; title.textContent = `${icon} ${name}`;
  const meta = document.createElement("div"); meta.className = "sync-row-meta"; meta.textContent = `${detail || "—"} · ${syncLocks[key] ? "Syncing…" : has ? `Last synced ${relativeTime(lastSynced)}` : "Not synced"}`;
  main.append(title, meta);
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "secondary-button"; btn.textContent = state === "warning" ? "Refresh" : "Sync"; btn.disabled = syncLocks[key]; btn.onclick = retry;
  row.append(main, btn);
  return row;
}
async function renderSyncStatus(): Promise<void> {
  const box = document.querySelector<HTMLElement>("#sync-rows"); if (!box) return;
  const [totals, cust, fbr, cfg] = await Promise.all([
    window.posAPI.getCatalogTotals(), window.posAPI.getCustomerSyncState(), window.posAPI.getFbrSyncState(), window.posAPI.getCachedPosConfiguration()
  ]);
  box.replaceChildren(
    buildSyncRow("config", "POS Configuration", cfg ? `${cfg.taxRowsCount} tax rows · ${cfg.paymentMethodsCount} modes` : "no cache", cfg ? cfg.lastSynced : null, () => void syncConfigNow()),
    buildSyncRow("items", "Item Catalogue", `${totals.items} items · ${totals.barcodes} barcodes`, totals.lastSynced, () => void syncItemsNow()),
    buildSyncRow("customers", "Customers", `${cust.count} customers`, cust.lastSynced, () => void syncCustomersNow()),
    buildSyncRow("fbr", "FBR Configuration", `${fbr.itemCount} items · fee ${fbr.serviceFee}`, fbr.lastSynced, () => void syncFbrNow())
  );
}
async function markDataAvailabilityFromCache(): Promise<void> {
  const totals = await window.posAPI.getCatalogTotals(); setStep("catalogue", totals.items > 0 ? (ageMs(totals.lastSynced) > SYNC_FRESH.items ? "warning" : "complete") : "pending");
  const cust = await window.posAPI.getCustomerSyncState(); setStep("customers", cust.count > 0 ? (ageMs(cust.lastSynced) > SYNC_FRESH.customers ? "warning" : "complete") : "pending");
  const fbr = await window.posAPI.getFbrSyncState(); setStep("fbr", fbr.itemCount > 0 ? (ageMs(fbr.lastSynced) > SYNC_FRESH.fbr ? "warning" : "complete") : "pending");
}

// Single entry point for all startup/refresh flows. Reuses the in-flight promise to prevent duplicate chains.
function runPosBootstrap(reason: string): Promise<void> {
  if (bootstrapPromise) return bootstrapPromise;
  bootstrapPromise = runStartup(reason).finally(() => { bootstrapPromise = null; });
  return bootstrapPromise;
}

// Startup when ERP cannot be used right now: cached data if a cashier is already
// signed in, otherwise offline cashier login. Saved credentials stay untouched.
async function startWithoutServer(progress: HTMLElement | null, serverStatus: HTMLElement | null): Promise<void> {
    setStep("server", "warning"); if (serverStatus) serverStatus.textContent = "Offline"; prevServerConnected = false; showServerStatus(false);
    const cachedCfg = await window.posAPI.getCachedPosConfiguration();
    if (cachedCfg) {
      showPosConfigurationSummary(cachedCfg); await loadCachedPosSession(); updatePosHeader();
      ["config", "catalogue", "customers", "fbr", "session"].forEach((s) => setStep(s as SetupStep, "warning"));
      if (cashierSession) {
        await seedSessionFromCache();
        await seedDefaultCustomerFromConfig(cachedCfg, true);
        setOverallBadge("Ready Using Cached Data", "warn"); if (progress) progress.textContent = "Offline — using cached data";
        setupCompleted = true; void renderSyncStatus(); void updateOfflineUi(); showScreen("pos"); return;
      }
    }
    setOverallBadge("Cashier Login Required", "warn"); if (progress) progress.textContent = "Offline cashier login required"; await showCashierLogin(cachedCfg ? "Enter cashier username and offline PIN." : await offlineCacheMissingMessage()); return;
}

async function runStartup(reason: string = "startup"): Promise<void> {
  void reason;
  const progress = document.querySelector<HTMLElement>("#startup-progress"); const retry = document.querySelector<HTMLButtonElement>("#retry-startup");
  const serverStatus = document.querySelector<HTMLElement>("#pos-server-status");
  ALL_STEPS.forEach((s) => setStep(s, "pending"));
  try {
    if (retry) retry.hidden = true;
    // 1) Settings
    setStep("settings", "running"); if (progress) progress.textContent = "Loading settings…";
    await loadSettingsIntoForm();
    const saved = await window.posAPI.loadSettings();
    const missingAuthentication = isCapacitorRuntime() ? false : (!saved.apiKey || !saved.hasApiSecret);
    if (!saved.erpnextUrl || missingAuthentication || !saved.posProfile) {
      setStep("settings", "failed"); setOverallBadge("Setup Required", "warn");
      if (progress) progress.textContent = "Terminal settings required"; showSettingsMessage(isCapacitorRuntime() ? "Enroll this Android device for a POS Profile." : "Enter ERP URL, API Key/Secret and select a POS Profile, then Save and Complete Setup."); showSettingsStep("connection"); showScreen("settings"); return;
    }
    setStep("settings", "complete");
    // 2) Server (silent)
    setStep("server", "running"); if (progress) progress.textContent = "Testing server…";
    const server = await window.posAPI.testServer(); setOnlineIndicator(server.connected);
    if (server.connected) void syncVoucherRules();
    if (!server.connected) { await startWithoutServer(progress, serverStatus); return; }
    setStep("server", "complete"); if (serverStatus) serverStatus.textContent = "Online"; prevServerConnected = true; showServerStatus(true);
    // 3) Authenticate
    setStep("auth", "running"); if (progress) progress.textContent = "Authenticating…";
    const login = await window.posAPI.testLogin();
    if (!login.success) {
      if (isCapacitorRuntime()) { setStep("auth", "pending"); setOverallBadge("Cashier Login Required", "info"); if (progress) progress.textContent = "Cashier login required"; await showCashierLogin("Sign in securely with ERP."); return; }
      // Only a refused key may send the terminal to settings. A restart, update or
      // timeout must not make a cashier re-enter a working key.
      if (!login.rejected) { setStep("auth", "warning"); await startWithoutServer(progress, serverStatus); return; }
      setStep("auth", "failed"); setOverallBadge("Action Required", "err"); if (progress) progress.textContent = "Authentication failed"; showSettingsMessage("Authentication failed. The API key or secret is invalid."); showLoginResult("Authentication failed — check API Key/Secret."); showSettingsStep("connection"); showScreen("settings"); return;
    }
    authenticatedUser = login.loggedUser ?? ""; setStep("auth", "complete"); setLoggedUser(authenticatedUser); showLoginResult(`Logged in as ${authenticatedUser}`);
    // 4) Profiles + selected profile
    setStep("profile", "running"); if (progress) progress.textContent = "Loading POS Profile…";
    await populatePosProfileDropdown();
    const profile = await window.posAPI.loadPosProfile();
    if (!profile.success) { setStep("profile", "failed"); setOverallBadge("Action Required", "err"); if (progress) progress.textContent = profile.error ?? "POS Profile load failed"; showSettingsMessage(profile.error ?? "POS Profile load failed."); showSettingsStep("terminal"); showScreen("settings"); return; }
    showPosProfile(profile.profile, profile.error); setStep("profile", "complete");
    if (profile.profile?.customer) { const defaultCustomer={ name: profile.profile.customer, customer_name: profile.profile.customer, customer_group: "", mobile_no: "", email_id: "", tax_id: "" }; selectedCustomer=defaultCustomer; const customer=await window.posAPI.loadCustomer(defaultCustomer.name); if(customer.customer) selectedCustomer={...defaultCustomer,customer_name:String(customer.customer.customer_name??defaultCustomer.customer_name),customer_group:String(customer.customer.customer_group??""),mobile_no:String(customer.customer.mobile_no??""),email_id:String(customer.customer.email_id??""),tax_id:String(customer.customer.tax_id??"")}; showCustomer(); }
    // 5) POS configuration — wait for a refresh only when missing or very old (>12h)
    setStep("config", "running"); if (progress) progress.textContent = "Loading configuration…";
    let cfg = await window.posAPI.getCachedPosConfiguration();
    if (!cfg || ageMs(cfg.lastSynced) > CONFIG_STARTUP_MAX_AGE) { await syncConfigNow(); cfg = await window.posAPI.getCachedPosConfiguration(); }
    if (cfg) showPosConfigurationSummary(cfg);
    setStep("config", cfg ? "complete" : "warning");
    if (!cashierSession) {
      setOverallBadge("Cashier Login Required", "info"); if (progress) progress.textContent = "Cashier login required";
      await showCashierLogin("Enter ERP cashier credentials.");
      return;
    }
    // 6) Session
    setStep("session", "running"); if (progress) progress.textContent = "Validating session…";
    const ok = await validateSession("startup");
    if (sessionCheckUnanswered && !isOnline()) { await startWithoutServer(progress, serverStatus); return; }
    updatePosHeader(); setupCompleted = true;
    void markDataAvailabilityFromCache(); startBackgroundSync(); void renderSyncStatus();
    if (ok) { setStep("session", isPreviousDateSession() ? "warning" : "complete"); setOverallBadge(isPreviousDateSession() ? "Close Previous Shift" : "POS Ready", isPreviousDateSession() ? "warn" : "ok"); if (progress) progress.textContent = isPreviousDateSession() ? "Previous date shift is still open" : "Ready"; showScreen("pos"); }
    else if (sessionCheckUnanswered) { setStep("session", "warning"); setOverallBadge("Shift Not Confirmed", "warn"); if (progress) progress.textContent = sessionCheckProblem(); showScreen("pos"); showSessionProblem(); }
    else if (!sessionHasEntry) { setStep("session", "warning"); setOverallBadge("Start Shift Required", "info"); if (progress) progress.textContent = "No active POS Opening Entry"; void showStartShift(); }
    else { setStep("session", "failed"); setOverallBadge("Action Required", "err"); if (progress) progress.textContent = sessionState.reason; showScreen("pos"); showSessionInvalid(sessionState.reason); }
  } catch (error) { setOverallBadge("Action Required", "err"); if (progress) progress.textContent = error instanceof Error ? error.message : "Startup failed"; if (retry) retry.hidden = false; showScreen("settings"); }
}

function getSettingsFromForm(): AppSettings {
  return {
    erpnextUrl: document.querySelector<HTMLInputElement>("#erpnext-url")?.value ?? "",
    apiKey: document.querySelector<HTMLInputElement>("#api-key")?.value ?? "",
    apiSecret: document.querySelector<HTMLInputElement>("#api-secret")?.value ?? "",
    terminalId: document.querySelector<HTMLInputElement>("#terminal-id")?.value ?? "",
    posProfile: document.querySelector<HTMLSelectElement>("#pos-profile")?.value ?? "",
    branch: document.querySelector<HTMLInputElement>("#branch")?.value ?? "",
    warehouse: document.querySelector<HTMLInputElement>("#warehouse")?.value ?? "",
    receiptPrinter: document.querySelector<HTMLSelectElement>("#receipt-printer")?.value ?? "",
    colorTheme: document.querySelector<HTMLSelectElement>("#color-theme")?.value ?? "warm-market"
  };
}

// --- Settings step-by-step setup (desktop) ---------------------------------
// Pure presentation over the unchanged settings form: every field keeps its id and the existing
// submit/sync/update handlers. Android shows all panels at once (its CSS hides the step controls).
const SETTINGS_STEPS = ["connection", "terminal", "finish", "sync", "advanced"] as const;
type SettingsStep = typeof SETTINGS_STEPS[number];
let settingsStep: SettingsStep = "connection";

function showSettingsStep(step: SettingsStep): void {
  settingsStep = step;
  if (step === "finish") void loadScaleRulesIntoForm(); // pick up rules a catalogue sync brought from ERP
  const wizard = !isCapacitorRuntime();
  const index = SETTINGS_STEPS.indexOf(step);
  document.querySelectorAll<HTMLElement>("[data-settings-panel]").forEach((panel) => { panel.hidden = wizard && panel.dataset.settingsPanel !== step; });
  document.querySelectorAll<HTMLButtonElement>("[data-settings-step]").forEach((button) => {
    const i = SETTINGS_STEPS.indexOf(button.dataset.settingsStep as SettingsStep);
    if (i === index) button.setAttribute("aria-current", "step"); else button.removeAttribute("aria-current");
    button.dataset.state = i < index ? "done" : "";
  });
  if (wizard) document.querySelector<HTMLElement>("#settings-screen")?.scrollIntoView({ block: "start" });
}

// Step 1 -> 2: save the connection fields, prove they authenticate, and load this server's POS
// Profiles, so the Terminal step opens with a real list instead of an empty dropdown.
async function continueFromConnectionStep(button: HTMLButtonElement): Promise<void> {
  if (isCapacitorRuntime()) { showSettingsStep("terminal"); return; }
  const previous = await window.posAPI.loadSettings().catch(() => null);
  const next = getSettingsFromForm();
  if (!next.erpnextUrl.trim() || !next.apiKey.trim() || (!next.apiSecret && !previous?.hasApiSecret)) {
    showSettingsMessage("Enter the ERP URL and API Key/Secret (or use Fetch Credentials) first.");
    return;
  }
  const label = button.textContent;
  button.disabled = true; button.textContent = "Connecting…";
  try {
    const changed = !previous || previous.erpnextUrl !== next.erpnextUrl || previous.apiKey !== next.apiKey || Boolean(next.apiSecret);
    if (changed) {
      await window.posAPI.saveSettings(next);
      cashierSession = null; // same rule as Save and Complete Setup: new server/credentials need a fresh cashier login
      updatePosHeader();
    }
    const login = await window.posAPI.testLogin();
    if (!login.success) { showSettingsMessage(login.rejected ? "Could not sign in to ERP with this URL and API Key/Secret. Check them and try again." : "ERP is not available right now, so the key was not checked. Try again shortly."); return; }
    showLoginResult(`Connected as ${login.loggedUser ?? ""}`);
    await populatePosProfileDropdown();
    showSettingsStep("terminal");
  } catch (error) {
    showSettingsMessage(error instanceof Error ? error.message : "Unable to connect to ERP.");
  } finally {
    button.disabled = false; button.textContent = label;
  }
}

// --- Weighing scale label rules (Settings -> Printer & Finish) --------------
let scaleRulesDraft: ScaleRuleView[] = [];
let scaleRulesManagedByErp = false;
function scaleRuleField(label: string, input: HTMLElement): HTMLLabelElement { const l = document.createElement("label"); l.append(label, input); return l; }
function renderScaleRules(): void {
  const box = document.querySelector<HTMLElement>("#scale-rules"); if (!box) return;
  box.replaceChildren(...scaleRulesDraft.map((rule, index) => {
    const row = document.createElement("div"); row.className = "scale-rule";
    const text = (value: string, onChange: (v: string) => void, type = "text") => { const i = document.createElement("input"); i.type = type; i.value = value; i.addEventListener("input", () => onChange(i.value)); return i; };
    const select = (options: [string, string][], value: string, onChange: (v: string) => void) => { const s = document.createElement("select"); for (const [v, label] of options) s.add(new Option(label, v)); s.value = value; s.addEventListener("change", () => onChange(s.value)); return s; };
    const check = document.createElement("label"); check.className = "scale-rule-check";
    const box2 = document.createElement("input"); box2.type = "checkbox"; box2.checked = rule.checkDigit; box2.addEventListener("change", () => { rule.checkDigit = box2.checked; });
    check.append(box2, "Check digit");
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "secondary-button"; remove.textContent = "Remove";
    remove.addEventListener("click", () => { scaleRulesDraft.splice(index, 1); renderScaleRules(); });
    row.append(
      scaleRuleField("Name", text(rule.name, (v) => { rule.name = v; })),
      scaleRuleField("Prefix", text(rule.prefix, (v) => { rule.prefix = v.replace(/\D/g, ""); })),
      scaleRuleField("Item digits", text(String(rule.itemLength), (v) => { rule.itemLength = Number(v); }, "number")),
      scaleRuleField("Value digits", text(String(rule.valueLength), (v) => { rule.valueLength = Number(v); }, "number")),
      scaleRuleField("Value is", select([["weight", "Weight"], ["price", "Price"], ["count", "Piece count"]], rule.kind, (v) => { rule.kind = v as ScaleRuleView["kind"]; })),
      scaleRuleField("Weight unit", select([["g", "Gram"], ["kg", "Kg"]], rule.unit, (v) => { rule.unit = v as ScaleRuleView["unit"]; })),
      scaleRuleField("Decimals", text(String(rule.decimals), (v) => { rule.decimals = Number(v); }, "number")),
      scaleRuleField("ERP barcode starts with", text(rule.lookupPrefix, (v) => { rule.lookupPrefix = v.trim(); })),
      check, remove);
    if (scaleRulesManagedByErp) { row.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select").forEach((el) => { el.disabled = true; }); remove.hidden = true; }
    return row;
  }));
  document.querySelectorAll<HTMLElement>("#scale-add-rule, #scale-save-rules").forEach((el) => { el.hidden = scaleRulesManagedByErp; });
  const note = document.querySelector<HTMLElement>("#scale-message");
  if (note && scaleRulesManagedByErp) { note.textContent = "These rules are set in ERP (Weighing Scale Settings) for every till and update on catalogue sync."; note.classList.remove("error"); }
}
async function loadScaleRulesIntoForm(): Promise<void> {
  const loaded = await window.posAPI.getScaleRules().catch(() => ({ rules: [] as ScaleRuleView[], managedByErp: false }));
  scaleRulesManagedByErp = loaded.managedByErp;
  scaleRulesDraft = loaded.rules.map((rule) => ({ ...rule }));
  renderScaleRules();
}
function initScaleSettings(): void {
  void loadScaleRulesIntoForm();
  const message = (text: string, isError = false) => { const el = document.querySelector<HTMLElement>("#scale-message"); if (el) { el.textContent = text; el.classList.toggle("error", isError); } };
  document.querySelector<HTMLButtonElement>("#scale-add-rule")?.addEventListener("click", () => {
    scaleRulesDraft.push({ name: `Scale ${scaleRulesDraft.length + 1}`, prefix: "20", itemLength: 5, valueLength: 5, kind: "weight", unit: "g", decimals: 0, checkDigit: true, lookupPrefix: "SC" });
    renderScaleRules();
  });
  document.querySelector<HTMLButtonElement>("#scale-save-rules")?.addEventListener("click", async () => {
    const result = await window.posAPI.saveScaleRules(scaleRulesDraft);
    if (result.ok) { scaleRulesDraft = result.rules.map((rule) => ({ ...rule })); renderScaleRules(); message(`Saved ${result.rules.length} scale rule(s).`); } else message(result.error ?? "Could not save scale rules.", true);
  });
  const run = async () => {
    const out = document.querySelector<HTMLElement>("#scale-test-result"); if (!out) return;
    const code = document.querySelector<HTMLInputElement>("#scale-test-input")?.value.trim() ?? "";
    if (!code) { out.textContent = "Enter a barcode to test."; return; }
    const lookup = await window.posAPI.lookupCatalog(code);
    if (lookup.scaleError) out.textContent = `Not usable: ${lookup.scaleError}`;
    else if (lookup.exact?.scaleQuantity) { const q = lookup.exact.scaleQuantity; const price = lookup.exact.sellingPrice === null ? "no price" : `${(q * lookup.exact.sellingPrice).toFixed(2)} ${lookup.exact.currency ?? ""}`; out.textContent = `Scale label: ${lookup.exact.itemName} (${lookup.exact.itemCode}) × ${q} ${lookup.exact.uom} = ${price}. Rules are saved ones — press Save first after editing.`; }
    else if (lookup.exact) out.textContent = `Normal barcode (not a scale label): ${lookup.exact.itemName}.`;
    else out.textContent = "No item found for this barcode.";
  };
  document.querySelector<HTMLButtonElement>("#scale-test-run")?.addEventListener("click", () => void run());
  document.querySelector<HTMLInputElement>("#scale-test-input")?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); void run(); } });
}

function initSettingsSteps(): void {
  document.querySelectorAll<HTMLButtonElement>("[data-settings-step]").forEach((button) => {
    button.addEventListener("click", () => showSettingsStep(button.dataset.settingsStep as SettingsStep));
  });
  document.querySelectorAll<HTMLButtonElement>("[data-settings-back]").forEach((button) => {
    button.addEventListener("click", () => showSettingsStep(SETTINGS_STEPS[Math.max(0, SETTINGS_STEPS.indexOf(settingsStep) - 1)]));
  });
  document.querySelectorAll<HTMLButtonElement>("[data-settings-next]").forEach((button) => {
    button.addEventListener("click", () => {
      if (settingsStep === "connection") { void continueFromConnectionStep(button); return; }
      if (settingsStep === "terminal" && !document.querySelector<HTMLSelectElement>("#pos-profile")?.value) { showSettingsMessage("Select a POS Profile to continue."); return; }
      showSettingsStep(SETTINGS_STEPS[Math.min(SETTINGS_STEPS.length - 1, SETTINGS_STEPS.indexOf(settingsStep) + 1)]);
    });
  });
  // Enter inside an earlier step moves to the next step instead of submitting Save and Complete Setup.
  document.querySelector<HTMLFormElement>("#settings-form")?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target instanceof HTMLElement && event.target.closest("#scale-settings")) { event.preventDefault(); return; } // editing scale rules must not submit Save and Complete Setup
    if (event.key !== "Enter" || isCapacitorRuntime() || settingsStep === "finish" || !(event.target instanceof HTMLInputElement)) return;
    event.preventDefault();
    document.querySelector<HTMLButtonElement>(`[data-settings-panel="${settingsStep}"] [data-settings-next]`)?.click();
  });
  showSettingsStep("connection");
}

function applyColorTheme(theme: string): void {
  document.documentElement.dataset.theme = theme || "warm-market";
}

// Local system printers (no server round-trip) - repopulated whenever the
// Settings screen loads so a newly-attached printer shows up without
// restarting the app. Keeps whatever was already selected/saved even if the
// printer is temporarily offline/not enumerated (rather than silently
// resetting to "System Default" and losing the saved choice).
async function populatePrinterDropdown(savedValue: string): Promise<void> {
  const select = document.querySelector<HTMLSelectElement>("#receipt-printer");
  if (!select) return;
  const printers = await window.posAPI.listPrinters().catch(() => []);
  select.replaceChildren(new Option("System Default (show print dialog)", ""));
  for (const p of printers) select.add(new Option(p.displayName, p.name));
  if (savedValue && !Array.from(select.options).some((o) => o.value === savedValue)) {
    select.add(new Option(`${savedValue} (not currently detected)`, savedValue));
  }
  select.value = savedValue;
}

function populateSettingsForm(settings: RendererSettings): void {
  (document.querySelector<HTMLInputElement>("#erpnext-url") as HTMLInputElement).value = settings.erpnextUrl;
  const apiKeyInput = document.querySelector<HTMLInputElement>("#api-key");
  const apiSecretInput = document.querySelector<HTMLInputElement>("#api-secret");
  if (apiKeyInput) apiKeyInput.value = settings.apiKey;
  if (apiSecretInput) { apiSecretInput.value = ""; apiSecretInput.placeholder = settings.hasApiSecret ? "Saved securely; enter to replace" : "Enter to save"; }
  (document.querySelector<HTMLInputElement>("#terminal-id") as HTMLInputElement).value = settings.terminalId;
  const profileSelect = document.querySelector<HTMLSelectElement>("#pos-profile") as HTMLSelectElement;
  profileSelect.dataset.savedValue = settings.posProfile;
  // Offline-safe: keep the saved profile selectable before the online dropdown (loadPosProfiles) runs,
  // otherwise offline checkout is blocked with "Missing POS Profile". populatePosProfileDropdown rebuilds this when online.
  if (settings.posProfile) {
    if (!Array.from(profileSelect.options).some((o) => o.value === settings.posProfile)) profileSelect.add(new Option(settings.posProfile, settings.posProfile));
    profileSelect.value = settings.posProfile;
  }
  (document.querySelector<HTMLInputElement>("#branch") as HTMLInputElement).value = settings.branch;
  (document.querySelector<HTMLInputElement>("#warehouse") as HTMLInputElement).value = settings.warehouse;
  void populatePrinterDropdown(settings.receiptPrinter);
  const themeSelect = document.querySelector<HTMLSelectElement>("#color-theme");
  if (themeSelect) themeSelect.value = settings.colorTheme || "warm-market";
  applyColorTheme(settings.colorTheme);
}

// Failures used to render in the success (green) colour, e.g. "Authentication failed". Callers stay
// unchanged: the tone is inferred from the wording unless a caller passes it explicitly.
function showSettingsMessage(message: string, isError = /\b(fail(ed|ure)?|invalid|unable|could not|cannot|error|missing|expired|not allowed|denied)\b/i.test(message)): void {
  const messageElement = document.querySelector<HTMLElement>("#settings-message");
  if (messageElement) {
    messageElement.textContent = message;
    messageElement.classList.toggle("error", isError);
  }
}

function showServerStatus(connected: boolean): void {
  const statusElement = document.querySelector<HTMLElement>("#server-status");
  if (statusElement) {
    statusElement.textContent = connected ? "Connected" : "Not Connected";
  }
}

function showLoginResult(message: string): void {
  const resultElement = document.querySelector<HTMLElement>("#login-result");
  if (resultElement) {
    resultElement.textContent = message;
  }
}

function setCashierPinMode(mode: CashierPinMode, message = ""): void {
  cashierPinMode = mode;
  const online = isOnline();
  cashierLoginFormOnline = online;
  setText("#cashier-login-connection", online ? "Online" : "Offline");
  const passwordRow = document.querySelector<HTMLElement>("#cashier-password-row");
  const offlinePinRow = document.querySelector<HTMLElement>("#cashier-offline-pin-row");
  const offlinePinConfirmRow = document.querySelector<HTMLElement>("#cashier-offline-pin-confirm-row");
  const offlineNote = document.querySelector<HTMLElement>("#cashier-offline-note");
  const submitButton = document.querySelector<HTMLButtonElement>("#cashier-login-submit");
  const changeButton = document.querySelector<HTMLButtonElement>("#cashier-pin-change");
  const resetButton = document.querySelector<HTMLButtonElement>("#cashier-pin-reset");
  const msg = document.querySelector<HTMLElement>("#cashier-login-message");
  const pinKeypad = document.querySelector<HTMLElement>("#cashier-pin-keypad");
  const needsPin = !online || mode !== "login";
  if (passwordRow) passwordRow.hidden = !online || isCapacitorRuntime(); // Android signs in with ERP OAuth, never a typed password
  if (offlinePinRow) offlinePinRow.hidden = !needsPin;
  if (offlinePinConfirmRow) offlinePinConfirmRow.hidden = !online || mode === "login";
  // Keypad tracks the same visibility as the offline PIN row — it's an alternate
  // input surface for that same field, not a separate piece of state.
  if (pinKeypad) pinKeypad.hidden = !needsPin;
  if (changeButton) changeButton.hidden = !online;
  if (resetButton) resetButton.hidden = !online;
  if (submitButton) submitButton.textContent = mode === "login" ? "Login" : mode === "setup" ? "Save Offline PIN" : "Change Offline PIN";
  if (offlineNote) {
    offlineNote.textContent = !online
      ? "Use the offline PIN saved after a previous online cashier login."
      : mode === "login"
        ? "Offline PIN is only needed for offline login or when creating/changing the local PIN."
        : "ERP password verifies the cashier online. The Offline Cashier PIN is stored locally as a salted hash.";
  }
  if (msg && message) msg.textContent = message;
  activePinFieldId = "cashier-offline-pin";
  updatePinKeypadDisplay();
}

// --- Numeric PIN keypad -------------------------------------------------
// Writes into whichever of #cashier-offline-pin / #cashier-offline-pin-confirm
// last had focus, so the existing submitCashierLogin()/setCashierPinMode()
// logic (which reads those inputs' .value directly) needs no changes at all.
let activePinFieldId: "cashier-offline-pin" | "cashier-offline-pin-confirm" = "cashier-offline-pin";

function getActivePinInput(): HTMLInputElement | null {
  return document.querySelector<HTMLInputElement>(`#${activePinFieldId}`);
}

function updatePinKeypadDisplay(): void {
  const input = getActivePinInput();
  const dotsEl = document.querySelector<HTMLElement>("#pin-keypad-dots");
  const countEl = document.querySelector<HTMLElement>("#pin-keypad-count");
  const label = document.querySelector<HTMLElement>("#pin-keypad-target-label");
  const len = input?.value.length ?? 0;
  if (dotsEl) {
    dotsEl.replaceChildren(...Array.from({ length: len }, () => {
      const dot = document.createElement("span");
      dot.className = "pin-keypad-dot";
      return dot;
    }));
  }
  if (countEl) countEl.textContent = len ? `${len} digit${len === 1 ? "" : "s"}` : "";
  if (label) label.textContent = activePinFieldId === "cashier-offline-pin-confirm" ? "Entering: Confirm PIN" : "Entering: Offline PIN";
}

function pinKeypadPressDigit(digit: string): void {
  const input = getActivePinInput();
  if (!input || input.value.length >= 12) return;
  input.value += digit;
  updatePinKeypadDisplay();
}

function pinKeypadBackspace(): void {
  const input = getActivePinInput();
  if (!input) return;
  input.value = input.value.slice(0, -1);
  updatePinKeypadDisplay();
}

function pinKeypadClear(): void {
  const input = getActivePinInput();
  if (!input) return;
  input.value = "";
  updatePinKeypadDisplay();
}

function initPinKeypad(): void {
  document.querySelectorAll<HTMLButtonElement>(".pin-keypad-key[data-digit]").forEach((button) => {
    button.addEventListener("click", () => pinKeypadPressDigit(button.dataset.digit ?? ""));
  });
  document.querySelector<HTMLButtonElement>("#pin-keypad-backspace")?.addEventListener("click", pinKeypadBackspace);
  document.querySelector<HTMLButtonElement>("#pin-keypad-clear")?.addEventListener("click", pinKeypadClear);
  document.querySelector<HTMLInputElement>("#cashier-offline-pin")?.addEventListener("focus", () => { activePinFieldId = "cashier-offline-pin"; updatePinKeypadDisplay(); });
  document.querySelector<HTMLInputElement>("#cashier-offline-pin-confirm")?.addEventListener("focus", () => { activePinFieldId = "cashier-offline-pin-confirm"; updatePinKeypadDisplay(); });
  document.querySelector<HTMLInputElement>("#cashier-offline-pin")?.addEventListener("input", updatePinKeypadDisplay);
  document.querySelector<HTMLInputElement>("#cashier-offline-pin-confirm")?.addEventListener("input", updatePinKeypadDisplay);
}

// --- Offline-PIN lockout countdown --------------------------------------
// Purely a display-layer read of the lockout error text main.ts already
// returns (validatePinFormat/ADMIN_PIN_MAX_ATTEMPTS/ADMIN_PIN_LOCK_MS are
// untouched) — no lockout logic changes, just a friendlier countdown instead
// of a static sentence.
let cashierLockoutTimer: number | undefined;

function parseLockoutSeconds(message: string): number | null {
  const secondsMatch = /try again in\s+(\d+)s/i.exec(message);
  if (secondsMatch) return Number(secondsMatch[1]);
  const minutesMatch = /locked for\s+(\d+)\s*minutes?/i.exec(message);
  if (minutesMatch) return Number(minutesMatch[1]) * 60;
  return null;
}

function showLockoutCountdown(message: string): void {
  const lockoutEl = document.querySelector<HTMLElement>("#cashier-login-lockout");
  if (!lockoutEl) return;
  if (cashierLockoutTimer !== undefined) { window.clearInterval(cashierLockoutTimer); cashierLockoutTimer = undefined; }
  let remaining = parseLockoutSeconds(message);
  if (remaining === null) { lockoutEl.hidden = true; return; }
  lockoutEl.hidden = false;
  const tick = () => {
    if (remaining === null || remaining <= 0) {
      lockoutEl.textContent = "You can try again now.";
      if (cashierLockoutTimer !== undefined) { window.clearInterval(cashierLockoutTimer); cashierLockoutTimer = undefined; }
      return;
    }
    lockoutEl.textContent = `Locked — try again in ${remaining}s`;
    remaining -= 1;
  };
  tick();
  cashierLockoutTimer = window.setInterval(tick, 1000);
}

async function showCashierLogin(message = ""): Promise<void> {
  const settings = await window.posAPI.loadSettings().catch(() => null);
  const online = isOnline();
  const remembered = await window.posAPI.getRememberedCashiers().catch(() => []);
  const usernameInput = document.querySelector<HTMLInputElement>("#cashier-username");
  const passwordInput = document.querySelector<HTMLInputElement>("#cashier-password");
  const useOAuth = online && isCapacitorRuntime();
  const usernameRow = usernameInput?.closest<HTMLElement>("label");
  const passwordRow = passwordInput?.closest<HTMLElement>("label");
  if (usernameRow) usernameRow.hidden = useOAuth;
  if (passwordRow) passwordRow.hidden = useOAuth;
  const loginButton = document.querySelector<HTMLButtonElement>("#cashier-login-submit");
  if (loginButton) loginButton.textContent = useOAuth ? "Sign in with ERP" : "Login";
  const options = document.querySelector<HTMLDataListElement>("#cashier-email-options");
  if (options) options.replaceChildren(...remembered.map((email) => {
    const option = document.createElement("option");
    option.value = email;
    return option;
  }));
  const usernamePrefilled = Boolean(usernameInput && !usernameInput.value && remembered[0]);
  if (usernameInput && !usernameInput.value && remembered[0]) usernameInput.value = remembered[0];
  setText("#cashier-login-terminal", settings?.terminalId ?? "");
  setText("#cashier-login-profile", settings?.posProfile ?? "");
  setText("#cashier-login-connection", online ? "Online" : "Offline");
  const msg = document.querySelector<HTMLElement>("#cashier-login-message");
  if (msg) msg.textContent = message || (online ? "Enter ERP cashier credentials." : "Enter cashier username and offline PIN.");
  showLockoutCountdown("");
  setCashierPinMode(online ? "login" : "login");
  showScreen("cashier-login");
  // Offline restart with a remembered cashier: username is already correct, so
  // skip straight to the PIN field instead of forcing a redundant click/tab
  // through a field that rarely needs retyping (still requires the PIN itself).
  const offlinePinInput = document.querySelector<HTMLInputElement>("#cashier-offline-pin");
  const fastPathTarget = !online && usernamePrefilled ? offlinePinInput : usernameInput;
  window.setTimeout(() => fastPathTarget?.focus(), 0);
}

// Says exactly which offline essentials are missing on this till and what fixes it, instead of the
// old generic "requires cached POS configuration, payment methods, item data and customer data".
async function offlineCacheMissingMessage(): Promise<string> {
  const [settings, totals, customers] = await Promise.all([
    window.posAPI.loadSettings().catch(() => null),
    window.posAPI.getCatalogTotals().catch(() => ({ items: 0, prices: 0, barcodes: 0, stockRows: 0, lastSynced: null })),
    window.posAPI.getCustomerSyncState().catch(() => ({ count: 0, lastSynced: null }))
  ]);
  const missing = [`POS configuration${settings?.posProfile ? ` for "${settings.posProfile}"` : ""}`];
  if (!totals.items || !totals.prices) missing.push("items/prices");
  if (!customers.count) missing.push("customers");
  return `Offline selling is not ready on this till: ${missing.join(", ")} not saved yet. Connect to the internet once and let setup finish syncing; after that this till can sell offline.`;
}

async function continueAfterCashierLogin(): Promise<void> {
  const progress = document.querySelector<HTMLElement>("#startup-progress");
  if (!isOnline()) {
    const cachedCfg = await window.posAPI.getCachedPosConfiguration();
    if (!cachedCfg) {
      setOverallBadge("Cached Data Missing", "err");
      if (progress) progress.textContent = "Cached POS configuration missing";
      const msg = document.querySelector<HTMLElement>("#cashier-login-message");
      if (msg) msg.textContent = await offlineCacheMissingMessage();
      return;
    }
    showPosConfigurationSummary(cachedCfg);
    await loadCachedPosSession();
    await seedSessionFromCache();
    await seedDefaultCustomerFromConfig(cachedCfg, true);
    updatePosHeader(); setupCompleted = true;
    await markDataAvailabilityFromCache(); startBackgroundSync(); void renderSyncStatus(); void updateOfflineUi();
    setOverallBadge("Ready Using Cached Data", "warn");
    if (progress) progress.textContent = "Offline - using cached data";
    showScreen("pos");
    return;
  }
  if (isCapacitorRuntime()) { await runPosBootstrap("oauth-cashier-login"); return; }
  // Online desktop path skips re-running profile load; still force-seed the POS
  // Profile default customer so the bill is never left without one after login.
  const cfg = await window.posAPI.getCachedPosConfiguration().catch(() => null);
  if (cfg?.defaultCustomer) await seedDefaultCustomerFromConfig(cfg, !selectedCustomer);
  else if (!selectedCustomer) {
    const profileCustomer = document.querySelector<HTMLElement>("#profile-customer")?.textContent?.trim() || "";
    if (profileCustomer && profileCustomer !== "—") {
      await seedDefaultCustomerFromConfig({ defaultCustomer: profileCustomer } as PosConfigurationSummary, true);
    }
  }
  const ok = await validateSession("cashier-login");
  if (sessionCheckUnanswered && !isOnline()) { await continueAfterCashierLogin(); return; } // now takes the offline path above
  updatePosHeader(); setupCompleted = true;
  void markDataAvailabilityFromCache(); startBackgroundSync(); void renderSyncStatus(); void updateOfflineUi();
  if (ok) { setStep("session", isPreviousDateSession() ? "warning" : "complete"); setOverallBadge(isPreviousDateSession() ? "Close Previous Shift" : "POS Ready", isPreviousDateSession() ? "warn" : "ok"); if (progress) progress.textContent = isPreviousDateSession() ? "Previous date shift is still open" : "Ready"; showScreen("pos"); }
  else if (sessionCheckUnanswered) { setStep("session", "warning"); setOverallBadge("Shift Not Confirmed", "warn"); if (progress) progress.textContent = sessionCheckProblem(); showScreen("pos"); showSessionProblem(); }
    else if (!sessionHasEntry) { setStep("session", "warning"); setOverallBadge("Start Shift Required", "info"); if (progress) progress.textContent = "No active POS Opening Entry"; void showStartShift(); }
  else { setStep("session", "failed"); setOverallBadge("Action Required", "err"); if (progress) progress.textContent = sessionState.reason; showScreen("pos"); showSessionInvalid(sessionState.reason); }
}

async function submitCashierLogin(): Promise<void> {
  const usernameInput = document.querySelector<HTMLInputElement>("#cashier-username");
  const passwordInput = document.querySelector<HTMLInputElement>("#cashier-password");
  const offlinePinInput = document.querySelector<HTMLInputElement>("#cashier-offline-pin");
  const offlinePinConfirmInput = document.querySelector<HTMLInputElement>("#cashier-offline-pin-confirm");
  const button = document.querySelector<HTMLButtonElement>("#cashier-login-submit");
  const msg = document.querySelector<HTMLElement>("#cashier-login-message");
  const username = usernameInput?.value.trim() ?? "";
  const password = passwordInput?.value ?? "";
  const offlinePin = offlinePinInput?.value ?? "";
  const offlinePinConfirm = offlinePinConfirmInput?.value ?? "";
  const online = cashierLoginFormOnline;
  const useOAuth = online && isCapacitorRuntime();
  const sendPin = online && cashierPinMode !== "login";
  if (!useOAuth && !username) { if (msg) msg.textContent = "Enter cashier username."; return; }
  if (online && !useOAuth && !password) { if (msg) msg.textContent = "Enter cashier username and password."; return; }
  if (sendPin && !offlinePin) { if (msg) msg.textContent = "Enter and confirm the Offline Cashier PIN."; return; }
  if (sendPin && offlinePin !== offlinePinConfirm) { if (msg) msg.textContent = "Offline Cashier PIN confirmation does not match."; return; }
  if (!online && !offlinePin) { if (msg) msg.textContent = "Enter cashier username and offline PIN."; return; }
  if (button) button.disabled = true;
  if (msg) msg.textContent = useOAuth ? "Opening secure ERP sign in…" : online ? "Verifying cashier..." : "Checking offline cashier PIN...";
  try {
    const result = online
      ? await window.posAPI.cashierLogin({ username, password, offlinePin: sendPin ? offlinePin : "", offlinePinConfirm: sendPin ? offlinePinConfirm : "" })
      : await window.posAPI.cashierOfflineLogin({ username, pin: offlinePin });
    if (passwordInput) passwordInput.value = "";
    if (offlinePinInput) offlinePinInput.value = "";
    if (offlinePinConfirmInput) offlinePinConfirmInput.value = "";
    updatePinKeypadDisplay();
    if (result.requirePinSetup && !result.success) {
      // Username/password already verified server-side to get here - restore the
      // password the cashier just typed (cleared above) so they only need to add
      // PIN+confirm and resubmit, instead of retyping the whole form from scratch.
      if (passwordInput) passwordInput.value = password;
      setCashierPinMode("setup", result.error ?? "Create Offline Cashier PIN once for this cashier.");
      document.querySelector<HTMLInputElement>("#cashier-offline-pin")?.focus();
      return;
    }
    if (!result.success) {
      // ERP dropped between opening the form and submitting: switch to the offline PIN form instead of
      // leaving the cashier retrying a password login that cannot reach the server.
      if (online && /^Cashier login failed: /.test(result.error ?? "") && !(await window.posAPI.testServer().catch(() => ({ connected: false }))).connected) {
        markServerOffline();
        await showCashierLogin("ERP is not reachable. Login with your offline PIN to keep selling.");
        return;
      }
      if (msg) msg.textContent = result.error ?? "Cashier login failed."; showLockoutCountdown(result.error ?? ""); return;
    }
    const selectedProfile = document.querySelector<HTMLSelectElement>("#pos-profile")?.value ?? "";
    if (result.allowedPosProfiles.length && selectedProfile && !result.allowedPosProfiles.includes(selectedProfile)) {
      if (msg) msg.textContent = `Cashier is not allowed for POS Profile ${selectedProfile}.`;
      return;
    }
    cashierSession = { ...result, loginTime: new Date().toISOString() };
    cashierPinMode = "login";
    if (msg) msg.textContent = result.offlineLogin
      ? "Offline cashier login active — sales will be queued until ERP is online."
      : `Logged in as ${cashierDisplay()}${result.offlineCached ? " and saved offline PIN." : ""}.`;
    updatePosHeader();
    await continueAfterCashierLogin();
  } finally {
    if (passwordInput) passwordInput.value = "";
    if (offlinePinInput) offlinePinInput.value = "";
    if (offlinePinConfirmInput) offlinePinConfirmInput.value = "";
    if (button) button.disabled = false;
  }
}

function markServerOffline(): void {
  const status = document.querySelector<HTMLElement>("#pos-server-status"); if (status) status.textContent = "Offline";
  prevServerConnected = false; setOnlineIndicator(false); showServerStatus(false); void updateOfflineUi();
}

// Re-render the cashier login form when the health poll sees ERP go down or come back while it is open,
// so the password / offline-PIN fields always match the path submit will take.
function syncCashierLoginConnection(): void {
  const screen = document.querySelector<HTMLElement>("#cashier-login-screen");
  if (!screen || screen.hidden || isOnline() === cashierLoginFormOnline) return;
  if (document.querySelector<HTMLButtonElement>("#cashier-login-submit")?.disabled) return; // login in flight
  void showCashierLogin(isOnline() ? "ERP is online again. Enter ERP cashier credentials." : "ERP is not reachable. Enter cashier username and offline PIN.");
}

function logoutCashier(): void {
  cashierSession = null;
  updatePosHeader();
  void showCashierLogin("Cashier logged out. Local cache and queued sales are preserved.");
}

function showPosProfile(profile: PosProfileDetails | null, error: string | null = null): void {
  const detailsElement = document.querySelector<HTMLElement>("#pos-profile-details");
  if (!profile || !detailsElement) {
    if (detailsElement) {
      detailsElement.hidden = true;
    }
    showSettingsMessage(error ? `POS Profile Load Failed: ${error}` : "POS Profile Load Failed");
    return;
  }

  const values: Record<string, string> = {
    "#profile-company": profile.company,
    "#profile-warehouse": profile.warehouse,
    "#profile-customer": profile.customer,
    "#profile-price-list": profile.priceList,
    "#profile-currency": profile.currency,
    "#profile-payment-count": String(profile.paymentMethodsCount)
  };

  for (const [selector, value] of Object.entries(values)) {
    const field = document.querySelector<HTMLElement>(selector);
    if (field) {
      field.textContent = value || "—";
    }
  }

  const branchInput = document.querySelector<HTMLInputElement>("#branch");
  if (branchInput) {
    branchInput.value = profile.branch;
  }

  detailsElement.hidden = false;
  showSettingsMessage(profile.branch ? "" : "Branch not configured in POS Profile");
}

async function loadSettingsIntoForm(): Promise<void> {
  try {
    const settings = await window.posAPI.loadSettings();
    populateSettingsForm(settings);
    showSettingsMessage("Settings Loaded");
  } catch {
    showSettingsMessage("Unable to load settings");
  }
}

async function populatePosProfileDropdown(): Promise<void> {
  const select = document.querySelector<HTMLSelectElement>("#pos-profile");
  if (!select) {
    return;
  }

  const result = await window.posAPI.loadPosProfiles();
  if (!result.success) {
    throw new Error(result.error ?? "Unable to load POS Profiles");
  }

  const savedValue = select.dataset.savedValue ?? select.value;
  select.replaceChildren();

  if (result.profiles.length !== 1) {
    select.add(new Option("Select a POS Profile", ""));
  }

  for (const profile of result.profiles) {
    const details = [profile.company, profile.warehouse].filter(Boolean).join(" · ");
    select.add(new Option(details ? `${profile.name} — ${details}` : profile.name, profile.name));
  }

  if (result.profiles.length === 1) {
    select.value = result.profiles[0].name;
  } else if (result.profiles.some((profile) => profile.name === savedValue)) {
    select.value = savedValue;
  }

  if (select.value) {
    await window.posAPI.saveSettings(getSettingsFromForm());
  }
  showSettingsMessage(result.profiles.length ? "POS Profiles Loaded" : "No POS Profiles available");
}

function adminMessage(id: string, text: string): void {
  const el = document.querySelector<HTMLElement>(id);
  if (el) el.textContent = text;
}

// Resetting a specific cashier's forgotten Offline PIN: a supervisor verifies
// their own ERP credentials (never the cashier's) to authorize it. This
// is the one remaining PIN concept that needs supervisor sign-off - Settings
// access (requestSettingsAuthorization, below) and shift start/close
// (cashierSession.canStartShift/canCloseShift) no longer go through any PIN
// at all.
async function requestSupervisorPinSetup(action: "reset_pin", cashierUser: string): Promise<boolean> {
  const dialog = document.querySelector<HTMLDialogElement>("#admin-supervisor-dialog");
  const title = document.querySelector<HTMLElement>("#admin-supervisor-title");
  const note = document.querySelector<HTMLElement>("#admin-supervisor-note");
  const form = document.querySelector<HTMLFormElement>("#admin-supervisor-form");
  if (!dialog || !form) return false;
  const label = "Offline Cashier PIN";
  if (!navigator.onLine) {
    await appAlert(`${label} reset requires an online connection and authorized ERP supervisor credentials.`);
    return false;
  }
  if (title) title.textContent = `Reset ${label} for ${cashierUser}`;
  if (note) note.textContent = `A supervisor verifies their own ERP credentials to reset ${cashierUser}'s Offline Cashier PIN - ${cashierUser}'s own password is not needed.`;
  ["#admin-new-pin","#admin-confirm-pin"].forEach((id)=>{const input=document.querySelector<HTMLInputElement>(id);if(input)input.value="";});
  prepareSupervisorCredentialFields("#admin-supervisor-user", "#admin-supervisor-password");
  adminMessage("#admin-supervisor-message", "");
  return new Promise((resolve) => {
    const cleanup = () => { form.onsubmit = null; resolve(false); };
    document.querySelector<HTMLButtonElement>("#admin-supervisor-cancel")!.onclick = () => { dialog.close(); cleanup(); };
    form.onsubmit = async (event) => {
      event.preventDefault();
      const username = document.querySelector<HTMLInputElement>("#admin-supervisor-user")?.value.trim() ?? "";
      const passwordInput = document.querySelector<HTMLInputElement>("#admin-supervisor-password");
      const password = passwordInput?.value ?? "";
      const pinInput = document.querySelector<HTMLInputElement>("#admin-new-pin");
      const confirmInput = document.querySelector<HTMLInputElement>("#admin-confirm-pin");
      const pin = pinInput?.value ?? "";
      const confirmPin = confirmInput?.value ?? "";
      adminMessage("#admin-supervisor-message", "Verifying supervisor...");
      const auth = await window.posAPI.authorizeAdminAction({ username, password, action, cashierUser });
      if (passwordInput) passwordInput.value = "";
      if (!auth.ok) { adminMessage("#admin-supervisor-message", auth.error ?? "Supervisor authorization failed."); return; }
      const saved = await window.posAPI.resetCashierOfflinePin({ cashierUser, token: auth.token, pin, confirmPin });
      if (pinInput) pinInput.value = "";
      if (confirmInput) confirmInput.value = "";
      if (!saved.ok) { adminMessage("#admin-supervisor-message", saved.error ?? `Unable to save ${label}.`); return; }
      saveLastSupervisorUser(username);
      dialog.close();
      form.onsubmit = null;
      resolve(true);
    };
    dialog.showModal();
  });
}

// Settings always requires a fresh username+password check (server-side role
// check via the "change_credentials" admin action) rather than a stored PIN -
// deliberately NOT based on inspecting cashierSession.roles client-side,
// since the same role (e.g. System Manager) can also be what grants a
// regular cashier canCloseShift; being logged in as that cashier must never
// silently unlock Settings too. This is always a separate, explicit step.
async function requestSettingsAuthorization(): Promise<boolean> {
  const dialog = document.querySelector<HTMLDialogElement>("#settings-auth-dialog");
  const form = document.querySelector<HTMLFormElement>("#settings-auth-form");
  if (!dialog || !form) return false;
  if (!navigator.onLine) { await appAlert("Settings requires an online connection to verify your ERP account."); return false; }
  prepareSupervisorCredentialFields("#settings-auth-user", "#settings-auth-password");
  adminMessage("#settings-auth-message", "");
  return new Promise((resolve) => {
    const cleanup = () => { form.onsubmit = null; resolve(false); };
    document.querySelector<HTMLButtonElement>("#settings-auth-cancel")!.onclick = () => { dialog.close(); cleanup(); };
    form.onsubmit = async (event) => {
      event.preventDefault();
      const username = document.querySelector<HTMLInputElement>("#settings-auth-user")?.value.trim() ?? "";
      const passwordInput = document.querySelector<HTMLInputElement>("#settings-auth-password");
      const password = passwordInput?.value ?? "";
      adminMessage("#settings-auth-message", "Verifying...");
      const auth = await window.posAPI.authorizeAdminAction({ username, password, action: "change_credentials" });
      if (passwordInput) passwordInput.value = "";
      if (!auth.ok) { adminMessage("#settings-auth-message", auth.error ?? "Settings authorization failed."); return; }
      saveLastSupervisorUser(username);
      dialog.close();
      form.onsubmit = null;
      resolve(true);
    };
    dialog.showModal();
  });
}

// For the three entry points reached while a cashier session already exists
// (start-shift screen, POS header gear icon, session-invalid overlay) -
// still always prompts fresh credentials, same as requestSettingsAuthorization,
// rather than trusting the existing session's role for the reason above.
async function openSettingsIfAuthorized(): Promise<void> {
  if (await requestSettingsAuthorization()) showScreen("settings");
}

// Remembers the last successful supervisor username across auth dialogs so
// repeated step-ups only require retyping the password. Password is never stored.
const LAST_SUPERVISOR_USER_KEY = "pos.lastSupervisorUsername";
function loadLastSupervisorUser(): string {
  try { return localStorage.getItem(LAST_SUPERVISOR_USER_KEY)?.trim() ?? ""; } catch { return ""; }
}
function saveLastSupervisorUser(username: string): void {
  try { if (username) localStorage.setItem(LAST_SUPERVISOR_USER_KEY, username); } catch { /* ignore */ }
}
function prepareSupervisorCredentialFields(userSelector: string, passwordSelector: string): void {
  const userInput = document.querySelector<HTMLInputElement>(userSelector);
  const passwordInput = document.querySelector<HTMLInputElement>(passwordSelector);
  const lastUser = loadLastSupervisorUser();
  if (userInput) userInput.value = lastUser;
  if (passwordInput) passwordInput.value = "";
  window.setTimeout(() => {
    if (lastUser) passwordInput?.focus();
    else userInput?.focus();
  }, 0);
}

// Generic "a POS Supervisor must authorize this" gate for close_shift,
// void_item, clear_cart, and refund - same dialog-driven pattern as
// requestSettingsAuthorization above, generalized to a parameterized action
// and returning the raw token. Password is always fresh; username may be
// prefilled from the last successful supervisor login on this terminal.
const SUPERVISOR_ACTION_COPY: Record<"close_shift" | "void_item" | "clear_cart" | "refund", { title: string; note: string }> = {
  close_shift: { title: "Supervisor Authorization — Close Shift", note: "This cashier is not permitted to close the shift. A POS Supervisor must enter their ERP credentials to authorize it." },
  void_item: { title: "Supervisor Authorization — Void Item", note: "This cashier is not permitted to void items. A POS Supervisor must enter their ERP credentials to authorize removing this item." },
  clear_cart: { title: "Supervisor Authorization — Clear Cart", note: "This cashier is not permitted to clear the full cart. A POS Supervisor must enter their ERP credentials to authorize abandoning this bill." },
  refund: { title: "Supervisor Authorization — Refund", note: "This cashier is not permitted to refund. A POS Supervisor must enter their ERP credentials to authorize this return." },
};
async function requestSupervisorActionAuthorization(action: "close_shift" | "void_item" | "clear_cart" | "refund"): Promise<{ ok: boolean; token: string; user: string }> {
  const dialog = document.querySelector<HTMLDialogElement>("#supervisor-action-dialog");
  const form = document.querySelector<HTMLFormElement>("#supervisor-action-form");
  if (!dialog || !form) return { ok: false, token: "", user: "" };
  if (!navigator.onLine) { await appAlert("Online connection required for supervisor authorization."); return { ok: false, token: "", user: "" }; }
  const copy = SUPERVISOR_ACTION_COPY[action];
  setText("#supervisor-action-title", copy.title);
  setText("#supervisor-action-note", copy.note);
  prepareSupervisorCredentialFields("#supervisor-action-user", "#supervisor-action-password");
  adminMessage("#supervisor-action-message", "");
  return new Promise((resolve) => {
    const cleanup = () => { form.onsubmit = null; resolve({ ok: false, token: "", user: "" }); };
    document.querySelector<HTMLButtonElement>("#supervisor-action-cancel")!.onclick = () => { dialog.close(); cleanup(); };
    form.onsubmit = async (event) => {
      event.preventDefault();
      const username = document.querySelector<HTMLInputElement>("#supervisor-action-user")?.value.trim() ?? "";
      const passwordInput = document.querySelector<HTMLInputElement>("#supervisor-action-password");
      const password = passwordInput?.value ?? "";
      adminMessage("#supervisor-action-message", "Verifying...");
      const auth = await window.posAPI.authorizeAdminAction({ username, password, action });
      if (passwordInput) passwordInput.value = "";
      if (!auth.ok) { adminMessage("#supervisor-action-message", auth.error ?? "Supervisor authorization failed."); return; }
      saveLastSupervisorUser(username);
      dialog.close();
      form.onsubmit = null;
      resolve({ ok: true, token: auth.token, user: username });
    };
    dialog.showModal();
  });
}

// Offline twin of the supervisor dialog: same form, but checks the supervisor's Offline POS PIN
// against hashes synced from ERP. Resolves the approving supervisor's user, or "" when cancelled.
async function requestOfflineSupervisorPin(action: "void_item" | "clear_cart"): Promise<string> {
  const dialog = document.querySelector<HTMLDialogElement>("#supervisor-action-dialog");
  const form = document.querySelector<HTMLFormElement>("#supervisor-action-form");
  const secretLabel = document.querySelector<HTMLInputElement>("#supervisor-action-password")?.closest("label");
  if (!dialog || !form) return "";
  const labelText = secretLabel?.firstChild;
  const restoreLabel = () => { if (labelText) labelText.textContent = "ERP Password"; };
  if (labelText) labelText.textContent = "Offline Supervisor PIN";
  setText("#supervisor-action-title", action === "void_item" ? "Offline Supervisor PIN — Void Item" : "Offline Supervisor PIN — Clear Cart");
  setText("#supervisor-action-note", "ERP is offline. A POS Supervisor must enter their username and Offline POS PIN (set on their ERP User page).");
  prepareSupervisorCredentialFields("#supervisor-action-user", "#supervisor-action-password");
  adminMessage("#supervisor-action-message", "");
  return new Promise((resolve) => {
    let settled = false;
    const finish = (user: string) => { if (settled) return; settled = true; form.onsubmit = null; restoreLabel(); resolve(user); };
    // Escape closes the dialog without the Cancel button; still restore the label and resolve.
    dialog.addEventListener("close", () => finish(""), { once: true });
    document.querySelector<HTMLButtonElement>("#supervisor-action-cancel")!.onclick = () => { dialog.close(); finish(""); };
    form.onsubmit = async (event) => {
      event.preventDefault();
      const username = document.querySelector<HTMLInputElement>("#supervisor-action-user")?.value.trim() ?? "";
      const pinInput = document.querySelector<HTMLInputElement>("#supervisor-action-password");
      const pin = pinInput?.value.trim() ?? "";
      if (pinInput) pinInput.value = "";
      const result = await window.posAPI.verifyOfflineSupervisorPin({ username, pin, action });
      if (!result.ok) { adminMessage("#supervisor-action-message", result.error ?? "Offline supervisor PIN was not accepted."); return; }
      saveLastSupervisorUser(username);
      finish(result.user);
      dialog.close();
    };
    dialog.showModal();
  });
}

function initializeRenderer(): void {
  void initializeWindowControls();
  void showDatabaseStatus();
  void loadPosProfileCacheStatus();
  void loadSettingsIntoForm();
  void loadCachedPosConfiguration();
  void refreshItemSearchSetting();
  void loadCachedPosSession();
  void window.posAPI.getCatalogTotals().then(showCatalogTotals);
  window.posAPI.onCatalogProgress(showCatalogProgress);
  void window.posAPI.loadCart().then((state) => { cartLines = state.lines; selectedCartIndex = cartLines.length ? 0 : -1; renderCart(); focusCart(); }); void window.posAPI.loadBenefitsDraft().then((draft) => { if(draft) appliedBenefits = normalizeBenefits(draft); }); void window.posAPI.getTerminalInvoiceId().then((id)=>{terminalInvoiceId=id;}); window.posAPI.onCompleteSaleShortcut(()=>void submitCurrentSale());
  window.posAPI.onFocusScanner(() => focusCart(true));
  void renderSyncStatus();
  void runPosBootstrap("startup");
  window.addEventListener("online", () => { scheduleCartPreview(); void syncVoucherRules(); void backgroundSyncTick(); void syncQueueNow(); });
  document.querySelector<HTMLButtonElement>("#retry-startup")?.addEventListener("click", () => void runPosBootstrap("retry"));
  document.querySelector<HTMLFormElement>("#cashier-login-form")?.addEventListener("submit", (event) => { event.preventDefault(); void submitCashierLogin(); });
  initPinKeypad();
  initSettingsSteps();
  initScaleSettings();
  document.querySelector<HTMLButtonElement>("#cashier-pin-change")?.addEventListener("click", () => setCashierPinMode("change", "Enter ERP password, then enter and confirm the new Offline Cashier PIN."));
  document.querySelector<HTMLButtonElement>("#cashier-pin-reset")?.addEventListener("click", () => {
    const cashierUser = document.querySelector<HTMLInputElement>("#cashier-username")?.value.trim() ?? "";
    const msg = document.querySelector<HTMLElement>("#cashier-login-message");
    if (!cashierUser) { if (msg) msg.textContent = "Enter the cashier's username above first, then Reset Offline PIN."; return; }
    // Supervisor-authorized: unlike "Change", this cashier doesn't need to know/enter
    // their own ERP password - a supervisor authorizes the reset instead.
    void requestSupervisorPinSetup("reset_pin", cashierUser).then((ok) => {
      if (ok) setCashierPinMode("login", `Offline PIN reset for ${cashierUser}. They can now log in offline with the new PIN.`);
    });
  });
  document.querySelector<HTMLButtonElement>("#cashier-login-settings")?.addEventListener("click", () => void openSettingsIfAuthorized());
  document.querySelector<HTMLButtonElement>("#cashier-login-retry")?.addEventListener("click", () => void runPosBootstrap("cashier-login-retry"));
  // Deliberately ungated (no admin PIN, no cashier login): the full Settings
  // screen behind #cashier-login-settings requires an admin PIN, but setting
  // one up (when none exists yet) itself requires reaching the ERP server
  // to verify a supervisor — a deadlock on a brand-new terminal with no
  // server URL saved yet, or one saved with a typo. This is the escape hatch.
  document.querySelector<HTMLButtonElement>("#cashier-login-quick-connect")?.addEventListener("click", async () => {
    const current = await window.posAPI.loadSettings();
    const urlInput = document.querySelector<HTMLInputElement>("#quick-connect-url");
    const keyInput = document.querySelector<HTMLInputElement>("#quick-connect-api-key");
    const secretInput = document.querySelector<HTMLInputElement>("#quick-connect-api-secret");
    if (urlInput) urlInput.value = current.erpnextUrl ?? "";
    if (keyInput) keyInput.value = current.apiKey ?? "";
    if (secretInput) secretInput.value = "";
    const msg = document.querySelector<HTMLElement>("#quick-connect-message");
    if (msg) msg.textContent = "";
    document.querySelector<HTMLDialogElement>("#quick-connect-dialog")?.showModal();
    window.setTimeout(() => urlInput?.focus(), 0);
  });
  document.querySelector<HTMLButtonElement>("#quick-connect-cancel")?.addEventListener("click", () => document.querySelector<HTMLDialogElement>("#quick-connect-dialog")?.close());
  document.querySelector<HTMLFormElement>("#quick-connect-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const msg = document.querySelector<HTMLElement>("#quick-connect-message");
    const button = document.querySelector<HTMLButtonElement>("#quick-connect-save");
    const url = document.querySelector<HTMLInputElement>("#quick-connect-url")?.value.trim() ?? "";
    const apiKey = document.querySelector<HTMLInputElement>("#quick-connect-api-key")?.value.trim() ?? "";
    const apiSecret = document.querySelector<HTMLInputElement>("#quick-connect-api-secret")?.value ?? "";
    if (!url || !apiKey) { if (msg) msg.textContent = "Server URL and API Key are required."; return; }
    if (button) button.disabled = true;
    if (msg) msg.textContent = "Saving...";
    try {
      // Merge onto the full current settings (not just these 3 fields) so a
      // quick URL fix here can't silently wipe out posProfile/branch/warehouse
      // that were already configured. terminalId is passed through unchanged —
      // it's server-derived (from the assigned POS Profile), not user-editable here.
      const current = await window.posAPI.loadSettings();
      await window.posAPI.saveSettings({
        erpnextUrl: url,
        apiKey,
        apiSecret,
        terminalId: current.terminalId ?? "",
        posProfile: current.posProfile ?? "",
        branch: current.branch ?? "",
        warehouse: current.warehouse ?? "",
        receiptPrinter: current.receiptPrinter ?? "",
        colorTheme: current.colorTheme ?? "warm-market"
      });
      document.querySelector<HTMLDialogElement>("#quick-connect-dialog")?.close();
      await runPosBootstrap("quick-connect");
    } catch (error) {
      if (msg) msg.textContent = error instanceof Error ? error.message : "Failed to save server connection.";
    } finally {
      if (button) button.disabled = false;
    }
  });
  document.querySelector<HTMLButtonElement>("#complete-setup")?.addEventListener("click", (e) => { /* form submit handles save + bootstrap */ void e; });
  document.querySelector<HTMLButtonElement>("#refresh-config")?.addEventListener("click", () => void syncConfigNow());
  document.querySelector<HTMLButtonElement>("#start-shift")?.addEventListener("click", () => {
    if (!cashierSession?.canStartShift) { void appAlert("Your account is not permitted to start a shift."); return; }
    void startShift();
  });
  document.querySelector<HTMLButtonElement>("#start-shift-refresh")?.addEventListener("click", () => void refreshFromStartShift());
  document.querySelector<HTMLButtonElement>("#start-shift-cancel")?.addEventListener("click", () => void goToPos());
  document.querySelector<HTMLButtonElement>("#start-shift-settings")?.addEventListener("click", () => void openSettingsIfAuthorized());
  // Close Shift + Shift History actions. canCloseShift is no longer checked
  // here - showCloseShift/submitCloseShift handle it themselves (supervisor
  // step-up when the active session isn't privileged), so a POS User must
  // actually be able to reach the screen and attempt the prompt rather than
  // being turned away at the button before ever seeing it.
  document.querySelector<HTMLButtonElement>("#pos-close-shift")?.addEventListener("click", () => void showCloseShift());
  document.querySelector<HTMLButtonElement>("#cashier-logout")?.addEventListener("click", () => { if (txnInProgress()) { cartMessage("Finish the current payment/refund before switching cashier."); return; } logoutCashier(); });
  document.querySelector<HTMLButtonElement>("#pos-sync-queue")?.addEventListener("click", () => void syncQueueNow(true));
  void updateOfflineUi();
  const countFormElement = document.querySelector<HTMLFormElement>("#count-form");
  countFormElement?.addEventListener("input", () => void readShiftCount());
  countFormElement?.addEventListener("submit", (e) => { e.preventDefault(); void submitShiftCount(); });
  // Enter moves to the next box, so a half-typed count is never submitted by the Enter key.
  countFormElement?.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !(e.target instanceof HTMLInputElement)) return;
    e.preventDefault();
    const inputs = [...countFormElement.querySelectorAll<HTMLInputElement>("input")];
    (inputs[inputs.indexOf(e.target) + 1] ?? document.querySelector<HTMLElement>("#count-submit"))?.focus();
  });
  document.querySelector<HTMLButtonElement>("#count-add-expense")?.addEventListener("click", () => {
    const row = expenseRow(null); document.querySelector("#count-other-expenses")!.append(row); row.querySelector("input")?.focus();
  });
  document.querySelector<HTMLButtonElement>("#count-back")?.addEventListener("click", () => showScreen("pos"));
  document.querySelector<HTMLButtonElement>("#count-logout")?.addEventListener("click", () => logoutCashier());
  document.querySelector<HTMLButtonElement>("#count-print")?.addEventListener("click", () => void printShiftCount(shiftCountSent, `${document.querySelector("#count-till")?.textContent ?? ""}, ${document.querySelector("#count-cashier")?.textContent ?? ""}`));
  document.querySelector<HTMLButtonElement>("#close-shift-back")?.addEventListener("click", () => showScreen("pos"));
  document.querySelector<HTMLButtonElement>("#close-shift-cancel")?.addEventListener("click", () => showScreen("pos"));
  document.querySelector<HTMLButtonElement>("#close-shift-submit")?.addEventListener("click", () => void submitCloseShift());
  document.querySelector<HTMLButtonElement>("#close-shift-print")?.addEventListener("click", () => void printShiftSummary());
  document.querySelector<HTMLButtonElement>("#close-shift-hold")?.addEventListener("click", () => void holdCurrentSale());
  document.querySelector<HTMLButtonElement>("#open-shift-history")?.addEventListener("click", () => void openShiftHistory());
  document.querySelector<HTMLButtonElement>("#shift-history-back")?.addEventListener("click", () => { if (shiftClosed) void showStartShift(); else void goToPos(); });
  document.querySelector<HTMLButtonElement>("#open-settings")?.addEventListener("click", () => void openSettingsIfAuthorized());
  document.querySelector<HTMLButtonElement>("#back-to-pos")?.addEventListener("click", () => void goToPos());
  // Session-invalid overlay actions (non-destructive — cart/customer/payment preserved).
  document.querySelector<HTMLButtonElement>("#session-refresh")?.addEventListener("click", () => void revalidateLive("refresh"));
  document.querySelector<HTMLButtonElement>("#session-switch")?.addEventListener("click", () => void switchToActiveShift());
  document.querySelector<HTMLButtonElement>("#session-go-shift")?.addEventListener("click", () => { clearSessionInvalid(); void showStartShift(); });
  document.querySelector<HTMLButtonElement>("#session-open-settings")?.addEventListener("click", () => void (async () => {
    if (!(await requestSettingsAuthorization())) return;
    clearSessionInvalid();
    showScreen("settings");
  })());
  // Revalidate the POS session whenever the window regains focus.
  window.addEventListener("focus", () => { void syncVoucherRules(); if (isOnline()) void revalidateLive("focus"); });
  // Server-health poll (online/offline + reconnect-driven session revalidation).
  window.setInterval(async () => { try { const online = await window.posAPI.testServer(); const status = document.querySelector<HTMLElement>("#pos-server-status"); const connected = Boolean(online.connected); if (status) status.textContent = connected ? "Online" : "Offline"; setOnlineIndicator(connected);
      if (connected && !prevServerConnected) { scheduleCartPreview(); void syncVoucherRules(); void revalidateLive("reconnect"); void backgroundSyncTick(); void syncQueueNow(); } // after reconnect: re-check session + drain offline queue + sync stale data
      prevServerConnected = connected; void updateOfflineUi(); syncCashierLoginConnection();
    } catch { const status = document.querySelector<HTMLElement>("#pos-server-status"); if (status) status.textContent = "Reconnecting"; prevServerConnected = false; void updateOfflineUi(); syncCashierLoginConnection(); } }, 30_000);
  // Revalidate the POS session every 60 seconds while online.
  window.setInterval(() => { if (isOnline()) void revalidateLive("interval"); }, 60_000);

  // Fetch API Key/Secret via ERP username+password instead of copying them out of Frappe's
  // User settings. Only fills the fields — the existing Save and Complete Setup flow still applies.
  document.querySelector<HTMLButtonElement>("#provision-credentials")?.addEventListener("click", async () => {
    const button = document.querySelector<HTMLButtonElement>("#provision-credentials");
    const messageEl = document.querySelector<HTMLElement>("#provision-message");
    const erpnextUrl = document.querySelector<HTMLInputElement>("#erpnext-url")?.value.trim() ?? "";
    const username = document.querySelector<HTMLInputElement>("#provision-username")?.value.trim() ?? "";
    const password = document.querySelector<HTMLInputElement>("#provision-password")?.value ?? "";
    if (messageEl) { messageEl.textContent = ""; messageEl.classList.remove("error"); }
    if (!erpnextUrl || !username || !password) {
      if (messageEl) { messageEl.textContent = "ERP URL, username, and password are required."; messageEl.classList.add("error"); }
      return;
    }
    if (button) { button.disabled = true; button.textContent = "Fetching..."; }
    try {
      const result = await window.posAPI.provisionCredentials({ erpnextUrl, username, password });
      if (!result.success) {
        if (messageEl) { messageEl.textContent = result.error || "Unable to fetch credentials."; messageEl.classList.add("error"); }
        return;
      }
      const keyInput = document.querySelector<HTMLInputElement>("#api-key");
      const secretInput = document.querySelector<HTMLInputElement>("#api-secret");
      if (keyInput) keyInput.value = result.apiKey;
      if (secretInput) secretInput.value = result.apiSecret;
      const passwordInput = document.querySelector<HTMLInputElement>("#provision-password");
      if (passwordInput) passwordInput.value = "";
      if (messageEl) messageEl.textContent = "Credentials fetched — press Next: Connect.";
    } catch {
      if (messageEl) { messageEl.textContent = "Unable to fetch credentials."; messageEl.classList.add("error"); }
    } finally {
      if (button) { button.disabled = false; button.textContent = "Fetch Credentials"; }
    }
  });

  // Primary action: Save and Complete Setup -> save settings, then run the one bootstrap chain.
  document.querySelector<HTMLFormElement>("#settings-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = document.querySelector<HTMLButtonElement>("#complete-setup");
    if (button) button.disabled = true;
    try {
      const previous = await window.posAPI.loadSettings().catch(() => null);
      const next = getSettingsFromForm();
      // Only force a cashier re-login when something identity/auth-relevant actually
      // changed (URL/key/terminal/profile, or the secret field was non-blank meaning
      // it's being replaced — blank means "keep existing" per saveSettings). A save
      // that only touches e.g. branch/warehouse shouldn't log the cashier out.
      const identityChanged = !previous
        || previous.erpnextUrl !== next.erpnextUrl
        || previous.apiKey !== next.apiKey
        || previous.terminalId !== next.terminalId
        || previous.posProfile !== next.posProfile
        || Boolean(next.apiSecret);
      await window.posAPI.saveSettings(next);
      applyColorTheme(next.colorTheme ?? "warm-market");
      if (identityChanged) cashierSession = null;
      updatePosHeader();
      showSettingsMessage(identityChanged ? "Settings saved — completing setup…" : "Settings saved.");
      await runPosBootstrap("complete-setup");
    } catch {
      showSettingsMessage("Unable to save settings");
    } finally {
      if (button) button.disabled = false;
    }
  });

  document.querySelector<HTMLButtonElement>("#load-settings")?.addEventListener("click", async () => {
    await loadSettingsIntoForm();
  });

  document.querySelector<HTMLButtonElement>("#test-server")?.addEventListener("click", async () => {
    const button = document.querySelector<HTMLButtonElement>("#test-server");
    if (button) {
      button.disabled = true;
      button.textContent = "Testing...";
    }

    try {
      const result = await window.posAPI.testServer();
      showServerStatus(result.connected);
    } catch {
      showServerStatus(false);
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = "Test Server";
      }
    }
  });

  document.querySelector<HTMLButtonElement>("#test-login")?.addEventListener("click", async () => {
    const button = document.querySelector<HTMLButtonElement>("#test-login");
    if (button) {
      button.disabled = true;
      button.textContent = "Testing...";
    }

    try {
      const result = await window.posAPI.testLogin();
      showLoginResult(result.success && result.loggedUser ? `Logged User: ${result.loggedUser}` : result.rejected ? "Login Failed" : "ERP is not available right now. Try again shortly.");
      if (result.success) {
        await populatePosProfileDropdown();
      }
    } catch {
      showLoginResult("Login Failed");
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = "Test Authentication";
      }
    }
  });

  document.querySelector<HTMLSelectElement>("#pos-profile")?.addEventListener("change", async () => {
    try {
      await window.posAPI.saveSettings(getSettingsFromForm());
      showSettingsMessage("POS Profile Saved");
    } catch {
      showSettingsMessage("Unable to save POS Profile");
    }
  });

  document.querySelector<HTMLButtonElement>("#load-pos-profile")?.addEventListener("click", async () => {
    const button = document.querySelector<HTMLButtonElement>("#load-pos-profile");
    if (button) {
      button.disabled = true;
      button.textContent = "Loading...";
    }

    try {
      await window.posAPI.saveSettings(getSettingsFromForm());
      const result = await window.posAPI.loadPosProfile();
      showPosProfile(result.success ? result.profile : null, result.error);
      if (result.success) {
        showPosProfileCacheStatus(true, result.syncedAt);
      }
    } catch {
      showPosProfile(null);
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = "Load POS Profile";
      }
    }
  });

  document.querySelector<HTMLButtonElement>("#sync-pos-configuration")?.addEventListener("click", async () => {
    const button = document.querySelector<HTMLButtonElement>("#sync-pos-configuration");
    if (button) { button.disabled = true; button.textContent = "Syncing…"; }
    try { await window.posAPI.saveSettings(getSettingsFromForm()); await syncConfigNow(); showSettingsMessage("POS Configuration synced"); }
    catch { showSettingsMessage("POS Configuration Sync Failed"); }
    finally { if (button) { button.disabled = false; button.textContent = "Force Full POS Configuration Sync"; } }
  });

  document.querySelector<HTMLButtonElement>("#sync-pos-session")?.addEventListener("click", async () => {
    const button = document.querySelector<HTMLButtonElement>("#sync-pos-session");
    if (button) {
      button.disabled = true;
      button.textContent = "Syncing...";
    }
    try {
      await window.posAPI.saveSettings(getSettingsFromForm());
      const result = await window.posAPI.syncPosSession(cashierRequest());
      showPosSessionSummary(result.summary);
      showSettingsMessage(result.success
        ? (result.summary.sessionStatus === "Open" ? "POS Session Synced" : "No active POS Opening Entry")
        : `POS Session Sync Failed: ${result.error ?? "Unknown error"}`);
    } catch {
      showSettingsMessage("POS Session Sync Failed");
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = "Sync POS Session";
      }
    }
  });

  document.querySelector<HTMLButtonElement>("#sync-item-catalog")?.addEventListener("click", async () => {
    const button = document.querySelector<HTMLButtonElement>("#sync-item-catalog");
    if (button) { button.disabled = true; button.textContent = "Syncing…"; }
    try { showCatalogProgress("Catalog sync started…"); await syncItemsNow("full"); showCatalogProgress("Catalog sync complete."); showSettingsMessage("Item catalogue synced"); }
    catch { showCatalogProgress("Catalog sync failed."); }
    finally { if (button) { button.disabled = false; button.textContent = "Force Full Item Catalogue Sync"; } }
  });

  document.querySelector<HTMLButtonElement>("#sync-barcodes")?.addEventListener("click", async () => {
    const button = document.querySelector<HTMLButtonElement>("#sync-barcodes");
    if (button) { button.disabled = true; button.textContent = "Syncing…"; }
    try { showCatalogProgress("Barcode sync started…"); await syncBarcodesNow("full"); showCatalogProgress("Barcode sync complete."); showSettingsMessage("Barcodes synced"); }
    catch { showCatalogProgress("Barcode sync failed."); showSettingsMessage("Barcode sync failed"); }
    finally { if (button) { button.disabled = false; button.textContent = "Force Barcode Sync"; } }
  });

  document.querySelector<HTMLButtonElement>("#sync-customers")?.addEventListener("click", async () => { await syncCustomersNow("full"); const state = await window.posAPI.getCustomerSyncState(); showSettingsMessage(`Customers synced: ${state.count}`); });
  document.querySelector<HTMLButtonElement>("#sync-fbr-config")?.addEventListener("click", async () => { const button=document.querySelector<HTMLButtonElement>("#sync-fbr-config"); if(button){button.disabled=true;button.textContent="Syncing...";} try { await syncFbrNow("full"); showSettingsMessage("FBR configuration synced"); } catch { showSettingsMessage("FBR sync failed"); } finally { if(button){button.disabled=false;button.textContent="Force Full FBR Configuration Sync";} } });
  document.querySelector<HTMLButtonElement>("#preview-customer-display")?.addEventListener("click", async () => {
    const statusEl = document.querySelector<HTMLElement>("#customer-display-status");
    const result = await window.posAPI.previewCustomerDisplay();
    if (!statusEl) return;
    statusEl.textContent = result === "no-second-display"
      ? "No second monitor detected — this shouldn't happen, the preview always falls back to a small window."
      : result === "opened-windowed"
        ? "Opened a preview window on this screen — scan/search items on the main POS screen to see it update live."
        : result === "opened-fullscreen"
          ? "Opened on the detected second monitor."
          : "Customer display window focused.";
  });
  setupUpdateUi();
  // No gate here: reaching this point already means Settings itself was
  // reached (fresh install, ungated, or an already-authorized admin), so a
  // further per-<details> gate on top would be redundant.
  customerInput()?.addEventListener("input", () => scheduleCustomerSearch());
  document.querySelector<HTMLButtonElement>("#new-customer")?.addEventListener("click", () => void openNewCustomer());
  document.querySelector<HTMLButtonElement>("#cancel-new-customer")?.addEventListener("click", () => { document.querySelector<HTMLDialogElement>("#new-customer-dialog")?.close(); focusCart(); });
  document.querySelector<HTMLFormElement>("#new-customer-form")?.addEventListener("submit", async (event) => { event.preventDefault(); if(!isOnline()){const e=document.querySelector<HTMLElement>("#new-customer-error");if(e)e.textContent="Online connection required to create a customer.";return;} const input=(id:string)=>document.querySelector<HTMLInputElement|HTMLSelectElement>(id)?.value??""; const result=await window.posAPI.createCustomer({customer_name:input("#new-customer-name"),mobile_no:input("#new-customer-mobile"),email_id:input("#new-customer-email"),tax_id:input("#new-customer-tax"),customer_group:input("#new-customer-group"),territory:input("#new-customer-territory")}); const error=document.querySelector<HTMLElement>("#new-customer-error"); if(!result.customer){if(error)error.textContent=result.error??"Customer creation failed.";return;} const c=result.customer; selectedCustomer={name:String(c.name??""),customer_name:String(c.customer_name??""),customer_group:String(c.customer_group??""),mobile_no:String(c.mobile_no??""),email_id:String(c.email_id??""),tax_id:String(c.tax_id??"")}; showCustomer(); document.querySelector<HTMLDialogElement>("#new-customer-dialog")?.close(); document.querySelector<HTMLDialogElement>("#customer-dialog")?.close(); focusCart(); });

  document.querySelector<HTMLInputElement>("#catalog-search")?.addEventListener("input", async (event) => {
    const query = (event.target as HTMLInputElement).value.trim();
    showCatalogResults(query ? await window.posAPI.searchCatalog(query) : []);
  });

  cartInput()?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (isScanInputBlocked()) return;
      void scanCartInput();
    }
  });
  cartInput()?.addEventListener("input", () => {
    if (allowItemSearch && cartInput()?.value.startsWith("/")) void runSlashSearch();
    else if (!cartInput()?.value) clearCartSearch();
  });
  document.querySelector<HTMLElement>("#pos-screen")?.addEventListener("pointerup", (event) => {
    if (!isEditableElement(event.target as Element | null)) focusCart(true);
  });
  document.querySelector("#cart-qty")?.addEventListener("click", () => void editSelectedQuantity());
  document.querySelector("#cart-decrease")?.addEventListener("click", () => void changeCartQuantity(-1));
  document.querySelector("#cart-increase")?.addEventListener("click", () => void changeCartQuantity(1));
  document.querySelector("#cart-remove")?.addEventListener("click", () => void removeSelectedCartRow());
  document.querySelector("#mobile-select-customer")?.addEventListener("click", () => openCustomerSearch());
  document.querySelector("#cart-clear")?.addEventListener("click", () => void clearFullCart());
  document.querySelector<HTMLFormElement>("#quantity-form")?.addEventListener("submit", (event) => { event.preventDefault(); const submitter = event.submitter as HTMLButtonElement | null; if (submitter?.value === "cancel") { document.querySelector<HTMLDialogElement>("#quantity-dialog")?.close(); focusCart(); } else void saveDialogQuantity(); });
  document.querySelector<HTMLDialogElement>("#quantity-dialog")?.addEventListener("cancel", () => focusCart());
  // Payment dialog controls
  document.querySelector<HTMLButtonElement>('#payment-back')?.addEventListener('click', closePaymentDialog);
  document.querySelector<HTMLButtonElement>('#open-payment')?.addEventListener('click', () => void openPayment());
  document.querySelector<HTMLButtonElement>('#open-benefits')?.addEventListener('click', () => void openBenefitsModern());
  document.querySelector<HTMLButtonElement>('#payment-exact')?.addEventListener('click', () => void addExactAmount());
  document.querySelector<HTMLButtonElement>('#payment-add')?.addEventListener('click', () => void addPayment());
  document.querySelector<HTMLButtonElement>('#payment-complete')?.addEventListener('click', () => void completePaymentAllocation());
  document.querySelector<HTMLButtonElement>('#payment-credit')?.addEventListener('click', () => void finalizeFoodPandaCreditSale());
  document.querySelector<HTMLButtonElement>('#complete-sale')?.addEventListener('click', () => void submitCurrentSale());
  // Enter-to-add is handled by the capture-phase global keydown listener
  // (search for "pressing Enter on the Payment screen") — a listener bound
  // here would never fire, since capture always runs first.
  document.querySelector<HTMLInputElement>('#payment-amount')?.addEventListener('input', () => refreshPaymentSummary());
  // Receipt preview controls
  document.querySelector<HTMLButtonElement>('#receipt-print')?.addEventListener('click', () => void printReceiptNow());
  document.querySelector<HTMLButtonElement>('#receipt-reprint')?.addEventListener('click', () => void retrieveReceipt(receiptInvoice));
  document.querySelector<HTMLButtonElement>('#receipt-close')?.addEventListener('click', () => void closeReceiptDialog());
  // Hold / Held Sales / Sales History navigation (registered once).
  document.querySelector<HTMLButtonElement>('#hold-sale')?.addEventListener('click', () => void holdCurrentSale());
  document.querySelector<HTMLButtonElement>('#open-held-sales')?.addEventListener('click', () => void openHeldSales());
  document.querySelector<HTMLButtonElement>('#open-sales-history')?.addEventListener('click', () => void openSalesHistory());
  document.querySelector<HTMLButtonElement>('#held-back')?.addEventListener('click', () => void goToPos());
  document.querySelector<HTMLButtonElement>('#history-back')?.addEventListener('click', () => void goToPos());
  document.querySelector<HTMLButtonElement>('#history-tab-sales')?.addEventListener('click', () => setHistoryView('sales'));
  document.querySelector<HTMLButtonElement>('#history-tab-voids')?.addEventListener('click', () => setHistoryView('voids'));
  document.querySelector<HTMLButtonElement>('#history-refresh')?.addEventListener('click', () => void renderSalesHistory());
  document.querySelector<HTMLInputElement>('#history-search')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); void renderSalesHistory(); } });
  document.querySelector<HTMLButtonElement>('#history-find-refund')?.addEventListener('click', () => void findRemoteRefundInvoice());
  document.querySelector<HTMLInputElement>('#history-refund-reference')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); void findRemoteRefundInvoice(); } });
  document.querySelector<HTMLButtonElement>('#session-hold')?.addEventListener('click', () => void holdCurrentSale());
  // Refund controls (registered once).
  document.querySelector<HTMLButtonElement>('#refund-back')?.addEventListener('click', () => void openSalesHistory());
  document.querySelector<HTMLButtonElement>('#refund-full')?.addEventListener('click', () => setRefundFull());
  document.querySelector<HTMLButtonElement>('#refund-clear')?.addEventListener('click', () => clearRefundQty());
  document.querySelector<HTMLButtonElement>('#refund-submit')?.addEventListener('click', () => void submitRefund());
  // Escape must not silently discard a submitted-but-unclosed receipt; require the explicit button.
  document.querySelector<HTMLDialogElement>('#receipt-dialog')?.addEventListener('cancel', (e) => e.preventDefault());
  // Benefits dialog controls
  document.querySelector<HTMLButtonElement>('#benefits-max-points')?.addEventListener('click', () => { const input = document.querySelector<HTMLInputElement>('#benefits-redeem-points'); if (input) { input.value = String(customerBenefits.availablePoints); input.focus(); } });
  document.querySelector<HTMLButtonElement>('#benefits-back')?.addEventListener('click', closeBenefitsDialog);
  document.querySelector<HTMLButtonElement>('#benefits-close')?.addEventListener('click', closeBenefitsDialog);
  document.querySelector<HTMLDialogElement>('#benefits-dialog')?.addEventListener('keydown', (event) => { if (event.key === 'Escape' || event.key === 'Esc') { event.preventDefault(); event.stopPropagation(); closeBenefitsDialog(); } });
  document.querySelector<HTMLDialogElement>('#benefits-dialog')?.addEventListener('cancel', (event) => { event.preventDefault(); closeBenefitsDialog(); });
  document.querySelector<HTMLButtonElement>('#benefits-apply')?.addEventListener('click', () => void applyBenefitsModern());
  document.querySelector<HTMLButtonElement>('#benefits-remove')?.addEventListener('click', () => void removeBenefitsModern());
  document.querySelector<HTMLInputElement>('#benefits-redeem-points')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); void applyBenefitsModern(); } });
  document.querySelector<HTMLInputElement>('#benefits-coupon-code')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); void applyBenefitsModern(); } });
  document.querySelector<HTMLInputElement>('#benefits-gift-voucher-code')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); void applyBenefitsModern(); } });
  document.addEventListener("keydown", (event) => {
    // Refund quantity inputs own their keystrokes — never let global POS shortcuts intercept typing/arrows there.
    if ((document.activeElement as HTMLElement | null)?.closest("#refund-items")) return;
    // The void reason dialog owns every key while open: Delete/F8 must not start a second
    // void, F9 must not submit the sale, "/" must not jump to search, Escape must cancel it.
    if (document.querySelector<HTMLDialogElement>("#void-reason-dialog")?.open) return;
    // None of the shortcuts below intentionally use Alt/Meta - swallowing
    // those combos here was breaking Alt+F4 (main.ts's own before-input-event
    // handles that explicitly now, but this must get out of its way first,
    // since this listener runs in the capture phase and would otherwise
    // preventDefault/stopPropagation the bare "F4" first and misfire
    // "change quantity" instead).
    if (event.altKey || event.metaKey) return;
    // While the receipt preview is open the sale is already submitted; keep POS hotkeys off the underlying cart.
    if (document.querySelector<HTMLDialogElement>("#receipt-dialog")?.open) {
      if (["F2","F3","F4","F6","F7","F8","F9","F10"].includes(event.key)) { event.preventDefault(); event.stopPropagation(); }
      return;
    }
    const benefitsDialog = document.querySelector<HTMLDialogElement>("#benefits-dialog");
    const paymentDialog = document.querySelector<HTMLDialogElement>("#payment-dialog");
    const quantityDialog = document.querySelector<HTMLDialogElement>("#quantity-dialog");
    const customerDialog = document.querySelector<HTMLDialogElement>("#customer-dialog");
    const newCustomerDialog = document.querySelector<HTMLDialogElement>("#new-customer-dialog");
    const scannerActive = document.activeElement === cartInput();
    const benefitsOpen = benefitsDialog?.open;
    const paymentOpen = paymentDialog?.open;
    if (captureScannerTextKey(event)) return;
    if (event.key === 'F7') { event.preventDefault(); event.stopPropagation(); if (benefitsOpen) { closeBenefitsDialog(); } else { void openBenefitsModern(); } return; }
    if (event.key === 'F9') { event.preventDefault(); event.stopPropagation(); void submitCurrentSale(); return; }
    if (benefitsOpen) {
      if (event.key === 'Tab') { /* default behavior for Tab */ return; }
      if (event.key === 'Enter') { event.preventDefault(); event.stopPropagation(); void applyBenefitsModern(); return; }
      if (event.key === 'Escape' || event.key === 'Esc') { event.preventDefault(); event.stopPropagation(); closeBenefitsDialog(); return; }
    }
    if (event.key === 'F6') { event.preventDefault(); event.stopPropagation(); if (paymentOpen) { void completePaymentAllocation(); } else { void openPayment(); } return; }
    if (paymentOpen) {
      // Payment dialog keyboard controls. Method buttons render in a 3-column CSS
      // grid (PAYMENT_METHOD_GRID_COLUMNS) - Up/Down move a full row (±3) and
      // Left/Right move within a row (±1) to match what's visually happening,
      // instead of Up/Down stepping through the flat array one at a time.
      if (event.key === 'ArrowUp') { event.preventDefault(); event.stopPropagation(); selectedPaymentMethodIndex = Math.max(0, selectedPaymentMethodIndex - PAYMENT_METHOD_GRID_COLUMNS); renderPaymentMethods(); return; }
      if (event.key === 'ArrowDown') { event.preventDefault(); event.stopPropagation(); selectedPaymentMethodIndex = Math.min(paymentMethods.length - 1, selectedPaymentMethodIndex + PAYMENT_METHOD_GRID_COLUMNS); renderPaymentMethods(); return; }
      if (event.key === 'ArrowLeft') { event.preventDefault(); event.stopPropagation(); selectedPaymentMethodIndex = Math.max(0, selectedPaymentMethodIndex - 1); renderPaymentMethods(); return; }
      if (event.key === 'ArrowRight') { event.preventDefault(); event.stopPropagation(); selectedPaymentMethodIndex = Math.min(paymentMethods.length - 1, selectedPaymentMethodIndex + 1); renderPaymentMethods(); return; }
      // Number-key quick-select: jump straight to method N (1-9) matching its
      // position in the grid, shown as a small badge on each button.
      if (/^[1-9]$/.test(event.key) && document.activeElement !== document.querySelector('#payment-amount')) {
        const idx = Number(event.key) - 1;
        if (idx < paymentMethods.length) { event.preventDefault(); event.stopPropagation(); selectedPaymentMethodIndex = idx; renderPaymentMethods(); document.querySelector<HTMLInputElement>('#payment-amount')?.focus(); return; }
      }
      if (event.key === 'Enter') {
        event.preventDefault(); event.stopPropagation();
        // This handler runs in the capture phase, so it always wins over any
        // listener bound directly to #payment-amount — Enter must be handled
        // here, not delegated, or it silently does nothing (the bug where
        // pressing Enter on the Payment screen didn't add the amount).
        if (document.activeElement === document.querySelector('#payment-amount')) { void addPayment(); return; }
        // Tabbed buttons retain their normal explicit activation (including Back).
        if (document.activeElement instanceof HTMLButtonElement && document.activeElement.closest('#payment-dialog')) { document.activeElement.click(); return; }
        // Otherwise (e.g. a payment-method tile is keyboard-highlighted via the
        // arrow keys above): move focus to the amount field first, so the very
        // next Enter actually submits it.
        document.querySelector<HTMLInputElement>('#payment-amount')?.focus();
        return;
      }
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closePaymentDialog(); return; }
      // The cart must not change under an open payment: a void/quantity change here left a
      // card amount above the new bill. Close Payment (Esc) first, then edit the cart.
      if (["Delete","F8","F4","F10","+","*","-"].includes(event.key) || (event.ctrlKey && event.key.toLowerCase() === "h")) {
        // Inside the amount field Delete/- keep their normal text-editing meaning (no void either way).
        if ((event.key === "-" || event.key === "Delete") && isEditableElement(document.activeElement)) return;
        event.preventDefault(); event.stopPropagation();
        const payMsg = document.querySelector<HTMLElement>("#payment-message");
        if (payMsg) payMsg.textContent = "Close Payment (Esc) before changing the cart.";
        return;
      }
    }
    if (event.ctrlKey && event.key.toLowerCase() === "h") { event.preventDefault(); event.stopPropagation(); if (!allowHeldSales) { cartMessage("Hold Sale is disabled for this POS Profile"); return; } void holdCurrentSale(); }
    else if (event.key === "F2") { event.preventDefault(); event.stopPropagation(); focusCart(); }
    else if (event.key === "F3") { event.preventDefault(); event.stopPropagation(); openCustomerSearch(); }
    else if (customerDialog?.open && event.ctrlKey && event.key.toLowerCase() === "n") { event.preventDefault(); event.stopPropagation(); void openNewCustomer(); }
    else if (customerDialog?.open && event.key === "ArrowUp") { event.preventDefault(); event.stopPropagation(); selectedCustomerIndex=Math.max(0,selectedCustomerIndex-1); void searchCustomer(true); }
    else if (customerDialog?.open && event.key === "ArrowDown") { event.preventDefault(); event.stopPropagation(); selectedCustomerIndex=Math.min(customerResults.length-1,selectedCustomerIndex+1); void searchCustomer(true); }
    else if (customerDialog?.open && event.key === "Enter") { event.preventDefault(); event.stopPropagation(); if(customerResults[selectedCustomerIndex]) void selectCustomer(customerResults[selectedCustomerIndex]); }
    else if (event.key === "/" && allowItemSearch && !quantityDialog?.open) { event.preventDefault(); event.stopPropagation(); const input = cartInput(); if (input) { input.value = "/"; input.focus(); } clearCartSearch(); if (input) input.value = "/"; }
    else if (event.key === "Enter" && cartSearchResults.length && scannerActive) { event.preventDefault(); event.stopPropagation(); void addToCart(cartSearchResults[selectedSearchIndex] ?? cartSearchResults[0]); }
    else if (event.key === "ArrowUp") { event.preventDefault(); event.stopPropagation(); if (cartSearchResults.length && scannerActive) { selectedSearchIndex = Math.max(0, selectedSearchIndex - 1); showCartSearchResults(cartSearchResults, true); } else if (cartLines.length) { selectedCartIndex = Math.max(0, selectedCartIndex - 1); renderCart(); } }
    else if (event.key === "ArrowDown") { event.preventDefault(); event.stopPropagation(); if (cartSearchResults.length && scannerActive) { selectedSearchIndex = Math.min(cartSearchResults.length - 1, selectedSearchIndex + 1); showCartSearchResults(cartSearchResults, true); } else if (cartLines.length) { selectedCartIndex = Math.min(cartLines.length - 1, selectedCartIndex + 1); renderCart(); } }
    else if ((event.key === "*" || event.key === "+") && !isEditableElement(document.activeElement)) { event.preventDefault(); event.stopPropagation(); void changeCartQuantity(1); }
    else if (event.key === "-" && !isEditableElement(document.activeElement)) { event.preventDefault(); event.stopPropagation(); void changeCartQuantity(-1); }
    else if (event.key === "F4") { event.preventDefault(); event.stopPropagation(); clearCartSearch(); void editSelectedQuantity(); }
    else if (event.key === "Delete" || event.key === "F8") { event.preventDefault(); event.stopPropagation(); clearCartSearch(); void removeSelectedCartRow(); }
    else if (event.key === "F10") {
      event.preventDefault();
      event.stopPropagation();
      if (!allowClearCart) { cartMessage("Clear Cart is disabled for this POS Profile"); return; }
      (document.querySelector<HTMLButtonElement>("#cart-clear"))?.click();
    }
    else if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); if (quantityDialog?.open) quantityDialog.close(); if(newCustomerDialog?.open) newCustomerDialog.close(); if(customerDialog?.open) customerDialog.close(); clearCartSearch(); focusCart(); }
  }, true);
}

if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", initializeRenderer, { once: true });
else initializeRenderer();

import type { PosCoreDeps } from "./types";
import { createApiClient } from "../api/client";
import { authFetch, hasUsableCredentials } from "./auth-fetch";
import { normalizeErpDisplayText } from "./display-branding";

// ----- Pure helpers, no deps needed — used both by the bound functions below and by
// main.ts code not yet migrated into src/core/ (see the extraction plan). -----

export function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

export function textValue(record: Record<string, unknown> | null, key: string): string {
  return typeof record?.[key] === "string" ? record[key] as string : "";
}

export function sameIdentity(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

export function unwrapFrappePayload(value: unknown): Record<string, unknown> {
  const root = asRecord(value) ?? {};
  const first = asRecord(root.message) ?? root;
  return asRecord(first.message) ?? first;
}

/** Prefer Frappe `_server_messages` / `message` over raw exception text. */
export function frappeMessageFromBody(body: Record<string, unknown>, fallback = "Request failed."): string {
  const messages: string[] = [];
  if (typeof body.message === "string") messages.push(body.message);
  if (typeof body._server_messages === "string") {
    try {
      const entries = JSON.parse(body._server_messages) as unknown[];
      for (const entry of entries) {
        const value = typeof entry === "string" ? JSON.parse(entry) as Record<string, unknown> : entry as Record<string, unknown>;
        if (typeof value?.message === "string") messages.push(value.message);
      }
    } catch {
      messages.push(body._server_messages);
    }
  }
  for (const key of ["exception", "exc_type", "exc"] as const) {
    if (typeof body[key] === "string") messages.push(body[key] as string);
  }
  return normalizeErpDisplayText(messages.find(Boolean) || fallback);
}

// Gateway failures say nothing about the cashier's credentials or business rules.
export function isServerUnavailableStatus(status: number): boolean {
  return [502, 503, 504, 520, 521, 522, 523, 524, 525, 526].includes(status);
}

function errorBody(rawBody: string): Record<string, unknown> {
  try { return asRecord(JSON.parse(rawBody)) ?? {}; } catch { return {}; }
}

function hasFrappeErrorDetails(body: Record<string, unknown>): boolean {
  return ["message", "_server_messages", "exception", "exc_type", "exc"].some(key =>
    typeof body[key] === "string" && Boolean((body[key] as string).trim()));
}

/** Queue only transport/gateway failures, never a structured ERP rejection. */
export function isServerUnavailableResponse(status: number, rawBody: string): boolean {
  return isServerUnavailableStatus(status) && !hasFrappeErrorDetails(errorBody(rawBody));
}

function isHtmlResponse(text: string): boolean {
  return /<(?:!doctype\s+html|html|head|body|script|style|div|span)(?:\s|>)/i.test(text);
}

function readableErrorDetail(text: string): string {
  // Frappe may put emphasis/links in a real business message. Display its text,
  // never its tags; a full HTML page is handled separately below.
  const plain = text.replace(/<\/?[a-z][^>]*>/gi, " ")
    .replace(/&nbsp;/gi, " ").replace(/&quot;/gi, '\"').replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&amp;/gi, "&")
    .replace(/[ \t]+/g, " ").trim();
  return plain.length > 600 ? `${plain.slice(0, 597)}…` : plain;
}

// Never forward an origin/CDN HTML document into a cashier message or modal.
export function formatResponseError(status: number, statusText: string, rawBody: string): string {
  if (isServerUnavailableResponse(status, rawBody)) {
    return `HTTP ${status}: Server temporarily unavailable. Please retry shortly.`;
  }
  const body = errorBody(rawBody);
  let detail: string;
  if (hasFrappeErrorDetails(body)) {
    detail = frappeMessageFromBody(body);
    if (/<(?:!doctype\s+html|html|head|body)(?:\s|>)/i.test(detail)) {
      detail = "Server returned a web page instead of an ERP response. Please retry.";
    }
  } else if (isHtmlResponse(rawBody)) {
    detail = "Server returned a web page instead of an ERP response. Please retry or check the server address.";
  } else {
    detail = rawBody || statusText || "Request failed.";
  }
  detail = readableErrorDetail(detail);
  return detail.startsWith("HTTP ") ? detail : normalizeErpDisplayText(`HTTP ${status}: ${detail}`);
}

export async function getResponseError(response: Response): Promise<string> {
  const rawBody = await response.text();
  return formatResponseError(response.status, response.statusText, rawBody);
}

// ----- Functions bound to PosCoreDeps (need deps.fetch and/or deps.db) -----

export function createHttpCore(deps: PosCoreDeps, onVoucherRevision?: (profile: string, revision: string, namespace?: string) => unknown) {
  // deps.credentials is set only on Android (mobile.ts); Electron (main.ts) never sets
  // it, so this always takes the terminal-token branch there — same client, same
  // headers, as before this function existed.
  function client(baseUrl: string) {
    if (deps.credentials) {
      return createApiClient({ baseUrl, authentication: { mode: "user-session", credentials: deps.credentials }, fetch: deps.fetch });
    }
    const { apiKey, apiSecret } = deps.db.loadSettings();
    return createApiClient({ baseUrl, authentication: { mode: "terminal-token", apiKey, apiSecret }, fetch: deps.fetch });
  }

  async function testServerReachability(): Promise<{ connected: boolean }> {
    const settings = deps.db.loadSettings();
    const { erpnextUrl } = settings;

    if (!erpnextUrl.trim()) {
      return { connected: false };
    }

    let endpoint: string;
    const usePosHealth = hasUsableCredentials(deps, settings) && !!settings.posProfile;
    try {
      const baseUrl = new URL(erpnextUrl.trim()).toString().replace(/\/+$/, "");
      const query = usePosHealth ? new URLSearchParams({ pos_profile: settings.posProfile, hardware_id: deps.db.getOrCreateHardwareId() }) : null;
      endpoint = usePosHealth
        ? `${baseUrl}/api/method/aimatic.offline_pos.api.pos_health?${query}`
        : `${baseUrl}/api/method/frappe.auth.get_logged_user`;
    } catch {
      return { connected: false };
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5_000);

    try {
      const response = usePosHealth
        ? await authFetch(deps, endpoint, { method: "GET", signal: controller.signal })
        : await deps.fetch(endpoint, { method: "GET", signal: controller.signal });
      if (response.ok && usePosHealth) {
        const message = asRecord(asRecord(await response.json().catch(() => null))?.message);
        // The existing connectivity request carries only a cheap revision token.
        // Refresh the signed rules only if that token changed.
        if (typeof message?.pos_profile === "string" && typeof message.voucher_revision === "string") {
          void Promise.resolve(onVoucherRevision?.(message.pos_profile, message.voucher_revision,
            typeof message.realtime_namespace === "string" ? message.realtime_namespace : undefined)).catch(() => { /* A voucher refresh failure does not change reachability. */ });
        }
      }
      // A proxy reply that means the ERP itself is down (restart, update) is not
      // "online": the till must use its offline path.
      return { connected: !isServerUnavailableStatus(response.status) };
    } catch {
      return { connected: false };
    } finally {
      clearTimeout(timeout);
    }
  }

  // `rejected` is true only when the key itself needs attention (missing settings
  // or HTTP 401). A timeout or server error says nothing about the key.
  async function testApiAuthentication(): Promise<{ success: boolean; loggedUser: string | null; rejected: boolean }> {
    const settings = deps.db.loadSettings();
    if (!hasUsableCredentials(deps, settings) || !settings.erpnextUrl.trim()) {
      return { success: false, loggedUser: null, rejected: true };
    }

    try {
      new URL(settings.erpnextUrl.trim());
    } catch {
      return { success: false, loggedUser: null, rejected: true };
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5_000);

    try {
      const response = await client(settings.erpnextUrl).callMethod("frappe.auth.get_logged_user", {
        method: "GET",
        signal: controller.signal
      });

      if (!response.ok) {
        return { success: false, loggedUser: null, rejected: response.status === 401 };
      }

      const body = await response.json() as { message?: unknown };
      if (typeof body.message !== "string" || !body.message) {
        return { success: false, loggedUser: null, rejected: false };
      }

      return { success: true, loggedUser: body.message, rejected: false };
    } catch {
      return { success: false, loggedUser: null, rejected: false };
    } finally {
      clearTimeout(timeout);
    }
  }

  // Routed through aimatic.offline_pos.api.get_terminal_resource rather than
  // Frappe's generic GET /api/resource/<doctype>/<name> - core DocPerm for
  // several doctypes this is called with (POS Profile, Company, Coupon Code,
  // Customer, ...) grants nothing to POS User/POS Supervisor, so the raw
  // resource endpoint 403's for a cashier terminal with only those roles.
  // get_terminal_resource is a reviewable, explicitly allowlisted read
  // instead (see that method's docstring in offline_pos/api.py).
  async function fetchErpResource(baseUrl: string, doctype: string, name: string): Promise<Record<string, unknown>> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5_000);

    try {
      const query = new URLSearchParams({ doctype, name });
      const response = await client(baseUrl).request(
        `/api/method/aimatic.offline_pos.api.get_terminal_resource?${query.toString()}`,
        { method: "GET", signal: controller.signal }
      );
      if (!response.ok) {
        throw new Error(await getResponseError(response));
      }
      const body = await response.json() as { message?: unknown };
      const document = asRecord(body.message);
      if (!document) {
        throw new Error(`ERP returned no ${doctype} document.`);
      }
      return document;
    } finally {
      clearTimeout(timeout);
    }
  }

  async function getLoggedInUser(baseUrl: string): Promise<string> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5_000);
    try {
      const response = await client(baseUrl).callMethod("frappe.auth.get_logged_user", {
        signal: controller.signal
      });
      if (!response.ok) {
        throw new Error(await getResponseError(response));
      }
      const body = await response.json() as { message?: unknown };
      if (typeof body.message !== "string" || !body.message) {
        throw new Error("ERP returned no logged-in user.");
      }
      return body.message;
    } finally {
      clearTimeout(timeout);
    }
  }

  // Routed through aimatic.offline_pos.api.list_terminal_resources rather than
  // Frappe's generic GET /api/resource/<doctype> - see fetchErpResource above
  // for why. Same page-size-based pagination loop as before (a page shorter
  // than the requested length means it was the last one).
  async function fetchPagedList(baseUrl: string, doctype: string, fields: string[], filters?: unknown): Promise<Record<string, unknown>[]> {
    const rows: Record<string, unknown>[] = [];
    for (let start = 0; ; start += 500) {
      const query = new URLSearchParams({
        doctype,
        fields: JSON.stringify(fields),
        limit_start: String(start),
        limit_page_length: "500"
      });
      if (filters) query.set("filters", JSON.stringify(filters));
      const response = await client(baseUrl).request(
        `/api/method/aimatic.offline_pos.api.list_terminal_resources?${query.toString()}`,
        { method: "GET" }
      );
      if (!response.ok) throw new Error(await getResponseError(response));
      const body = await response.json() as { message?: unknown };
      const page = Array.isArray(body.message) ? body.message.map(asRecord).filter((row): row is Record<string, unknown> => Boolean(row)) : [];
      rows.push(...page);
      if (page.length < 500) return rows;
    }
  }

  return { testServerReachability, testApiAuthentication, fetchErpResource, getLoggedInUser, fetchPagedList };
}

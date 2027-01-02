# Offline POS Rules

Last updated: 2026-09-24

## Goal

Sales must continue when ERPNext is unavailable, if local cached data is enough.

Offline mode is for sales only.

First-time cashier login requires online ERPNext verification.

If ERPNext goes offline after cashier login, the runtime cashier session remains active for offline sales.

If the app starts cold while offline, cashier can login with a locally saved Offline Cashier PIN.

Offline Cashier PIN rules:

- Created or updated only after successful online ERPNext cashier login.
- ERPNext password is never stored.
- Only salted `scrypt` PIN hash is stored.
- PIN cache is scoped to terminal, POS Profile, and cashier user.
- PIN cache also stores `can_offline_sale`, `last_online_verified_at`, and `offline_login_expires_at`.
- Offline PIN login is blocked after `offline_login_expires_at`.
- Offline PIN login is blocked if `can_offline_sale` is not true.
- Wrong offline PIN attempts are delayed and locked after repeated failures.
- If no offline PIN exists for that cashier, offline sales stay blocked until online cashier login succeeds.
- Every successful online cashier login refreshes the cached permissions, `can_offline_sale`, `last_online_verified_at`, and `offline_login_expires_at` while keeping the existing PIN hash (and clears failed-attempt lockout). Without this, the expiry from the first PIN setup never moved and daily-online cashiers were locked out of offline login.
- The cashier login form submits along the path it currently shows (password vs offline PIN). The 30s server-health poll re-renders an open login form when ERP goes down or comes back, and a password login that fails because ERP is unreachable (15s timeout) switches the form to offline PIN.

## Offline Sale Allowed When

ERPNext/server is offline or unreachable, and all local essentials exist:

- Cached POS configuration exists.
- Cached payment methods exist.
- Local item and price data exists.
- Customer/default customer exists.
  Customer selection is committed immediately; the ERP detail fetch runs afterwards and falls back to the detail cache, then the synced customer list, so an offline pick never waits on the network timeout.
- Cart is not empty.
- Item prices are available locally.
- The current cart has a complete local tax calculation. Missing/disabled tax
  categories, missing Third Schedule MRP, and calculation failures block payment
  and submission with the item error. Partial totals must never be used to charge
  or print a sale; online checkout can still use ERP-validated calculations.
- Payment is complete and prepared.

Offline F9 / Complete Sale must not call `validateSession()`.

Offline payment must not require live POS Opening Entry validation.

## Offline Sale Blocked When

- No cached POS configuration.
- No payment methods.
- No local item/price data.
- No customer/default customer.
- Empty cart.
- Missing item price.
- Gift voucher code is applied. Gift voucher redemption requires online ERPNext validation.
- Payment is invalid or incomplete.

## Online Sale Rules

When server is online:

- Active ERPNext POS Opening Entry is required.
- If ERPNext says no shift, closed shift, outdated shift, or wrong user/profile, block sale.
- Do not fake offline mode when ERPNext explicitly rejects the session while reachable.

If server drops during validation or submit:

- Treat as offline.
- This includes background session checks (interval, focus, reconnect). A check that gets no answer keeps the last known session and must not show the "session is no longer active" popup.
- Queue once with the same `terminal_invoice_id`.

## Offline Session ID

If no real opening entry exists while offline, Electron creates/uses:

```text
OFFLINE-{terminalId}-{date}-{uuid}
```

The same offline batch ID is reused for the terminal/date.

Queued sale payload stores:

- `terminal_invoice_id`
- `terminal_id`
- `pos_profile`
- `cashier_user`
- `cashier_full_name`
- `local_offline_session_id`
- `opening_entry` blank/null until sync assigns a real ERPNext POS Opening Entry
- `offline_authenticated`
- `offline_auth_method`
- `created_at`
- `status = Queued`

## Offline Header Text

When offline and no live shift is shown:

```text
Offline Session - Sales Queued
```

Do not show `No active POS Opening Entry` as a blocker while offline.

## Offline Receipt Text

Offline receipt reuses the same structured receipt renderer/template path.

Only FBR section text changes:

- FBR Status: `Awaiting internet availability`
- FBR Invoice No: `Pending`
- FBR Response: `Will submit automatically when ERPNext is online`
- QR: `Pending`

Do not change item, tax, payment, total, or amount formatting for offline receipt.

## FBR-Optional Receipt Text

Some POS Profiles allow selling without FBR (server-side `POS Profile.custom_fbr_optional`,
used when no `FBR Integration Settings` are configured/enabled for that branch — see the
`aimatic` `fbr_pos` module docs). For a sale/refund where FBR was never attempted, the server
response has no `fbr_status`, `fbr_invoice_number`, or FBR response code at all — this is
distinct from a real submission that failed (which always carries a status).

`interpretFbr()` exposes this as `applicable: boolean`. When `applicable` is `false` (and the
receipt is not the offline-queued provisional case, which always shows its own text above), the
renderer hides the `.receipt-fbr` block and the `#receipt-fbr-badge` entirely — it does not show
"Not Accepted" or any other FBR text. This mirrors the server-side print format, which already
omits its whole FBR section when `custom_fbr_invoice_number` is blank.

Do not fall back to "Not Accepted" for the FBR-optional case. That text is reserved for a sale
where FBR was actually attempted and failed.

## Reconnect Sync

When ERPNext is back online and queued sales exist:

1. Revalidate terminal API credentials.
2. Create or reuse one ERPNext POS Opening Entry for the offline batch.
3. Use zero opening balances unless a future workflow captures real balances.
4. Assign the real opening entry to all queued sales in the same offline batch.
5. Sync queued sales in order.
6. Keep `terminal_invoice_id` unchanged.
7. Do not auto-close the shift.
8. User closes shift manually later.

If server rejects a queued sale because the cashier is disabled or no longer allowed:

- Mark the sale `Needs Supervisor Review`.
- Stop syncing further sales.
- Do not delete the sale.

If sync fails:

- Keep sale queued.
- Show clear error.
- Do not duplicate invoices.
- Do not lose sales.

`OFFLINE-*` is only a local offline batch ID.

Never send `OFFLINE-*` as `opening_entry` to ERPNext APIs.

## Close Shift With a Count

- Applies when ERP answers `get_shift_count_form` with `enabled`. Otherwise the supervisor close
  applies. If ERP cannot be reached, closing waits; it never falls back to the other screen.
- The screen, printout and Shift History row must never contain an expected amount, sales total
  or difference.
- The sale queue is sent first. Sales still on the till are reported with the count.
- Submitting twice returns the first count unchanged.

## Offline Supervisor PIN (void and Clear Cart)

Online, a cashier without void permission needs a supervisor's ERP password, checked by the
server and consumed as a single-use token. Offline that cannot happen, so:

- A POS Supervisor sets an Offline POS PIN (4-12 digits) on their ERP User page, next to the
  password. ERP keeps only a scrypt hash (`POS Supervisor Offline PIN`).
- Each catalog sync also pulls the hashes of the supervisors for this POS Profile's branch
  (`aimatic.offline_pos.supervisor_pin.get_offline_supervisor_pins`), valid for 7 days.
- Only while the till shows Offline, and only for item void and Clear Cart, the supervisor
  dialog asks for username + Offline PIN instead of the password.
- 5 wrong tries (wrong user or PIN) lock the PIN for 5 minutes on that till.
- The void is logged with `authorizedBy = offline_supervisor_pin` and `approvedBy` = the
  supervisor, and reaches ERP when the till reconnects.
- Android POS keeps the online-only supervisor step-up.

## Still Online-Only

- Refund
- Close Shift
- Supervisor approval for anything other than item void and Clear Cart
- FBR final submission
- Customer creation
- Force sync/settings operations needing server

## Offline gift voucher issuance

With the matching ERP schema/backend update, signed Gift Voucher Criteria refresh on scoped server change notifications. The existing server-health request carries a cheap revision token to recover missed events without an additional polling timer. Startup, window focus/reconnect and manual configuration refresh check conditionally; unchanged revisions do not regenerate or rewrite snapshots. Refresh is independent of the idle catalog scheduler and does not interrupt an open cart. The POS Configuration screen shows rule count and last successful refresh. Failed refresh keeps the last good set; an empty successful result removes obsolete rules. Each ERP/profile/hardware cache stays separate.

A new sale freezes the signed rules and a deterministic code into its queued payload before the first submit attempt, including online attempts whose response might be lost. Offline issuance uses unrounded grand total net of same-sale redemptions, distinct positive SKUs and the signed site rounding/timezone. Receipt code, amount, original-sale expiry and minimum next purchase persist across later rule edits and queue retries. The server verifies the promise against authoritative totals in its invoice transaction. If the values differ, the sale stays visibly queued for supervisor review while subsequent sales continue syncing. No voucher claim is silently rewritten.

Initial criteria sync is required for offline vouchers: without it sales still queue, and their receipts warn that eligibility will be checked after sync. A disconnected till uses the last successful rules until it reconnects. Gift voucher redemption still requires online validation after the issuing sale has reached ERP.

## Offline Foodpanda credit (v3.0.58)

A prepared Foodpanda credit sale (profile's configured customer, one zero-amount
row of the configured mode) is exempt from payment-coverage checks offline and on
F6. It is not exempt from cart, catalog or local tax checks. Payment rows with a
blank method are rejected. Queued sales view their stored local receipt. The
update does not rewrite sales already queued with a bad row.

## Branch/profile online stock control (v3.0.67)

The shared POS core distinguishes new live sale capture (`stock_sale_mode:
online`) from completed queued/offline replay (`offline_replay`). Cashier PIN
login (`offline_authenticated`) is independent. Network failure or an unstructured gateway response (502–504, 520–526) retains the same
bill ID and queues an offline replay; an explicit server stock rejection remains
Failed and editable. A local history-save failure after an HTTP response does not
become an offline-success fallback. Queued legacy payloads acquire replay mode
when synchronized without changing their ID, creation time or payment values.

This requires the matching aimatic branch/profile stock-control backend. Keep
its checkboxes off until all S7 pilot tills run the updated build and old queues
are synced. Existing old clients omit capture mode and remain compatible, so the
backend cannot claim to enforce their online sales. Release follows the normal product release process. Offline availability
is not guaranteed across disconnected tills and stock may still become negative.

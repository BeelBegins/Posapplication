# F6 payment refresh (review candidate)

Implements the user-selected third preview in the existing POS renderer. Changes
are confined to payment markup, scoped theme-aware styles, and render/keyboard
handling; shared submission, payments, stock, pricing, loyalty and offline APIs
remain unchanged. No version bump or published release is part of this change.

Large amount due and change, readable configured payment methods, split-row
editing, saved tender versus applied amount, and a pinned explicit confirmation
replace the old summary grid. Gift-voucher/loyalty amounts remain visible.
Foodpanda Credit Sale is still conditional on the existing profile logic.
Buttons can be activated with Enter after tabbing; Enter inside the amount field
still adds a payment; F6 explicitly completes and Esc returns to the cart. The
three-column grid remains consistent with arrow-key navigation on all sizes.

Styles use existing theme tokens, not a forced global theme. The approved preview
uses Modern Blue; other selected themes retain their palettes. A compact-height
layout supports 1280 × 720 tills; mobile scrolls within the dialog body while the
change/confirmation footer remains visible.

Local review: `node scripts/preview-f6-payment.cjs`, then open the printed local
address. Uses the actual markup, CSS and extracted renderer payment functions,
with sample totals and in-memory draft storage. CSP blocks ERP/network calls.
The example uses card 2,000 then cash 5,000 against payable 6,480, preserving
existing row-order overpay validation. Real till integration is a release check.

Validation and source/implementation screenshots are documented in design-qa.md.
Payment icon assets are Bootstrap Icons v1.11.3 (MIT); see docs/licenses.

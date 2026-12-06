# F6 payment redesign QA

final result: passed

Target: the third displayed generated image selected by the user, saved as
`/home/nabeel/Documents/Codex/2026-11-13-check-in-szl-how-highlited-payments/f6-payment-design-previews/preview-3.png`.
Implementation: `implemented-option-3.png` in the same folder. Both images were
opened together in one comparison input at their native 1487 × 1058 pixels;
browser deviceScaleFactor 1. The modal's financial values and controls are
readable at this resolution, so a separate crop was not required.

## Findings resolved

- P2: initial 1280 × 720 rendering clipped the amount entry behind the pinned
  footer and required scrolling for the two sample splits. Added a compact-height
  layout. Re-capture confirms amount entry, two split rows, totals and confirmation
  all fit without body scroll for this sample.
- P2: the old display counted current input as Tendered and showed the entire
  saved tender as Paid. Display now distinguishes saved tender, applied amount
  and change, and does not imply an unsaved typed amount has been added. No saved
  tender, payment-validation, payable, tax or submission arithmetic was changed.
- P2: the newly added Back button needed Enter activation as well as click/Esc.
  Dialog buttons now retain explicit Enter activation; amount-field Enter still
  adds the amount. Browser verified Back, method selection and F6 behavior.

## Required fidelity surfaces

- Typography: existing Segoe UI/system stack, bold centered amount, larger method
  labels, tabular monetary figures; intentionally smaller hierarchy on compact
  tills and phones. No clipping in the tested normal state.
- Spacing/layout: matched single-column composition, three-column method grid,
  full-width amount entry, row-separated splits and persistent change/confirmation
  footer. Normal desktop, 1280 × 720 and 390 × 844 Android-style viewport checked.
  Phones scroll the body while keeping the footer visible.
- Colors/tokens: existing Modern Blue palette in the preview; styles follow the
  app's configured theme. Dark Premium also captured and inspected. Other screen
  backgrounds are retained from the existing app rather than recreated from the
  generated concept. The stronger keyboard focus ring is intentional.
- Assets: original Bootstrap Icons v1.11.3 cash/card/phone/wallet/bank SVGs used as
  CSS mask assets, with upstream MIT license in docs/licenses. No remote asset
  dependency, new package dependency, generated drawing or fake icon glyphs.
- Copy/content: due 6,480, loyalty 120, tendered 7,000, applied 6,480 and change 520
  match the concept. Actual configured method names and conditional Foodpanda
  Credit Sale remain dynamic. Add/Complete/Back explain their shortcuts.

## Intentional product constraints

The example enters Credit Card 2,000 first, then Cash 5,000. The generated concept
showed those two rows in the reverse order. Existing noncash-overpay validation
consumes rows in order, so showing the real insertion order preserves the valid
workflow and auditability. No sort or payment allocation rewrite was introduced.

The payment preview uses sample data and an in-memory IPC stub. It exercises real
renderer functions/keyboard code; completing it does not submit a bill. Live ERP,
FBR, printer integration and physical touch/virtual-keyboard behavior have not
been exercised. Existing shared tests cover the underlying offline/credit flow.
No complete accessibility-compliance claim is made.

## Verification

- POS Electron build passed.
- 227 shared/focused tests passed, including four summary invariants and gateway recovery coverage.
- Browser: real add/edit/remove, partial-payment guard, noncash overpay, cash
  ceiling, Exact amount, unsaved-amount guard, explicit F6, Esc, Back via Enter,
  arrow and number method selection; no JavaScript errors.
- Desktop/compact/mobile screenshots saved and inspected; dark theme inspected.
- No remaining P0/P1/P2. P3: exact system font rendering varies by till OS.

## Handoff

Run `node scripts/preview-f6-payment.cjs` for the local sample preview (default
127.0.0.1:8926). It has connect-src none and never connects to ERP. Production
release v3.0.69 includes the user-approved design and server-disconnect recovery. The sample preview never submits real bills.

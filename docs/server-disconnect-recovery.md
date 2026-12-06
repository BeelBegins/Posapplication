# Server disconnect recovery

The HTTP error formatter previously forwarded non-JSON response bodies verbatim. A Cloudflare 502 page therefore appeared as raw HTML text in the cashier notice. The formatter now replaces HTML documents with a short message, preserves readable ERP rejection text, and bounds unexpected details. The notice scrolls long legitimate messages while keeping its action visible.

HTTP 502–504 and Cloudflare 520–526 without structured Frappe rejection details use the existing durable offline sale path. The prepared bill keeps its terminal invoice ID and voucher snapshot. Reconnection replays that same ID through the server idempotency contract. Real stock, permission, authentication, and other structured ERP rejections never become an offline success. Refunds are not automatically queued by this change. General HTTP 500 remains a server error.

Health polling recognizes these gateway statuses as unavailable; authentication still reports a rejected terminal key only on HTTP 401. Existing offline cashier eligibility, tax estimates, payment guards and provisional FBR receipt behavior continue to apply.

Verification: shared automated suite covers oversized HTML, business rejection preservation, gateway classification, failed credentials, and a 502 followed by successful replay with the same bill ID and no second replay. Local browser checks cover the F6 payment flow and bounded notice at desktop/mobile sizes. These client changes do not establish or repair the historical origin-server outage shown in the photo.

Rollback: publish a new version reverting the client changes; never replace published installers under an existing tag. No ERP database migration or backend restart is part of this release.

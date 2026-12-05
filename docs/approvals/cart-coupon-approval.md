# Approval — Coupon box on the cart page (server cart)

| | |
|---|---|
| Date | 2026-12-05 |
| Approved by | Director (in chat: "approved") |
| Scope | Storefront cart page and "Add to cart"; omp-api unchanged |

## Request

"Add a coupon box to the cart page."

## Why the cart changes too

The storefront cart lived only in the visitor's browser with estimated prices. Coupons are checked and calculated by the API against the server cart (`/cart`, `/cart/items`, `/cart/coupon`). The coupon box therefore needs the storefront to use the server cart.

## Approved plan

| # | Change |
|---|---|
| 1 | Figma first: coupon box in the cart's order summary (desktop and phone) — collapsed "Have a coupon?", code field + Apply, checking, applied ("CODE − ₹X" with Remove), rejected with the API's reason |
| 2 | Storefront passes `/api/*` through to the API under its own address (as the admin app does) so the cart cookie works |
| 3 | "Add to cart" and the cart page use the server cart with server prices; the total includes the discount |
| 4 | Items in a visitor's old browser cart are handled once |
| 5 | Checkout stays closed on the live site until SMS (D-25) and the payment gateway (D-06); API coupon rules unchanged |
| 6 | Tested locally on phone and desktop with a test coupon in the dev database, then pushed live |

## Delivery

- Figma (2026-12-05): new "Coupon Box" component set on "03 — Components" (Collapsed, Entering, Checking, Applied, Rejected; "Doc / Coupon box"). "Order Summary" gained a "Show coupon" switch (off by default, so checkout screens are unchanged); SF-CART-01 and SF-CART-01-M show it in the Applied state. The earlier separate coupon field on SF-CART-01-M is hidden, not deleted.
- Website: omp-storefront `acabc9c`, live 2026-12-05. Tested locally on desktop and at 375 px against the dev API with test coupon LOCALTEST10 (10 %, minimum ₹1,000): unknown code rejected with the API's reason; valid code gives "Discount (LOCALTEST10) − ₹140.00" on ₹1,400, GST charged on the discounted amount, total ₹1,486.80; Remove restores the full total; a saved code that no longer applies shows the reason ("needs an order of at least ₹1000 before GST") with Remove. Live check: add to cart through the site's /api pass-through sets the cart cookie (201), a made-up code returns the API's reason; test line deleted afterwards.
- Old browser carts (item 4): those items only kept their option labels, not the configuration the server needs, so they can't be re-added automatically. Instead the cart lists them once with links to add them again, and a Dismiss button.
- Artwork choices made on the product page stay in the browser, per cart line, until artwork storage (D-05) is decided.
- Watch: the API's per-instance rate limits now see cart traffic arriving through the storefront; fine at current volume.

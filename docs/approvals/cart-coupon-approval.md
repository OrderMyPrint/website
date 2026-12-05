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

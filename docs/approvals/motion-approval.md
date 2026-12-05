# Approval — Effects, animations and transitions (storefront)

| | |
|---|---|
| Date | 2026-12-05 |
| Approved by | Director (in chat: "approved") |
| Scope | Storefront, phone and desktop |

## Request

"Give some effects and animations and transitions to the webpages and its content in mobile view as well as desktop view."

## Approved plan

| # | Where | Effect |
|---|---|---|
| 1 | Foundations | Motion tokens: fast 150 ms, standard 250 ms, slow 400 ms, one easing curve; in code and on the Figma Foundations page |
| 2 | Page load | Hero heading and buttons fade up in sequence; hero photo settles from slightly zoomed |
| 3 | Scrolling | Sections and cards fade up as they come into view, once, cards in sequence |
| 4 | Hover (desktop) | Cards lift and their photo zooms slightly; buttons lift; arrows nudge |
| 5 | Tap (phone) | Cards and buttons press in slightly |
| 6 | Fold-outs | Footer groups, "Prices by quantity" and "Product details" open smoothly; chevron turns |
| 7 | Configurator | Small check "pop" on the chosen option; price fades to the new amount |
| 8 | Between pages | Soft cross-fade on navigation |
| 9 | Header and menu | Header gains a light shadow after scrolling; phone menu slides in |

## Rules

- Subtle and short; transform and opacity only, no layout shift.
- All motion is switched off when the visitor's device asks for reduced motion.
- Not included: Lottie illustrations (D-26 still open), parallax or scroll-jacking.

## Delivery

- Website: omp-storefront `f31609b`, 2026-12-05. Checked locally on desktop and at 375 px: hero entrance, scroll reveal (including fast scrolls and jumps), card/button hover and press, footer/price-table/product-details fold-outs, check pop, price fade, page fade, header shadow, phone menu slide-in. Type check, lint, 23 tests and production build pass.
- Header: to make the shadow meaningful, the header's main row (and the category bar on tablet/desktop) now stays at the top while scrolling; the announcement and help bar scroll away. Sticky side panels (product photo, cart summary, help contents) sit below it.
- Figma: page "02 — Foundations & Design Tokens", new "Section / Motion" (tokens and the nine behaviours) and a "Motion" variable collection (duration/fast, duration/standard, duration/slow, easing/out).
- Follow-up 2026-12-05 (Director, in chat: "keep the header from staying on top on phones"): on phones the header scrolls away with the page; it stays at the top only on tablet and desktop.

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

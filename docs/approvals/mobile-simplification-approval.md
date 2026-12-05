# Approval — Simpler mobile storefront

| | |
|---|---|
| Date | 2026-12-05 |
| Approved by | Director (in chat: "approved") |
| Scope | Storefront at phone widths (below 768 px) only; tablet and desktop unchanged |

## Request

"In the mobile view of the web pages make it lesser content full and more visual only or hide certain unnecessary content for the mobile view."

## Measured before the change (live site, 375 px wide)

- Homepage: about 8,590 px tall (about 10½ screens); hero photo below the first screen; footer about 905 px.
- Visiting Cards product page: about 5,914 px tall, about 470 words.

## Approved changes (phones only)

| Area | Change |
|---|---|
| Hero | Photo first, then headline and two buttons; hide the paragraph, the three ticks and the pre-press note |
| Assurance strip | Icons with 2–3 word labels in one swipeable row |
| Categories | Two-column picture tiles, names only |
| Popular products | Swipeable picture cards: photo, name, "from ₹…"; no descriptions |
| Price estimator | Hidden (product pages already show live prices) |
| How it works | Four icons in a row, one short line each |
| Bulk quote band | One line and a button |
| Print ideas | Swipeable photos, no text |
| FAQ teaser | Hidden; Help stays in the menu and footer |
| Footer | Link groups fold into tap-to-open sections |
| Product pages | Smaller photo; description and specs fold into "Details"; option hint text hidden; quantity price table folded |

Target: homepage about 4–5 screens on a phone. Figma phone frames are updated alongside the code.

Admin-managed sections keep their per-device visibility switches; these changes apply to how each section renders on phones.

## Delivery

- Website: omp-storefront `6fd0675`, live 2026-12-05. Measured at 375 px: homepage 8,590 → 3,623 px; Visiting Cards page 5,914 → 4,560 px.
- Figma (page "05 — Storefront Mobile", SF-HOME-01-M; page "06 — Product Configuration", SF-PDP-01-M … SF-PDP-07-M), 2026-12-05: removed content is hidden (not deleted) so it can be restored; hero photo moved first; product-page price table and details shown as collapsed "Prices by quantity" and "Product details" rows using the Accordion Item component.

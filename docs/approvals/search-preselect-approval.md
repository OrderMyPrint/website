# Approval — Search opens the product with the searched options chosen

| | |
|---|---|
| Date | 2026-12-11 |
| Status | **Approved and live** |
| Approved by | Director (in chat, 2026-12-11) |
| Scope | Storefront search (SF-SRCH-01) and product configurator (SF-PDP-01…07). No visual change, no API change. |

## Request

The Director searched "Matte lamination visiting card" (https://omp-storefront.vercel.app/search?q=Matte+lamination+visiting+card), got three product cards (Visiting Cards, Brochures, Stickers), and asked:

"it must open the visiting card detail page with selection of the matte and lamination if shown on the landing page"

## Delivered (storefront `9e71f57`)

| Situation | What happens now |
|---|---|
| The search names one product in full ("matte lamination visiting card", "dtf stickers", "brochure") | The product page opens directly. Options the search names are already selected, e.g. `/products/visiting-cards?finish=matte` opens with Finish = Matte lamination, and the price is for that option. |
| Two product names fit ("dtf stickers" contains "stickers") | The longer, more specific name wins. |
| The search names several options ("double sided rounded visiting cards") | All of them are selected (Double-sided, Rounded corners). |
| A word fits several options equally ("matte visiting cards": matte paper or matte lamination?) | Nothing is guessed; the product opens with its usual defaults. |
| The search names no product in full ("matte", "glossy lamination") | The results list shows as before, but each card opens its product with the options that clearly match (e.g. Brochures with Gloss lamination). |

How it decides:
- Words are matched against the catalogue's own product names and option labels, so new products and options from admin work automatically.
- Small word-form differences are allowed ("laminated" = "lamination", "cards" = "card").
- Options marked unavailable are never chosen. An option that would break one of the product's option rules is skipped.
- The options live in the link (`?finish=matte&sides=double`), so a configured product page can be shared or bookmarked.
- Voice search uses the same search, so it behaves the same way.

## Checks

- Unit tests for the matcher (`src/lib/searchMatch.test.ts`, 9 tests). Full suite: 32 passed. Type check, lint and production build all pass, and the product page is still pre-rendered.
- In the browser, these searches behaved as in the table above: "Matte lamination visiting card", "double sided rounded visiting cards", "dtf stickers", "stickers", "matte", "matte visiting cards", "glossy lamination" and "corporate t-shirts front and back".
- Price check: Visiting Cards, 500 pcs. The estimate is ₹1,652.00 with the default Soft-touch finish and ₹1,557.60 with Matte lamination.

## Follow-up: quantity (2026-12-11, Director in chat)

"check it on the live site, and the search does not take the quantity i said"

Delivered in storefront `4d0ce8d`. The quantity in a search now goes onto the product page with the options. For example, "500 matte lamination visiting cards" opens `/products/visiting-cards?finish=matte&qty=500`.

| Search | Opens with |
|---|---|
| "500 matte lamination visiting cards" | Matte lamination, 500 cards |
| "matte lamination visiting card 1000 pcs" | Matte lamination, 1,000 cards (₹2,761.20 estimate) |
| "qty 250 double sided visiting cards" | Double-sided, 250 cards |
| "kraft 350 visiting cards" | Kraft 350 GSM paper; quantity unchanged (350 is the paper weight) |
| "100 corporate t-shirts front and back" | Front + Back print, 100 pieces, with the page's usual size mix scaled to 100 |

Rules for reading a quantity:
- Accepted forms: "1,000", "2k", "250pcs", "qty 250", and a plain number before or after the product name.
- Sizes and weights are not quantities: "350 gsm", "85 x 55", and "kraft 350", where the number belongs to that option's name.
- A number is read as the quantity only when nothing else claims it. "300 visiting cards" is 300 cards, not Classic Matte 300 GSM.
- If the quantity is below the product's minimum, the page says so, as it would for a typed quantity.

Checks: 37 unit tests pass, along with type check, lint and production build. The searches above were checked in the browser and on the live site.

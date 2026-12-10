# Approval — OMP-branded photos across the website

| | |
|---|---|
| Date | 2026-12-10 |
| Approved by | Director (in chat: chose "New photos + real logo (Recommended)") |
| Scope | The 17 storefront photos in `omp-storefront/public/images` (hero, 4 categories, 9 products, bulk kit, process, 3 print ideas); same file names |

## Request

"make all the products and web pages images to be omp (logo) branded kit"

## Approved approach

1. New product photos in the logo's colours (navy, cyan, magenta, yellow) with flat, front-facing print areas, made with an image generator **without any logo or lettering**.
2. The real OMP logo (`docs/brand/derived/omp-logo-transparent.png` / mark / compact — cut-outs of the supplied master) is placed on each print area by a script (scaled and positioned only). The supplied master in `docs/brand/supplied/` is not touched; the generator never draws the logo.
3. Three samples shown to the Director first; then the other images, the Figma image fills, and publishing after the Director's OK.

Photos stay illustrative (AI-generated, as noted in the Phase 1 handoff); they show the brand, not real stock or finishes.

## Samples and follow-up approval

- First samples (logo only on blank items) — Director: "the letterhead, tshirt, visiting card all they look simple just with logo, i need a proper brand kit and that same must be shown as product images respectively".
- Revised samples: a full OMP brand kit (card front/back, letterhead, envelope, tri-fold brochure, stickers, T-shirt print) shown in the homepage, Visiting Cards, Letter Pads and Corporate T-Shirts photos — Director: "go ahead with the rest in this style".

## Delivery — 2026-12-10

- **Brand kit artwork:** `docs/brand/derived/brand-kit/` (script, 18 flat designs, photo scenes). Colours sampled from the logo; the ring motif echoes the logo's double outline. Contact lines are grey placeholder bars; only "Your Name" / "Designation" appear as sample words. No prices, addresses or phone numbers.
- **Storefront:** all 17 photos replaced, same file names (omp-storefront `618f301`); alt text updated on the home, About and How-it-works sections to describe the new photos. `npm run check` (lint, types, 23 tests) and `npm run build` passed; checked on the local preview at 1440 px and phone width, every photo loads through the image optimiser. Vercel production deploy: success.
- **Figma:** 360 image fills on 9 pages (Components, Storefront Desktop/Mobile/Tablet, Product Configuration, Cart & Checkout, Customer Account, Admin Operations, Prototypes) now use the new photos, matched by file hash. The 17 photos and the 14 blank AI source images sit in the section "Brand kit — site photos (approved 2026-12-10) and blank AI sources" on the Cover page.
- **Still illustrative:** the photos are composites (AI-generated blank items + scripted artwork + the real logo files), not photos of printed OMP products.

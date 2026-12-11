# About page redesign — approval record

## Director request (verbatim, 2026-12-11)

> "make the about us page more better take reference of the about us page from keraeva website"

The reference is keraeva.com/about, credited "Designed & Developed by Digitech Miner". Only its section order and layout were followed. None of its copy, branding or assets were used.

## Delivered (storefront 3c0ade6, pushed to main)

The new About layout is `src/components/about/About.tsx` and `About.module.css`, used by `src/app/about/page.tsx`. From top to bottom:

1. **Banner:** navy gradient with a dot pattern and a spectrum rule. It has a breadcrumb, eyebrow, an H1 with the last word in the brand spectrum, the lead, and quick links (Shop products, Bulk & corporate quotes, Contact us).
2. **Story split:** the photo has the hero-style frame and overlaps the banner, with a badge "Every file checked by a person". Beside it are the "How we work" heading and body, plus three check bullets.
3. **Statement:** a centred headline and one line of copy.
4. **Feature strip:** GST, Pre-press and Live. There are no numbers, because none have been supplied.
5. **"How an order travels":** a five-step timeline (Configure → Upload artwork → Pre-press review → Print & QC → Dispatch & track). On phones it stacks vertically with the line down the left.
6. **Our purpose:** Mission and Vision cards, side by side.
7. **Why Order My Print:** four numbered cards, 01–04.
8. **Who looks after your order:** Pre-press, Production & QC, and Customer support. The support card shows the published phone number and hours. No names or photos are shown.
9. **Call to action:** "Shop products" plus "Get a bulk quote".

Left out:
- Keraeva's newsletter, because no newsletter integration exists.
- Its team headshots and founding-year timeline, because no such facts have been supplied.

### What still comes from the admin

When the admin has a published `/about` page, these come from it:
- title, overline and lead;
- the "How we work" image-text block;
- the CTA band.

Any other admin blocks render under the people section. Without an admin page, the built-in text below is used.

### Checks

- At 1440, 768 and 375 widths: no sideways scroll and no console errors.
- The timeline stacks on phones.
- Type-check and lint are clean, and the production build passes.

## Copy that needs Director sign-off (DRAFT)

These lines were written for this page. They describe only what the site already does. The mission and vision are statements of intent that the Director should confirm or rewrite.

- **Story eyebrow:** "Printing across India"
- **Story bullets:** "GST shown before checkout" · "Every file reviewed by a person" · "Every stage tracked to your door"
- **Statement:** "Where a clear price meets a careful print." / "Order My Print makes ordering print as simple as ordering anything else online — without losing the human check that makes print come out right."
- **Strip:**
  - "GST — Shown before checkout, with an invoice for every order"
  - "Pre-press — A person reviews every file before it is printed"
  - "Live — Tracking for every stage, from artwork to delivery"
- **Journey steps:** as listed above, each with a one-line explanation.
- **Our mission (DRAFT):** "Make professional printing easy to order for individuals, businesses and corporate teams across India — with honest prices and careful work."
  - Bullets: show the full price, GST included, before you pay · have a person check every file · keep you informed at every stage.
- **Our vision (DRAFT):** "To be the print partner people come back to — where ordering print is clear, quick and dependable."
  - Bullets: products configured online in minutes · bulk and corporate orders handled by quotation · quality that is checked, not assumed.
- **Why Order My Print:** Transparent pricing · Pre-press review · Order tracking · Bulk & corporate quotes, each with one line.
- **People intro:** "Three teams handle every order, from the file you upload to the box at your door."

## Status

- Live on the storefront once Vercel finishes deploying 3c0ade6.
- Figma (2026-12-11): new desktop screen **SF-ABOUT-01 · About us** was added to the storefront Desktop page, matching storefront 3c0ade6 section by section. The story photo is the same process photo, the icons are Lucide components, and the CTA uses the Pop / Pop Light buttons. The mission and vision cards are labelled DRAFT in Figma until the Director signs off the copy. There is no phone frame yet. The page stacks the same sections in one column.
- The draft copy is awaiting Director sign-off.

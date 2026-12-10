# Approval — One-row header menu and voice search

| | |
|---|---|
| Date | 2026-12-10 |
| Approved by | Director (in chat: chose "One row, as proposed (Recommended)"; voice search asked for directly in chat) |
| Scope | Storefront header on desktop, tablet and phone; admin Navigation editor; Figma header components and screens |

## Requests

1. "also make the header menu same structured as https://theboxandlabelco.com/"
2. "in the search bar keep a mic so that people can directly speak and search whaterver they want form our website"

Only the reference site's **layout pattern** is followed (one header row; one item opens a simple dropdown of categories with their products). Its wording, branding, assets and business rules are not used (CLAUDE.md).

## Approved structure

- Optional announcement bar (admin) stays on top.
- One row: logo · **Home · Shop all · Categories ▾ · Bulk quotes · About us · Contact** · search (with mic) · Sign in · cart (and "Install" on phones).
- **Categories ▾** opens a simple dropdown: each category, with its visible products underneath, built automatically from the live catalogue. No images.
- Removed: the help bar (phone + help links) and the separate category bar. Phone stays in the footer and Help; **Track order** moves to the footer, the Help page and the account menu.
- Phone: hamburger drawer with the same items; Categories folds open; search stays in the header.
- The menu items stay editable in admin → Website content → Navigation.

## Voice search

- A mic button inside the search box. Tap → the browser asks for microphone permission → speech becomes the search text → results open.
- Uses the browser's own speech recognition (Web Speech API); no new service or account. Shown only in browsers that support it (Chrome, Edge, Safari); hidden elsewhere. Language: English (India).
- Privacy: those browsers send the audio to their maker (Google / Apple) to turn it into text. The privacy policy should say so before launch — wording for the Director / legal to confirm.

## Delivery — 2026-12-10

- API: omp-api `d7b7f6d`. New navigation menu `main` (up to 8 items: links plus one Categories dropdown). Public `GET /content/navigation` returns `main`. The dropdown lists the header categories with their visible products, read from the live catalogue. Until staff publish their own menu, a default is served and offered in admin (Home, Shop all, Categories, Bulk quotes, About us, Contact). No database change.
- Storefront: omp-storefront `3f36e6a`. One-row header, Categories dropdown, voice-search mic, phone drawer, and a Track order link on the Help page.
- Admin: omp-admin `23cc847`. Website content › Navigation now has a "Header menu" card: rename, reorder, phone on/off, add a link, add or remove the Categories dropdown. It replaces the old help-bar card.
- Figma (file 9O88DWSEv7qCKPYOn5GwZy, pages 03 and 05):
  - Header / Desktop, Tablet and Mobile rebuilt to one row.
  - New component Icon/mic.
  - "Mega Menu" is now "Categories dropdown" (two columns, no promo card).
  - SF-NAV-01-M drawer updated.
  - Every screen that uses the header picks up the change.
- Tests:
  - Content API tests 15 pass (new: default menu, dropdown products, one-dropdown rule, publish). Full API suite 119 pass.
  - Storefront type check, lint and production build pass. Admin type check, format and tests pass.
  - Checked in the browser at 1440, 1200, 800 and 375 px. Voice search was tested with a simulated speech result (it reached `/search?q=visiting+cards`) and with a blocked microphone (it showed "Allow the microphone to search by voice.").
- Live, checked 2026-12-10: Vercel deploys succeeded for all three commits. The live API returns the six menu items with 3 / 2 / 1 / 1 products under the categories. The live homepage shows the one-row menu.

Differences from the approved structure:

| Item | Difference | Why |
|---|---|---|
| Track order | It is in the footer (Help column), on the Help page and in the phone drawer. It is not in an account menu. | There is no customer account menu yet. |
| Layout below 1360 px | The search box moves to its own line under the menu. Tablets show the menu directly, with no hamburger. Phones (under 768 px) use the drawer. | Below 1360 px the search box would otherwise be squeezed to about 150 px. |
| Category order in the dropdown | It follows the existing category-bar list (Business Stationery, Marketing Print, Custom Transfers, Corporate Merchandise). The admin card edits the menu items, not this order. | No editor for the category order existed before; it can be added on request. |
| Privacy policy | No wording has been added yet. Voice search is now listed in the scope of D-09 (privacy policy). | Policy text is a business and legal decision (D-09) and is still pending. |
| Voice search on real devices | Not yet tried with a real microphone on a phone. | It can only be simulated in the preview browser. |

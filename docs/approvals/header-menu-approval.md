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

# Approval — Install the website as an app (phones)

| | |
|---|---|
| Date | 2026-12-05 |
| Approved by | Director (in chat: "Approved, build it") |
| Scope | Storefront; install button on phones only (below 768 px) |

## Request

"When anyone visits the website on mobile they can install the app as a web app on the phone, like a shortcut, and a button shall be visible in the mobile view in the header to install the website as an app."

## Approved plan

| # | Change |
|---|---|
| 1 | Figma first: small "Install app" button in the phone header next to the cart; iPhone help sheet ("Share → Add to Home Screen") |
| 2 | Web app details: name "Order My Print", opens full-screen in brand colours; home-screen icons are new square images made from the logo (supplied logo files untouched) |
| 3 | Android (Chrome and similar): the button opens the phone's own "Install app" prompt |
| 4 | iPhone (Safari): no install prompt exists for websites, so the button opens the help sheet |
| 5 | The button hides once installed or where installing isn't possible |
| 6 | No offline mode; prices and the cart always come live from the server. A minimal service worker only to meet browser install rules |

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

## Delivery

- Figma (2026-12-06): "Header / Mobile" has an "Install" pill before the cart with a "Show install" switch (on by default; every phone screen picks it up); new screen "SF-APP-01-M · Install app help (iPhone) · Mobile" on "05 — Storefront Mobile".
- Icons: `docs/brand/derived/app-icons.cjs` → omp-storefront `public/icons/` (mark unchanged on white; supplied master untouched, checksum unchanged).
- Website: omp-storefront `698154f`, live 2026-12-06. Live check: manifest, service worker and icons are served; pages link the manifest and Apple icon.
- Tested locally at 375 px: a simulated Android install offer shows the button and opens the prompt; with an iPhone browser identity the button opens the help sheet (numbered steps, Share icon), which closes; after "installed" the button disappears; at desktop width it stays hidden. Type check, lint and 23 tests pass.
- Not tested: a real install on a physical Android phone and iPhone (the preview browser can't install apps). Worth a quick try on your phones: open omp-storefront.vercel.app, tap Install.

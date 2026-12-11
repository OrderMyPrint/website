# Sign-in page polish (SF-AUTH-01) — Director request, 2026-12-11

Director request (verbatim, with a screenshot of https://omp-storefront.vercel.app/sign-in):

> "not proper, make it proper and quality"

Problems seen in the screenshot: the left column was plain and much of the screen was empty, the form card was small, and on a tall screen there was a blank strip below the footer.

Delivered (storefront 144ec7a, pushed to main):

- The sign-in area fills the screen under the header and is split in two:
  - Left: a navy brand panel using the same ink gradient and dot grid as the hero. It holds the breadcrumb, headline (with "mobile" in the spectrum gradient), lead, four benefit cards (track orders, manage artwork, GST invoices, bulk quotations) and a one-line OTP note.
  - Right: the form card, centred, larger and with a stronger shadow. It adds a "1 · Mobile number / 2 · Enter OTP" step indicator, the line "new here? Your account is created when you verify", and a "Request a bulk quote" link below the card.
- On phones and tablets the form comes first and the benefits follow.
- Site-wide: the page body is now a flex column, so the footer always reaches the bottom of the screen on short pages.
- No new facts were added. The benefit list is the same as before, and the OTP flow is unchanged (still a pre-launch notice on submit).
- Checked at 1440×900, 2000×1300 and 375×812: the footer ends exactly at the bottom of the page, there is no sideways scroll, the homepage's pinned hero still works, and the build passes.
- Figma (2026-12-11): SF-AUTH-01 desktop and SF-AUTH-01-M phone were redrawn to match.
  - New components:
    - Lucide icons as `Icon / Lucide / …`
    - `Sign-in / Benefit card`, with Title, Detail and swappable Icon properties
  - Desktop: navy brand panel on the left; centred form card on the right, with step chips and the bulk-quote link.
  - Phone: form card first, benefits panel below.
  - The pre-launch notice Alert is kept in the frame but hidden, because it only shows after "Send OTP".

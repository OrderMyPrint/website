# Order My Print — changelog

Every change the Director asked for, newest first, with before/after screenshots where the change is visible.
Screenshots are the top of each page at 1440×900 (phone: 390×844), taken from the storefront built at the commit before and the commit of each change.
Prices and products in the screenshots are the catalogue's at the time of capture (2026-12-11), not necessarily at the date of the change.

## 2026-12-11 — Homepage hero: photos shown whole, like a printed proof

*Storefront · Homepage*

> “mak ethe hero scetion on the home page better as the framed images looks wrost”

- The five shaped frames (blob, orbit, drop, arch, confetti) are gone; every photo shows uncropped.
- Each photo sits on a white mat over a sheet in the slide's accent colour, tilted like a stack of prints, with printer's crop marks and a CMYK bar.
- The stack rises in, then floats gently; pause stops the float and reduced motion turns it off.
- On phones the price tag now sits on the photo.

Commits: omp-storefront 91b7e77 · Record: `docs/approvals/homepage-v2-approval.md`

**Slide 1 · Hero**

| Before | After |
|---|---|
| ![Slide 1 · Hero](screens/home-hero-before-1.jpg) | ![Slide 1 · Hero](screens/home-hero-after-1.jpg) |

**Slide 2 · Business Stationery**

| Before | After |
|---|---|
| ![Slide 2 · Business Stationery](screens/home-hero-before-2.jpg) | ![Slide 2 · Business Stationery](screens/home-hero-after-2.jpg) |

**Slide 3 · Marketing Print**

| Before | After |
|---|---|
| ![Slide 3 · Marketing Print](screens/home-hero-before-3.jpg) | ![Slide 3 · Marketing Print](screens/home-hero-after-3.jpg) |

**Slide 4 · Custom Transfers**

| Before | After |
|---|---|
| ![Slide 4 · Custom Transfers](screens/home-hero-before-4.jpg) | ![Slide 4 · Custom Transfers](screens/home-hero-after-4.jpg) |

**Slide 5 · Corporate Merchandise**

| Before | After |
|---|---|
| ![Slide 5 · Corporate Merchandise](screens/home-hero-before-5.jpg) | ![Slide 5 · Corporate Merchandise](screens/home-hero-after-5.jpg) |

## 2026-12-11 — Inner pages: pinned navy banner; Contact, Bulk quote and Track redesigned

*Storefront · Help, Contact, Quote, Track, Policies, Products, Category, Search, Cart*

> “also kindly make this better” (with a screenshot of the Contact page)
>
> “make this also better” (with a screenshot of the Bulk quote page)
>
> “make other all page better now”
>
> “make the hero section on all pages fixed during scroll same as the homepage we did”

- Every inner page opens with a navy banner in the hero's style: breadcrumb, overline, spectrum headline, chips, optional framed photo.
- The banner stays pinned under the header while the page slides over it, shrinking and dimming slightly.
- Contact: the form rises into the banner, topic chips replace the dropdown, and a 'Before you write' list sits beside it.
- Bulk quote: numbered form sections, a 'How it works' timeline and a call card.
- Track: the lookup card rises into the banner, with the order stages as a timeline.
- Policies read on a white sheet; the About banner is pinned the same way.

Commits: omp-storefront 200ab58 · Record: `docs/approvals/inner-pages-banner-approval.md`

**Contact**

| Before | After |
|---|---|
| ![Contact](screens/3c0ade6-contact.jpg) | ![Contact](screens/200ab58-contact.jpg) |

**Bulk quote**

| Before | After |
|---|---|
| ![Bulk quote](screens/3c0ade6-quote.jpg) | ![Bulk quote](screens/200ab58-quote.jpg) |

**Track order**

| Before | After |
|---|---|
| ![Track order](screens/3c0ade6-track.jpg) | ![Track order](screens/200ab58-track.jpg) |

**Help centre**

| Before | After |
|---|---|
| ![Help centre](screens/3c0ade6-help.jpg) | ![Help centre](screens/200ab58-help.jpg) |

**All products**

| Before | After |
|---|---|
| ![All products](screens/3c0ade6-products.jpg) | ![All products](screens/200ab58-products.jpg) |

**Category**

| Before | After |
|---|---|
| ![Category](screens/3c0ade6-category.jpg) | ![Category](screens/200ab58-category.jpg) |

**Cart**

| Before | After |
|---|---|
| ![Cart](screens/3c0ade6-cart.jpg) | ![Cart](screens/200ab58-cart.jpg) |

## 2026-12-11 — About page redesigned

*Storefront · About*

> “make the about us page more better take reference of the about us page from keraeva website”

- New About page: banner, story with photo, statement, journey, purpose, why us, team and a call to action.
- Only the reference's layout pattern was followed. Mission and vision wording is a DRAFT awaiting the Director's sign-off.

Commits: omp-storefront 3c0ade6 · Record: `docs/approvals/about-page-approval.md`

**About**

| Before | After |
|---|---|
| ![About](screens/144ec7a-about.jpg) | ![About](screens/3c0ade6-about.jpg) |

## 2026-12-11 — Sign-in page made 'proper and quality'

*Storefront · Sign in*

> “not proper, make it proper and quality”

- Full-screen split: a navy brand panel with four benefit cards beside a stronger sign-in card.
- The footer always reaches the bottom of the screen.

Commits: omp-storefront 144ec7a · Record: `docs/approvals/sign-in-polish-approval.md`

**Sign in**

| Before | After |
|---|---|
| ![Sign in](screens/f115b60-signin.jpg) | ![Sign in](screens/144ec7a-signin.jpg) |

## 2026-12-11 — Hero: own background per slide, photo fit, pinned hero

*Storefront · Homepage*

> “and the background of the hero must have different graphics on each slide (currently dots) and each must have different gradient colored background”
>
> “also the mockup photos shown in each frame on the hero section are not uptomark the photo must be properly visible currently the photo is cut down in the frames”
>
> “also the hero section must be fixed so that during the scroll it looks like the hero section hides into the behind and the below other sections comes upward during or after scroll”
>
> “the blurry effect looks good but not upto the mark make the image covered into the frame”

- Five backgrounds (ink, ocean, berry, violet, teal), each with its own gradient and pattern, cross-fading with the slides.
- The hero stays pinned while the rest of the page slides up over it.
- Each frame takes its photo's proportions and the photo covers it.

Commits: omp-storefront 3fb7818, omp-storefront f115b60 · Record: `docs/approvals/homepage-v2-approval.md`

**Homepage, first screen**

| Before | After |
|---|---|
| ![Homepage, first screen](screens/291e51d-home.jpg) | ![Homepage, first screen](screens/f115b60-home.jpg) |

## 2026-12-11 — Hero: an animated frame per slide (since replaced)

*Storefront · Homepage*

> “the img on the slider have the square shaed only on each slide make the frame to be animated and on each slide the frame must be different like circles hover around, droplets bigger size hiver etc”

- Each slide's photo got its own animated frame: blob, orbiting planets, droplet, arch with ripples, rocking card with confetti.
- Fixes the same day: pausing no longer froze the photo, and the price tag sat in front of the photo.
- Replaced later the same day by the printed-proof look (top entry).

Commits: omp-storefront adacf60, omp-storefront 3878c89, omp-storefront 291e51d · Record: `docs/approvals/homepage-v2-approval.md`

**Homepage, first screen**

| Before | After |
|---|---|
| ![Homepage, first screen](screens/9761858-home.jpg) | ![Homepage, first screen](screens/adacf60-home.jpg) |

## 2026-12-11 — Search opens the product with the searched options chosen

*Storefront · Search and product pages*

> “it must open the visiting card detail page with selection of the matte and lamination if shown on the landing page”

- A search that names one product (for example 'Matte lamination visiting card') opens that product with the matching options already chosen.
- A quantity in the search is taken too. No visual change.

Commits: omp-storefront 9e71f57, omp-storefront 4d0ce8d · Record: `docs/approvals/search-preselect-approval.md`

## 2026-12-10 — Hero slider filling the first screen

*Storefront · Homepage*

> “make lesser content from the hero section and make adjust the height of the hero in such a way that while opening the website the header and hero must cover the entire screen height”
>
> “and give slider same as the reference website”

- Header and hero together fill the first screen; the hero shows less text.
- Five slides: the hero, then one per category from the live catalogue with its photo and lowest 'From' price.
- Auto-advances every 6 s, pauses on hover or focus, has a pause button and never moves with reduced motion.

Commits: omp-storefront 9761858 · Record: `docs/approvals/homepage-v2-approval.md`

**Homepage, desktop**

| Before | After |
|---|---|
| ![Homepage, desktop](screens/618f301-home.jpg) | ![Homepage, desktop](screens/9761858-home.jpg) |

**Homepage, phone**

| Before | After |
|---|---|
| ![Homepage, phone](screens/618f301-home-phone.jpg) | ![Homepage, phone](screens/9761858-home-phone.jpg) |

## 2026-12-10 — OMP-branded photos across the site

*Storefront · All pages with photos*

> “make all the products and web pages images to be omp (logo) branded kit”

- The 17 storefront photos were replaced with photos in the logo's colours, with the real OMP logo placed on each print area by a script.
- The supplied logo master was not touched.

Commits: omp-storefront 618f301 · Record: `docs/approvals/brand-kit-images-approval.md`

**All products**

| Before | After |
|---|---|
| ![All products](screens/5ce5807-products.jpg) | ![All products](screens/618f301-products.jpg) |

**Category**

| Before | After |
|---|---|
| ![Category](screens/5ce5807-category.jpg) | ![Category](screens/618f301-category.jpg) |

## 2026-12-10 — Homepage visual redesign (v2)

*Storefront · Homepage*

> “take home page visual web page content style and design reference highly motivated from the https://theboxandlabelco.com/”

- Dotted navy hero band, spectrum highlight in the headline, framed photo, pill buttons, bolder sections.
- Only the reference's layout and visual-style pattern was used; all wording, photos and prices are Order My Print's own.

Commits: omp-storefront 5ce5807 · Record: `docs/approvals/homepage-v2-approval.md`

**Homepage**

| Before | After |
|---|---|
| ![Homepage](screens/3f36e6a-home.jpg) | ![Homepage](screens/5ce5807-home.jpg) |

## 2026-12-10 — One-row header with a Categories menu and voice search

*Storefront · Header (and admin navigation editor)*

> “also make the header menu same structured as https://theboxandlabelco.com/”
>
> “in the search bar keep a mic so that people can directly speak and search whaterver they want form our website”

- One header row: logo, menu with a Categories dropdown, search with a mic button, sign in and cart.
- A phone drawer for the menu. The admin gets a header menu editor.

Commits: omp-storefront 3f36e6a, omp-admin 23cc847, omp-api d7b7f6d · Record: `docs/approvals/header-menu-approval.md`

**Header, desktop**

| Before | After |
|---|---|
| ![Header, desktop](screens/698154f-home.jpg) | ![Header, desktop](screens/3f36e6a-home.jpg) |

**Header, phone**

| Before | After |
|---|---|
| ![Header, phone](screens/698154f-home-phone.jpg) | ![Header, phone](screens/3f36e6a-home-phone.jpg) |

## 2026-12-06 — Install the website as an app (phones)

*Storefront · Phone header*

> “When anyone visits the website on mobile they can install the app as a web app on the phone, like a shortcut, and a button shall be visible in the mobile view in the header to install the website as an app.”

- An Install button in the phone header; on iPhone it opens a short how-to sheet.
- App manifest, icons and a service worker. Not yet tried on a physical phone.

Commits: omp-storefront 698154f · Record: `docs/approvals/install-app-approval.md`

## 2026-12-05 — Coupon box on the cart page

*Storefront · Cart; admin · Coupons*

> “Add a coupon box to the cart page.”

- The cart now lives on the server, so coupons can be checked there; a coupon box shows on the cart once it has items.
- Admin gets a Coupons screen. The discount is applied before GST.

Commits: omp-storefront acabc9c, omp-admin 39136b9, omp-api 9e1492f · Record: `docs/approvals/cart-coupon-approval.md`

## 2026-12-05 — Effects, animations and transitions

*Storefront · Phone and desktop*

> “Give some effects and animations and transitions to the webpages and its content in mobile view as well as desktop view.”

- Sections fade up as they scroll into view; cards lift on hover and press in on tap.
- Smooth fold-outs, a price fade in the configurator and a soft cross-fade between pages.
- The header stays at the top on tablet and desktop and scrolls away on phones.

Commits: omp-storefront f31609b, omp-storefront b466843 · Record: `docs/approvals/motion-approval.md`

## 2026-12-05 — Simpler phone pages

*Storefront · Phone widths*

> “In the mobile view of the web pages make it lesser content full and more visual only or hide certain unnecessary content for the mobile view.”

- Shorter, more visual pages on phones: less text, photos earlier. Tablet and desktop unchanged.
- Before the change the homepage was about 8,590 px tall on a 375 px phone (about 10½ screens).

Commits: omp-storefront 6fd0675 · Record: `docs/approvals/mobile-simplification-approval.md`

**Homepage, phone**

| Before | After |
|---|---|
| ![Homepage, phone](screens/8d62833-home-phone.jpg) | ![Homepage, phone](screens/6fd0675-home-phone.jpg) |

## 2026-11-04 → 2026-11-19 — First build: storefront, admin and API

*All three apps*

- Storefront from the approved Figma: homepage, catalogue, configurators with live server prices, cart, help pages, bulk quote form, content read from the API.
- Admin: staff sign-in with 2FA and roles; website content and visual page editor; catalogue, pricing and structure; orders; customers and quotations; production, quality control and shipments; payments and refunds.
- API: catalogue and pricing, content, staff auth and audit log, customer OTP sign-in, server cart and checkout, payments behind a provider interface (dev stand-ins), operations and finance.
- 2026-12-09: admin overview dashboard, order flow, reports and settings. 2026-12-11: Owner recovery command.

Commits: omp-storefront d6c63e5…8d62833, omp-admin 4ef42a1…a53e870, 109753b, omp-api c49e124…5fd065a, 3bd0cda, 7e823fb · Record: `docs/approvals/G1-design-approval.md, docs/approvals/admin-modules-rollout-approval.md`

**Homepage as first built (10 Nov)**

| Before | After |
|---|---|
| — | ![Homepage as first built (10 Nov)](screens/8d62833-home.jpg) |


# Inner pages: pinned banner, contact / quote / track redesign — Director requests, 2026-12-11

## Director requests (verbatim)

> "also kindly make this better" (with a screenshot of https://omp-storefront.vercel.app/help/contact)

> "make this also better" (with a screenshot of https://omp-storefront.vercel.app/quote)

> "make other all page better now"

> "make the hero section on all pages fixed during scroll same as the homepage we did"

## Delivered (storefront 200ab58, pushed to main)

### Shared page banner (`src/components/layout/PageBanner/`)

Every inner page now opens with a navy banner in the same style as the homepage hero, About page and sign-in page. Each banner has:
- the breadcrumb;
- a yellow overline;
- the H1, with its last word in the brand spectrum;
- the lead text;
- optional chips (links or facts);
- an optional framed photo, shown on desktop only;
- a spectrum rule along its bottom edge.

Each page family uses one of the hero's five backgrounds:

| Background | Pages |
|---|---|
| Ink | All products, Contact |
| Ocean | Help centre, Track order, Category |
| Berry | Bulk quote, Cart |
| Violet | Policies, Search |
| Teal | Artwork guidelines |

**Pinned while scrolling, like the homepage:**
- The banner stays under the header while the page body slides up over it. It also shrinks and dims slightly.
- With reduced motion turned on, it still stays pinned but does not shrink or dim.
- On very short screens (under 560 px tall) it is not pinned, so its bottom edge can always be seen.
- The About banner is pinned the same way.

### Page by page

- **Contact:**
  - The banner has chips for "Call" (tap to call) and the opening hours.
  - The message form is a large card that overlaps the bottom of the banner.
  - The topic dropdown is now a row of topic chips.
  - Beside the form, a "Before you write" list links to:
    - bulk quotes
    - order tracking
    - artwork guidelines
    - the help centre
- **Bulk quote:**
  - The banner shows the three existing check points as chips.
  - The form card overlaps the banner. It has numbered sections ("1 What do you need?", "2 Your details"), each product line in its own box, and a dashed "Add another product" button.
  - Beside the form:
    - A four-step "How it works" timeline, which restates the existing lead text.
    - A "Prefer to talk it through?" card with the published phone number and hours.
- **Track order:**
  - The lookup card overlaps the banner.
  - The order stages are shown as a timeline beside it.
  - The banner has chips for "Sign in to see all orders" and for the existing OTP privacy note.
- **Help centre:** chips link to track order, artwork guidelines, bulk quotes and contact. This replaces the line of text linking to order tracking.
- **Artwork guidelines:** the banner shows the framed visiting-card photo.
- **Category:**
  - The banner shows the category photo.
  - The existing price, turnaround and GST facts appear as chips.
- **All products, Search, Cart:** compact banners.
- **Policies:** compact banner; the policy text sits on a white sheet.

No new facts were added. Every chip and line uses text the site already had: the published phone number and hours, the GST-invoice FAQ answer, the OTP note on the tracking form, and the existing leads.

Not changed:
- **Product pages:** the photo and configurator are the top of the page, so there is no banner to pin.
- **Sign-in page:** it is a full-screen split layout.
- **404 page.**

### Checks

- Checked at 1440×900:
  - contact
  - quote
  - track
  - help centre
  - artwork guidelines
  - a policy page
  - all products
  - a category page
  - search
  - cart
  - About
- On contact, the About page and the category page, the banner stays at 79 px from the top while the body scrolls over it.
- Checked at 375×812: contact and quote.
- No sideways scroll on any page checked.
- Type-check and lint are clean, and the production build passes (32/32 pages).

## Status

- Live once Vercel finishes deploying 200ab58.
- Figma: updated 2026-12-11 (see the next section).

## Figma update (2026-12-11)

New on 03 — Components:
- Component set **Page banner** `202:1010`.
  - Variants: Tone = Ink / Ocean / Berry / Violet / Teal × Size = Default / Compact.
  - Properties: Breadcrumb, Overline, Title, Lead, Show lead, Show chips, Show media, Overlap room.
- Component **Banner chip** `202:637`, with a Label property and an Icon swap.
- Lucide icons: `202:599` phone, `202:602` clock, `202:606` file-check-2, `202:611` book-open, `202:615` tag, `202:619` layout-dashboard, `202:625` message-circle, `202:628` send, `202:632` receipt.

Each screen below now has a Page banner instance under the header. The old breadcrumb and title block were removed. All copy is taken from the live pages.

| Screen | Banner | Instance |
|---|---|---|
| SF-HELP-02 Contact `23:1563` | Ink | `204:3478` |
| SF-HELP-01 FAQ `23:1368` | Ocean | `204:3519` |
| SF-HELP-04 Artwork guidelines `23:1936` | Teal + photo | `204:3597` |
| SF-HELP-03 Policy template `23:1778` | Violet, compact | `204:3652` |
| SF-PLP-01 All products `22:900` | Ink, compact | `204:3707` |
| SF-CAT-01 Category `22:519` | Ocean + photo | `204:3774` |
| SF-SRCH-01 Search `22:1371` | Violet, compact | `204:3821` |
| SF-TRK-01 Track order `23:2146` | Ocean | `204:3861` |
| SF-QUO-01 Bulk quote `41:2` | Berry | `204:7037` |
| SF-CART-01 Cart `35:2` | Berry, compact | `204:7101` |
| SF-CART-02 Empty cart `35:303` | Berry, compact | `204:7156` |

On SF-SRCH-01, the predictive-search example now sits under the header search box.

### Second pass (2026-12-11, Director: "update the figma with all these changes")

**Contact, Track and Bulk quote (desktop): new layouts drawn from the live pages.**
- **How the form card rises:**
  - The banner and body sit in a "Banner + body" frame with item spacing −208. Overlap room is turned on in the banner.
  - The form card therefore rises 208 px into the banner, as on the site.
  - The previous body of each screen is kept hidden as "Old layout (before 2026-12-11)" (Contact `23:1642`, Track `23:2214`, Quote `41:97`).
- **SF-HELP-02 Contact:**
  - Card `205:5995`: "Send us a message" head, "What is it about?" topic chips (Chip component), Your name + Mobile number, Email (optional), Message with its hint, and a Send message button with the send icon.
  - Aside `205:5922` "Before you write": the four link cards with hard-shadow icon tiles.
- **SF-TRK-01 Track:**
  - Card `205:6512`: "Find your order", Order number + Mobile number, Track order button and the OTP privacy note.
  - Aside `205:6473`: "The stages you'll see", a 5-step numbered timeline with a spectrum connector.
- **SF-QUO-01 Bulk quote:**
  - Card `205:9343`:
    - Section 1, "What do you need?": a yellow number badge and a boxed item row (Item 1 / Quantity / Size, paper, finish… / remove), then a dashed "Add another product" button.
    - Section 2, "Your details": Company, Your name, Mobile number, Email, GSTIN, Needed by, notes with hint, and a Request quotation button.
  - Aside `205:9302`: "How it works" 4-step timeline, plus a "Prefer to talk it through?" call card.
- **New icons:** `205:6536` plus, `205:6540` trash-2.

**Mobile: Page banner now has Size = Mobile.**
- Variants `205:9542` Ink, `205:9578` Ocean, `205:9615` Berry, `205:9652` Violet, `205:9689` Teal.
- Specs: 390 wide, 20 px side padding, 34/40 title, 16/24 lead, chips wrap, no photo.

Mobile screens now showing the banner:

| Screen | Banner | Instance |
|---|---|---|
| SF-HELP-02-M Contact `34:714` | Ink | `205:9758` |
| SF-HELP-01-M FAQ `34:584` | Ocean | `205:9798` |
| SF-HELP-04-M Artwork guidelines `34:1042` | Teal | `205:9853` |
| SF-HELP-03-M Policy `34:1168` | Violet | `205:9893` |
| SF-CAT-01-M Category `33:484` | Ocean | `205:9929` |
| SF-TRK-01-M Track `34:823` | Ocean | `205:9975` |
| SF-TRK-02-M Verify sheet `112:1361` | Ocean | `205:10019` |
| SF-QUO-01-M Bulk quote `41:1414` | Berry | `205:11472` |
| SF-CART-01-M Cart `39:818` | Berry | `205:11517` |

### Third pass (2026-12-11): phone forms and quote OTP states

**Phone Contact, Track and Bulk quote now use the live phone layout.**
- **Structure:**
  - A "Banner + body" frame with item spacing −40, and Overlap room turned on in the mobile banner.
  - The form card rises 40 px into the banner, as on the site at 390 wide.
  - Below the card come the aside cards, all in one column with 20 px side padding.
  - Each old body is kept hidden as "Old layout (before 2026-12-11)".
- **SF-HELP-02-M Contact `34:714`:**
  - Card `206:2088`: the same copy as desktop, with fields stacked and a full-width Send message button.
  - Then the four "Before you write" cards.
- **SF-TRK-01-M Track `34:823`:**
  - Card `206:2245`: "Find your order".
  - Then "The stages you'll see" timeline.
  - The same layout is behind the verify sheet on SF-TRK-02-M `112:1361` (card `206:2317`). The sheet itself is unchanged.
- **SF-QUO-01-M Bulk quote `41:1414`:**
  - Card `207:1754`: numbered sections and a boxed item with stacked fields and a remove button, plus a dashed "Add another product" button. All details fields are stacked.
  - Then the "How it works" timeline and the "Prefer to talk it through?" call card.
  - Remove (bin) button, matching the live site at ≤767 px: on its own line, aligned right, 44×44, 1 px border, 8 px radius. Same fix on the SF-QUO-01b-M copy.

**Quote verify-by-OTP states.**
- SF-QUO-01b `113:1219` (desktop dialog) and SF-QUO-01b-M `113:1483` (phone sheet) now show the new quote layout behind the scrim. They are copies `207:1899` and `207:2066` of the new SF-QUO-01 and SF-QUO-01-M bodies.
- Each state's own dialog or sheet content is unchanged ("Verify your mobile number", OTP boxes, "Verify & submit request").
- The old bodies are kept hidden.

Not changed, by decision: SF-SRCH-01-M (predictive overlay) and the SF-PLP-01-M filter-sheet state.

# Approval — Homepage visual redesign (v2)

| | |
|---|---|
| Date | 2026-12-10 |
| Status | **Approved** |
| Approved by | Director (in chat: chose "Approve as shown (Recommended)" on the mockup, 2026-12-10) |
| Scope | Storefront homepage (SF-HOME-01) on desktop, tablet and phone; shared homepage section styles; Figma SF-HOME-01 |
| Mockup | `docs/design/mockups/homepage-v2.html` (open with the storefront dev server running on :3100 for photos) |

## Request

"take home page visual web page content style and design reference highly motivated from the https://theboxandlabelco.com/"

Following CLAUDE.md, only the reference site's **layout and visual-style pattern** is used. Its wording, photos, logo, colours, claims and business rules are not. All text in the mockup is today's Order My Print homepage copy. Prices are the catalogue's current "From" prices, read live on the site. Photos are ours.

## What changes (style)

| Pattern taken from the reference | How it looks for OMP |
|---|---|
| Thin moving strip above the header | Navy strip scrolling our four assurance points + file types (no counts or claims we can't prove). Stops for reduced-motion users. |
| Full-width colour hero with dot texture, framed photo | Navy hero with a light dot texture; headline with logo-spectrum highlight; photo in a thick dark frame with hard shadow and a "From ₹…" tag; slide dots (admin can add slides). |
| Chunky cards: thick outline, rounded, hard offset shadow | All product / category cards get a 3 px navy outline, 20 px corners, 5 px hard shadow, yellow round arrow button; lift on hover. |
| Eyebrow label with a short rule | Small magenta caps label with a rule above every section heading. |
| Pill buttons with hard shadow that "press in" | Yellow (primary) and white (secondary) pill buttons, navy outline. |
| Alternating pale bands | White → cream (How it works, FAQ) → sky (Price estimator) → dark (Ideas) → magenta (Bulk quote). |
| Carousels with square arrow buttons | Popular products and Categories scroll sideways with ← → buttons (swipe on phones). |
| Dark gallery in a mosaic | "Ideas & inspiration" on dark navy with dots, one large tile + four small, captions over the photo. |
| Centred "About us" block with two buttons | New short About block (copy from our About page) with "More about us" and "Contact us". |

## Section order

Moving strip · Header (approved one-row menu) · Hero · Popular products · How it works · Categories · Price estimator · Ideas & inspiration · Bulk quote band · About · FAQ · Footer (unchanged).

## Not included

- Customer stories / testimonials: the reference has them, but we have no real customer stories yet. Left out rather than invented; can be added when the Director supplies real ones.
- Footer and fonts: unchanged (Montserrat / Inter, logo-led palette).
- No new prices, claims, turnaround or integrations.

## Build notes (after approval)

- Homepage stays editable in admin → Website content (same blocks). Adds an "About" block type and a "mosaic" layout option for the gallery; no database migration (pages are JSON).
- Section styles live in the storefront's homepage block components; other pages that use the same blocks get the same look.
- Figma SF-HOME-01 (desktop, tablet, phone) updated to match.
- Checks: desktop / tablet / phone screenshots, keyboard focus on carousels, colour contrast (white on navy and magenta, navy on yellow all pass AA), reduced-motion.

## Decision

Approved as shown in the mockup, then **narrowed the same day**: "keep the below hero visuals same as previous home page" → Director chose "Only redesign the hero". So only the hero gets the new style (dotted navy band, spectrum headline highlight, framed photo with hard shadow, price tag, pill buttons). Every section below the hero keeps today's look, order and photos. The rest of the mockup is kept for reference only.

## Delivery (2026-12-10)

Storefront commit `5ce5807` (omp-storefront, main).

| Approved | Delivered | Difference |
|---|---|---|
| Hero: dotted navy band | Done — navy band with a light dot texture | — |
| Spectrum headline highlight | Last three words of the headline (as edited in admin) get the logo-spectrum gradient, without its dark end so it stays readable on navy | Automatic: works for any headline of 5+ words |
| Framed photo with hard shadow | Done — thick dark frame, slight tilt, hard shadow; two spectrum sparkles | Phones: no tilt or sparkles, smaller shadow |
| Price tag on the photo | Existing price card restyled (outline + hard shadow); same text as before | Kept today's "Visiting cards · 500 pcs" card rather than the mockup's "From ₹399" tag |
| Pill buttons | New button styles `pop` (yellow) and `popLight` (white) | Used only in the hero |
| Slide dots | Not built | The hero has one slide; dots would mislead |
| Sections below the hero | Unchanged (Director: "Only redesign the hero") | — |

Checks: type-check, lint and production build pass; viewed at 1440, 768 and 375 px (no sideways scroll); white on navy and navy on yellow pass WCAG AA.

## Follow-up instructions (2026-12-10, Director in chat)

1. "make lesser content from the hero section and make adjust the height of the hero in such a way that while opening the website the header and hero must cover the entire screen height"
2. "and give slider same as the reference website"

Delivered in storefront `9761858`:

| Instruction | Delivered |
|---|---|
| Less content | The hero shows overline, headline, one paragraph and its buttons. The three value points and the note line are no longer shown (still stored in admin, unused). On short screens (under 760 px tall) the paragraph is hidden too; on phones it already was. |
| Header + hero = first screen | The hero's height is the screen height minus the header's measured height (`--omp-header-full`, set by HeaderScroll; announcement bar included). The headline scales with screen width and height. Checked at 1920×1080, 1440×900, 1366×768, 1280×720, 1024×768, 1000×700, 820×1180, 768×1024, 414×896, 390×844, 375×667 and 360×740: exact fit. Only unusually short windows (e.g. 960×600) run slightly longer, so nothing gets cut off. |
| Slider like the reference | Slide pattern follows the reference (one theme per slide: eyebrow, headline, one "Shop …" button, big photo; dots under the copy). Slide 1 = the admin hero. Slides 2–5 are built automatically from the live catalogue: each category's own summary (eyebrow), name (headline), description, photo, a "Shop {category}" button, and its lowest "From" price. No new copy or prices were written. |
| Accessibility | Auto-advances every 6 s, pauses on hover or keyboard focus, has a pause/play button (WCAG 2.2.2), never auto-moves with reduced motion; dots are labelled buttons; hidden slides are inert; swipe on phones. Only slide 1's headline is the page's H1. |

Figma (2026-12-10): SF-HOME-01 hero updated on desktop (1440×900 screen: 79 px header + 821 px hero), tablet (834×1194: 127 + 1067) and phone (390×844) to match — dotted navy band (new `Texture / Dots` component), yellow overline rule, white headline with spectrum ending, framed photo with hard shadow, Pop / Pop Light buttons (now variants of the Button component, wired to its Label / icon properties), value points and note removed, slider dots + pause. Figma shows slide 1; slides 2–5 come from the catalogue at runtime.

## Follow-up instruction (2026-12-11, Director in chat)

"the img on the slider have the square shaed only on each slide make the frame to be animated and on each slide the frame must be different like circles hover around, droplets bigger size hiver etc"

Delivered in storefront `adacf60` (fixes `3878c89`: pausing no longer hides the next photo; `291e51d`: price tag in front of the photo): each slide's photo has its own animated frame, in this order (repeats if more slides are added):

| Slide | Frame | Motion |
|---|---|---|
| 1 (admin hero) | Blob | photo outline slowly morphs; two sparkles twinkle; a ring bubble floats |
| 2 | Circle | round photo; planets circle it on two dashed rings turning opposite ways |
| 3 | Droplet | drop-shaped photo gently wobbles; three big drops (gradient, yellow, white) bob around it |
| 4 | Arch | arch-shaped photo; coloured ripples spread from the top corner; a yellow ball bounces |
| 5 | Card | rounded card rocks slightly; spectrum confetti tumbles around it |

Motion stops on hidden slides, when the visitor presses the slider's pause button, and entirely with reduced motion. Header + hero still fill the first screen exactly (checked 1440×900, 768×1024, 375×812; no sideways scroll). Figma: frames added on 2026-12-11, see "Figma update" below.

## Director follow-up — hero backgrounds, photo fit, pinned scroll (2026-12-11)

Director requests (verbatim):

> "and the background of the hero must have different graphics on each slide (currently dots) and each must have different gradient colored background"

> "also the mockup photos shown in each frame on the hero section are not uptomark the photo must be properly visible currently the photo is cut down in the frames"

> "also the hero section must be fixed so that during the scroll it looks like the hero section hides into the behind and the below other sections comes upward during or after scroll"

> "each photo into the hero section must be respectively come into the frame only current change looks even worse then before"

Delivered (storefront 3fb7818, pushed to main):

- Each slide has its own gradient and pattern, cross-fading with the slide: ink (dots), ocean (pinstripes), berry (grid), violet (rings), teal (chevrons).
- The animated frame keeps its shape. A soft, blurred copy of the photo fills it, and the whole photo sits inside at its real proportions, so nothing is cut off. A first try with coloured backplates was rejected by the Director ("looks even worse") and replaced the same day.
- The hero stays pinned under the header and gently shrinks and dims as the page scrolls. The sections after it, and the footer, slide up over it. With reduced motion turned on, the hero still stays pinned but does not shrink or dim.
- Checked at 1440×900 and 375×812: each photo fits fully inside its frame (measured), there is no sideways scroll, and the production build passes.
- Figma: updated on 2026-12-11, see "Figma update" below.

### Follow-up — photo covers the frame (2026-12-11)

> "the blurry effect looks good but not upto the mark make the image covered into the frame"

Delivered (storefront f115b60): the blurred fill is gone. Each animated frame now takes its photo's own proportions (measured when the photo loads), and the photo covers it edge to edge, so only the frame's rounded corners trim it. The orbit frame is now an oval, with rings that follow its shape. Checked at 1440×900 and 375×812: frame and photo proportions match (1.24 and 1.79), there is no sideways scroll, and the build passes.

### Figma update (2026-12-11)

> "update the figma with all these changes"

- **Components page:** four new texture components beside `Texture / Dots`: `Texture / Pinstripes`, `Texture / Grid`, `Texture / Rings` and `Texture / Chevrons`.
- **Desktop page:** a new board, "SF-HOME-01 · Hero slider · 5 slides · Desktop", shows all five slides side by side. Each slide has:
  - its own gradient and pattern (Ink/Dots, Ocean/Pinstripes, Berry/Grid, Violet/Rings, Teal/Chevrons);
  - its frame shape (blob, oval orbit, drop, arch, card) with the photo covering it;
  - its price card, using the live prices.
  The board also has notes on the pinned scroll and the shrink-and-dim effect.
- **SF-HOME-01 hero:** desktop, tablet and phone now show slide 1: ink gradient, with the photo in its frame, navy outline and hard shadow.
- Motion (frame animation, cross-fades, pinned scroll) is described in the board notes. Figma frames are static.


### Follow-up — framed images replaced (2026-12-11)

> "mak ethe hero scetion on the home page better as the framed images looks wrost"

Delivered in storefront `91b7e77`: the five shaped, animated frames (blob, orbit, drop, arch, confetti) are removed. Each slide's photo now shows **whole, uncropped**, like a printed proof:
- the photo sits on a white mat with soft depth;
- behind it is a sheet in the slide's accent colour (taken from its background), tilted left or right on alternate slides, as if from a stack of prints;
- printer's crop marks frame the corners, with a small CMYK bar along the top edge;
- the planets, drops and confetti are gone.

Motion: the stack rises in and the sheet swings into place, then the stack floats gently. Pause stops the float, and reduced motion turns all of it off. On phones the photo area is the photo's size, so the price tag sits on the photo.

Checked at 1440×900 (all five slides), 768×1024 and 375×812, with no sideways scroll. Type-check, lint and production build pass. Before/after screenshots are in `docs/changelog/`.

**Figma updated (2026-12-11)** after the Director asked: "update the figma with all these changes".

- New components on 03 — Components: `Proof / Crop mark` (Corner = tl, tr, bl, br) and `Proof / CMYK bar`.
- SF-HOME-01 desktop hero and all five slides on the hero slider board (04 — Storefront Desktop): the blob, orbit, drop, arch and confetti frames and their decorations are gone. Each slide now shows the whole photo at its own proportions on a white mat, over a pinstriped sheet in its accent colour tilted 5° (left on slides 1, 3 and 5; right on 2 and 4), with crop marks and the CMYK bar. Slides are renamed "Slide N · Accent / Proof, tilt …", and the board notes now describe the proof, its motion and the reduced-motion fix (storefront 6cc4010).
- SF-HOME-01-T tablet: the same proof at desktop sizes.
- SF-HOME-01-M phone: the phone sizes (6px mat, 16px corners, 14px crop marks, no CMYK bar), plus the price tag on the photo, as on the live site.
- Each screen was screenshot-checked against the live site.

### Follow-up — visual editor showed the pinned hero as blank (2026-12-11)

Director (verbatim): "on the home page there are issues with other section due to fixed hero section as other sections does not have background (initially visual was white bg)" — and, asked where: "it's in the visual editor".

- Cause: the pinned-hero rule gave every sibling of the hero an opaque paper background. In the admin's visual editor those siblings are the hero section's own outline, toolbar and "Add section" button. The outline covers the whole section, so it painted paper over the hero, and the editor showed a blank area where the hero should be. The live site was not affected.
- Fix (storefront a61fb2d): the sibling rule now applies only to a hero that isn't inside a section wrapper. Wrapped heroes, as in the live page and the editor, keep using the wrapper's rule, so the editor overlays stay transparent.
- Checked in a local copy of the editor canvas with the homepage content, at 1440×900 and 375×812:
  - the hero shows;
  - the selection outline and toolbar work;
  - the sections after it slide over it with solid backgrounds.
- The public homepage is unchanged: sections are still solid and the footer is still layered above. Prettier, type-check, lint and a production build pass.

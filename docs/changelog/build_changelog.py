"""Builds docs/changelog/CHANGELOG.md and docs/changelog/index.html from the entries below.

Screenshots: the storefront was built at each commit and the same pages were captured with headless Chrome
(1440x900 desktop, 390x844 phone, reduced motion). Captures live in a scratch folder (CAPTURES); the ones an
entry uses are copied into docs/changelog/screens/. The hero before/after shots of 2026-12-11 were taken in the
browser preview. Run: python3 docs/changelog/build_changelog.py <captures-dir>
"""

import html
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).parent
SCREENS = HERE / "screens"
CAPTURES = Path(sys.argv[1]) if len(sys.argv) > 1 else None

# Each comparison: (label, before, after). A name with "/" is a capture "<commit>/<shot>"; otherwise a file
# already in screens/. None means there is no picture for that side.
ENTRIES = [
    {
        "date": "2026-12-11",
        "title": "Homepage hero: photos shown whole, like a printed proof",
        "area": "Storefront · Homepage",
        "quotes": ["mak ethe hero scetion on the home page better as the framed images looks wrost"],
        "changes": [
            "The five shaped frames (blob, orbit, drop, arch, confetti) are gone; every photo shows uncropped.",
            "Each photo sits on a white mat over a sheet in the slide's accent colour, tilted like a stack of prints, with printer's crop marks and a CMYK bar.",
            "The stack rises in, then floats gently; pause stops the float and reduced motion turns it off.",
            "On phones the price tag now sits on the photo.",
        ],
        "commits": ["omp-storefront 91b7e77"],
        "record": "docs/approvals/homepage-v2-approval.md",
        "compare": [
            ("Slide 1 · Hero", "home-hero-before-1.jpg", "home-hero-after-1.jpg"),
            ("Slide 2 · Business Stationery", "home-hero-before-2.jpg", "home-hero-after-2.jpg"),
            ("Slide 3 · Marketing Print", "home-hero-before-3.jpg", "home-hero-after-3.jpg"),
            ("Slide 4 · Custom Transfers", "home-hero-before-4.jpg", "home-hero-after-4.jpg"),
            ("Slide 5 · Corporate Merchandise", "home-hero-before-5.jpg", "home-hero-after-5.jpg"),
        ],
    },
    {
        "date": "2026-12-11",
        "title": "Inner pages: pinned navy banner; Contact, Bulk quote and Track redesigned",
        "area": "Storefront · Help, Contact, Quote, Track, Policies, Products, Category, Search, Cart",
        "quotes": [
            ("also kindly make this better", "with a screenshot of the Contact page"),
            ("make this also better", "with a screenshot of the Bulk quote page"),
            "make other all page better now",
            "make the hero section on all pages fixed during scroll same as the homepage we did",
        ],
        "changes": [
            "Every inner page opens with a navy banner in the hero's style: breadcrumb, overline, spectrum headline, chips, optional framed photo.",
            "The banner stays pinned under the header while the page slides over it, shrinking and dimming slightly.",
            "Contact: the form rises into the banner, topic chips replace the dropdown, and a 'Before you write' list sits beside it.",
            "Bulk quote: numbered form sections, a 'How it works' timeline and a call card.",
            "Track: the lookup card rises into the banner, with the order stages as a timeline.",
            "Policies read on a white sheet; the About banner is pinned the same way.",
        ],
        "commits": ["omp-storefront 200ab58"],
        "record": "docs/approvals/inner-pages-banner-approval.md",
        "compare": [
            ("Contact", "3c0ade6/contact", "200ab58/contact"),
            ("Bulk quote", "3c0ade6/quote", "200ab58/quote"),
            ("Track order", "3c0ade6/track", "200ab58/track"),
            ("Help centre", "3c0ade6/help", "200ab58/help"),
            ("All products", "3c0ade6/products", "200ab58/products"),
            ("Category", "3c0ade6/category", "200ab58/category"),
            ("Cart", "3c0ade6/cart", "200ab58/cart"),
        ],
    },
    {
        "date": "2026-12-11",
        "title": "About page redesigned",
        "area": "Storefront · About",
        "quotes": ["make the about us page more better take reference of the about us page from keraeva website"],
        "changes": [
            "New About page: banner, story with photo, statement, journey, purpose, why us, team and a call to action.",
            "Only the reference's layout pattern was followed. Mission and vision wording is a DRAFT awaiting the Director's sign-off.",
        ],
        "commits": ["omp-storefront 3c0ade6"],
        "record": "docs/approvals/about-page-approval.md",
        "compare": [("About", "144ec7a/about", "3c0ade6/about")],
    },
    {
        "date": "2026-12-11",
        "title": "Sign-in page made 'proper and quality'",
        "area": "Storefront · Sign in",
        "quotes": ["not proper, make it proper and quality"],
        "changes": [
            "Full-screen split: a navy brand panel with four benefit cards beside a stronger sign-in card.",
            "The footer always reaches the bottom of the screen.",
        ],
        "commits": ["omp-storefront 144ec7a"],
        "record": "docs/approvals/sign-in-polish-approval.md",
        "compare": [("Sign in", "f115b60/signin", "144ec7a/signin")],
    },
    {
        "date": "2026-12-11",
        "title": "Hero: own background per slide, photo fit, pinned hero",
        "area": "Storefront · Homepage",
        "quotes": [
            "and the background of the hero must have different graphics on each slide (currently dots) and each must have different gradient colored background",
            "also the mockup photos shown in each frame on the hero section are not uptomark the photo must be properly visible currently the photo is cut down in the frames",
            "also the hero section must be fixed so that during the scroll it looks like the hero section hides into the behind and the below other sections comes upward during or after scroll",
            "the blurry effect looks good but not upto the mark make the image covered into the frame",
        ],
        "changes": [
            "Five backgrounds (ink, ocean, berry, violet, teal), each with its own gradient and pattern, cross-fading with the slides.",
            "The hero stays pinned while the rest of the page slides up over it.",
            "Each frame takes its photo's proportions and the photo covers it.",
        ],
        "commits": ["omp-storefront 3fb7818", "omp-storefront f115b60"],
        "record": "docs/approvals/homepage-v2-approval.md",
        "compare": [("Homepage, first screen", "291e51d/home", "f115b60/home")],
    },
    {
        "date": "2026-12-11",
        "title": "Hero: an animated frame per slide (since replaced)",
        "area": "Storefront · Homepage",
        "quotes": [
            "the img on the slider have the square shaed only on each slide make the frame to be animated and on each slide the frame must be different like circles hover around, droplets bigger size hiver etc"
        ],
        "changes": [
            "Each slide's photo got its own animated frame: blob, orbiting planets, droplet, arch with ripples, rocking card with confetti.",
            "Fixes the same day: pausing no longer froze the photo, and the price tag sat in front of the photo.",
            "Replaced later the same day by the printed-proof look (top entry).",
        ],
        "commits": ["omp-storefront adacf60", "omp-storefront 3878c89", "omp-storefront 291e51d"],
        "record": "docs/approvals/homepage-v2-approval.md",
        "compare": [("Homepage, first screen", "9761858/home", "adacf60/home")],
    },
    {
        "date": "2026-12-11",
        "title": "Search opens the product with the searched options chosen",
        "area": "Storefront · Search and product pages",
        "quotes": [
            "it must open the visiting card detail page with selection of the matte and lamination if shown on the landing page"
        ],
        "changes": [
            "A search that names one product (for example 'Matte lamination visiting card') opens that product with the matching options already chosen.",
            "A quantity in the search is taken too. No visual change.",
        ],
        "commits": ["omp-storefront 9e71f57", "omp-storefront 4d0ce8d"],
        "record": "docs/approvals/search-preselect-approval.md",
        "compare": [],
    },
    {
        "date": "2026-12-10",
        "title": "Hero slider filling the first screen",
        "area": "Storefront · Homepage",
        "quotes": [
            "make lesser content from the hero section and make adjust the height of the hero in such a way that while opening the website the header and hero must cover the entire screen height",
            "and give slider same as the reference website",
        ],
        "changes": [
            "Header and hero together fill the first screen; the hero shows less text.",
            "Five slides: the hero, then one per category from the live catalogue with its photo and lowest 'From' price.",
            "Auto-advances every 6 s, pauses on hover or focus, has a pause button and never moves with reduced motion.",
        ],
        "commits": ["omp-storefront 9761858"],
        "record": "docs/approvals/homepage-v2-approval.md",
        "compare": [
            ("Homepage, desktop", "618f301/home", "9761858/home"),
            ("Homepage, phone", "618f301/home-phone", "9761858/home-phone"),
        ],
    },
    {
        "date": "2026-12-10",
        "title": "OMP-branded photos across the site",
        "area": "Storefront · All pages with photos",
        "quotes": ["make all the products and web pages images to be omp (logo) branded kit"],
        "changes": [
            "The 17 storefront photos were replaced with photos in the logo's colours, with the real OMP logo placed on each print area by a script.",
            "The supplied logo master was not touched.",
        ],
        "commits": ["omp-storefront 618f301"],
        "record": "docs/approvals/brand-kit-images-approval.md",
        "compare": [
            ("All products", "5ce5807/products", "618f301/products"),
            ("Category", "5ce5807/category", "618f301/category"),
        ],
    },
    {
        "date": "2026-12-10",
        "title": "Homepage visual redesign (v2)",
        "area": "Storefront · Homepage",
        "quotes": [
            "take home page visual web page content style and design reference highly motivated from the https://theboxandlabelco.com/"
        ],
        "changes": [
            "Dotted navy hero band, spectrum highlight in the headline, framed photo, pill buttons, bolder sections.",
            "Only the reference's layout and visual-style pattern was used; all wording, photos and prices are Order My Print's own.",
        ],
        "commits": ["omp-storefront 5ce5807"],
        "record": "docs/approvals/homepage-v2-approval.md",
        "compare": [("Homepage", "3f36e6a/home", "5ce5807/home")],
    },
    {
        "date": "2026-12-10",
        "title": "One-row header with a Categories menu and voice search",
        "area": "Storefront · Header (and admin navigation editor)",
        "quotes": [
            "also make the header menu same structured as https://theboxandlabelco.com/",
            "in the search bar keep a mic so that people can directly speak and search whaterver they want form our website",
        ],
        "changes": [
            "One header row: logo, menu with a Categories dropdown, search with a mic button, sign in and cart.",
            "A phone drawer for the menu. The admin gets a header menu editor.",
        ],
        "commits": ["omp-storefront 3f36e6a", "omp-admin 23cc847", "omp-api d7b7f6d"],
        "record": "docs/approvals/header-menu-approval.md",
        "compare": [
            ("Header, desktop", "698154f/home", "3f36e6a/home"),
            ("Header, phone", "698154f/home-phone", "3f36e6a/home-phone"),
        ],
    },
    {
        "date": "2026-12-06",
        "title": "Install the website as an app (phones)",
        "area": "Storefront · Phone header",
        "quotes": [
            "When anyone visits the website on mobile they can install the app as a web app on the phone, like a shortcut, and a button shall be visible in the mobile view in the header to install the website as an app."
        ],
        "changes": [
            "An Install button in the phone header; on iPhone it opens a short how-to sheet.",
            "App manifest, icons and a service worker. Not yet tried on a physical phone.",
        ],
        "commits": ["omp-storefront 698154f"],
        "record": "docs/approvals/install-app-approval.md",
        "compare": [],
    },
    {
        "date": "2026-12-05",
        "title": "Coupon box on the cart page",
        "area": "Storefront · Cart; admin · Coupons",
        "quotes": ["Add a coupon box to the cart page."],
        "changes": [
            "The cart now lives on the server, so coupons can be checked there; a coupon box shows on the cart once it has items.",
            "Admin gets a Coupons screen. The discount is applied before GST.",
        ],
        "commits": ["omp-storefront acabc9c", "omp-admin 39136b9", "omp-api 9e1492f"],
        "record": "docs/approvals/cart-coupon-approval.md",
        "compare": [],
    },
    {
        "date": "2026-12-05",
        "title": "Effects, animations and transitions",
        "area": "Storefront · Phone and desktop",
        "quotes": [
            "Give some effects and animations and transitions to the webpages and its content in mobile view as well as desktop view."
        ],
        "changes": [
            "Sections fade up as they scroll into view; cards lift on hover and press in on tap.",
            "Smooth fold-outs, a price fade in the configurator and a soft cross-fade between pages.",
            "The header stays at the top on tablet and desktop and scrolls away on phones.",
        ],
        "commits": ["omp-storefront f31609b", "omp-storefront b466843"],
        "record": "docs/approvals/motion-approval.md",
        "compare": [],
    },
    {
        "date": "2026-12-05",
        "title": "Simpler phone pages",
        "area": "Storefront · Phone widths",
        "quotes": [
            "In the mobile view of the web pages make it lesser content full and more visual only or hide certain unnecessary content for the mobile view."
        ],
        "changes": [
            "Shorter, more visual pages on phones: less text, photos earlier. Tablet and desktop unchanged.",
            "Before the change the homepage was about 8,590 px tall on a 375 px phone (about 10½ screens).",
        ],
        "commits": ["omp-storefront 6fd0675"],
        "record": "docs/approvals/mobile-simplification-approval.md",
        "compare": [("Homepage, phone", "8d62833/home-phone", "6fd0675/home-phone")],
    },
    {
        "date": "2026-11-04 → 2026-11-19",
        "title": "First build: storefront, admin and API",
        "area": "All three apps",
        "quotes": [],
        "changes": [
            "Storefront from the approved Figma: homepage, catalogue, configurators with live server prices, cart, help pages, bulk quote form, content read from the API.",
            "Admin: staff sign-in with 2FA and roles; website content and visual page editor; catalogue, pricing and structure; orders; customers and quotations; production, quality control and shipments; payments and refunds.",
            "API: catalogue and pricing, content, staff auth and audit log, customer OTP sign-in, server cart and checkout, payments behind a provider interface (dev stand-ins), operations and finance.",
            "2026-12-09: admin overview dashboard, order flow, reports and settings. 2026-12-11: Owner recovery command.",
        ],
        "commits": ["omp-storefront d6c63e5…8d62833", "omp-admin 4ef42a1…a53e870, 109753b", "omp-api c49e124…5fd065a, 3bd0cda, 7e823fb"],
        "record": "docs/approvals/G1-design-approval.md, docs/approvals/admin-modules-rollout-approval.md",
        "compare": [("Homepage as first built (10 Nov)", None, "8d62833/home")],
    },
]


def resolve(ref: str | None, used: set[str]) -> str | None:
    """Return the screens/ file name for a reference, copying a capture in if needed."""
    if ref is None:
        return None
    if "/" not in ref:
        return ref if (SCREENS / ref).exists() else None
    commit, shot = ref.split("/")
    name = f"{commit}-{shot}.jpg"
    target = SCREENS / name
    if not target.exists() and CAPTURES:
        source = CAPTURES / name
        if source.exists():
            shutil.copy(source, target)
    if target.exists():
        used.add(name)
        return name
    return None


def build() -> None:
    SCREENS.mkdir(exist_ok=True)
    used: set[str] = set()
    for entry in ENTRIES:
        entry["pairs"] = [(label, resolve(b, used), resolve(a, used)) for label, b, a in entry["compare"]]

    # Markdown
    md = [
        "# Order My Print — changelog",
        "",
        "Every change the Director asked for, newest first, with before/after screenshots where the change is visible.",
        "Screenshots are the top of each page at 1440×900 (phone: 390×844), taken from the storefront built at the commit before and the commit of each change.",
        "Prices and products in the screenshots are the catalogue's at the time of capture (2026-12-11), not necessarily at the date of the change.",
        "",
    ]
    for e in ENTRIES:
        md += [f"## {e['date']} — {e['title']}", "", f"*{e['area']}*", ""]
        for q in e["quotes"]:
            text, note = q if isinstance(q, tuple) else (q, "")
            md += [f"> “{text}”" + (f" ({note})" if note else ""), ">"]
        if e["quotes"]:
            md[-1] = ""
        md += [f"- {c}" for c in e["changes"]]
        md += ["", f"Commits: {', '.join(e['commits'])} · Record: `{e['record']}`", ""]
        for label, b, a in e["pairs"]:
            if not (b or a):
                continue
            md += [f"**{label}**", "", "| Before | After |", "|---|---|"]
            cell = lambda n: f"![{label}](screens/{n})" if n else "—"
            md += [f"| {cell(b)} | {cell(a)} |", ""]
    (HERE / "CHANGELOG.md").write_text("\n".join(md) + "\n")

    # HTML
    def esc(s: str) -> str:
        return html.escape(s, quote=True)

    cards = []
    for e in ENTRIES:
        quotes = "".join(
            f"<blockquote>“{esc(q[0])}” <span>({esc(q[1])})</span></blockquote>" if isinstance(q, tuple) else f"<blockquote>“{esc(q)}”</blockquote>"
            for q in e["quotes"]
        )
        items = "".join(f"<li>{esc(c)}</li>" for c in e["changes"])
        pairs = []
        for label, b, a in e["pairs"]:
            if not (b or a):
                continue
            side = lambda n, tag: (
                f'<figure><figcaption>{tag}</figcaption><a href="screens/{n}"><img src="screens/{n}" alt="{esc(label)}, {tag.lower()}" loading="lazy"></a></figure>'
                if n
                else f'<figure class="none"><figcaption>{tag}</figcaption><div>No earlier version</div></figure>'
            )
            pairs.append(f'<div class="pair"><h4>{esc(label)}</h4><div class="sides">{side(b, "Before")}{side(a, "After")}</div></div>')
        commits = " · ".join(f"<code>{esc(c)}</code>" for c in e["commits"])
        cards.append(
            f'<article><header><time>{esc(e["date"])}</time><span class="area">{esc(e["area"])}</span></header>'
            f'<h2>{esc(e["title"])}</h2>{quotes}<ul>{items}</ul>{"".join(pairs)}'
            f'<p class="meta">{commits}<br>Record: <code>{esc(e["record"])}</code></p></article>'
        )
    page = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Order My Print — changelog</title>
<meta name="claude:search" content="A changelog for the Order My Print website: each change the Director asked for, newest first, with the request quoted, what changed, and before and after screenshots side by side. A release-notes page in the brand navy with a spectrum underline.">
<style>
:root {{ --navy:#102848; --ink:#0b1b33; --canvas:#f8f7f4; --line:#e3e0d8; --muted:#5b6578; }}
* {{ box-sizing:border-box; }}
body {{ margin:0; font:16px/1.55 Inter, system-ui, -apple-system, sans-serif; color:var(--ink); background:var(--canvas); }}
.top {{ background:linear-gradient(135deg,#0f2347,#1d2f6e); color:#fff; padding:56px 24px 48px; position:relative; }}
.top::after {{ content:""; position:absolute; left:0; right:0; bottom:0; height:4px; background:linear-gradient(90deg,#20a8d8,#c44aa8 35%,#e0207f 55%,#f0a830 78%,#f8e008); }}
.wrap {{ max-width:1180px; margin:0 auto; }}
.top p.over {{ color:#f8e008; letter-spacing:.14em; font-size:12px; font-weight:600; text-transform:uppercase; margin:0 0 10px; }}
.top h1 {{ margin:0 0 12px; font:700 clamp(32px,4vw,52px)/1.1 Montserrat, Inter, sans-serif; }}
.top h1 span {{ background:linear-gradient(90deg,#20a8d8,#c44aa8 35%,#e0207f 55%,#f0a830 78%,#f8e008); -webkit-background-clip:text; background-clip:text; color:transparent; }}
.top p {{ max-width:760px; color:#dfe6f0; margin:0; }}
main {{ padding:32px 24px 80px; }}
article {{ background:#fff; border:1px solid var(--line); border-radius:20px; padding:28px; margin:0 0 28px; }}
article header {{ display:flex; flex-wrap:wrap; gap:8px 14px; align-items:center; margin-bottom:6px; }}
time {{ background:var(--navy); color:#fff; border-radius:999px; padding:3px 12px; font-size:13px; font-weight:600; }}
.area {{ color:var(--muted); font-size:14px; }}
h2 {{ margin:6px 0 14px; font:700 24px/1.25 Montserrat, Inter, sans-serif; color:var(--navy); }}
blockquote span {{ font-style:normal; color:var(--muted); font-size:14px; }}
blockquote {{ margin:0 0 10px; padding:10px 14px; border-left:4px solid #e0207f; background:#fbf3f8; border-radius:0 10px 10px 0; font-style:italic; }}
ul {{ margin:14px 0; padding-left:20px; }}
li {{ margin:4px 0; }}
.pair {{ margin:20px 0 0; }}
.pair h4 {{ margin:0 0 8px; font-size:14px; color:var(--muted); text-transform:uppercase; letter-spacing:.06em; }}
.sides {{ display:grid; grid-template-columns:1fr 1fr; gap:14px; }}
figure {{ margin:0; }}
figcaption {{ font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; margin-bottom:6px; color:var(--muted); }}
figure:last-child figcaption {{ color:#0e7a4f; }}
figure img {{ width:100%; display:block; border-radius:12px; border:1px solid var(--line); background:#eee; }}
figure.none div {{ aspect-ratio:16/10; display:grid; place-items:center; border:1px dashed var(--line); border-radius:12px; color:var(--muted); font-size:14px; }}
.meta {{ margin:18px 0 0; font-size:13px; color:var(--muted); }}
code {{ font:12.5px ui-monospace, SFMono-Regular, Menlo, monospace; background:#f1efe9; padding:1px 6px; border-radius:6px; }}
@media (max-width:720px) {{ .sides {{ grid-template-columns:1fr; }} article {{ padding:20px; }} }}
</style></head><body>
<section class="top"><div class="wrap"><p class="over">Order My Print</p><h1>What has <span>changed</span></h1>
<p>Every change the Director asked for, newest first, with before and after screenshots where the change can be seen. Screenshots show the top of each page at 1440×900 (phone 390×844), from the storefront built at the commit before and at the commit of each change. Products and prices shown are the catalogue's on 2026-12-11.</p></div></section>
<main><div class="wrap">{"".join(cards)}</div></main></body></html>
"""
    (HERE / "index.html").write_text(page)
    print(f"entries {len(ENTRIES)}, captures used {len(used)}")
    for e in ENTRIES:
        for (label, want_b, _), (_, b, a) in zip(e["compare"], e["pairs"]):
            if (want_b and not b) or not a:
                print("missing picture:", e["title"], "·", label)


if __name__ == "__main__":
    build()

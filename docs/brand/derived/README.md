# Derived logo files

Made on 2026-11-09 at the Director's request ("I want the logo to be transparent") from the supplied
master `../supplied/omp-logo-supplied-2026-10-23.jpg`, which stays unchanged byte-for-byte.

| File | What it is |
| --- | --- |
| `omp-logo-transparent.png` | Full logo with tagline (770×391), paper background removed (PNG with alpha) |
| `omp-logo-compact-transparent.png` | Mark + wordmark, no tagline (770×347), used by the storefront and admin |
| `omp-logo-mark-transparent.png` | OMP mark only (590×239) |
| `app-icons.cjs` | Makes the storefront's square home-screen icons (192, 512, maskable 512, Apple 180) from `omp-logo-mark-transparent.png`: the mark, unchanged, centred on white (2026-12-06, docs/approvals/install-app-approval.md). Output lives in omp-storefront `public/icons/` |
| `cutout.cjs` | The script that made them: colour-to-alpha against the paper colour, so edges stay smooth and the paper texture drops out. Nothing is redrawn or recoloured |

Use on light backgrounds. The wordmark is navy, so on dark backgrounds place the logo on a light plate
(as the storefront footer and admin sidebar do) until a light/reversed version is supplied.
Replace these when the vector master arrives.

Figma: the `Logo` component set (Lockup / Compact / Mark) uses these three files (fit, not cropped) since 2026-11-09; every instance follows it.

## Brand kit and site photos (`brand-kit/`, 2026-12-10)

Approved by the Director ("New photos + real logo"; then "go ahead with the rest in this style"),
see `docs/approvals/brand-kit-images-approval.md`.

| File | What it is |
| --- | --- |
| `brand-kit/brand-kit-artwork.cjs` | Draws the flat OMP brand-kit designs (visiting card front/back, letterhead, DL envelope, tri-fold brochure, A5 flyer, round stickers, sticker sheet, DTF film, staff ID card, proof sheet, T-shirt prints for white and navy fabric). Colours are sampled from the logo (cyan → violet → magenta → orange → yellow, navy); the ring motif echoes the logo's double outline. The logo files above are placed in, scaled only. |
| `brand-kit/artwork/` | The output of that script, ready to reuse. |
| `brand-kit/brand-photos.cjs` + `scenes.json` | Lays the artwork onto blank AI-generated backgrounds/mockups (stack edges, soft shadows, multiply for print on paper/fabric/kraft) and writes the 17 storefront photos in `omp-storefront/public/images` (same file names). |

Rules kept: the image generator never drew the logo or any lettering (blank products and empty
surfaces only; the source frames are in Figma). Contact lines are placeholder bars; the only sample
words are "Your Name" and "Designation". No prices, addresses or phone numbers appear.

Run (from `brand-kit/`, with the blank backgrounds in a `mock/` folder):
`node brand-kit-artwork.cjs artwork && node brand-photos.cjs scenes.json artwork mock <out-dir>`

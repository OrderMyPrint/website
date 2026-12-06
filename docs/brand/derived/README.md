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

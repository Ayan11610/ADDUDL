# ADDS logo (Natural Sage)

The web app is called **ADDS** (Alzheimer's Disease Detection System), so the logo and every screen say "adds". The project and its documents are called **ADDUDL** (see `CLAUDE.md`); the logo does not change for that.

The mark is a brain seen from above, drawn with one 2.4 px rounded stroke on a 48 × 48 grid: two hemispheres, the midline and a few folds. A sage signal dot sits on the right hemisphere: it is the "signal" the system looks for. The brain sits on a forest tile with 12 px rounded corners. The wordmark is **adds** in Plus Jakarta Sans 700, lowercase, tracked −0.03em, as in the screens.

## Files

| File | Use |
| --- | --- |
| `adds-mark.svg` | Forest `#34483A` tile, white brain, sage `#7FA58C` dot. Default, on white, `canvas` and `page`. |
| `adds-mark-reverse.svg` | White tile, forest brain, sage dot. On forest `#34483A` and primary `#426B55` panels (for example the right half of the login page) and on the MRI viewer. |
| `adds-mark-mono.svg` | One colour `#34483A` outline. Print, stamps. |
| `adds-lockup.svg` | Mark + wordmark for light backgrounds. Text is live SVG text: load Plus Jakarta Sans on the page. |
| `adds-lockup-reverse.svg` | Same on forest or primary backgrounds. Wordmark white. |
| `favicon.svg` | Browser tab icon (same as the mark). |
| `png/adds-mark-<size>.png` | Mark at 16, 32, 48, 64, 128, 180 (Apple touch icon), 192 and 512 px. |
| `png/adds-mark-reverse-512.png`, `png/adds-mark-mono-512.png` | Other mark versions as PNG. |
| `png/adds-lockup@4x.png`, `png/adds-lockup-reverse@4x.png` | Lockups as PNG (560 × 192, transparent) for documents and slides. |

## Where it is used in the app

- Sidebar, public top bar and auth pages: mark at 28 px beside "adds" (the `.lg` markup in the screen HTML).
- Forest panels (login right half, dark cards): the reverse mark, as the boards show.
- Browser tab: `favicon.svg`, with `png/adds-mark-32.png` as fallback and `png/adds-mark-180.png` as the Apple touch icon.
- The full logo sheet is the `Brand` board (`docs/design/screens/png/Brand.png`).

In React, copy the SVGs into `frontend/src/assets/logo/` (and `favicon.svg` into `frontend/public/`) and build one `Logo` component (see `../../implementation.md`).

## Rules

- Clear space around the mark: a quarter of its height on every side.
- Smallest size: 16 px for the mark alone, 20 px with the wordmark.
- Use the reverse mark on forest, primary and MRI-viewer backgrounds. Never put the default (forest tile) mark on a forest or primary background.
- Do not recolour, stretch, rotate, add shadows or outlines, redraw with another stroke weight, or set the wordmark in another font.

The online sage design canvas and the SRDS figures still show the earlier half-disc mark. Every board in this kit already uses the brain mark.

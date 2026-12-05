# Screen designs (Natural Sage)

All 196 boards from the team's design canvas "ADDS · All screens · Natural Sage", with the logo replaced by the sage brain mark. Which boards are built in which phase is in `docs/SCREENS.md`.

- `png/`: one image per board, rendered at 1440 × 900 with Plus Jakarta Sans. This is how each screen must look.
- `html/`: the same boards as static HTML. Open any file in a browser (it loads `../css/screens.css` and Google Fonts). Read it for exact markup, copy, classes and inline SVG icons. Links between boards work.
- `css/`: `screens.css`, the stylesheet every board uses (same file as `docs/design/adds-screens.css`), and `tokens.css` (same as `docs/design/tokens.css`).
- `source/`: the canvas files (`*.dc.html`, `canvas.json`), logo already replaced. They need the canvas runtime to display; the static `html/` files hold the same content.

File names are the canvas file names (for example `auth-Login` = AUTH-01). `docs/SCREENS.md` maps each file to its screen code.

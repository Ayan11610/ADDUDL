# Implementation

How to turn the design files into the React frontend. The project uses **plain CSS only** (no Tailwind, CSS frameworks, CSS-in-JS, Sass or UI component libraries).

## 1. Which CSS file does what

| File | What it is | How to use it |
| --- | --- | --- |
| `adds-screens.css` | The stylesheet every board uses (same file as `screens/css/screens.css`). Short class names: `.r` (screen root), `.sb`, `.ni`, `.mn`, `.tb`, `.ct`, `.btn`, `.bp`, `.in`, `.fd`, `.sec`, `.sc`, `.s`, `.al`, `.kv`, `.li`, `.tabs`, `.stp`, `.ec`, `.dl`, `.toast` and more (full list in `design-guidelines.md`). | **The source of truth for the look.** Copy the rules you need into `frontend/src/styles/`, keeping the class names so React markup matches the board HTML. |
| `tokens.css` | The final colour, radius, type and size values as variables (`--primary`, `--forest`, `--line` ...). Same values in `tokens.json`. | Copy to `frontend/src/styles/tokens.css`. Replace the hard-coded hex values from `adds-screens.css` with these variables as you copy rules. |

`adds-screens.css` was recoloured in a second pass: the rules from `.r{background-color:#EDF2EB}` to the end override earlier rules (many with `!important`). Build the **final** look shown in the PNGs: fold each override into its rule, drop `!important`, and use the tokens. Split the CSS into small files by area (for example `shell.css`, `forms.css`, `tables.css`), keeping the class names.

## 2. Fonts

Add to `frontend/index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap">
```

Plus Jakarta Sans for everything, IDs included.

## 3. Icons

The boards draw icons as inline SVG (`<svg class="ic" viewBox="0 0 24 24">`: outline, 1.8px stroke, round caps). Copy the paths into one `Icon` component (a map of name to path data). Ask before adding an icon library.

## 4. Logo

Use `assets/logo/` (rules in `assets/logo/LOGO.md`). Copy the SVGs into `frontend/src/assets/logo/` and `favicon.svg` into `frontend/public/`. Build one `Logo` component with `tone` (default or reverse), `size` and `wordmark` props, matching the `.lg` markup in the boards (mark at 28px beside "adds").

## 5. Board HTML to React

- Open the board's HTML in `screens/html/` and its PNG in `screens/png/`. Rebuild the markup as React components with the same structure, classes and copy. Do not paste the HTML wholesale.
- Every board is drawn at 1440 × 900 inside `.r` (a fixed-size frame for the canvas). In the app the shell fills the browser window: drop the fixed width and height, keep everything else.
- Build shared pieces once: app shell (sidebar, main panel, top bar), page header, card/section, stat tile, table, field, buttons, status chip, avatar, empty state, dialog, toast, step bar.
- The navigation boards (PAT-03, DOC-03, ADM-02) show the full sidebars. Hide items for features that are not built in the current phase (`docs/SCREENS.md`).
- Sample data in the boards (names, numbers, dates, IDs) is placeholder. Fill it from the API.
- Board links point at other board files (`pat-Upload.html`). Use them to understand the flow; in React they become routes.
- The dashed "MRI image" box marks where an uploaded scan appears. Never ship a sample MRI image.
- Parts of a board that `docs/SCREENS.md` notes as left out are removed cleanly; the rest of the layout stays as drawn.

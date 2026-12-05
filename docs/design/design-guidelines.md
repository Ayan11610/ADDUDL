# ADDS design guidelines (Natural Sage)

The look of ADDS, the web app of the ADDUDL project. Source: the team's design canvas "ADDS · All screens · Natural Sage". Its boards in `screens/` are **final**; this file explains them. Where this file and a board differ, the board wins.

Natural Sage should feel calm, clinical and trustworthy: soft green-grey surfaces, one deep green for actions, warm sand for things that are waiting. Nothing alarming, nothing loud.

## Principles

1. **Few words.** A screen says one thing. Headings are short, labels are one or two words, numbers do the talking.
2. **A journey, not a control panel.** Patients move through steps (screening, MRI upload, AI analysis, doctor review, report). The step bar always shows where they are.
3. **The doctor decides.** AI output (8th semester) is shown with its confidence and a review state. Never present a stage as a diagnosis.
4. **Calm about severity.** Stage and status colours appear as small dots, chips and bars. They never flood a screen.

## Voice

- Sentence case everywhere. No all-caps, no exclamation marks.
- Speak to the patient as "you"; name the doctor.
- Verb-first actions: "Upload MRI", "Book appointment", "Start screening".
- Plain words on the patient side; stage abbreviations sit beside a plain name the first time.

## Colour

Light theme only. All values are in `tokens.css` / `tokens.json`.

| Role | Token | Hex | Use |
| --- | --- | --- | --- |
| Strong text | `forest` | #34483A | Headings, numbers, table first column, logo tile, wordmark |
| Brand action | `primary` | #426B55 | Primary buttons, active sidebar item, hero stat card, links, toggles, progress |
| Brand hover | `primary-hover` | #345641 | Primary hover and pressed |
| Signal | `sage` | #7FA58C | Current step bar, live dots, logo dot |
| Soft text on green | `sage-soft` | #C9D6CB | Labels on primary or forest panels |
| Brand tint | `tint` | #EAF1EA | Tabs track, selected options, soft green sections |
| Sidebar text | `olive` | #596344 | Inactive sidebar items |
| Olive tint | `olive-soft` | #E8EBDD | Icon boxes, avatars, success chips |
| Waiting | `sand` / `sand-ink` / `sand-dot` | #F3EBDD / #805D32 / #B58B55 | "Requested" and pending chips, warm icon boxes |
| Warm section | `cream` / `cream-line` | #F1EDE4 / #E5DCCB | Warm tinted sections (for example "Upcoming") |
| Warning alert | `clay` / `clay-ink` | #F5E7E2 / #874633 | Warning banners |
| App background | `page` | #EDF2EB | Behind the sidebar and main panel |
| Content | `canvas` | #F5F8F5 | Inside the main panel, search field |
| Surface | `surface` | #FFFFFF | Cards, top bar, dialogs, inputs |
| Lines | `line` / `line-soft` / `line-control` | #E2E8E1 / #ECF0EB / #CFD8CE | Card borders / row dividers / input and quiet-button borders |
| Text | `text` / `text-muted` / `text-subtle` | #444B53 / #637166 / #8F958C | Body / captions and dates / placeholders and section labels |

Rules:

- One primary (filled green) button per view; other actions are quiet (white with `line-control` border) or text buttons.
- Danger actions use `err` text on white with an `err-line` border.
- No gradients and no glows. The only image colour is the MRI itself on the dark scan window.

### Status and stage scale

Status chips are a soft background, a 6 px dot and the label. The four AI classes reuse the same scale in severity order; colour never carries meaning alone.

| Meaning | Stage | Dot | Chip background | Chip text |
| --- | --- | --- | --- | --- |
| Good, done, active | CN | `ok` #2F6B45 | `ok-soft` #E8EBDD | #2F6B45 |
| Warning, moderate | EMCI | `warn` #C48A2A | `warn-soft` #FAF3E6 | `warn-ink` #8A5A12 |
| Elevated | MCI | `mci` #B4501F | `mci-soft` #FAEEE7 | `mci-ink` #9C451A |
| Error, high, blocked | LMCI | `err` #A3352D | `err-soft` #FAEDEB | `err` #A3352D |
| Waiting (requested, pending) | – | `sand-dot` #B58B55 | `sand` #F3EBDD | `sand-ink` #805D32 |

Stages are 8th-semester content. In Phase 1 the scale is used for statuses and screening risk levels.

## Typography

One family: **Plus Jakarta Sans** (Google Fonts, weights 400, 500, 600, 700), system sans as fallback. No monospace font: IDs (P-1042, A-2041) are set in the same family.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap">
```

| Use | Size / weight |
| --- | --- |
| Page title (`.t`) | 28px / 700, tracking −0.03em |
| Stat value (`.sv`) | 30px / 700 |
| Empty-state title (`.et`) | 24px / 700 |
| Card title (`.sh`) | 15px / 700 |
| Body | 14px / 400–500 |
| Small text, table cells | 13px |
| Captions, chips, table headers | 12px |

The online canvas loads the Geist font file but its stylesheet names Plus Jakarta Sans; the kit's boards and PNGs use Plus Jakarta Sans, which is what the stylesheet asks for.

## Shape and layout

- Radius: 10px controls (buttons, inputs, nav items), 14px cards and stat tiles, 18px main panel, dialogs and toasts, pills for chips, search, tabs and the public nav.
- Portal layout: 248px sidebar on `page`, then a white-bordered main panel (18px radius) with a 64px top bar (breadcrumb, search, notifications) and content on `canvas`.
- Public layout: a floating pill nav bar, then content on `canvas`.
- Auth layout: a white form panel on the left and a forest panel on the right with the reverse mark and one headline.
- Stat tiles in a row of four; the first can be the primary-coloured "hero" tile.
- Flat by default: borders, no shadows. Only dialogs use `shadow-pop`, over the `overlay` scrim.

## Components (as the boards draw them)

| Piece | Classes in `screens.css` |
| --- | --- |
| Sidebar, nav item, count badge, user footer | `.sb`, `.ni`, `.ni.on`, `.ni .c`, `.nh`, `.sbf` |
| Main panel, top bar, content | `.mn`, `.tb`, `.ct`, `.sr` (search), `.ib` (icon button) |
| Page header | `.hd`, `.t`, `.sub`, `.bc` |
| Buttons | `.btn`, `.bp` (primary), `.bd` (danger), `.bt` (text), `.bi` (icon), `.bk` (block) |
| Cards and sections | `.pn`, `.sec`, `.sh`, `.ph`, `.pb`, `.sec.tint-s`, `.sec.tint-b` |
| Stat tiles | `.st`, `.sc`, `.sc.hero`, `.sl`, `.sv`, `.sd`, `.sk2` |
| Tables | `table`, `th`, `td` |
| Status chip | `.s` + `.n` / `.ok` / `.wa` / `.mc` / `.er`, dot `<i>` |
| Fields | `.fd`, `.in`, `.in.e` (error), `.em` (error text), `.fg` (two-column grid), `.in.ta` (textarea) |
| Alerts | `.al` + `.er` / `.wa` / `.n` / `.ok` |
| Key-value list | `.kv` |
| List rows | `.li` |
| Tabs, chips, options, toggle | `.tabs`, `.chip`, `.opt`, `.rd`, `.tg` |
| Step bar | `.stw`, `.stp`, `.stp.dn`, `.stp.on` |
| Empty state | `.ec`, `.ei`, `.et` |
| Scan window | `.scn`, `.lb` |
| Dialog, toast, skeleton | `.ov`, `.dl`, `.toast`, `.sk` |
| Public nav and page | `.pub`, `.pnav`, `.pw` |

## Icons

Outline icons on a 24px grid, 1.8px stroke, round caps and joins, `currentColor` (`.ic`, 17px; `.ic.b`, 24px). Copy the paths from the board HTML.

## Imagery

- MRI scans appear only in the dark scan window. The dashed "MRI image" box in the boards marks where an uploaded scan goes; never ship a sample MRI.
- No stock photos of people.

## Accessibility

- Body and muted text pass 4.5:1 on white and `canvas`.
- Focus is always visible: 2px `primary` outline, 2px offset.
- Status and stage never rely on colour alone.
- Respect `prefers-reduced-motion`; transitions are 150ms colour and background changes only.

# Airmail: the portfolio design system

**Airmail** is the design system of this portfolio. It borrows from airmail letters:
- warm white writing paper
- black and navy ink
- light blue and light green envelopes
- postage stamps for the project archive

Every section follows these rules. The tokens are in `tailwind.config.js`. The
component classes (`.card`, `.panel`, `.stamp` and the others below) are in
`src/index.css`.

## Colour: black plus three colours on paper

| Token   | Hex       | Role                                                        |
| ------- | --------- | ----------------------------------------------------------- |
| `ink`   | `#111111` | Black: text and main buttons                                |
| `navy`  | `#364C84` | Dark blue accent: italic headline lines, numbers, active nav item, Contact panel, selection |
| `sky`   | `#95B1EE` | Light blue fills: hero arch, tabs, services line, marker    |
| `lime`  | `#E7F1A8` | Light green fills: About panel, badges, icon holders, tabs  |

Neutrals:

- `paper` (`#FFFDF5`) is the page background.
- White is the card surface.

Other rules:

- For every other shade, use opacity on these colours, for example `text-ink/60` or `border-ink/10`.
- Do not add a new hue. The one exception is red, kept for form error messages.
- Text is only ever `ink` or `navy` on light surfaces, and white on the navy panel.
- `sky` and `lime` are fills only.

### Colour lives in panels, not sections

Every section sits on `paper`. Colour appears only in rounded panels and cards:

| Section     | Colour                                                         |
| ----------- | -------------------------------------------------------------- |
| Hero        | Lime badge, navy italic line, sky arch with fanned project cards |
| Stack band  | Paper with hairline rules                                      |
| About       | Lime panel                                                     |
| Skills      | Stacked numbered rows with lime/sky tabs and navy numbers      |
| Services    | Staggered white cards with lime/navy pill titles on a sky line |
| Projects    | Arc text intro; tabbed folder (lime/sky/white); stamp archive  |
| Contact     | Navy panel with a white form card                              |
| Footer      | Paper, with the name in sky                                    |

## Type

- **Geist** is used for everything.
  - `.display` is the headline style: weight 500, tight letter-spacing, sentence case.
  - `.kicker` is a small sentence-case label above a block. Do not use tracked capitals.
- **Instrument Serif italic** (`.note`) is used only for the closing phrase of a
  heading ("Skills *my toolbox*") and for short asides.
- `.mark` puts a sky marker behind a phrase. Use it at most once per page.
- The italic serif line of a heading is set in `navy`.
- Section titles always use `SectionHeading`.

## Components

| Class / component        | Use                                         |
| ------------------------ | ------------------------------------------- |
| `.section`               | Vertical padding of content sections        |
| `.panel`                 | Large rounded colour block (lime or navy) |
| `.stamp`                 | Postage stamp with perforated edges (project archive) |
| `.card` + `.card-hover`  | White card with a hairline border and soft shadow; lifts on hover |
| `.chip`                  | Technologies and skills                     |
| `.badge` (+ `.badge-dot`)| Category or status on lime              |
| `.icon-dot`              | Lime circle holding a navy icon       |
| `.arrow-dot`             | White arrow circle inside a dark button     |
| `.link`                  | Inline link with a thin underline           |
| `buttonClasses(variant)` | `solid` (ink), `light` (on navy), `outline` |

### Other rules

- Corner radius by level:
  - `rounded-block` (2rem) for panels.
  - `rounded-3xl` for cards and dialogs.
  - `rounded-2xl` / `rounded-xl` for images.
  - `rounded-full` for buttons, chips and badges.
- Borders are always thin: 1px hairlines (`border-ink/10`). Image frames are at most `p-1`.
  No thick outlines, thick coloured frames or offset shadows.
- Shadows: `shadow-soft` at rest, `shadow-lift` on hover.

## Motion

- The hero runs one entrance sequence: text, then the arch and its cards.
- Headings reveal word by word.
- Content fades up once as it scrolls into view.
- Project stamps fly up and straighten on hover. The services line and the
  timeline draw themselves; the projects arc text drifts.
- Every animation is turned off under `prefers-reduced-motion`.

## Adapting outside inspiration

When a reference from another site is used, take its layout and interaction,
then rebuild it with these tokens and components. Never adopt its colours or
fonts.

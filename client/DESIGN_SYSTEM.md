# Airmail: the portfolio design system

**Airmail** is the design system of this portfolio. It borrows from airmail letters:
- cream writing paper
- navy and cobalt ink
- sky-blue envelopes
- postage stamps for the project archive

Every section follows these rules. The tokens are in `tailwind.config.js`. The
component classes (`.card`, `.panel`, `.stamp` and the others below) are in
`src/index.css`.

## Colour: three colours on paper

| Token      | Hex       | Role                                                        |
| ---------- | --------- | ----------------------------------------------------------- |
| `ink`      | `#1B2748` | Deep navy: text and main buttons                            |
| `cobalt`   | `#2D5BC0` | The accent: italic headline lines, numbers, active nav item, Contact panel, selection |
| `sky`      | `#B9CEEA` | Light blue fills: hero arch, tabs, services line            |
| `sky-soft` | `#E1E9F5` | Paler tint of sky: About panel, badges, icon holders        |

Neutrals:

- `paper` (`#F4EFE6`) is the page background.
- White is the card surface.

Other rules:

- For every other shade, use opacity on these colours, for example `text-ink/60` or `border-ink/10`.
- Do not add a new hue. The one exception is red, kept for form error messages.
- Text sits on paper, white or sky only in `ink` or `cobalt`. On the cobalt panel, text is white.

### Colour lives in panels, not sections

Every section sits on `paper`. Colour appears only in rounded panels and cards:

| Section     | Colour                                                         |
| ----------- | -------------------------------------------------------------- |
| Hero        | Sky badge, cobalt italic line, sky arch with fanned project cards |
| Stack band  | Paper with hairline rules                                      |
| About       | Sky-soft panel                                                 |
| Skills      | Stacked numbered rows with sky tabs and cobalt numbers         |
| Services    | Staggered white cards with sky-soft/cobalt pill titles on a sky line |
| Projects    | Arc text intro; tabbed folder (sky-soft/sky/white); stamp archive |
| Contact     | Cobalt panel with a white form card                            |
| Footer      | Paper, with the name in sky                                    |

## Type

- **Geist** is used for everything.
  - `.display` is the headline style: weight 500, tight letter-spacing, sentence case.
  - `.kicker` is a small sentence-case label above a block. Do not use tracked capitals.
- **Instrument Serif italic** (`.note`) is used only for the closing phrase of a
  heading ("Skills *my toolbox*") and for short asides.
- `.mark` puts a sky marker behind a phrase. Use it at most once per page.
- The italic serif line of a heading is set in `cobalt`.
- Section titles always use `SectionHeading`.

## Components

| Class / component        | Use                                         |
| ------------------------ | ------------------------------------------- |
| `.section`               | Vertical padding of content sections        |
| `.panel`                 | Large rounded colour block (sky-soft or cobalt) |
| `.stamp`                 | Postage stamp with perforated edges (project archive) |
| `.card` + `.card-hover`  | White card with a hairline border and soft shadow; lifts on hover |
| `.chip`                  | Technologies and skills                     |
| `.badge` (+ `.badge-dot`)| Category or status on sky-soft              |
| `.icon-dot`              | Sky-soft circle holding a cobalt icon       |
| `.arrow-dot`             | White arrow circle inside a dark button     |
| `.link`                  | Inline link with a thin underline           |
| `buttonClasses(variant)` | `solid` (ink), `light` (on cobalt), `outline` |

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

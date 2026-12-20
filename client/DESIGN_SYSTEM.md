# Design system

The portfolio is light, minimal and consistent: every section follows these
rules. The tokens are in `tailwind.config.js`. The component classes (`.card`,
`.panel`, `.chip`, `.badge` and the others below) are in `src/index.css`.

## Colour: three colours

| Token  | Hex       | Role                                                                 |
| ------ | --------- | -------------------------------------------------------------------- |
| `ink`  | `#17161C` | Text, main buttons, active and focus states                          |
| `lime` | `#E2EC9F` | First accent: the About panel, badges, highlights, the active nav item, hover fills |
| `sky`  | `#BFD2F5` | Second accent (periwinkle): the Contact panel, icon holders, featured project frames |

Neutrals:

- `paper` (`#F7F7F3`) is the page background.
- White is the card surface.

Other rules:

- For every other shade, use opacity on these colours, for example `text-ink/60` or `border-ink/10`.
- Do not add a new hue. The one exception is red, kept for form error messages.
- Lime and sky are fills only. Never use them for text: they are too light to read on paper.

### Colour lives in panels, not sections

Every section sits on `paper`. Colour appears only in rounded panels and cards:

| Section    | Colour                                                    |
| ---------- | --------------------------------------------------------- |
| Hero       | Lime badge; periwinkle arch with fanned project cards     |
| About      | Lime panel                                                |
| Experience | Paper; the current job's dot and the year badges are lime |
| Skills     | Stacked numbered rows with lime/sky number tabs           |
| Services   | Staggered white cards with lime/sky pill titles on a sky line |
| Projects   | Arc text intro; tabbed folder (lime/sky/white); archive folders |
| Contact    | Sky panel with a white form card                          |
| Footer     | Paper                                                     |

## Type

- **Geist** is used for everything.
  - `.display` is the headline style: weight 500, tight letter-spacing, sentence case.
  - `.kicker` is a small sentence-case label above a block. Do not use tracked capitals.
- **Instrument Serif italic** (`.note`) is used only for the closing phrase of a
  heading ("Skills *my toolbox*") and for short asides.
- `.mark` puts a lime marker behind a phrase. Use it at most once per page.
- Section titles always use `SectionHeading`.

## Components

| Class / component        | Use                                         |
| ------------------------ | ------------------------------------------- |
| `.section`               | Vertical padding of content sections        |
| `.panel`                 | Large rounded colour block (lime or sky)    |
| `.card` + `.card-hover`  | White card with a hairline border and soft shadow; lifts on hover |
| `.chip`                  | Technologies and skills                     |
| `.badge` (+ `.badge-dot`)| Category, period or status on lime          |
| `.icon-dot`              | Sky circle holding an icon                  |
| `.arrow-dot`             | White arrow circle inside a dark button     |
| `.link`                  | Inline link with a thin underline           |
| `buttonClasses(variant)` | `solid` (ink), `lime`, `outline`            |

### Other rules

- Corner radius by level:
  - `rounded-block` (2rem) for panels.
  - `rounded-3xl` for cards and dialogs.
  - `rounded-2xl` / `rounded-xl` for images.
  - `rounded-full` for buttons, chips and badges.
- Borders are 1px hairlines (`border-ink/10`). No thick outlines or offset shadows.
- Shadows: `shadow-soft` at rest, `shadow-lift` on hover.

## Motion

- The hero runs one entrance sequence: text, then the arch and its cards.
- Headings reveal word by word.
- Content fades up once as it scrolls into view.
- Project folders fly up and straighten on hover. The services line and the
  timeline draw themselves; the projects arc text drifts.
- Every animation is turned off under `prefers-reduced-motion`.

## Adapting outside inspiration

When a reference from another site is used, take its layout and interaction,
then rebuild it with these tokens and components. Never adopt its colours or
fonts.

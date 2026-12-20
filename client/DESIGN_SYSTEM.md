# Design system

Every section of the portfolio follows these rules. Tokens live in
`tailwind.config.js`. Component classes (`.card`, `.chip`, `.badge` and the
others below) are defined in `src/index.css`.

## Colour: three colours only

| Token     | Hex       | Role                                                          |
| --------- | --------- | ------------------------------------------------------------- |
| `ink`     | `#1E1433` | Text, dark sections (Experience, Contact, Footer), dark buttons |
| `primary` | `#6439BF` | The only accent: main actions, serif notes, badges, active and hover states |
| `second`  | `#E7D8FD` | Lilac: tinted sections (About, Services), icon holders, notes on dark sections |

Supporting values:

- `mist` (`#F7F3FE`) is a pale tint of lilac, used as the page background.
- White is the neutral card surface.
- For every other shade, use opacity on these colours, for example `text-ink/60`, `bg-primary/10` or `border-white/10`.
- Do not add a new hue. The one exception is red, kept for form error messages.

### Section rhythm

| Section    | Background |
| ---------- | ---------- |
| Hero       | `mist`     |
| About      | `second`   |
| Experience | `ink`      |
| Skills     | `mist`     |
| Services   | `second`   |
| Projects   | `mist`     |
| Contact    | `ink`      |
| Footer     | `ink`      |

Light sections use `ink` text with `primary` accents. Dark sections use white
text with `second` accents.

## Type

- **Bricolage Grotesque** is used for everything.
  - `.display` is the headline style: weight 600, tight letter-spacing, sentence case.
- **Instrument Serif italic** (`.note`) is used only for the closing phrase of a
  heading ("Skills *my toolbox*") and for short asides.
- Section titles always use `SectionHeading`.
  - Light sections: the title is ink and the note is `primary`.
  - Dark sections (`tone="light"`): the title is white and the note is `second`.

## Components

| Class / component        | Use                                               |
| ------------------------ | ------------------------------------------------- |
| `.section`               | Vertical padding of every content section         |
| `.card`                  | White surface with a hairline border and soft shadow (light sections) |
| `.card-hover`            | Adds the lift and the accent shadow on hover      |
| `.card-dark`             | Card on ink sections                              |
| `.chip` / `.chip-dark`   | Technologies and skills                           |
| `.badge` (+ `.badge-dot`)| Category or status, in the accent colour          |
| `.icon-dot`              | Lilac circle holding an icon                      |
| `.link`                  | Inline link with an accent underline              |
| `buttonClasses(variant)` | `solid` (ink), `accent` (violet), `outline`, `light` (on ink) |

### Other rules

- One corner radius per level:
  - `rounded-3xl` for cards and dialogs.
  - `rounded-xl` for images inside cards.
  - `rounded-full` for buttons, chips and badges.
- Borders are 1px hairlines (`border-ink/10`, or `border-white/10` on dark). No thick outlines or offset shadows.
- Shadows: `shadow-soft` at rest, `shadow-lift` on hover.

## Motion

- Headings reveal word by word.
- Content fades up once as it scrolls into view.
- The hero runs one entrance sequence (text, then the arch and its cards).
- Project documents fly up and straighten on hover.
- Every animation is turned off under `prefers-reduced-motion`.

# Airmail: the portfolio design system

**Airmail** is the design system of this portfolio. It borrows from airmail letters:
- warm white writing paper
- black and navy ink
- light blue and light green envelopes
- taped notes on photos for the project archive
- silver clips pinning the screenshots: hero cards and the featured project image

Every section follows these rules. The tokens are in `tailwind.config.js`. The
component classes (`.card`, `.panel`, `.glow` and the others below) are in
`src/index.css`.

## Colour: black plus three colours on paper

| Token   | Hex       | Role                                                        |
| ------- | --------- | ----------------------------------------------------------- |
| `ink`   | `#111111` | Black: text and main buttons                                |
| `navy`  | `#364C84` | Dark blue accent: script headline lines, numbers, active nav item, Contact panel, selection |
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
- Small labels use `ink/65`. Text is never lighter than `ink/60`: below that it falls under the 4.5:1 contrast minimum.
- Contact form fields keep the `ink/10` hairline; the chat field uses `ink/50`. Both turn navy on focus.

### Use colour sparingly

The page is about 80% neutral (paper and white), 15% black, and 5% colour.
Colour is an accent, never a large flat block.

| Where              | What                                                        |
| ------------------ | ----------------------------------------------------------- |
| Hero               | Name in `navy`, script line in black, sky arch fading into the page. Each screenshot card is pinned by realistic silver stationery cut-outs (`assets/Images/clips/`: wire binder clip, T clip, paper clip, safety pin) that drop in after the cards rise |
| Buttons            | Main actions are lime pills with black text (black on hover) |
| Stack band         | Large italic serif words in black with sky stars            |
| Skills             | Folder with one tab per group; the skills are stacked, tilted pills in the paper colour with navy text. No colour change on hover or touch; hover only straightens the tilt |
| Services           | Four postage stamps (`.stamp`): sky picture area, navy icon, italic title and number |
| Testimonials       | Fiverr reviews on white paper notes, each over a second sheet (white, pale sky or pale lime) and held by a navy push pin or a silver clip; sky quote marks, black rating pill |
| Section headings   | Black title, script phrase in `navy`                  |
| About              | White stamp panel (perforated edge) with soft sky and lime light (`.glow`) |
| Contact            | White stamp panel (perforated edge) with soft lime and sky light; form on a paper card |
| Small details      | Sky badge dot, sky services line (1.5px), sky footer name at 50% |
| Everything else    | White cards, black pills and buttons, hairline borders      |

Do not:

- Fill a whole panel or tab with colour. The exceptions are lime on buttons and the swatch pills in Skills.
- Alternate colours between cards.

## Type

- **Geist** is used for everything.
  - `.display` is the headline style: weight 500, tight letter-spacing, sentence case.
  - `.kicker` is a small sentence-case label above a block. Do not use tracked capitals.
- **Parisienne**, a script font (`.script`), is used for the hero typing line and the closing
  phrase of a heading ("Skills *my toolbox*"). Never for small text or words in capitals.
- **Instrument Serif italic** (`.note`) is used for technical words (stack band, projects arc),
  service titles and small labels.
- In `SectionHeading` that phrase is a small note (`.heading-note`): about half the title size,
  level with the title and tilted by -7deg.
- `.mark` puts a sky marker behind a phrase. Use it at most once per page.
- The script line of a heading is set in `navy`.
- Section titles always use `SectionHeading`.

## Components

| Class / component        | Use                                         |
| ------------------------ | ------------------------------------------- |
| `.section`               | Same vertical padding on every section (py-12, md:py-20), so every gap between sections is 96px on mobile and 160px on desktop. The stack band is the one exception: it sits flush under the hero arch |
| `.panel`                 | Large rounded block (folders)               |
| `.folder-tab`, `.folder-back`, `.folder-front` | Manila file folder (Projects, Skills): tabs with a rounded top-left corner and a curved right shoulder (`ui/FolderShoulder.jsx`); the open tab is white and runs into one folder sheet that holds the content; closed tabs sit behind in a pale sky tint (#e8eefc) |
| `.glow`                  | Soft blurred colour light inside a panel    |
| `.stamp` (+ `.stamp-lg`, `.stamp-clip`) | Postage stamp with perforated edges: Services cards; About and Contact panels with `stamp-lg` |
| `.card` + `.card-hover`  | White card with a hairline border and soft shadow; lifts on hover |
| `.chip`                  | Technologies and skills                     |
| `.badge` (+ `.badge-dot`)| White pill with a sky dot                   |
| `.icon-dot`              | Paper circle with a hairline ring; black on hover |
| `.arrow-dot`             | White arrow circle inside a dark button     |
| `.link`                  | Inline link with a thin underline           |
| `buttonClasses(variant)` | `solid` (lime, black text), `light` (on dark), `outline` |
| `ChatBubble`, `ChatWindow` | AI assistant: lime round button (slides away on phones while scrolling down); `rounded-3xl` white window, paper message area, black bubbles for the visitor |
| Archive card (`ProjectIndex`) | Softened screenshot with a taped note in the middle: category, title, stack and two lines of description. Below 1024px: sharp screenshot and a smaller note along the bottom without the description. Phones show three cards before a "Show more" button |

### Other rules

- Corner radius by level:
  - `rounded-block` (2rem) for panels.
  - `rounded-3xl` for cards and dialogs.
  - `rounded-2xl` / `rounded-xl` for images.
  - `rounded-full` for buttons, chips and badges.
- Tap areas are at least 44px high (`min-h-11`), also for text links.
- Borders are always thin: 1px hairlines (`border-ink/10`). Image frames are at most `p-1`.
  No thick outlines, thick coloured frames or offset shadows.
- Shadows: `shadow-soft` at rest, `shadow-lift` on hover.

## Motion

- The hero runs one entrance sequence: text, then the arch and its cards.
- Headings reveal word by word.
- Content fades up once as it scrolls into view.
- Archive cards fly up; the screenshot sharpens and the note lifts on hover; the scribble draws itself. The services line
  and the timeline draw themselves; the projects arc text slides for 5 seconds, then rests.
- The hero typing line plays once and ends on the main role.
- Only the stack band and the circle around the portrait loop. The pause button under the band stops both.
- Looping animations use CSS `transform` or `opacity` only, so the GPU runs them.
  Never loop SVG `<animate>` on text, or animate inside an element with a `filter`.
- Phones and touch screens keep every animation, with shorter and quicker reveals (the "Lite mode"
  block in `index.css`). Only blurs, filters and blend modes are off there, through the `lite:`
  Tailwind variant.
- Loops stop when they leave the screen (`useOnScreen`).
- Every animation is turned off under `prefers-reduced-motion`.

## Adapting outside inspiration

When a reference from another site is used, take its layout and interaction,
then rebuild it with these tokens and components. Never adopt its colours or
fonts.

# Airmail: the portfolio design system

**Airmail** borrows from airmail letters: warm white writing paper, black and navy ink,
postage stamps, folders, taped notes and silver clips.

| What | Where |
| ---- | ----- |
| Colours, fonts, large radius, shadows, `lite:` variant | `tailwind.config.js` |
| Component classes (`.stamp`, `.chip`, `.script`...) and motion | `src/index.css` |
| Button styles | `src/components/ui/buttonStyles.js` |
| Shared components | `src/components/ui/` |

Contents: [Colour](#colour) · [Type](#type) · [Layout](#layout) · [Shape](#shape) ·
[Components](#components) · [States](#states) · [Motion](#motion) ·
[Accessibility](#accessibility) · [Adding something new](#adding-something-new)

## Colour

Black plus three colours, on paper.

| Token   | Hex       | Use it for |
| ------- | --------- | ---------- |
| `ink`   | `#111111` | Text, hairlines, hover fill of the main button, active menu item, visitor's chat messages |
| `navy`  | `#364C84` | Text accents: hero name, script phrases, service titles, numbers, reviewer names. Also focus and text selection |
| `sky`   | `#95B1EE` | Fills and lines: hero arch, stars, tape, services line, quote marks, soft light |
| `lime`  | `#E7F1A8` | The main action: buttons, phone menu button, chat button. Also soft light |
| `paper` | `#FFFDF5` | Page background, skill pills, contact form card |
| white   | `#FFFFFF` | Surfaces: stamps, folders, notes, dialogs |

**Proportions:** about 80% paper and white, 15% black, 5% colour. Colour is an accent, never a
large flat block. The sky arch in the hero is the one large colour shape, and it fades into the page.

**Shades:** use opacity on a token (`text-ink/70`, `border-ink/10`). Do not add a new hue.

Fixed tints, for solid paper that must hide what is behind it:

- `#E8EEFC`: closed folder tabs
- `#C7D6F6` and `#EFF5CB`: second sheet of a review note (the first is also the middle of the hero arch)

Exceptions: red for form errors only (`red-600` border, `red-700` text), and the shading of the
push pin illustration.

**Text on each surface**

| Text | On paper or white | On the tab tint |
| ---- | ----------------- | --------------- |
| `ink` | Yes | Yes |
| `navy` | Yes (8.2:1) | Yes |
| `ink/65` and darker | Yes, small labels (5.9:1) | Yes (5.6:1) |
| `ink/60` | Yes, longer text (4.9:1). This is the lightest allowed | Prefer `ink/65` (4.7:1) |
| `sky`, `lime` | Never for text | Never |

Text on `lime` is always `ink` (15.8:1). Text on `ink` is always white.

## Type

Three fonts, one job each.

| Font | Class | Its job | Used in | Never for |
| ---- | ----- | ------- | ------- | --------- |
| **Geist** | default, `.display`, `.kicker` | Everything you read or click | Titles, text, buttons, tabs, forms | |
| **Parisienne** | `.script` | The handwritten voice: a greeting or a few spoken words | Hero role line, script phrase of a title, footer sign-off, phone menu line | Text under 24px, words in capitals (REST, API), more than one line of thought |
| **Instrument Serif italic** | `.note` | Labels, like the print on a stamp or a file | Stack band, projects arc, service titles, project categories in the archive, skill group captions, quote marks | Paragraphs, buttons, section titles |

If a phrase sounds like Meriem talking, use Parisienne. If it names or classifies something, use
Instrument Serif. Otherwise use Geist. Never put both accent fonts in one line.

### Sizes

Use these steps before adding a new size. Sizes are phone, then desktop.

| Step | Phone | Desktop | Classes | Used for |
| ---- | ----- | ------- | ------- | -------- |
| Hero | 44px | up to 96px | `clamp()` in `Hero.jsx` | Name and role line |
| Section title | 44px | 72px | `text-[2.75rem] sm:text-6xl lg:text-7xl` | `SectionHeading`, Contact |
| Centred title | 40px | 60px | `text-[2.5rem] sm:text-5xl lg:text-6xl` | Projects intro |
| Block title | 36px | 60px | `text-4xl md:text-6xl` | Folder content, project dialog |
| Card title | 24px | 36px | `text-2xl lg:text-4xl` | Archive cards |
| Label title | 26px | 26px | `text-[1.6rem]` | Service titles |
| Large text | 18px | 18px | `text-lg` | Reviews, links that end a section |
| Text | 16px | 16 or 18px | `text-base`, `md:text-lg` | Paragraphs |
| Small | 14px | 14 or 15px | `text-sm` | Buttons, tabs, chips, field labels, card text |
| Smallest | 12px | 12px | `text-xs` | Archive card stack line. Nothing smaller |

The About title is slightly larger on phones (48px). The phone menu links fill the screen (about 60px on
most phones) and are sized for six links.

### Rules

- `.display` is the title style: weight 500, tight letter-spacing, sentence case.
- `.kicker` is the small label above a block. No tracked capitals.
- Section titles use `SectionHeading`. Its script phrase (`.heading-note`) is about half the title
  size, tilted by -7deg and level with the title. It goes below when there is no room.
- About, Projects and Contact have their own titles, where the script word is as large as the title.
- Script words in titles are `navy`. The word in the Projects title is `ink`.
- Keep the letter-spacing of `.script` at 0, or its joined letters come apart.

## Layout

- **Container:** `.page-x`, at most 76rem wide, with 20, 32 then 48px side margins.
- **Sections:** `.section` gives every section the same padding (48px, then 80px from `md`), so the
  gap between two sections is always 96px on phones and 160px on desktop. The stack band is the
  exception: it sits right under the hero arch.
- **Breakpoints:** `sm` 640px, `md` 768px, `lg` 1024px. The desktop menu and the large archive cards
  start at `lg`.

## Shape

**Corners**

| Class | Used for |
| ----- | -------- |
| `rounded-full` | Buttons, chips, badges, skill pills, icon buttons |
| `rounded-3xl` | Project cards, framed project image, dialogs, chat window, contact form card |
| `rounded-2xl` | Form fields, chat messages, images inside a frame |
| `rounded-block` (2rem) | Folder sheet from `md` (1.5rem on phones) |
| Square | Paper: stamps, notes, tape |

On phones the top-right corner of the folder is square, because the tabs scroll past it.

**Borders** are 1px hairlines (`border-ink/10`). Image frames are at most `p-1`. No thick outlines
and no hard offset shadows.

**Shadows**

| Class | Used for |
| ----- | -------- |
| `shadow-soft` | Things lying on the page: folder, pills, second sheet of a note |
| `shadow-lift` | Things held above it: taped notes, framed project image, chat |

Hero cards, the menu bar and the project dialog have their own deeper shadow. Do not add others.

## Components

### Paper

| Component | Use |
| --------- | --- |
| `.stamp` | Postage stamp with perforated edges: service cards. `.stamp-lg` for whole sections (About, Contact). `.stamp-clip` keeps decorations inside the paper |
| `.folder-tab`, `.folder-back`, `.folder-front`, `FolderShoulder` | Paper folder with tabs: Skills, featured projects |
| Review note (`Testimonials`) | White sheet over a second one, held by a push pin or a clip. `.note-holes` punches a row of holes along the top |
| Archive card (`ProjectIndex`) | Softened screenshot with a taped note in the middle: category, title, stack and two lines of description. Below 1024px: sharp screenshot, and a smaller note along the bottom without the description. Phones show three cards, then a "Show more" button |

### Interface

| Component | Use |
| --------- | --- |
| `Button` / `buttonClasses("solid")` | Main action: lime with black text. One per block |
| `buttonClasses("outline")` | Secondary action. In the hero its border is hidden, so it reads as a quiet link |
| `.link` | Text link with a thin underline |
| `.chip` / `TechBadges` | Technologies of a project |
| `.badge` | Category at the top of the project dialog |
| `SocialLinks` | Row of round icon links |
| Form field (`fieldClasses` in `Contact.jsx`) | White field with its label above. The placeholder is never the only label |
| `ProjectDialog` | Project details, in a native `<dialog>` |
| `ChatBubble`, `ChatWindow` | AI assistant. The button slides away on phones while scrolling down |

### Decoration

| Element | Where it belongs |
| ------- | ---------------- |
| Silver clips and safety pins (`assets/Images/clips/`) | Holding a hero card, the featured image or a review |
| Navy push pin (`PushPin`) | Reviews only |
| Sky tape | Archive cards only |
| Black scribble | Some archive cards, desktop only, never over text |
| Wavy sky line | Behind the services, desktop only |
| Arc text (`ArcHeading`) | Above the Projects title only |
| `.glow` | Soft sky or lime light inside a large stamp |

A decoration must look like it holds, marks or links something. Decorations are hidden from screen
readers (`alt=""` or `aria-hidden`).

### Defined but not on the page now

`.card`, `.card-hover`, `.panel`, `.mark`, `.icon-dot`, `.arrow-dot`, `.badge-dot`, `.about-plus`,
`.draw-y` and the `light` button. Some belong to the Experience and Education blocks, which are
commented out. Check here before creating something similar.

## States

Every interactive element needs a hover, a focus and, when it applies, a disabled state.

| Element | Hover | Selected or pressed | Disabled or busy |
| ------- | ----- | ------------------- | ---------------- |
| Main button | Black fill, white text | Shrinks to 98% | 50% opacity, no clicks. The label says what is happening ("Sending…") |
| Outline button | White fill, darker border | Shrinks to 98% | 50% opacity, no clicks |
| `.link` | Underline turns black | | |
| Menu link | Text turns black | Black pill, white text | |
| Folder tab | Taller, text turns black | White, taller, joined to the sheet | |
| Social icon | Black fill, rises 2px | | |
| Chat send button | Black fill, white icon | | 60% opacity while empty or waiting |
| Close button | Lime fill | | |
| Archive card | Screenshot sharpens, note rises | | |
| Stamp, review note, skill pill | Straightens | | |

**Focus:** every element shows a 2px `navy` outline, 3px away, when reached with the keyboard. Fields
show a `navy` border and a 4px sky ring instead. Never remove one without replacing it.

**Form field**

| State | Look |
| ----- | ---- |
| Default | `border-ink/10`. The chat field uses `border-ink/50` |
| Focus | `navy` border, `sky/60` ring |
| Error | `red-600` border, message below in `red-700` that says how to fix it |
| Disabled | 50% opacity, while the form is sending |

**Feedback**

- Form sent: the form is replaced by a "Message sent" panel with a way to send another.
- Form failed: a red message above the button. What the visitor typed is kept.
- Chat waiting: a typing animation, replaced by the answer or an error message.

## Motion

Paper settles into place, then stays still.

- **Entrances play once.** The hero runs text, arch, then cards. Titles reveal word by word, content
  fades up, archive cards and reviews fly up, and lines draw themselves.
- **The hero role line** types once and ends on the main role. **The arc text** slides for 5 seconds,
  then rests.
- **Only two things loop:** the stack band and the circle around the portrait. Both stop when
  off screen (`useOnScreen`) and with reduced motion, and the band stops under the mouse. Any new loop
  must stop off screen too. Known gap: there is no pause button (WCAG 2.2.2), by choice.

| Kind | Duration |
| ---- | -------- |
| Hover colour | 0.3s |
| Hover movement | 0.5s, 0.7s for images |
| Entrance | 0.8s, 0.55s on phones |

Main easing: `cubic-bezier(0.22, 1, 0.36, 1)`. Paper that drops or flies in uses a slight overshoot.

**Performance**

- Animate `transform` and `opacity` only. Never loop SVG `<animate>` on text, or animate inside an
  element with a `filter`.
- Phones and touch screens keep the animations, with shorter reveals. Only blurs, filters and blend
  modes are off there, through the `lite:` variant and the "Lite mode" block in `index.css`.
- Everything stops under `prefers-reduced-motion`.

## Accessibility

- **Contrast:** at least 4.5:1 for text. See the table in [Colour](#colour).
- **Tap areas:** at least 44px high (`min-h-11`), text links included.
- **Keyboard:** tabs move with the arrow, Home and End keys. Escape closes the dialog, the chat and
  the phone menu. Closing the chat returns the focus to its button.
- **Names:** icon-only buttons have a label in English, like the rest of the site.

Known gap: the `ink/10` border of the contact fields is about 1.2:1, below the recommended 3:1. It is
a visual choice. `border-ink/50` meets it.

## Adding something new

1. Look for an existing component first, including the unused ones.
2. Use the tokens and the size steps. A new value needs a reason.
3. Give it all its states.
4. Check it at 320px, on a tablet and on desktop, with the keyboard and with reduced motion.
5. Update this file.

When a reference from another site is used, take its layout and interaction, then rebuild it with
these tokens and components. Never adopt its colours or fonts.

# jimbo.ui rulebook

The rules every app on jimbo.ui follows. Each is numbered, short and
checkable: an audit cites the number ("breaks K3"), an update fixes it, and a
new rule gets the next free number in its group (numbers are never reused or
reordered). **The rulebook decides; the guide explains.** Where they seem to
disagree, the rulebook wins and the guide is fixed. *§* points to the guide
section with the detail and the components that do it for you.

How to use it:
- **Building UI:** keep the groups you're touching in mind; the kit already
  follows them, so a hand-built element is where breaks creep in.
- **Auditing an app:** start with J (it's binding) and P5, then go group by group, list each break as
  `rule · file:line · what · fix`, then fix them or hand the list to the
  update workflow.
- **Missing a rule, token or component:** an app never invents one — it opens a PR to `ryanjpeterson/jimbo-ui` (J4, guide §14).
- **Changing a rule:** edit it here, then the guide, the changelog
  (**Apps must** says what apps fix) and the guide's change log.

---

## B · Brand

- **B1** No logo. The brand is the app's name as header text (`HeaderTitle`) with a dot in the accent. *§2*
- **B2** The favicon is the only graphic: one motif shape in the accent on the page colour. *§2*
- **B3** Copy is plain, short and in sentence case — titles, buttons, tabs. Caps only through `.eyebrow`, never `uppercase` utilities. *§2*
- **B4** Buttons are verbs; an ellipsis (*Add…*) means a sheet or choice follows. *§2*
- **B5** Things are named the way the person names them, never by internal names. *§2*
- **B6** **Body copy is sans or mono.** Serif and decorative faces are for headings only (`bodyFont`; a body font set to one falls back to Inter), and no overly wide face is offered. *§5*
- **B7** **Headings in the display face use its own line height** (`leading-display`, from `FONTS[…].leading`), never a fixed `leading-[1.05]` or `leading-tight`: each face sits differently in its line box, and a clamped or truncated heading clips any descender outside it. *§5*

## C · Colour and contrast

- **C1** Colours come from tokens only: shadcn's names (`bg-background`, `bg-card`, `bg-muted`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `border-border`, `ring-ring`) and jimbo's brand families (`primary-*` shades, `highlight-*`, `support-*`, their `-ink` text colours, `text-subtle-foreground`). No raw hex, `rgb()`, arbitrary values (`bg-[#…]`), inline `style` colours or Tailwind palette colours (`bg-zinc-900`, `text-white`, `bg-black/55`). *§12*
- **C2** Text on a brand fill uses its `-foreground` colour (`text-primary-foreground`, `text-highlight-foreground`, `text-support-foreground`). *§2*
- **C3** Two to four source colours; none of them white or grey. A brand look uses only the colours on that brand's own site. *§2*
- **C4** Colour comes from opaque shapes, not thin washes of another hue. *§2*
- **C5** Status colours are the fixed tones (`Tone`), never theme colours. *§2*
- **C6** Every template passes `node scripts/contrast.mjs --check` in each tone it comes in: body text ≥ 7:1, muted ≥ 5.5:1, labels ≥ 4.5:1 on fields (`surface-2`, the weakest surface text sits on); card border ≥ 1.75:1; card on page ≥ 1.19:1; **accent and highlight ≥ 3.5:1** on the page; support ≥ 4.5:1 on cards; text on the accent ≥ 4.5:1; text on every brand fill and its hover ≥ 4.5:1; each colour's ink ≥ 4.5:1 on cards, fields and its chip wash. *§3*
- **C7** **Colours stand apart.** Accent and highlight are at least 22 apart (ΔE), and no two of accent, highlight and support closer than 15 — closer than that, an eyebrow reads as a link and a badge as a button. A tone that can't do this is remade from the look's own colours or not offered. *§3*
- **C8** **Hero text reads on any picture.** A hero's picture (`Hero`, `Banner`) or theme blur (`HeroSection`, `PageHeader`, `HeroCarousel` in the blur style) sits under the page colour at the strength the theme works out (`hero-scrim-image`, `hero-scrim-blur`): title ≥ 7:1, eyebrow and lines ≥ 4.5:1 over the worst pixels. Never a fixed `bg-black/*` dim or `text-white`. *§3*
- **C9** **Section colours mark sections, nothing else.** An app whose sections each carry a colour (lines, departments, rooms) lists up to eight in `BRAND.sections`; they are the same in every look. Use them only to say which section something belongs to — never for status, links, buttons or a brand colour's job. Text on one uses its `-foreground` (`text-section-n-foreground`, ≥ 4.5:1); text-free marks (bars, lines, dots) use its mark colour (`bg-section-n-mark`, ≥ 3:1 on the page in every tone, the engine steps it lighter or darker where the colour itself falls short). One flat fill, no outline (S1). A section's code on its fill is a `SectionMark`; a section with no colour of its own is section 0, drawn in the text colour. *§3*
- **C10** **The page is neutral.** Every look's page is a light, mid or dark neutral with only a faint tint of the accent (`pageColour`; the first colourful theme colour when the accent is white, black or grey), at the background's own lightness. A theme's background colour sets how light the page is, never its hue. The theme's colours go on the nav, interactive elements (buttons, links, toggles, selected tabs, focus rings), data marks, badges, coloured text, tinted cards and the backdrop — never a coloured page. *§2, §3*
- **C11** **Coloured text uses ink.** Text, numbers and icons in a theme colour use its ink (`text-primary-ink`, `text-highlight-ink`, `text-support-ink`): the same hue, lighter or darker only as far as it takes to reach 4.5:1 on cards, fields, its chip wash (`-950`) and its tinted-card wash (`-900`). The true colour (`text-primary`…) is for fills, borders, dots and marks, and for the dot in the app's name (B1) and text on that colour's own foreground. Text on a fill uses its `-foreground` (C2), which the engine picks as near-black, black or white, whichever reads best (≥ 4.5:1 on every fill and its hover). *§3*
- **C12** **Buttons use the deep colour; heroes take the theme's hero style.** Every look has a deep colour (`bg-deep`, `text-deep-foreground`, `hover:bg-deep-hover`): the theme's `deep`, else its background when that's a real colour (a team's navy), else its accent, at luminance 0.03 on light pages or 0.15 on dark ones, with white text (≥ 5:1). The default `Button` and the current step use it, never a tab (S7) — or the bright accent, where the theme's `buttons` is `accent` (or `light`, on mid and dark pages). `HeroSection`, `HeroCarousel` and `PageHeader` draw as the theme's `hero` asks: `blur` (default), `plain`, `card` (a rounded card in the deep colour's darkest shade) or `band` (a full-width band of the deep colour); in a card or band everything reads on it (`.on-deep`). Never hard-code a hero style or a button fill in an app. The bright accent stays for small marks: progress, switches, sliders, dots, focus rings, the current tab's underline. *§3, §6*
- **C13** **The top bar takes the theme's top-bar fill.** `Theme.nav`: `auto` (the default) the deep colour on light pages and the page colour on mid and dark ones; `page`; `deep`; or `gradient`, a sweep from the deep colour to a second brand hue at the same depth (`--c-bar-2`), so white reads the same across it. On a deep or gradient bar the name, links and actions are white, links soft white, and the name's dot and the current tab's underline the brand mark that reads on both ends (`.on-deep.on-bar`, `.bar-gradient`; `AppShell` does it, and the browser's bar colour follows); where no brand colour reads, the mark is the accent stepped lighter or darker until it does, never plain white. Chosen on the Colours tab, never hard-coded; `AppShell bar="accent"` or `"plain"` overrides it for an app whose bar is part of its identity. *§3, §6*
- **C14** **Text reads on the backdrop, not only on cards.** Body, muted and subtle text hold 4.5:1 against a backdrop's strongest spots — each brand colour and the text colour over the page at `PAINT_REACH` (0.3) — so a heading's line or an eyebrow straight on the page never sinks into a pattern; the busiest patterns (space art, fog, fine noise) draw at 60%. Fixed by the text colour, never by hiding the backdrop. `npm --prefix showcase run test:backdrops` draws every look under every pattern and checks it. *§3*

## S · Shapes and circles

- **S1** Coloured shapes are flat: one solid fill, no gradient, gloss, glow, outline or tint-plus-border. The one outlined control is a `FeatureCarousel` slide's button: outlined in its slide's colour, filling with it on hover. *§2, §7*
- **S2** Corners are softly rounded from the radius scale. Full rounding is for circles, icon-only carousel controls (round arrows and pause) and a `FeatureCarousel` slide's button — never a pill-shaped tag, chip or other button. *§7*
- **S3** Circles sit side by side (4 px apart, 6 px from 16 px up), never overlapping, at the fixed sizes: 8, 10, 16, 40–48 px. *§2*
- **S4** **A circle is never inside a box.** No square, rounded square, border, ring, tile or background behind a circle — an avatar placeholder, status dot or swatch is the bare circle. A picture keeps its own frame (square for places and covers, round for people); with no picture the placeholder is the circle alone. *§2*
- **S5** Circles go only where §2 lists them: motif rows, stat and month dots, status dots, avatars, swatches, the favicon. Never decoration. *§2*
- **S6** Anything straight on the backdrop (floating controls, unselected tabs, the pager, the dock, the top bar) is a solid `bg-card` with a hairline `border` — never a bare outline, see-through or frosted. The top bar may instead be filled — with the deep colour or a deep gradient as the theme asks (C13), or with the accent (`AppShell bar="accent"`): one solid `bg-primary`, no border, and everything on it — the name, its dot, the tabs, the current tab's underline and the action buttons — in the accent's foreground. *§6, §7*
- **S7** A selected thing is a solid fill with `border-transparent` (plus a tick or `aria-pressed`), not an outline or a ring. **Where you are is quiet, what you picked is coloured:** the current tab, segment, view or dock item is the neutral `bg-border` with `text-foreground`; switches, ticks and `ToggleGrid` picks take the brand fill. *§7*
- **S8** **Surfaces are flat.** One solid fill (`bg-background`, `bg-card`, `bg-muted`), a 1 px `border`, no shadow: no `shadow-*`, gradients, inner highlights, glows or `backdrop-blur-*` on any component. Depth comes from the surface steps and the backdrop. Overlays (menus, popovers, tooltips, toasts, sheets) are the one exception: a single `shadow-md`. *§7*
- **S9** **A card of rows has no padding of its own.** A card that holds rows — a `List`, `Accordion`, `DataTable`, a flush `Section`, a file list — starts its first row at its top edge and ends its last at its bottom edge, at every width: `py-0` on the `Card` (one class replaces the card's padding at every breakpoint). Each row brings its own padding. *§7*

## K · Controls

- **K1** **One control height.** Buttons, fields, selects, tabs and dropdowns are `h-control` (`size="sm"` / `h-control-sm` — 36 px on phones — only inside rows and cards, never as a page's own control) — jimbo.ui's components set it. Never a height set by hand. *§6*
- **K2** **Neighbours are one size.** Two controls side by side never differ in height, padding or type size — no `lg` primary beside a `sm` ghost, no full-size field beside a small button. Put them in a `.controls` row (or `.control-grid` for columns), which sizes them all alike. *§6*
- **K3** **Nothing between a control row and its controls.** Actions passed to `PageHeader`, `Section`, `Hero`, `Banner` or `HeroSection` are a fragment, not a classed `div`/`span` wrapper; a component used there returns its control, not a box around it. *§6*
- **K4** **A row of actions uses primary and secondary only** — one primary at most. Ghost buttons are for actions inside rows and cards, not beside a primary. *§8*
- **K5** **Anything that opens choices looks like a dropdown.** A trigger for a menu of options, a sort, a filter popover or "more ways to…" is a `DropdownButton` (field surface, its current value or label, a down arrow) or a `SelectField` — never a plain or ghost button, and never "Or…" on its own. The ⋯ `MoreButton` is kept for a row's own actions. *§8*
- **K6** Touch targets are at least 44 px; chips that go somewhere or toggle are `LinkChips` or `ToggleGrid`, not `.chip` with hand padding. *§6*
- **K7** A row has one tap target, plus at most one 44 px icon button or `Menu`. *§8*
- **K8** Several choices from a short fixed set are a `ToggleGrid`; one of 2–4 views is `Tabs`; many options on phones a `SelectField`. *§9*
- **K9** No native colour inputs; no browser alerts except as a last-resort error. *§12*
- **K10** **Two actions show, the rest go under ⋯.** A page header, section or hero shows at most two labelled controls: the main action, and the one other thing people change most. Everything else (sort, view, columns, rename, related pages, delete) is in one ⋯ `Menu` at the end of the row, grouped under `{ heading }`s once it holds more than one kind of thing, with `current` ticking the choice that is on and `danger` items last after a `"divider"`. Icon buttons (a +, the ⋯) don't count toward the two. A filter bar (`.control-grid`) is content, not actions, and stays in view. *§6*
- **K11** **Actions that drop below their heading start at the left**, under its first letter, never pushed to the right edge. The kit's headers do this. *§6*

## L · Layout

- **L1** Phone first: designed at 375 px, relaxed from `sm:`. Full screen edge to edge, insets from the `--safe-*` variables, never `env()`. *§6*
- **L2** **Symmetry.** Cards and sections side by side are one height: `Columns`, `StatGrid`, `MediaGrid`, `List layout="tiles"` — a card wrapped in a box of its own (to lay a button over it) still fills its cell (the wrapper and the card `h-full`); never a bare `grid lg:grid-cols-*` of cards, never `items-start` across a row of cards. *§6*
- **L3** No horizontal scrolling: no sideways strips, no sideways-scrolling tables (use `DataTable`). `PillTabs scroll` for a page's own sections is the one exception. *§6*
- **L4** Anything that scrolls inside the page shows its scrollbar (`.scroll-area`, `List maxHeight`). Never hide one. *§6*
- **L5** Text never overflows: one line with `truncate`, or a 2–3 line clamp; numbers and units never split. That includes eyebrows, the label and count in a toggle or a ranked row, and a page's one-line intro on phones: a long name gives way to the value beside it, never pushes it out. A card's title and sub line in a grid are one line (`ScrollingLine`: an ellipsis, the rest scrolling into view on hover), so the cards stay one size. *§6*
- **L6** Every page is a `Page`; its one growing block fills down to the dock (`fill`). *§6*
- **L7** Full-width openers with a picture (`Hero`, `Banner`) fade into the page (`.fade-out`); never a hard edge, a border under them, or a fade to solid `bg`. Openers without one (`HeroSection`, `HeroCarousel`, `PageHeader`) take the theme's hero style (C12): a blur that fades into the page, plain, a card or a band. *§7*
- **L10** **Steps of one thing are one height.** Slides, pages or steps shown one at a time in the same place are as tall as the fullest of them (`HeroCarousel` lays every slide in one cell), so nothing below moves when they change. *§6*
- **L11** **Every page opens with a hero.** A tab's home opens with `HeroSection`, `HeroCarousel` or (opt-in, for a home that leads with items that have pictures) `FeatureCarousel`, an item's page with `Hero` / `Banner` (its picture), and every other page with `PageHeader`, which is itself a compact hero (the theme's blur the full width, a big title, pulled up under the top bar) — never a bare title in the column (`PageHeader plain` is for demos and headers inside a card). A `HeroCarousel` is facts only: its slides carry an eyebrow, a big value and a line, never buttons; what you'd do about them lives in the page below. Its arrows, pause and count sit at the top left (or top right), and its timer is a thin bar the screen's full width along its bottom (or top) edge. *§6*
- **L12** **Different data, different look.** Pages that show different kinds of data don't look alike: each kind gets its own hero `pattern` and `tone` (and its own opening block — stats, a chart, a timeline, a list), so you know where you are before reading. Pages of the same kind (every year, every month) share theirs. *§6*
- **L8** Rows are at least 64 px tall on phones and 76 px from `sm`, divided by an etched line (`.divide-etched`). *§6*
- **L9** Font sizes come from the type scale; no `text-[10px]`-style sizes. *§5*
- **L13** **Desktop columns depend on the content.** Tile grids (`MediaGrid`, `List layout="tiles"`) take their desktop column count (from `lg`) from the app-wide setting (jimbo-ui config → Brand → Desktop grids, `Theme.gridColumns`, 3–8), else their own default. A grid whose content wants a different count (covers want more, text cards fewer) offers `ColumnsPicker` in its `Section`'s action slot, kept in the URL by `useGridColumns`. Phones and tablets keep the grid's own counts. *§6*
- **L14** **Content lines up with the page column.** A hero's, banner's or full-width band's content takes the page's own width (column, wide or full: `--page-max`) and starts where the sections below start. A row in it is packed to the start (`justify-start`) or spread to both edges (`justify-between`), never floating in the middle over wider content (`justify-around`, `justify-evenly`, or a narrower `mx-auto` box). `HeroSection align="center"` is the one centred opener. *§6*
- **L15** **Phones are compact.** The first screen shows the page's own content, not its furniture: a short header, a one-line intro (`Lede`, tap for the rest), ways in as small tiles two across (`CardGrid`), covers two or three across (`MediaGrid phone={3}`), small stat tiles, 12 px card padding and 8 px gaps. Touch targets stay ≥ 44 px (K6). Nothing changes from `sm` up. *§6*
- **L16** **Space shows what belongs together.** One rhythm, set by the parent (`Page`, `Part`, `Flow`), never by margins on a section: 8–12 px inside a group, 20 / 24 px between related blocks (phone / wide), 32 / 40 px above a titled section, more above a `Part`. The space above a heading is at least twice the space under it. Headings, intros, cards and buttons start on one left edge, and a card never holds another card when a plain list or section would do. *§6*
- **L17** **One thing leads.** One size per heading level on every page (title 30 / 48 px, part 24 / 36, section 20 / 22); one bright button per view (a prompt or form further down uses `secondary`, and the current tab and dock item are neutral, S7); in a `StatGrid` only the lead number (`accent="accent"`) is coloured, the rest keep their dot. Colour on a sentence means something is wrong. *§6*
- **L18** **A header reads top to bottom, the same everywhere:** back, eyebrow, title with its actions, the line saying what it's for, when it was updated (a footnote), then the section's other pages (`PageHeader tabs`). Nothing of that sits loose under the header, and it's only as tall as what it holds, so the page's own content starts on the first screen. *§6*

## N · Navigation and the URL

- **N1** The URL holds the view: tab, sub-tab, segmented control, filter, sort, search, page and open sheet are search params (`useUrlState`). Never `useState` for what the page shows. *§6*
- **N2** An item's page is a path (`/kind/name`), nested under the tab it belongs to, one segment per step in. *§6*
- **N3** Every page below a tab's own page has Back to its parent (`PageHeader back`, `Hero`/`Banner back`). *§6*
- **N7** **Every data page is one tap away.** Pages in a series (years, months, seasons, chapters) have a `JumpMenu` in their header to any other one, not just earlier / later; and an app with more data pages than its tabs show lists them all in one place — a top-bar ☰ `JumpMenu`, grouped with headings, the current page ticked. A page someone visits often enough to ask for gets a tab (within N's five). *§6*
- **N4** A link goes somewhere real: no `href="#"`, no link drawn as text with an arrow beside a button. A stat that opens something is a `StatTile` with `to`; a destination is a `LinkCard` or a `Button`. *§8*

## M · Motion and feedback

- **M1** Motion is quick and physical: press scale, colour transitions. No page transitions, parallax, bouncing or decorative hover zoom. *§7*
- **M2** **Nothing changes by itself.** Content moves only when the person acts — no auto-advancing carousels or rotating panels. Two exceptions: `HeroCarousel` (a page opener's slides, 10 s each, with prev / next arrows and a pause button at its top left or right, the timer a full-width bar along its bottom or top edge, and stopped while hovered or focused), and the showcase's rotating looks (a demo of the themes). *§7*
- **M3** Nothing looks like it did nothing: a result being replaced is `Pending`; long jobs show live progress (`JobTile`, `ProgressBar`). *§7*
- **M4** Every pop-up notice is a `toast()`: top right, timed. Errors to fix in a form are inline. *§9*
- **M5** Destructive or surprising actions confirm first (`ConfirmSheet`), naming the action on its button. *§9*
- **M6** A pulsing status dot is the 10 px `STATUS_DOT` with `LIVE`. *§9*

## P · Parts

- **P1** One library: jimbo.ui's. Use its component when one fits (catalogue first, §13). A second version of a kit component is a break — `ProgressBar` not a hand-made meter, `DataTable` not a hand-made table, `EntityRow`/`List` not hand-made rows. *§8, §13*
- **P2** Every modal is a `Sheet`; every chart is the kit's (`TrendChart`, `BarChart`, `Sparkline`), at most three series, one y-axis. *§9*
- **P3** Every map is `MapView`. *§9*
- **P4** Icons are `lucide-react`, sized by the component (or `size-4` / `size-5`), never glyphs or letters (`✕`, `‹ ›`, `★`, `i`). *§10*
- **P5** **Every app has a jimbo-ui config page** — exactly one, at `/jimbo-ui`, with every section the reference has (Theme, Style guide, Updates), gated by its `auth`, linked once from settings (`JimboConfigLink`), never a dock tab. *§1*

## J · jimbo.ui is binding

- **J1** **jimbo.ui is mandatory.** Every app with a `jimbo-ui.json` follows this rulebook. A break is a bug, fixed in the app — not a choice the app makes. *§14*
- **J2** **Components come from jimbo.ui only.** shadcn primitives from `components/ui/` (foundation, never edited) and the kit from `reference/`. No `npx shadcn add`, no shadcn `components.json` in the app, no shadcn component jimbo.ui doesn't ship, no other UI library (MUI, Chakra, Mantine, Headless UI, daisyUI, Bootstrap…). *§14*
- **J3** **No one-off restyles.** A jimbo.ui component is used through its own props and variants. `className` on it sets layout only (margin, width, flex and grid placement, `truncate`) — never colour, border, radius, shadow, padding, height or type size. *§14*
- **J4** **Missing something? Amend jimbo.ui.** When an app needs a component, variant, token or rule jimbo.ui doesn't have, the only route is a PR to `ryanjpeterson/jimbo-ui` proposing it, generic (§14). Until it's released the app waits, or uses a temporary local version (J5). *§14*
- **J5** **Temporary local versions are marked and tracked.** It lives in `src/components/jimbo-pending/`, opens with `// jimbo-ui pending: <PR url>`, is built only from jimbo.ui components and tokens, is listed in `jimbo-ui.json` `components.pending` with its PR, and is removed in the update that brings that PR's release. *§14*
- **J6** **Every app has the jimbo-ui config page** (P5). An app without one isn't on jimbo.ui; the audit fails it first. *§1*

## A · Accessibility

- **A1** Every interactive element is a real `button` or `a`, with a visible focus ring. *§11*
- **A2** Icon-only controls have an `aria-label`. *§10*
- **A3** Nothing is hover-only — actions, values, rings and readouts all show on touch. *§11*
- **A4** Toggles use `aria-pressed` or `role="switch"`; tabs `role="tab"` and `aria-selected`. *§11*
- **A5** The shell's first stop for the keyboard is **Skip to content** (`AppShell`), moving focus to the page. *§11*
- **A6** No readable text under 11 px (`text-11`, semibold for labels); smaller text only inside a decorative thumbnail marked `aria-hidden`. *§5, §11*
- **A7** A clamped or truncated heading carries its full text as its `title`, so nothing is cut off for good. *§5*
- **A8** When the device asks for less motion, nothing changes on its own (no rotating slides or looks), and a live region announces only what the person changed, never a timer. *§11*
- **A9** Every bit of text takes a colour from the theme, never from `body`: a host that restyles `body` (an artifact viewer, an embed) leaves the app as it is (`#root` sets the text colour, the backdrop layer the page colour; `tests/host.spec.ts`). *§11*

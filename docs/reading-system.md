# The reading system — the look, as class recipes

The source of truth is `reading-b.html` (its "Reading system" page and its CSS).
This file translates that page into this repo's tokens so every component lands
on the same look. When this file and the HTML disagree, the HTML wins.

## The eight principles that shape every component

1. **Space and fill, never lines.** No separator, no `hr`, no row rule, no
   border around a card, a code block, a callout or a table. Groups are made by
   gaps and filled surfaces (`bg-muted`, `bg-background` on `bg-muted`).
   A border survives only where it is the control itself (focus ring, the
   dashed "inferred" mark, a 1.5px selection ring).
2. **Grey first, colour for signal.** Green = done or better, amber = alert,
   red = harm or danger. Nothing else gets a hue. There is no info hue, no
   value hue, no brand gradient.
3. **The accent is `action`.** Anything that *accents* — the primary button,
   the selected/active item's mark, the filled part of a meter, slider or
   progress bar, the active table-of-contents mark, a changed node's ring, a
   checked checkbox — uses `bg-action` / `text-action-foreground` (a fill with
   its own label) or `bg-action-ink` / `text-action-ink` (a bare mark or a
   glyph). Never `bg-foreground` or `bg-primary` for an accent mark, so a theme
   that accents in blue changes three tokens and nothing else. `primary` is an
   alias of `action` and stays only where shadcn vocabulary needs it.
4. **Dashed means inferred.** `mark-inferred` (dashed outline) is the only
   dashed mark: inferred badge, inferred wire, indirect evidence.
5. **12px is the floor.** Nothing a reader needs is under `type-xsmall` /
   `type-label`.
6. **No mono.** Geist for every label, number and caption; numbers are tabular.
   `type-code` (monospace) is for code samples only. An id like `W14` is
   `type-identifier` (sans).
7. **Slow, smooth motion.** `duration-fast` 240 hover colour, `duration-normal`
   420 state, `duration-slow` 700 data, `duration-display` 1100 entrance.
   `ease-enter` for everything, `ease-move` for travel. No overshoot, no
   squash, no press-shrink, no glow, no shimmer on surfaces.
8. **Every grey is readable.** Text uses `text-foreground` or
   `text-muted-foreground`. `subtle-foreground` is for markers and graphics
   only, never text.

## Tokens available (nothing else exists)

| Group | Utilities |
|---|---|
| Surfaces | `bg-background` `bg-card` `bg-popover` `bg-muted` `bg-accent` (hover fill) `bg-secondary` (= muted) |
| Text | `text-foreground` `text-muted-foreground` (`text-*-foreground` aliases) |
| Graphics only | `bg-subtle-foreground` / `text-subtle-foreground` (markers, bullets, dashed marks) |
| Accent | `bg-action` `text-action-foreground` `bg-action-ink` `text-action-ink` `bg-agent` `text-agent` |
| Lines (rare) | `border-border` `border-input` `ring-ring` |
| States | `bg-destructive` `bg-success` `bg-warning` (fills, tints via `/14`), text: `text-destructive-ink` `text-success-ink` `text-warning-ink` |
| Charts | `chart-1` `chart-2` `chart-3` (three greys, in order of weight), `chart-track` |
| Ink (always dark) | `bg-ink` `bg-ink-surface` `bg-ink-raised` `text-ink-foreground` `text-ink-muted` `text-ink-faint` `ink-signal` `ink-success` `ink-warning` |
| Radius | `rounded-sm` 6 · `rounded-md` 8 · `rounded-lg` 10 · `rounded-xl` 14 · `rounded-2xl` 18 · `rounded-full` · a control's corner is `optical-rounded`, derived from its height |
| Shadow | `shadow-sm` (a raised segment, a switch thumb, a node off its fill) · `shadow-lg` (popover, tooltip, menu, dialog, ink figure) |
| Type | `type-title` (serif, once per page) `type-display` `type-h1`…`type-h4` `type-h5` (Large 18) `type-lead` `type-body` `type-small` (14/400) `type-nav` (14/500) `type-cta` (14/600) `type-xsmall` (12) `type-label` (12/500 uppercase 0.05em) `type-identifier` `type-code` `type-number-sm|base|md|lg|xl` |
| Motion | `duration-fast|normal|slow|display` `ease-enter|move` · `toggle-slide` `anim-enter` `anim-change` `anim-open` `anim-close` `anim-expand` `anim-collapse` `anim-pulse` `anim-breathe` `anim-grow-x` `anim-flow` `anim-spin` `anim-caret` `anim-shimmer` |
| Marks | `mark-inferred` |

Removed and never to be reintroduced: the value ramp, `info`, `chart-4/5`,
`glass-*`, `bloom-*`, `foil-*`, `sheen-*`, `glow-*`, `ramp-chip`, `aurora-*`,
starfield, page glow, rim/wall/key/btn/chip/pressed shadows, `rounded-pill`
(use `rounded-full`), Inter, Geist Mono.

## Component recipes (from the HTML)

**Controls share one scale** — a size is a height, a text and a corner, the same
on every control (RULES §3, *Controls*): `control-xs` 28 · 12/16 · 7,
`control-sm` 32 · 14/20 · 8, `control-md` 40 · 14/20 · 10, `control-lg`
44 · 16/24 · 11, `control-xl` 48 · 16/24 · 12. Every control is `optical
optical-rounded type-control` plus its size; set the `size` prop, never a
height, padding, radius or text role.

**Buttons** — no shadow, `optical optical-rounded type-control`, size via `size`.
- default/primary: `bg-action text-action-foreground hover:brightness-[.92] disabled-fill`
  (the HTML's `.btn-primary`); nothing moves on hover or press.
- secondary / ghost-filled: `bg-muted text-foreground hover:bg-accent` (`.btn-ghost`).
- outline (`.btn`): `optical-bordered border border-border bg-transparent hover:bg-accent`.
- ghost: `bg-transparent text-muted-foreground hover:text-foreground hover:bg-accent`.
- ink: on the ink surface, `text-ink-muted hover:bg-ink-raised hover:text-ink-foreground`.
- icon button (`.icon-btn`): `size="icon-sm"` etc., the square of its text size.
- destructive: `bg-destructive text-destructive-foreground disabled-fill`.
- link: `text-action-ink underline underline-offset-[0.2em]`.
- disabled: `disabled-dim` (muted ink, no pointer), filled variants add `disabled-fill`; no opacity.

**Segmented control / tabs** (`.seg`) — `segmented-track bg-muted` with the size on the
track (`control-md` by default); segments `optical rounded-(--seg-r) type-control`,
`text-muted-foreground hover:bg-background/50`, selected
`bg-background shadow-sm text-foreground` on the segment itself. Line tabs draw a
2px `bg-action-ink` rule under the active trigger.
A count sits in `rounded-full bg-accent px-1.5 type-xsmall text-muted-foreground`.

**Badges** (`.badge`) — `optical optical-rounded`, default `optical-xs type-label` (22px),
`size="lg"` the 28 control step (`control-xs type-control`) + tone:
- default: `bg-muted text-muted-foreground`
- inferred: `mark-inferred text-muted-foreground` (the only dashed one)
- solid: `bg-action text-action-foreground`
- good: `bg-success/14 text-success-ink` · warn: `bg-warning/16 text-warning-ink` · signal: `bg-destructive/14 text-destructive-ink`
- status pill with dot (`.pill`/`.st`): `dot` adds a 6px `rounded-full bg-current` marker before the label.

**Surfaces / cards** (`.part`, `.cause`, `.principles li`, `.preview`) — `rounded-xl bg-muted p-5` (or `p-4.5`), no border, no shadow.
A tile inside a muted surface is `bg-background rounded-lg`. A hoverable row: `rounded-lg bg-muted hover:bg-accent transition-colors duration-fast`.

**Callout** (`.callout`) — `grid grid-cols-[1.25rem_1fr] gap-3 px-4.5 py-4 rounded-xl bg-muted type-body`
(15/24), icon 18px `text-muted-foreground`, body `text-muted-foreground`, bold lead `text-foreground`. Filled, never bordered. Alerts follow this: tone shows on the icon (`text-destructive-ink` etc.) and an optional tint `bg-destructive/8`, never a coloured border.

**Figure** (`.fig`, version B: ink instrument) — `rounded-2xl p-6 flex flex-col gap-6 bg-ink text-ink-foreground shadow-lg`;
label `type-label text-ink-muted`; big number `type-number-lg` with a `small` unit in `type-body text-ink-muted`;
inner panels `bg-ink-surface rounded-xl p-5`; source line `type-xsmall text-ink-muted` with a `type-label text-ink-faint` "Source" kicker.
Charts inside use the three greys + track; signal hues only for harm/better.

**Tooltip** (`.tip`) — always ink: `bg-ink-surface text-ink-foreground rounded-lg px-3.5 py-3 shadow-lg type-xsmall min-w-48 max-w-72`.
Header row: `type-label text-ink-muted` left, value `type-nav` right; rows `text-ink-muted` with value `text-ink-foreground`. Simple text tooltips: `type-small`.

**Popover / menu / select content / hover card** (`.rail-panel`) — `rounded-xl bg-popover p-2 shadow-lg`, no border.
Items `rounded-md px-2.5 py-1.75 type-small text-muted-foreground hover:bg-accent hover:text-foreground`; active `text-foreground type-nav`.
Separators inside menus become a `h-2` gap (no line) or are removed.

**Dialog / sheet / drawer** — `rounded-2xl bg-popover shadow-lg` no border; overlay `bg-scrim`; title `type-h4`, description `type-small text-muted-foreground`.

**Inputs, selects, comboboxes** (not in the HTML; derived) — filled with the control edge:
`optical-rounded control-edge bg-muted type-control text-foreground placeholder:text-muted-foreground`,
size via `size` (default `control-md`, 40). Hover `bg-accent`, focus `focus-ring` (keep the ring
visible), invalid `invalid-ring` + message `text-destructive-ink`. Textarea and InputGroup the same;
an InputGroup carries the edge on the group, not the inner field. No field sets its own text role.

**Checkbox / radio / switch** — off: `bg-muted control-edge` (hover `border-foreground`); on: `bg-action text-action-foreground border-transparent`. Switch track `bg-chart-track control-edge` off, `bg-action` on, thumb `bg-background shadow-sm rounded-full`. Disabled: `disabled-dim disabled-fill`.

**Slider / progress / meter** (`.meter`, range input) — track `h-2.5 rounded-full bg-muted` (or `bg-chart-track` on a figure); fill `bg-action-ink rounded-full` (it is a mark with no foreground); thumb `size-4.5 rounded-full bg-action-ink shadow-[0_0_0_4px_var(--background)]`. Progress state tones: `bg-success`, `bg-warning`, `bg-destructive`. Entrance `anim-grow-x`.

**Data table** (`.dt`) — no row lines: `border-separate border-spacing-0`; `th` `type-label text-muted-foreground px-3 py-2.5 text-left whitespace-nowrap`; `td` `px-3 py-2.75 type-small align-top`; row hover fills the cells `bg-muted` (`bg-background` when the table sits on muted) with `rounded-l-md` first cell / `rounded-r-md` last; numbers `text-right tabular`; lead cell `type-nav`. Wide tables scroll in `overflow-x-auto rounded-lg`. Harvey balls: 14px circle `shadow-[inset_0_0_0_1.5px_currentColor]` with a conic fill at 0/25/50/100%.

**Navigation** (`.nav-item`, `.topnav a`, sidebar) — `flex items-center justify-between rounded-md px-3 py-1.75 type-small text-muted-foreground hover:bg-accent hover:text-foreground`; current page `bg-accent text-foreground type-nav` (the Sidebar: `bg-sidebar-accent` plus the accent `current-bar` on the item). Sidebar rows sit on the control scale, 28 / 32 / 40. Group label `type-xsmall text-muted-foreground px-3 pb-2`. Top bar `h-14` with `bg-background/82 backdrop-blur-md`, no bottom border.

**On-this-page** (`.toc-list`) — title `type-nav` (600), links `type-xsmall`→13px: use `type-small`, `text-muted-foreground hover:text-foreground`; active `text-foreground` (500) on a travelling `bg-accent rounded-md` indicator (`toggle-slide`) with a small 6px `bg-action-ink` square at its right.

**Accordion / details** (`details.more`) — `rounded-xl bg-muted`; summary `flex justify-between px-4.5 py-3.5 type-nav`, chevron 16px `text-muted-foreground` rotates 180° at `duration-normal`; body `px-2 pb-2`.

**Pager** (`.pager a`) — `flex items-center gap-3.5 rounded-xl bg-muted px-4.5 py-4 hover:bg-accent`, label `type-label text-muted-foreground`, title `type-body` 600.

**Lists** (`.questions`, `.quiet-list`, `.runs`) — `flex flex-col gap-1.5`; each row `rounded-lg bg-muted px-4.5 py-3.5`; a number chip `size-7 rounded-full bg-background type-label text-muted-foreground grid place-items-center`. Limits list: 6px `bg-subtle-foreground` dot bullets.

**Node / file row** (`.node`, `.file`) — `rounded-2xl` (16px → use `rounded-2xl`) `bg-background shadow-sm` on a muted ground, `px-4 py-3.5 grid grid-cols-[2.5rem_1fr_auto] gap-3`; icon `size-10 rounded-full bg-action text-action-foreground`; title `type-nav` 600; sub `type-xsmall text-muted-foreground`; changed node adds `anim-breathe` (ring in the accent). Hover `-translate-y-0.5`.

**Drop zone** (`.drop`) — `rounded-2xl bg-muted px-6 py-10 text-center`, hover `bg-accent`, drag-over `scale-[1.01]` + 1.5px accent ring; icon `size-13 rounded-full bg-action text-action-foreground`.

**Code** (`.code`) — `rounded-xl bg-ink text-ink-foreground p-5 type-code overflow-x-auto`; copy button a `Button variant="ink"` at `size="icon-sm"`. Inline code `bg-muted rounded-sm px-1.5 type-code`.

**Kbd** — `rounded-sm bg-muted px-1.5 type-xsmall text-muted-foreground`, no border, no key shadow.

**Avatar** — `rounded-full bg-muted text-muted-foreground`, fallback `initials` sized with the disc (12 at sm, 14 at default, 16 at lg).

**Skeleton** — `rounded-lg bg-muted` (an `anim-pulse` opacity breathe is allowed; no shimmer gradient on surfaces).

**Toast** — `.cn-toast` already restyled in `styles/utilities.css`.

## What "done" looks like for a component

- Reads only the tokens above; `npm run check:tokens`, `check:rules`, `check:refs` stay green.
- No border used for grouping; no shadow except `shadow-sm` / `shadow-lg` as above.
- Every accent mark goes through `action`; no `bg-foreground` for an accent.
- Works in light and dark with no `dark:` variant.
- Keyboard focus stays visible; reduced motion respected (motion.css handles the utilities).

## Guard notes

The guards reject arbitrary type sizes, colours, durations, tracking and
radii. Spacing steps like `h-5.5`, `px-4.5`, `py-1.75` are fine (4px base).
If a recipe needs a value the guards reject (an arbitrary shadow such as an
inset ring), use a ring utility (`ring-1 ring-inset ring-border`,
`ring-[1.5px] ring-action-ink`) or add a named `@utility` in
`styles/utilities.css` — never an inline literal.

## Optical spacing — every icon-and-label shape

Source: `DS Information/` (reels 08, 02, 05; `formulas.md`, `component-specs.md`).
Implemented once in `styles/utilities.css` + `styles/tokens.css`; components
apply classes, they never re-type the math.

| Class | What it does |
|---|---|
| `optical` | The box. Block padding `--py`; inline padding and gap `--pad` = `py + (1lh − 1cap)/2` (+ curve compensation on a pill); `min-block-size: 2py + 1lh`. Direct `svg` / `[data-optical-icon]` children are sized from `--icon-size` and pulled in so the icon sits `py + (lh − size)/2` from the top, the side AND the text. Icon-only = square. Order-free, RTL-safe. |
| `optical-xs` `-sm` `-md` `-lg` `-xl` | The ONE input: `--py` = 0.25 / 0.2857 / 0.4286 / 0.7143 / 0.8571 em. At 14/20 text: 28 / 32 / 40 / 44 tall (xs at 12/16 text = 22, a badge). |
| `optical-rounded` | The control corner: radius = `--corner-ratio` (0.5) × real half-height, plus the r²(1 − π/4)/half-height text-end compensation. Every button, badge, chip, field and select. |
| `optical-pill` | (Circles only.) Radius = real half-height (`py + lh/2`, never 999px) and the text end gets back what the round cap takes: `pill × (1 − π/4)`. Use instead of `rounded-full` on any padded pill. |
| `optical-bordered` | Subtracts a 1px border from the padding so a bordered control is as tall as a filled one. |
| `optical-row` | Icon/avatar/dot beside text that may WRAP (alert, toast, list row, dialog header with icon, menu item with description). `align-items: start`; the marker is centred on the FIRST line: `margin-block: (1lh − size)/2`, `margin-inline: (1cap − size)/2`. Default size lg; combine with `optical-*` sizes. |
| `glyph-xs` … `glyph-xl` | The size a container gives its raw svg children (12/14/16/20/24). |
| `optical-marker` | A first-line marker with no box (parent owns padding and `items-start`): glyph/dot/avatar sized from `--icon-size`, centred on line 1. |
| `optical-mark` | A mark row (glyph + wrapping text) inside a container that owns its padding: step lines, do/don't items, status lines. Replaces local `MARK_ROW` consts. |
| `disclosure-row` | Collapsible header: full-width row (+ `optical` + size), hover fill, trailing `[data-disclosure-chevron]` rotates when open. |
| `disclosure-row-quiet` | Modifier: muted text that brightens on hover, no fill, 8px taller hit area (reasoning, chain of thought, task). Focus ring is built into `disclosure-row`. |
| `disclosure-row-inset` / `disclosure-body` | Inset focus ring for a disclosure row flush in a clipping card; the 8px side/bottom inset of its body. |
| `hit-area-block` | `hit-area` that only reaches in the block axis. |
| `Button variant="ink"` | Quiet glyph button on the ink surface (a variant, so its colour wins). |
| `optical-square` | Force a square when the glyph lives where the optical box cannot see it (shadow DOM). |
| `optical-slot` | Icon slot inside a larger optical box (select value, menu row content); glyph gets the optical inset. |
| `optical-reserve-start` / `-end` | Reserve one icon square of the box's size at start/end (inset menu rows, native select chevron, sidebar trailing action). Replaces hand-written `calc(2*var(--py)+var(--lh))`. |
| `optical-band` | Even band: `--py` on every side and between children (dialog/sheet footer button rows). |
| `segmented-track` / `segmented-thumb` | A segmented control (tabs default, toggle group, theme toggle, chart series toggles): the size goes on the track (`control-sm` / `-md` / `-lg`), which is then as tall and as round as any control of that size; segments inherit `--seg-py` and take `rounded-(--seg-r)` (the track's corner less its 3px inset). The selected segment is raised (`bg-background shadow-sm`) on itself; nothing travels. |
| `focus-ring` / `invalid-ring` / `hit-area` | The three repeated interaction marks: keyboard focus ring, aria-invalid ring, invisible 44px target for small controls (owner `relative`). |
| `disabled-dim` / `disabled-fill` | The one disabled look (`:disabled`, `aria-disabled`, `data-disabled`): no pointer, muted ink, no opacity. A filled control adds `disabled-fill` (`bg-muted` and the control edge). |
| `control-xs` … `control-xl` | The shared control scale: sets the height (28 / 32 / 40 / 44 / 48) and the `type-control` text (12/16, 14/20, 14/20, 16/24, 16/24). Use on any control in place of `optical-*`. |
| `control-edge` | The 1px `--input` border of a field, select, checkbox, radio or switch, taken out of the optical padding. |
| `initials` | An avatar's initials: the label's case and tracking at the disc's size (`--initials-text`). |
| `glyph-fit` | Raw svg children of a non-optical container take `--icon-size`. |
| `optical-vars` | `--py`/`--px` without the box (size via `optical-*`), for an element that hands them to children. |
| `inline-code` | Inline code in running text: muted fill, sm corner (pair with `type-code`). |
| `focus-ring-within` / `invalid-ring-within` / `focus-ring-inset` | Rings drawn on a container for a focused/invalid child; inset ring for rows inside clipping panels. `invalid-ring` also matches `[data-invalid]`. |
| `concentric` / `rounded-inner` | Container sets `--outer-r` (default xl) and `--inset` (default `--py`); children take `rounded-inner` = max(0, outer − inset). Replaces local `--inner-r` maths. |
| `disabled-dim-within` / `focus-ring-active` | Dim a container with a disabled child; draw a ring on `[data-active=true]` (fake focus). `disabled-dim` also matches `[data-disabled]`. |
| `current-bar` | Reel 10 current-item bar: 3px accent bar on inline-start with a gap each side (`--bar-gap`). Owner `relative`. |
| `optical-inline` | Inline padding only, `px` derived from the size: a header/footer band whose block padding is set elsewhere. |

Rules:
1. Never add `px-*`, `py-*`, `p-*`, `gap-*`, `h-*`, `min-h-*`, `size-*` to an
   `optical` element or a margin to its icon. The size class is the only knob.
   If something looks wrong, the fix is a different size class, not an override.
2. A glyph is sized through `--icon-size`. `<Icon>` sets it on itself; a raw
   svg child takes the container's `--icon-size` (default 16px). To change it put
   `glyph-xs|sm|md|lg|xl` (12/14/16/20/24) on the container, or pass `size`
   to `<Icon>`.
3. Text that sits directly in the box (no wrapper) is fine; an icon must be a
   DIRECT child (`svg`) or carry `data-optical-icon` (an avatar, a dot, a
   spinner wrapper).
4. Rectangles: `optical` + `rounded-*`. Pills: `optical optical-pill`.
5. Wrapping text with a leading marker: `optical-row`, never `items-center`.

Shared code (use, never re-implement):
- Status dot: `BadgeDot` from `components/ui/badge.tsx` (or the Badge `dot` prop).
- Copy buttons: `useCopyToClipboard()` from `hooks/use-copy-to-clipboard.ts` → `{ status: "idle"|"copied"|"failed", copy(text) }`.
- `--py`, `--px`, `--pad` are registered `<length>`s: they resolve on the optical box and reach children as pixels, so a nested element in a different font size can line up with `px-(--px)`.
- Icon swap: `IconSwap` is itself an optical icon (`data-optical-icon`); no wrapper.

### Concentric radii — one convention

`--inner-r` is THE variable a container hands its nested surfaces.
- A container sets it: `concentric` (from `--outer-r` and `--inset`, default its
  own `--py`), or Card (`--card-r` → `--inner-r`), or `disclosure-body`
  (2xl − 8), or an explicit `[--inner-r:…]` when the maths is special.
- A nested surface reads it with `rounded-inner` (fallback xl). Never write
  `rounded-[var(--inner-r,…)]` by hand.
- The formula is the guide's: inner = outer − inset − border, used while the
  inner surface sits in the container's corner (inset < outer). When the inset
  is as wide as the outer radius or wider, the two corners no longer share a
  curve and the inner surface takes one ladder step below the container's.
  `concentric` does both automatically, so use it in either case.

## Controls — one height, one text, one corner per size

Live check: `/design-system/controls` measures every control at every size.

| Size | Height | Text | Class | Corner |
|---|---|---|---|---|
| `xs` | 28 | 12/16 | `control-xs` | 7 |
| `sm` | 32 | 14/20 | `control-sm` | 8 |
| `default` | 40 | 14/20 | `control-md` | 10 |
| `lg` | 44 | 16/24 | `control-lg` | 11 |
| `xl` | 48 | 16/24 | `control-xl` | 12 |

A size is a height and the text that fits it: `control-*` sets the block
padding from the height, (height − line) / 2, and hands its text to
`type-control`, so the height holds whatever the text. Pair with `optical`.
Avatar initials follow the disc the same way (`initials`: 12 / 14 / 16).

- Every control takes the same `size` names: Button (and `icon-*`), Input,
  SelectTrigger, NativeSelect, InputGroup, ComboboxInput, Toggle, ToggleGroup
  (sm/default/lg), Tabs (default). Input's scale is exported as `CONTROL_SIZE`.
- Every control's text is `type-control`, sized by its control size.
- Every control's corner is `optical-rounded`: `--corner-ratio` (0.5) of the
  real half-height, with the reel 02 text-end compensation r²(1 − π/4) /
  half-height. `optical-pill` (ratio 1) is kept only for true circles.
- A segmented control (Tabs, ToggleGroup) takes the size on its TRACK; the
  segments inherit `--seg-py` and the corner `--seg-r` (track − 3px inset).
- An input-group button gives back its own block padding (`-my-(--py)`), so
  it never makes the field taller.

## Accessible edges and the disabled look

- `control-edge`: the 1px `--input` border (neutral 500, 3:1+ on every
  surface) on every control that takes input — fields, selects, comboboxes,
  input groups, OTP slots, unchecked boxes and radios, off switches, unchosen
  question options. A real border, taken out of the optical padding.
- `disabled-dim` no longer fades: disabled text and glyphs turn
  `--muted-foreground` (7:1+). `disabled-fill` drops a filled control
  (primary, destructive, checked box, on switch) to the muted fill. `dim` is
  the same look driven by a parent or peer.
- Chart greys are a 3:1-on-every-surface ladder: light 900 / 700 / 500,
  dark 50 / 300 / 500.
- `Button variant="ink"` is the quiet glyph button on the ink surface (the
  `ink-icon-button` utility is retired: a variant's colour always wins).

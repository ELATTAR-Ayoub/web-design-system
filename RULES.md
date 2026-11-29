# Elattar's Design System — Rules

Every rule for building UI in this codebase, in one file. If you are an agent or
a developer touching this project, read this before writing a line.

The look is **the reading system**: Geist, the shadcn neutral scale, one
accent, three signal hues and an ink instrument surface. Its source is
`reading-b.html` (the "Reading system" page); `docs/reading-system.md` turns
that page into class recipes per component. This file is the law; that one is
the cookbook.

Live proof of all of it: `npm run dev` → `/design-system`.
Enforcement: `npm run verify`.

---

## 0. The one rule everything else serves

**Nothing is hardcoded. Everything comes from the system.**

No hex, no `rgba()`, no `text-[13px]`, no `tracking-[0.1em]`, no
`rounded-[14px]`, no `duration-[220ms]` — anywhere except the four files listed
in §6. Colour, typography, radius, spacing and motion all come from tokens.

`npm run check:tokens` fails the build on any violation.

---

## 1. Colour

### The whole system

| Group | Tokens |
|---|---|
| Neutral scale | `--neutral-0` · `--neutral-50` … `--neutral-950` — shadcn neutral, **zero chroma** |
| Surfaces | `--background` · `--card` · `--popover` · `--muted` (the fill) · `--accent` (the hover fill) · `--secondary` (= muted) |
| Text | `--foreground` · `--muted-foreground` (and the `*-foreground` aliases) |
| Graphics only | `--subtle-foreground` — markers, bullets, the dashed mark. Never text |
| The accent | `--action` · `--action-foreground` · `--action-ink`; `--primary` and `--agent` alias it |
| Lines (rare) | `--border` · `--input` · `--ring` |
| States ×3 + ink | `--destructive` · `--success` · `--warning`, each with a `-ink` text form |
| Charts | `--chart-1` · `--chart-2` · `--chart-3` (three greys, in order of weight) · `--chart-track` |
| Ink (always dark) | `--ink-bg` · `--ink-surface` · `--ink-raised` · `--ink-fg` · `--ink-muted` · `--ink-faint` · `--ink-signal` · `--ink-success` · `--ink-warning` |
| Overlay | `--scrim` — the ink surface at 60%, behind a dialog |

That is the complete list. Nothing else exists. **Removed, and never to be
reintroduced:** the value ramp, `info`, `chart-4` / `chart-5`, the
`action-bright` / `action-dark` ends, `--page-glow`. `check:tokens`'
`retired-look` rule fails the build on a call site that still names one.

### Rules

1. **One vocabulary, and it is shadcn's.** The page is `--background`, a
   container is `--card`, a floating panel is `--popover`, a fill is
   `--muted`, a hover surface is `--accent`, text is `--foreground` /
   `--muted-foreground`. Never invent a parallel name for a value that already
   has one.
2. **Grey first, colour for signal.** Green means done or better, amber means
   alert, red means harm or danger. **Nothing else gets a hue** — there is no
   info hue, no value hue, no brand gradient. An informational alert, an info
   toast and an info icon tone are grey.
3. **The accent is `action`, and it is one role.** Anything that *accents* —
   the primary button, the selected item's mark, the filled part of a meter,
   slider or progress bar, the active on-this-page mark, a changed node's ring,
   a checked checkbox — uses one of two pairs:

   | Spelling | For |
   |---|---|
   | `bg-action` + `text-action-foreground` | a fill that brings its own label |
   | `bg-action-ink` / `text-action-ink` | a bare mark (a fill, a rule, a dot) or a glyph that must read on this theme's surface |

   In this theme the accent is the darkest grey on light (`--neutral-900`) and
   the lightest on dark (`--neutral-200`). **Re-accenting the whole system is
   three lines per theme block** — `--action`, `--action-foreground`,
   `--action-ink` in `:root, .light` and in `.dark` — and nothing else, because
   no component names a hue and none names `--foreground` for an accent mark.
   So never write `bg-foreground` or `bg-primary` for an accent mark: it looks
   identical today and stays grey on the day the theme accents in blue.
   `primary` is an alias of `action` and stays only where shadcn vocabulary
   needs it; `agent` is an alias so the agent accents with the system.
4. **Only `-ink` may carry text.** Each state hue is chosen as a fill. Its text
   form is the same hue mixed toward the foreground — **72%** for destructive
   and success, **62%** for amber, which is lighter and needs more — so it reads
   as copy in whichever theme it is in:

   ```css
   --success-ink: color-mix(in oklch, var(--success) 72%, var(--foreground));
   --warning-ink: color-mix(in oklch, var(--warning) 62%, var(--foreground));
   ```

   Write `text-destructive-ink`, `text-success-ink`, `text-warning-ink`, and
   `text-action-ink` for an accent glyph or link. `text-destructive` compiles
   and `check:refs` resolves it, which is why this needs a rule of its own.
   Fills, tints and rings keep the raw hue: `bg-success/14`,
   `bg-destructive/8`, `ring-destructive` are correct. `check:tokens`'
   `state-colour-as-text` fails the build on both spellings:

   | Spelling | Where the rule runs |
   |---|---|
   | `text-destructive`, `text-success`, `text-warning` | every scanned file except the four `styles/*.css` |
   | `color: var(--warning)`, `color: var(--action)` and friends | **everywhere, `styles/*.css` included** — the declaration form only occurs in a stylesheet |

   **What it cannot see: `fill:` and `stroke:`.** A chart bar filled with
   `--success` is correct and a glyph filled the same is not, and nothing in the
   declaration tells them apart. Those are read by eye and by measurement.

   **A mark with no foreground of its own is judged like text** — a progress
   fill, a slider range, a 2px tab rule bring nothing, so the only thing that
   makes them visible is their contrast with the track under them. Measure it
   (§9.3); do not assume it.
5. **Every grey is readable.** Text uses `text-foreground` or
   `text-muted-foreground`, and both pass 4.5:1 on every surface they sit on
   (`tokens.css` records muted-foreground at 7.1:1 on `--muted` and 7.8:1 on
   white in light). If a grey fails, step to the next darker one.
   `--subtle-foreground` is for markers and graphics only and is never text.
6. **Dashed means inferred.** `mark-inferred` (a 1px dashed outline in
   `--subtle-foreground`) is the only dashed mark in the system: an inferred
   badge, an inferred hand-over, indirect evidence. A dashed line that means
   anything else is a lie about certainty.
7. **Charts are three greys and a track.** `--chart-1` is the heaviest series,
   `--chart-3` the lightest, `--chart-track` the empty part. The signal hues
   appear in a chart only for harm (`destructive`) and better (`success`).
   A fourth series is a different chart — split it into small multiples —
   never a fourth hue.
8. **Ink is the instrument surface, dark in both themes.** Tooltips, code
   blocks and instrument figures sit on `bg-ink` / `bg-ink-surface`, like a
   dashboard card set into the page. On ink, text is `text-ink-foreground`,
   `text-ink-muted` or `text-ink-faint`, and the state hues are `ink-signal`,
   `ink-success`, `ink-warning`. A dot grid on ink sets `[--dot-ink:var(--ink-fg)]`.
9. **Money out is not red.** Red means harm. A purchase or withdrawal renders
   in plain text with a sign and an outgoing arrow; money in may take
   `text-success-ink` with its own sign and arrow, because it is better. A
   `Stat` delta follows the same rule: favourable is `text-success-ink`,
   unfavourable is plain `text-foreground`, never `--destructive`. See §5,
   *A delta is a shape before it is a hue*.

   **But a figure OUTSIDE ITS BAND is not a direction of travel, and it may be
   red.** "Revenue fell 4%" is news. "You slept 5h 23m against an 8h need" is a
   condition the product is telling you to act on. The test is whether the
   reading would still be flagged if it had not moved at all: if yes, it is a
   band and `destructive` is available; if the flag exists only because of the
   change, it is a delta and red is wrong.
10. **Never use Tailwind's stock palette.** `--color-*: initial` in
    `tokens.css` clears every stock hue, so `bg-blue-500` resolves to nothing,
    and `check:tokens`' `stock-palette` rule rejects it anyway.
11. **Two themes, both complete, and the reader's setting decides.** Light and
    dark carry every semantic token; `test/foundation/reading-system.test.ts`
    fails if one block declares a key the other does not. `next-themes` writes
    `.dark` on `<html>` from the system setting; `:root` is light. No component
    carries a `dark:` variant: the token swaps, the component does not.

### What dark actually changes

Dark is light with the greys walked to the other end of the scale, plus three
things that genuinely change rather than invert. All three live in the
`.dark` block; no component handles them.

- **The accent inverts.** `--action` is `--neutral-900` on light and
  `--neutral-200` on dark, with its foreground swapped to match.
- **Lines become light.** `--border` is `--neutral-200` on light and white at
  10% on dark — a grey hairline on near-black reads as a crack.
- **Shadows get heavier.** `--elevation-sm` / `--elevation-lg` are a few
  percent of black on light and 40–50% on dark, because a 6% shadow on
  `--neutral-950` is invisible.

---

## 2. Typography

**Geist for everything. Geist Serif for the page title only. Monospace for
code samples only.** Every label, number and caption is Geist; numbers use
tabular figures, which `body` turns on globally, so columns line up without a
mono face. An identifier like `W14` or a run id is `type-identifier` — Geist,
tracked, tabular — not mono.

Both faces are self-hosted by the `@font-face` rules at the top of
`styles/tokens.css`, from `public/fonts/geist-variable.woff2` and
`public/fonts/geist-serif-variable.woff2` (OFL, `public/fonts/OFL.txt`). The
stylesheet is what a consumer installs, so the faces travel with it; there is
no `next/font` loader and no runtime font variable. `type-code` uses the
platform monospace stack (`--font-mono`), and no mono face ships.

**Public typography is exactly twenty-two roles, one size each.** The scale
does not change with the viewport: a role reads the same on a phone and a
desktop, and 12px is the floor everywhere.

| Role | Size / line | Weight | Tracking | Face | Use |
|---|---|---:|---:|---|---|
| `.type-title` | 48/52 | 400 | −0.02em | Geist Serif | the page title, once, at the top |
| `.type-display` | 48/52 | 600 | −0.035em | Geist | a headline figure, not a heading |
| `.type-h1` | 36/40 | 600 | −0.03em | Geist | |
| `.type-h2` | 30/36 | 600 | −0.025em | Geist | |
| `.type-h3` | 24/32 | 600 | −0.02em | Geist | the section heading — states the takeaway |
| `.type-h4` | 20/28 | 600 | −0.015em | Geist | a sub-section, a dialog title |
| `.type-h5` | 18/28 | 600 | normal | Geist | Large: a card or part title |
| `.type-lead` | 20/28 | 400 | normal | Geist | the standfirst; the component mutes it |
| `.type-body` | 16/28 | 400 | normal | Geist | long text, in one column |
| `.type-small` | 14/20 | 400 | normal | Geist | interface text: descriptions, rows, cells |
| `.type-nav` | 14/20 | 500 | normal | Geist | navigation, field labels, row titles |
| `.type-control` | 14/20 (12/16 xs, 16/24 lg and xl) | 500 | normal | Geist | the text of every control: button, field, select, segment, set by its size |
| `.type-cta` | 14/20 | 600 | normal | Geist | the call to action |
| `.type-xsmall` | 12/16 | 400 | normal | Geist | source lines, axis ticks, meta — the floor |
| `.type-label` | 12/16 | 500 | 0.05em, **uppercase** | Geist | badges, table headers, kickers |
| `.type-identifier` | 12/16 | 500 | 0.04em, tabular | Geist | W14, V05, run ids |
| `.type-code` | 12/20 | 400 | normal | monospace | code samples only |
| `.type-number-sm` | 14/20 | 500 | normal | Geist, tabular | a table cell |
| `.type-number-base` | 16/24 | 600 | normal | Geist, tabular | a fact tile |
| `.type-number-md` | 24/32 | 600 | −0.02em | Geist, tabular | a legend figure |
| `.type-number-lg` | 36/40 | 600 | −0.03em | Geist, tabular | the big number on a figure |
| `.type-number-xl` | 72/72 | 600 | −0.05em | Geist, tabular | a score on its own |

The table is not stored here. `lib/ds/platform-contract.ts` holds it as data,
`styles/tokens.css` holds it as values and `styles/typeset.css` as roles.
`check:registry` fails when the contract and `typeset.css` name different
roles, and `test/foundation/reading-system.test.ts` fails on a role, a face,
the label's case or a size under the floor that the table above does not
describe. This copy is documentation; those are what keep it honest.

### Rules

1. **A role owns shape** — family, size, line height, weight, tracking, and
   for `type-label` its case. Colour, opacity and product meaning belong to the
   component that spends the role.
2. **Never hand-roll a size.** Use a role. Each one is also a `--text-*` /
   `--leading-*` token pair (`text-body`, `leading-body`, `text-number-lg`…)
   for a CVA string where a class will not fit — and every `--text-*` key must
   be listed in `lib/utils.ts`, or tailwind-merge files it as a colour and
   silently drops it. Each pair is declared once (`check:registry` fails on a
   second declaration), and `typeset.css` holds no media query.

   **Typography comes only from a `.type-*` role.** No Tailwind size step,
   weight (`font-medium`…), family (`font-sans`, `font-mono`), `tracking-*`,
   `leading-*` or case utility (`uppercase`…) in a component, and no inline
   `fontSize`/`fontWeight`/`letterSpacing`/`lineHeight`. Pick the role, never
   compose one. `npm run check:rules` (`test/rules/typography.test.ts`) fails
   the build on any of them. Tailwind's four steps stay aliased to ours
   (`text-xs` → xsmall, `text-sm` → small, `text-base` → body, `text-lg` → h5)
   only so third-party markup lands on the scale.

   **Uppercase belongs to `type-label` and nowhere else** (and to `initials`,
   which is the label's case at an avatar's size). It carries its own
   `text-transform` and 0.05em tracking, so a badge, a table header or a kicker
   never needs the `uppercase` class — and `check:rules` rejects that class
   outright. Text that should be uppercase is `type-label`; text that is not a
   label should not be uppercase.

   **A `.type-*` class cannot be reached through a variant.** They live in
   `@layer components`, and Tailwind only generates variants of utilities it
   knows — so `data-[size=md]:type-nav` compiles to nothing at all while every
   guard stays green. Branch in TypeScript instead; `SidebarMenuSubButton` is
   the worked example.
3. **12px is the floor.** Anything a reader needs — labels, axes, badges,
   tooltips — is `type-xsmall` / `type-label` or larger. There is no smaller
   role, and inventing one to escape a role is the drift this rule exists for.
4. **The serif appears once.** `type-title` sets the page title at the top of
   a page and nothing else; Geist Serif anywhere else is a violation.
   `type-display` is a headline *figure* ("80 of 100"), not a heading.
5. **The heading is the takeaway.** A section heading (`type-h3`) says what
   the reader should conclude, in one line. The sidebar label can be shorter.
6. **One reading column.** Long text, figures and tables share the 44rem
   column (`--width-prose`, about 70 characters a line), body at 16/28.
7. **Tabular numerals everywhere numbers appear**, so columns align and a live
   figure does not shuffle sideways. `body` sets them, and the five numeric
   roles and `type-identifier` repeat it.
8. **Abbreviations expand on hover.** Write LLM, not "LLM (Large Language
   Model)": `<abbr title="…">` takes a dotted underline in `.prose`, and the
   full name shows on hover and keyboard focus.

---

## 3. Spacing, radius, elevation

### Space and fill, never lines

**This is the rule that shapes every surface.** No separator, no `hr`, no row
rule, no border around a card, a callout, a code block or a table. Groups are
made by gaps and filled surfaces: `bg-muted` on the page, `bg-background` on
`bg-muted`. A `Separator` renders as space. An authored `hr` in `.prose`
becomes 48px of space.

A line survives in exactly four places, each because it *is* the control:

| Line | Spelling |
|---|---|
| The focus ring | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring` |
| The inferred mark | `mark-inferred` (§1.6) |
| The control edge | `control-edge` — a 1px `--input` border (neutral 500, 3:1 or better on every surface) round a field, a select, a checkbox, a radio, a switch track: the edge that says "you can type or tick here" |
| The selection ring | `ring-[1.5px]` — an invalid field (`invalid-ring`), a changed node, a drag-over drop zone |

`ring-[1.5px]` is the one arbitrary ring width `check:tokens` accepts, by its
exact spelling; any other `ring-[…]` fails `arbitrary-ring`.

### Spacing

- **A 4px base, and space grows with the level of the group**: 96 between
  sections (`--gap-section`), 20 between paragraphs, 8 inside a group. The
  ladder is 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96; a layout gap that is not
  on it is wrong.

  **Half-steps are legal inside a component** — Tailwind's `0.5`, `1.5`,
  `2.5`, `3.5`, `4.5`, `0.75` and `1.75` are 2, 6, 10, 14, 18, 3 and 7px — for
  the parts of one object: the gap between an icon and its label, a badge's
  padding, a row's vertical inset. If you are spacing things a reader sees as
  *separate*, use the ladder. Anything finer than 2px is not a decision, it is
  a mistake (`sub-pixel-spacing`).

  > **Stock shadcn is not on this scale, and it is the most common source of
  > drift.** It ships menus at `p-1` / `px-1.5 py-1` and tabs at `p-[3px]`. Here
  > a menu is `p-2` with `px-2.5 py-1.75` items, and a segmented control is a
  > `segmented-track` with a 3px inset whose segments take their height from
  > the track's control size. `p-[3px]` itself fails
  > `arbitrary-spacing`; the step is `p-0.75`. **Re-run `npx shadcn add` and the
  > stock values come straight back** — diff before you commit.
- **Typography stacks declare their rhythm.** Valid type classes do not create
  spacing between themselves. Whenever a label, value, caption, helper or
  status is stacked vertically, the component that owns that relationship must
  declare a tokenized `gap-*` or `space-y-*`; never rely on line-height to
  create visual separation.
- **Native scrollbars use the global rail.** `html` receives the thin floating
  thumb automatically; nested native overflow regions add `scrollbar-thin`. Do
  not hide a scrollbar when it is the only visible cue that more content is
  available. Use `ScrollArea` only when a contained panel needs a composed rail.

### Layout: the app shell

Views on the left (`--width-rail`, 240px, sticky), one reading column in the
middle (`--width-prose`, 44rem, centred), on-this-page on the right (240px,
sticky). Under 1200px the right column goes; under 900px the views open as a
drawer. The top bar is `--height-site-header` (56px), `bg-background/82
backdrop-blur-md`, with no bottom border — the one translucent surface in the
system. `--scroll-offset` derives from the header, so anchored headings land
below it.

**A blur goes through a `backdrop-blur-*` utility, never a hand-written
`backdrop-filter`.** Written by hand as `blur(calc(…))` the declaration was
once dropped from the compiled stylesheet with every guard green.

### Radius

One base (`--radius`, 10px), five steps and full:

| Step | px | For |
|---|---:|---|
| `rounded-sm` | 6 | small parts: a kbd, inline code |
| `rounded-md` | 8 | menu items, a table row's end cells |
| `rounded-lg` | 10 | rows, a tile inside a surface, a tooltip |
| `rounded-xl` | 14 | surfaces: cards, callouts, popovers, menus, code blocks, accordions |
| `rounded-2xl` | 18 | figures, dialogs, sheets, nodes, the drop zone |
| `rounded-full` | — | avatars, meters, a status dot, a switch, an icon-only circle (`optical-pill`) |

`rounded-pill` is gone; full rounding is Tailwind's `rounded-full`. There is no
3xl or 4xl.

**A control's corner is not on this table: it is derived.** Every button,
field, select, combobox, toggle, segmented track and badge takes
`optical-rounded`, whose radius is `--corner-ratio` (0.5) of its real
half-height: 7 at 28, 8 at 32, 10 at 40, 11 at 44, 12 at 48. A segment inside a
track is concentric with it (`rounded-(--seg-r)`, the track's corner less its
3px inset). Never put a `rounded-*` step on a control; pick its size.

### Controls: one size is one height, one text and one corner

Every control takes the same `size` names, and a size is a height plus the text
that fits it. Placed in a row, a Button, an Input, a Select, a NativeSelect, an
InputGroup, a Combobox, a Toggle, a ToggleGroup and Tabs of one size line up
exactly. `/design-system/controls` measures them live and must read *Matched*
on every row.

| size | class | height | text (`type-control`) | corner |
|---|---|---:|---|---:|
| `xs` | `control-xs` | 28 | 12/16 | 7 |
| `sm` | `control-sm` | 32 | 14/20 | 8 |
| `default` | `control-md` | 40 | 14/20 | 10 |
| `lg` | `control-lg` | 44 | 16/24 | 11 |
| `xl` | `control-xl` | 48 | 16/24 | 12 |

The heights are tokens (`--height-control-*`); the block padding is derived
from the height and the line, so the height holds whatever the text. Every
control sets `type-control`, which reads its size's text, so a smaller size
sets smaller text everywhere at once. Icon sizes (`icon-xs` … `icon-xl`) are
the square of the size beside them. A segmented control puts the size on its
track and the segments inherit it. Never set `h-*`, `min-h-*`, `px-*`,
`rounded-*` or a different `type-*` on a control.

### Icon and label: optical spacing

A shape that holds an icon and a label (a button, a badge, a pill, a tab, a
menu row, a dialog header) is spaced by `optical`, not by hand. One `--py` per
size; from it the side padding is `py + (line − cap) / 2`, the icon is inset as
far from the edge as from the text, the gap equals the side padding, and the
minimum block size is `2·py + line`, so an icon-only control comes out square.
`optical-rounded` gives the end back the area its corner takes
(`r²(1 − π/4) / half-height`); `optical-bordered` and `control-edge` take a
border out of the padding, so an outlined control is exactly as tall as a
filled one. Sizes outside the control scale use `optical-xs` … `optical-2xl`
(a 22px badge is `optical-xs`). Rows use `optical-row`, `optical-slot` and
`optical-reserve-start` / `-end` for the same geometry inside a larger box.

### The notch is padding, and only at a screen edge

`styles/utilities.css` ships seven `*-safe` classes — `pt-safe`, `pr-safe`,
`pb-safe`, `pl-safe`, `px-safe`, `py-safe`, `p-safe` — each writing the matching
padding longhand from `env(safe-area-inset-*, 0px)`. The number comes from the
device, not from the system, so `env()` is the value.

- **Use them on something that touches the edge of the display** — a fixed
  bottom bar, a full-height drawer, a floating action. Nothing else.
- **Never drop the `, 0px` fallback.** A bare `env(safe-area-inset-bottom)`
  resolves to nothing on a display that reports no inset, and the declaration
  is discarded — silently, and only on the devices you are least likely to test.
- **Do not stack a `*-safe` class with a `p-*` class on the same element.**
  Both write the same longhands, so the later rule wins outright. Put the safe
  padding on its own wrapper.

### Elevation: two shadows

| Utility | Reads | For |
|---|---|---|
| `shadow-sm` | `--elevation-sm` | a thumb on its track, a node lifted off its fill |
| `shadow-lg` | `--elevation-lg` | a popover, a tooltip, a menu, a dialog, a toast, an ink figure |

That is all of them. `--shadow-*: initial` clears Tailwind's own, so any other
`shadow-*` name resolves to nothing. **Most surfaces carry no shadow at all** —
a card is a fill, not a raised box. Buttons, badges, inputs, chips and keys
are flat.

**Removed, with what replaces them:** `shadow-e1` / `shadow-e2` → `shadow-sm`;
`shadow-e3` / `shadow-e4` → `shadow-lg`; `shadow-btn*`, `shadow-key*`,
`shadow-pressed`, `shadow-chip`, the rim and wall highlights → no shadow (a
fill does the work); `glass-panel` / `glass-control` → `bg-popover` or
`bg-muted`; `glow-*`, `bloom-*`, `foil-*`, `sheen-*`, `ramp-chip`, `aurora-*`,
the starfield and the page glow → nothing. A surface is told apart by its fill
and by space, not by light, texture or a lit edge. `check:tokens`'
`retired-look` rule fails the build on any of those names.

No ground utility remains: a node graph draws its own dots (React Flow's
`Background`), and copy over a photograph sits on a filled surface beside it.

---

## 4. Motion

> **Slow, smooth motion.** One ease-out curve for everything that arrives or
> changes, one ease-in-out for things that travel. No overshoot, no squash, no
> bounce, no press-shrink, no glow, no shimmer on surfaces. Off when the reader
> asks for reduced motion.

| Duration | ms | For |
|---|---:|---|
| `duration-fast` | 240 | a hover colour |
| `duration-normal` | 420 | a state change: open, select, toggle |
| `duration-slow` | 700 | a data change: a bar, a count, a panel |
| `duration-display` | 1100 | an entrance: the first paint of a figure |
| `--duration-tick` | 60 | the stagger between rows in a list |

Loops are functional and have their own tokens: `--duration-spin` 1100,
`--duration-caret` 1100, `--duration-pulse-live` 1600, `--duration-shimmer`
2400, `--duration-breathe` 3200, `--duration-flow` 3600.

| Curve | Value | For |
|---|---|---|
| `ease-enter` | `cubic-bezier(0.22, 1, 0.36, 1)` | everything that arrives or changes — the one ease-out |
| `ease-move` | `cubic-bezier(0.65, 0, 0.35, 1)` | travel and loops |

Tailwind's `ease-in` / `ease-out` / `ease-in-out` are **not** repointed and
`check:rules` rejects them; there is no `ease-emphasized`, no `ease-spring`.
Every transition utility defaults to `duration-fast` on `ease-enter`
(`--default-transition-*`).

### Nothing moves on a click

A control answers the pointer with colour only: the hover fill, and on the
primary `hover:brightness-[.92]`. **Nothing shrinks, rises or glows on press.**
There is no shared click transition.

### Selection is marked on the item

The selected option carries its own look; nothing travels between options. In
a segmented control (`ToggleGroup`, `Tabs` default, the chart series strip) the
selected segment is raised, `bg-background shadow-sm`, concentric with the
track (`rounded-(--seg-r)`). `Tabs` in `line` variant draws a 2px `bg-action-ink`
rule (§1.3) under the active trigger. The current sidebar row takes the
`bg-sidebar-accent` tint and the accent `current-bar`.

> **Ordering trap:** an override that cancels a variant's own background must
> come **after** `toggleVariants()` in the `cn()` call. tailwind-merge keeps the
> last class in a group, so putting it first silently loses.

### One source of truth for motion

Every keyframe lives in `styles/motion.css` and nowhere else, with three named
exceptions that never reach a consumer through `source-foundation`:
`components/agent/avatar/avatar.css` (the avatar's cube signatures),
`components/docs/docs-motion.css` (this site's own demos) and
`components/ui/sheet.css` (a sheet slides from its edge).
`test/foundation/motion-contract.test.ts` fails on a keyframe anywhere else.
Every animation is exposed as a single `.anim-*` `@utility`, and every consumer
references that class rather than copying the effect. `tw-animate-css` is not
imported: `animate-in` / `animate-out` resolve to nothing.

**Easing must be a `var(--ease-*)` token and duration a `var(--duration-*)`
token** in every `animation:` shorthand. A bare `ease-out` or a raw
`cubic-bezier()` looks identical but stops following the scale. `linear` and
`steps()` are fine — a spinner that eases reads as stuttering, and a caret
blinks in steps.

### Nothing in the agent family leaves on the frame it was told to

Use `usePresence` (`components/agent/core/use-presence.ts`) for any element in
`components/agent/*` that can be told to go away — a departed approval card, a
collapsed panel's content, a resolved run bar. It returns
`{ mounted, phase, className }`: render while `mounted` is true, and `phase` is
`"exit"` for long enough for `anim-exit` / `anim-collapse` / `anim-close` to
play. A parent that renders `null` the instant its state changes unmounts the
child on the same frame, before any exit class has painted — the element is
just gone. `usePresence` is what buys that frame.

### Overlays rise into place

**Dialog, Alert Dialog, popover, menu, select, tooltip and hover card open on
`anim-open` and close on `anim-close`.** In: 8px of rise and 0.98 → 1 scale with
the fade, at `duration-normal` on `ease-enter`. Out: 6px of fall, at
`duration-fast`. **Leaving is always faster than arriving.** Nothing overshoots.

```
data-open:anim-open  data-closed:anim-close
```

- **The keyframes drive `transform` only, never `translate`.** A dialog is
  centred with `-translate-x-1/2 -translate-y-1/2`, which Tailwind v4 emits on
  the standalone `translate` property. Write `translate()` into the keyframes
  and every dialog jumps to the bottom-right corner as it opens.
- **Every `.anim-*` is registered with `@utility`, not `@layer components`.** A
  `@layer components` class cannot take a Tailwind variant, so
  `data-open:anim-open` would compile to nothing — no error, no animation.
- **Never pin `duration-*` on an overlay component.** The utility carries the
  timing (see *Timing must be declared in one utility*).

### Disclosure animates its height

**Collapsible and Accordion animate `height`, not opacity** — the panel pushes
what is below it out of the way. `anim-expand` runs at `duration-slow` on
`ease-enter` and lands exactly on its height; `anim-collapse` runs the same
keyframes in reverse at `duration-normal`. The chevron rotates 180° at
`duration-normal`.

- `--unfold-h` lets both primitives share one pair of keyframes. Point it at
  `--radix-collapsible-content-height` or `--radix-accordion-content-height` on
  the content element.
- `anim-expand` fills `backwards`, not `both`: a forwards fill would pin the
  panel at the height Radix measured once and cut off anything it gained
  afterwards. `anim-collapse` fills `both` on purpose, to hold `height: 0` until
  Radix unmounts it.
- **`overflow-hidden` is load-bearing** on the content element.

### Selection controls are filled, not sunk

Off is a fill with the control edge: a checkbox or radio is `bg-muted
control-edge` (hover takes the edge to `border-foreground`). On is the accent:
`bg-action text-action-foreground`, the edge going transparent. A switch track
is `bg-chart-track control-edge` off and `bg-action` on, with a
`bg-background shadow-sm rounded-full` thumb. A slider or meter track is
`h-2.5 rounded-full bg-muted` (or `bg-chart-track` on a figure); the fill is
`bg-action-ink` (it brings no foreground, §1.4); the thumb is a `size-4.5`
`bg-action-ink` disc with a 4px ring of the background. A meter's first paint is
`anim-grow-x`. There are no sockets, no lit knobs and no inset shadows.

**The tick is drawn, not faded.** A hand-authored path carries a dash the
length of itself and animates the offset to zero, so the stroke writes on. An
icon-library glyph cannot do this, which is why the path lives in
`checkbox.tsx`.

### Two-state controls use IconSwap

**Every control that alternates between two icons swaps them through
`IconSwap`.** No crossfades, no instant swaps. The icons form a vertical strip
(`swap-roll`): advancing rolls it up, going back rolls it down, at
`duration-normal`. Put it *inside* a Button as the child.

A `ToggleGroup` is for **three or more** options. With exactly two, a segmented
control wastes space and reads weaker than it is.

### Timing must be declared in one utility

Tailwind's `transition-*` utilities set `transition-duration` themselves, and
whether a following `duration-*` beats them depends on generated CSS order — it
does not, reliably. Anything whose timing matters declares the whole
`transition` shorthand in a single `@utility`:
`toggle-slide`, `width-transition`, `move-transition`, `swap-roll`,
`effort-glide`. Do not hand-assemble `transition-all duration-x ease-y` on an
element and expect it to hold.

### Charts move at the data step

Discrete charts (unit activity, conversion funnel) live in `components/ds/charts`
as data-driven components. Their marks use only `--chart-1` … `--chart-3` and
`--chart-track` (§1.7), their figures use `type-number-*`, and their specimens
go through `ChartStates` like every Recharts family. Do not redraw either
pattern inside a product page.

### A library that animates in JavaScript reads the tokens, it does not copy them

Recharts takes `animationDuration` as a number and `animationEasing` as a
string, so neither is a class and neither is visible to `check:tokens`.
`components/ds/chart-motion.ts` resolves `--duration-slow` off the live
stylesheet and returns `isAnimationActive` from the media query. **A hardcoded
`800` in a chart prop passes every guard in this repo and is still a violation
of §0 — the guard is the enforcement, not the rule.** Where a library will not
take a token (recharts types `animationEasing` as five keywords), pass the
keyword that names the role and say so where the next reader will look — do not
quietly write the literal and let it read as system-derived.

### Springs — motion that has to inherit a gesture

A keyframe cannot catch a thrown finger. The micro-interactions (swipe rows and
toasts, the dial, the prompt bar's send tile) hand the pointer's velocity to the
animation that follows it, so they animate in JavaScript through `motion` — and
read the scale, never copy it.

A spring is two tokens in `styles/motion.css`: how long it takes to look
settled, and how much it overshoots. **Every bounce is 0**, because nothing in
this system overshoots:

| Role | Duration · bounce | For |
|---|---|---|
| `control` | 240ms · 0 | a thing you operate settling |
| `content` | 420ms · 0 | a thing that arrived |
| `travel` | 700ms · 0 | a thing you threw coming to rest: a snap, a dismiss |
| `settle` | 700ms · 0 | a long, soft landing after a gesture |

`spring("travel", { velocity })` from `lib/motion/spring.ts` is the only way a
component gets one; `duration()` and `ease()` in the same file read the scale
for a tween that must run in JavaScript. **A `{ duration: 0.3, bounce: 0 }`
typed into a component passes every guard and is still a violation of §0.**
JavaScript motion is not covered by the global reduced-motion rule, so a
component that uses it asks `usePrefersReducedMotion()` and passes `INSTANT`.

### Named animations

Fourteen system keyframes and three for the voice orb, and
`test/foundation/motion-contract.test.ts` counts them. An eighteenth is a design
decision recorded in this file, not a convenience.

`anim-enter` (the one arrival: a row or a part rises 14px and fades in,
staggered by `--enter-stage` ticks) · `anim-exit` (its departure) ·
`anim-change` (a node or a chip arriving into a figure: 0.96 → 1 and a fade) ·
`anim-open` / `anim-close` (overlays) · `anim-expand` / `anim-collapse`
(disclosure) · `anim-grow-x` (a bar or meter filling on first paint) ·
`anim-spin` (the spinner, `linear`) · `anim-shimmer` / `anim-shimmer-text` (a
skeleton at rest) · `anim-progress-indeterminate` · `anim-pulse` (a live dot,
opacity only) · `anim-breathe` (the accent ring around a changed node;
`--breathe-color` overrides it) · `anim-flow` (energy along a wire) ·
`anim-caret` (the OTP caret). Transitions:
`toggle-slide`, `width-transition`, `move-transition`, `swap-roll`,
`effort-glide`.

All of the `anim-*` names are `@utility`, so all of them take variants —
`data-open:`, `md:`, `group-hover:`. Add new ones the same way; never as a
plain class.

### Rules

1. **Only signals loop forever.** A live dot, a spinner, a caret, a skeleton,
   the ring around a changed node, energy along a wire, the voice orb while
   voice is on. Each one is telling you something is happening. There is no
   ambient texture loop — the drifting bloom and the foil are gone.
2. **The opening sequence is always skippable**, from the moment it starts.
3. **`prefers-reduced-motion` is honoured globally.** The blanket rule
   collapses every animation to its final frame, so any keyframe that ends at
   `opacity: 0` is classified in the ledger in `motion-contract.test.ts` (EXIT,
   DECORATIVE, or HANDLED by a named override). No information may exist only
   inside an animation.
4. **Never flash or strobe.**

---

## 5. Components

### Base — `components/ui/*`

Sixty-odd shadcn primitives, restyled **only** through the token layer. No
component was forked to change its look. Run `ls components/ui/` for the count
rather than trusting a number written in prose — this one has already drifted
once.

Deliberate departures from stock:

| Component | Change |
|---|---|
| `Button` | Flat, no shadow, `optical optical-rounded`, on the control scale 28/32/40/44/48 (§3, *Controls*); default is `bg-action`, secondary `bg-muted`, `outline` the one bordered variant (`optical-bordered`), `ghost` no fill at rest, `ink` a quiet glyph button on the ink surface; `premium` is kept as an alias of default; `loading`. `emphasis` is kept for callers and changes nothing |
| `Input` / `Textarea` / `InputGroup` / `Select` / `NativeSelect` / `Combobox` | Filled with the control edge: `bg-muted control-edge optical-rounded type-control`, the control scale through `size` (default 40), hover `bg-accent`, invalid `invalid-ring`. A field never sets its own text role: a phone number, a code and a referral take `type-control` like any other |
| `Alert` | A filled callout; `success`, `warning`, `destructive` tone the icon and an 8% tint; `info` is grey |
| `Badge` | `optical-rounded`; default a 22px `type-label` badge (`optical-xs`), `lg` the 28 control step (`control-xs type-control`); tones `bg-success/14 text-success-ink` and friends; `inferred` is the only dashed one |
| `useIsMobile` | Rewritten on `useSyncExternalStore` |
| `Dialog` / `AlertDialog` / `Sheet` | `rounded-2xl bg-popover shadow-lg`, no border; header and footer bands are `bg-muted` fills; `anim-open` / `-close` |
| `DialogContent variant="media"` | The same Dialog with a full-bleed `DialogMedia` image lead for announcements, news and promotions |
| `AlertDialogAction` | Defaults to `variant="destructive"` |
| `Tabs` / `ToggleGroup` | A segmented control: `bg-muted` track, the selected segment raised `bg-background shadow-sm` |
| `Progress` | A `bg-muted` track and a `bg-action-ink` fill; `tone` for a reading outside its band (§1.9) |
| `Avatar` | `rounded-full bg-muted`; the fallback is `initials`, sized with the disc: 12 at sm, 14 at default, 16 at lg |
| `Collapsible` / `Accordion` | A filled `rounded-xl bg-muted` block; height animated via `anim-expand` and back via `anim-collapse` (`ds-retract`); a caller's classes go on the inner body, never the animating box |
| Menus, `Select`, `Command` | `rounded-xl bg-popover p-2 shadow-lg`, no border; separators become space. A submenu is portalled, so a transformed parent never clips it |
| `Table` | No row lines: `type-label` headers, a hover fill, numbers right-aligned |
| `Tooltip` | Always ink: `bg-ink-surface text-ink-foreground shadow-lg` |
| `Toaster` | Follows `resolvedTheme`; all styling lives in `.cn-toast` |

A state on a surface is a **tint**, not a solid fill: `bg-destructive/14` on a
badge, `bg-destructive/8` on an alert, with the text in `-ink`. A solid red card
recolours its own body copy and reads as a traffic light beside a grey one. The
destructive *button* is the exception — it brings its own label —
and is `bg-destructive text-destructive-foreground`.

#### Overlays have three zones — except the alert dialog, which has two

**Media Dialog is an anatomy variant, not another modal.** Set
`DialogContent variant="media"` and lead with `DialogMedia`. The variant removes
the chrome bands and lets the image, title, description and actions read as one
editorial card, while retaining Dialog's focus trap, ARIA wiring, dismissal and
motion. Use it for announcements, ads, onboarding news and promotions. Never use
it for destructive confirmation: an image competes with the consequence, which
belongs in an Alert Dialog.

**Dialog and Sheet** read as **header band · body · footer band**. Both bands
bleed to the edge of the panel and sit on a `bg-muted` fill; there is no rule
between a band and the body, because the change of fill already is one (§3,
*Space and fill, never lines*). The body is on the panel's own `bg-popover`,
because the body is the only thing the user is actually deciding on. The title
is `type-h4`, the description `type-small text-muted-foreground`.

**Alert Dialog bands the footer only.** Its header, title and description sit
directly on the panel — no band, no card box.

The reason is what the two components *are*. A dialog is a container for a task:
the header names it, the body is the work, the footer closes it, and three zones
make that structure legible at a glance. An alert dialog is not a container for a
task — it is a single question, and the question **is** the content. Banding its
header wraps that one sentence in a box and demotes the most important words on
the screen into a caption for whatever sits beneath them, which is exactly
backwards. The footer keeps its band because the footer is the decision, and the
decision is the only other thing in the panel.

- The close button lands **on** the header band, vertically centred on the title.
  `DialogContent` and `SheetContent` publish `data-close-button`, and the header
  reserves `pr-12` only when there is one — never a blanket right pad. An alert
  dialog has no close button at all: it must be answered, not dismissed.
- `DialogHeader` bleeds with negative margins because `DialogContent` carries the
  padding. `SheetHeader` does not, because `SheetContent` carries none.
  `AlertDialogHeader` bleeds nowhere — it is inset in the content padding like
  body copy, which is what it is.
- **`AlertDialogAction` is destructive by default.** An alert dialog exists for
  the decision that cannot be undone — "Sell all for $2,481.00", "Close my
  account" — so its confirming button should look like one without anyone having
  to remember to say so. Reach for a plain `Dialog` if the action is reversible.

#### Constrained actions and application sidebars

- **Constrained button labels truncate; they never widen their container.** The
  button keeps `min-w-0 max-w-full`, and its words live in `ButtonLabel`, which
  owns the ellipsis. The full label must also be available from a `Tooltip` on
  hover and keyboard focus. `AlertDialogAction` and `AlertDialogCancel` apply
  this automatically because explicit consequence labels are especially likely
  to overflow. Never shorten a consequence merely to make the layout fit.
- **Product sidebars use the complete Sidebar composition, not a private rail.**
  Start from the live sidebar anatomy: workspace switcher and search in
  `SidebarHeader`, grouped navigation in `SidebarContent`, secondary/help items
  in `SidebarFooter`, plus `SidebarRail`, `SidebarTrigger`, and tooltips for icon
  collapse. Product data changes; the anatomy and primitives do not.

#### Which feedback component to reach for

Picking the wrong one is the most common mistake in this area, and the
distinction that matters is **reversible or not**:

| Situation | Component | Why |
|---|---|---|
| Confirming something the user just did | **Toast** | Transient. There is nothing to decide. |
| A task containing a choice | **Dialog** | A container: header names it, body is the work, footer closes it. |
| Irreversible, must be answered not dismissed | **AlertDialog** | Two zones, footer band only. Its action is destructive by default. |
| A persistent condition worth explaining | **Alert** | It stays on the page. |
| Nothing is there yet | **Empty** | And it always offers a way forward. |

**Irreversible → `AlertDialog`; reversible → `Dialog`.** If the action cannot be
undone, it needs an `AlertDialog`. If it can be undone, a plain `Dialog` is enough.

**Every irreversible action asks first — no exceptions.** Delete, remove, clear,
discard, reset, revoke: the control opens an `AlertDialogConfirm` (or a composed
`AlertDialog`), and the action runs only from its confirming button. An undo
toast after the fact does not replace it. `e2e/irreversible.spec.ts` presses every
such control on every docs page and fails when the page changes without a
confirmation, or when Cancel still changes it.

#### Every action needs two signals

The control confirms it **heard** you; the outcome confirms it **worked**. One
without the other leaves a gap — control only reads as "did that do anything?",
outcome only leaves the click feeling dead for as long as the request took.

A share button that copies a link: `IconSwap` rolls the glyph to a check, and a
success toast reports the outcome. Nothing else moves: a control answers with
colour only (§4).

**And ship the failure path.** `navigator.clipboard` rejects on insecure origins
and when permission is denied. A button that silently does nothing is the worst
possible outcome and the one that ships when only the happy path is drawn.

#### Skeletons match the footprint, and swap once

A skeleton must match what replaces it — same height, padding, radius. A generic
grey rectangle where a card will appear is a layout jump, and a layout jump is
worse than the spinner it was meant to avoid. The reliable way to guarantee this
is to render the same component with its content replaced, rather than drawing a
separate "skeleton version" that drifts. Take care where the real content is a
`<p>` or other text element: `Skeleton` renders a `<div>` by default, and a
`<div>` inside a `<p>` is invalid HTML that every guard here passes. Pass
**`as="span"`** where the placeholder stands in for words, and swap the
*wrapper* too where it is the whole block that is loading.

The swap is **one** event: `anim-enter` on the arriving content. Fading the
skeleton out and then fading the content in animates one thing twice and reads
as a glitch. A skeleton is `rounded-lg bg-muted`; it may breathe on
`anim-pulse` or `anim-shimmer`, and nothing else on the page shimmers.

Use a **skeleton** when you know the shape of what is coming, a **spinner** when
you do not, and **progress** only when you can honestly say how far through you
are.

#### Disabled is a grey control, exempt from contrast but not from being distinct

Disabled is drawn, not faded: `disabled-dim` turns the text and glyph
`text-muted-foreground` and stops the pointer, and a filled control adds
`disabled-fill` (`bg-muted` with the control edge), so a disabled primary reads
as a grey control rather than a pale blue one. No `opacity-*`. WCAG 2.1 SC
1.4.3 exempts text that is part of an inactive user interface component, so a
disabled control has no contrast requirement; it must still be clearly
**distinguishable from enabled**, which the change of fill and ink does. The
exemption covers the control only: helper text, error text or a label beside it
is still active and still has to clear AA. A parent or peer dims with `dim` /
`disabled-dim-within`.

#### A delta is a shape before it is a hue

`Stat` renders a figure and, optionally, how it moved. **The direction must be
legible with every colour stripped out**, which §7 already requires of status
and money direction and which trap 11 explains is not satisfied by a coloured
mark of constant shape. So a delta carries it three ways before colour is
considered:

1. the **glyph's shape** — an up arrow, a down arrow, a dash;
2. the **sign** the component writes onto the number — `+`, `−`, or none;
3. a **visually hidden word** — "Up", "Down", "No change".

Colour is the fourth signal and it is deliberately **not a red/green pair**. The
favourable direction is `text-success-ink`; the unfavourable one is plain
`text-foreground`, the same treatment §1.9 gives money leaving a wallet. Red is
error, and revenue falling 4% is news rather than a fault.

**Which direction is favourable is not something a component may assume.**
Churn, refund rate and latency all improve by falling. `Stat` takes
`betterWhen="up" | "down"` for exactly that reason: without it, the default
green-for-rising is a lie the component tells on every metric where up is bad.

The specimen page proves this rather than asserting it — the same three deltas
are rendered a second time under `grayscale`, and they still read.

#### The toast lives in `.cn-toast`, and so does its preview

Sonner ships its own stylesheet — a 13px system font stack, a hardcoded
`rgba(0,0,0,.1)` shadow, its own radius. Every visual decision is overridden in
one `.cn-toast` block in `styles/utilities.css`, so a toast is made of the same
tokens as everything else: `bg-popover`, `rounded-xl`, `shadow-lg`, no border,
`type-small`, and an action that mirrors `<Button variant="secondary" size="sm">`.

- **The selector repeats the class three times.** Sonner's rules are
  `[data-sonner-toast][data-styled="true"]` (0,2,0) injected into `<head>` at
  runtime, so a plain or even doubled `.cn-toast` ties and loses on source order
  — silently, with no error. Three classes is 0,3,0 and clears it.
- **The Toaster reads `resolvedTheme`,** never `theme`. `theme` can be the
  string "system", which sonner understands but then resolves with its own
  matchMedia query rather than ours — so a user on "system" could get sonner's
  light palette under our dark one. `resolvedTheme` is always the concrete
  value `<html>` is actually wearing.
- **`ToastPreview` renders the real markup,** minus the `data-sonner-toast`
  attribute that carries sonner's fixed positioning. It is not a mock-up: it
  shares the `.cn-toast` block, so a change moves the preview and the live toast
  together. Verified by measuring both — width, padding, radius, size, colours,
  border, shadow and action button are identical.
- **Colour appears on the glyph only.** Everything else stays neutral. Success
  is green, warning amber, error red, and info and loading are grey (§1.2) —
  and **every hued glyph is the `-ink` token, never the raw hue.** The glyph is
  text as far as §1.4 is concerned: it is the one mark that says what kind of
  thing happened, and the raw amber on `--popover` in light is not legible.

#### Alert: one surface, five meanings

**An Alert is a callout: filled, never bordered.** `rounded-xl bg-muted`, an
18px icon in a `1.25rem` column, body `type-body text-muted-foreground` with a
`text-foreground` lead. Every variant shares that surface and that copy colour.
What changes is the icon's `-ink` tone and, for the three states, an 8% tint of
the hue (`bg-destructive/8`) — never a coloured border and never coloured copy.
Five differently-coloured cards on one page read as a traffic light rather than
as one component, and body text is the least legible place to spend a hue.
`info` and `default` are grey, because nothing else gets a hue (§1.2).

#### Sidebar: the contract, and what a rebrand must not break

The largest component in `ui/` — twenty-three exports — and the one most likely
to be regenerated from upstream, which is why its rules are written down rather
than left in the file.

1. **All eight colours are references, not values.** `--sidebar` is
   `var(--background)`, `--sidebar-foreground` is `var(--foreground)`,
   `--sidebar-accent` is `var(--accent)`, `--sidebar-border` is `var(--border)`,
   `--sidebar-ring` is `var(--ring)`, and the two primaries mirror `--primary`
   (so they follow `--action`). Change the system token and the sidebar
   follows; there is no second edit.
2. **`--sidebar-accent` is `--accent`, not `--muted`.** §1.1 gives `--accent`
   exactly one job — a hover surface — and hovering a nav row is that job.
3. **A row is `text-muted-foreground`, and it is never dimmed further.** It is
   already the grey chosen to clear AA on both `--background` and `--accent`
   (§1.5). Stock renders group labels at 70% opacity, which fails. A group
   label is `type-xsmall text-muted-foreground`.
4. **Active is fill, colour and role, never a loose weight.** The current
   page is `bg-sidebar-accent text-foreground type-nav` with the accent
   `current-bar` on its item; the rest are `type-small`. A
   hand-written `font-medium` beside a role is typography assembled at the call
   site, and `check:tokens` rejects the shape outright.
5. **The row ladder is the control scale: 28 / 32 / 40** (`sm`, `default`,
   `lg` map to Button `xs`, `sm`, `default`), and everything inside a row is
   derived from it: an action keeps one slot free at the end
   (`optical-reserve-end`), a badge two. Collapsed to the rail, every row is
   the 32 square.
6. **The three widths are tokens** — `--width-sidebar`, `--width-sidebar-icon`,
   `--width-sidebar-mobile` — not string constants in the component.
7. **A `.type-*` class cannot be used through a `data-[…]:` variant.** The type
   scale lives in `@layer components`, and Tailwind only generates variants of
   utilities it knows, so `data-[size=md]:type-nav` emits nothing at all — every
   guard stays green while the size silently falls back to inherited.
   `SidebarMenuSubButton` picks its class in TypeScript for exactly this reason.
8. **`npx shadcn add sidebar` will fail the build**, and that is the point: the
   regenerated file brings back stock's weights and geometry, and
   `composed-typography-call` catches it. Sweep it back onto the scale before
   committing.
9. **Every button in the sidebar is `Button`** — trigger, group action, menu
   action, menu button, sub-button — so they inherit the hover fill, the focus
   ring and the disabled treatment rather than reimplementing a subset of each.
   `SidebarRail` is the deliberate exception: a 16px invisible drag strip with
   no label is not a control, and pill padding plus a focus ring would make a
   resize handle look like one.
10. **Row typography and icons follow `Button`'s ladder**, while sidebar rows
    use natural height and `p-2` at every size. Badges and actions center
    geometrically at 50%.
11. **The menu button defaults to `ghost`; explicit variants stay explicit.**
    `variant="default"` is the real primary Button, and so on. Never map several
    public variants back to one treatment inside the sidebar.
12. **The selection travels on a quiet system surface.** The menu owns one
    `bg-accent` indicator; ghost rows never paint an active background.
    Explicit Button variants paint themselves normally above it. No row glows.
13. **Sidebar variants are the canonical variants.** Menu buttons, sub-buttons,
    group actions and menu actions take every `Button` variant without mapping
    or imitation. Menu badges render `Badge` and take every Badge variant. The
    sidebar owns only placement, collapse behaviour and spacing around them.
14. **`NavUser`'s `icon` is a `ReactNode`, not a `LucideIcon`.** It is a client
    component and the pages using it are server components; a component
    reference is a function, and functions cannot cross the RSC boundary. Pass
    `<BadgeCheck />`, not `BadgeCheck`.
15. **The breathing room belongs to the primitives.** Header and footer use
    `p-3`, groups use `p-3`, and menus use `gap-1`. Row padding is equal on
    both axes at every size: 8px. Do not
    compensate with one-off specimen wrappers.
16. **The footer pins itself.** `SidebarFooter` carries `mt-auto`, so utilities
    and account controls remain at the panel floor even when a caller omits an
    explicit flex-growing `SidebarContent`.
17. **A collapsible group has three honest zones.** `SidebarCollapsibleGroup`
    renders the title, a disclosure trigger, and an independent
    group action. Only the line toggles `CollapsibleContent`; the action never
    doubles as disclosure. The open/close motion comes from the canonical
    `Collapsible` primitive and its shared `anim-expand` / `anim-collapse` pair.

### Product — wherever you put it

**There is no product family in this repo, and that is the delivered state.**
Several shipped here while the system was being drawn — cloud operations,
back-office, creator campaigns, personal health — and every one of them was
removed, which is the instruction §10 gives anyone lifting this system somewhere
new. Yours goes beside `ui/` and `agent/`, never inside `ui/`.

The shape a product family takes: **stateless** — the page owns selection — and
**composing** base components rather than forking them, so a token change still
reaches it.

What those families proved is kept below, because the rules outlived the code.

**Not one visual value belongs to the family.** The cards were base surfaces,
the status chips `Badge`, the bars `Progress` with a `tone`, the
figures `.type-number-xl`. The two things that did not exist — a tone on the bar,
and a `loading` state on `AlertDialogAction` — were added to the base components
rather than reimplemented in the family. Carry the state model in full in the
component's own doc comment: rest, hover, focus-visible, pressed, loading,
success, error, disabled, empty, with a written reason on each N/A.

**Two shells in two route groups is a real answer, not over-engineering.** A
glance surface is one 448px column, the same shape at every width, no chrome —
right when the screen is three cards read in five seconds, and stretching it to
1200px would put a metre of empty space between a number and its bar. Everything
behind it is a console, and a console uses the complete `Sidebar` composition,
which is what makes it responsive for free: on a phone the primitive renders
itself as an off-canvas `Sheet` behind the header's trigger, on a tablet it
collapses to the 48px icon rail with tooltips, on a desktop it is the full 256px
panel. There is no `useIsMobile` and no width branch in any page — the grids are
`sm:grid-cols-2 xl:grid-cols-4` and `lg:grid-cols-2`, so the same tree renders at
every size and nothing can hydrate differently from what the server drew.

**One trap worth writing down, because a green build hides it.** A recharts
`ResponsiveContainer` reports a min-content width, and a flex or grid child
defaults to `min-width: auto` — so a chart panel pins itself open at the width
it first measured and the whole page scrolls sideways on a phone. Measured at
390px: a 438px panel in a 390px viewport. `min-w-0` on the panel and on the
`ChartContainer` is the fix, and nothing but a narrow viewport will tell you.

**And unhappy paths must be reachable through the product, not through a debug
switch.** Syncing a device that is out of range fails because it is out of range;
a twelve-month view is empty because the account is not a year old; deleting
everything is refused while an export is running. Have each view accept its
loader and its writer as optional props defaulting to the real ones, so a
specimen or a test can hand it a failing one and get the genuine error state on
the genuine component. Nothing is random: a view that fails one time in five is a
view whose error state you cannot get back to.

### Agent — `components/agent/*`

The `AgentWorkspace` — history, header with the avatar, the reply thread with its
run inline, and a composer, composed from Vercel AI Elements — pointed at a
transport the product supplies. Hand-written like `unique`, product-agnostic like
`base`, which is why it is neither. See `docs/agent-workspace.md`.

It is the part of this system most likely to be lifted whole, so the boundary is
enforced rather than assumed: **`core/` imports nothing** — not React, not an
SDK, not a component — and the only things the rest reaches for are `cn` and four
`ui/*` primitives.

Four seams, and everything specific arrives through one of them: `transport`
(what it talks to), `avatar` (what it looks like), `speech` (what it sounds like)
and `toolStates` (what its tools mean). `lib/agent/mock-transport.ts` implements
the first one completely and offline; read it before writing a real transport.

The agent accents with the system: `--agent` is an alias of `--action` (§1.3),
so re-accenting the theme re-accents the agent. Its avatar is in greys, with
`--agent-cube-accent` (also `--action`) as the one knob that recolours all
twenty-six scenes, and its error faces are the destructive hue mixed back
toward the greys.

A transport that also has a **run model** (`core/run.ts` — a plan, effects,
checkpoints, a queue, a handoff) gets the run drawn inline in the reply that
started it. Every control is gated on the matching `TransportCapabilities` flag
AND the method existing, never on one alone — a transport that does not advertise
`plans` gets no plan UI, full stop. The avatar's twenty-six states include six
added for this model (`paused`, `cancelling`, `undoing`, `partial`, `handoff`,
`offline`). See `docs/agent-workspace.md`'s "The run model". AI Elements is
Apache-2.0 (`components/ai-elements/NOTICE.md`); nothing in the family is
site-only, and the registry ships it as the `agent-workspace` block.

Two rules of its own, both about honesty:

1. **Never advertise a capability the transport does not have.** A paperclip that
   means "we sent the filename" must not look like one that means "we sent the
   file" — which is why an `Attachment` carries `delivery` and the transcript
   renders it.
2. **Anything irreversible stops at an approval card**, described in a sentence a
   human can decide on rather than as an action name and a JSON blob.

### Rules

1. **Never fork a base component to make a product one.** Wrap it.
2. **A component leaves `ui/` when it encodes product meaning** — money,
   scarcity, chance, progression — rather than just a shape.
3. **Every product component ships its full state set**, including the unhappy
   ones: sold out, pending, empty, failed.
4. **A compound control reuses the system control; it does not redraw it.** If a
   questionnaire, table or agent surface needs a radio, checkbox, button or
   input inside a larger interaction, compose the shared control or extract its
   visual chassis and mark for both consumers. Copying the same classes into a
   second `<span>` is still a fork: the next size, shadow or animation change
   reaches only one copy. Questionnaire choices therefore share
   `radioControlClassName` / `RadioIndicator` and
   `checkboxControlClassName` / `CheckboxMark` with the base controls while
   retaining the questionnaire package's native input semantics.
5. **Icons only through `Icon`** (`components/ui/icon.tsx`). It forces a size, a
   tone and an accessibility decision. Lucide only — no second icon set, no
   emoji as UI.

   **One carve-out: reactions.** `BubbleReactions` takes emoji, because a
   reaction *is* the emoji — the user picked 🔥 rather than picking "fire", and
   redrawing their choice as a monochrome Lucide stroke changes what they said.
   That is the line: an emoji standing in for an icon is still banned, an emoji
   that is itself the content is not. It stays an exception rather than a
   softening of the rule — the accessible name still carries the meaning
   (`8 reacted with a heart`), so nothing depends on the glyph rendering.
6. **Format currency through one helper**, never inline. A product that formats
   money in nine places formats it nine ways.

---

## 6. Where literals are allowed

One system, split across four files, and only these:

| File | Why |
|---|---|
| `styles/tokens.css` | The two faces, the scales (`@theme static`), the shadcn semantic mapping (`@theme inline`), the neutral scale and ink, both theme blocks, `@layer base` |
| `styles/typeset.css` | Every `.type-*` role and the `.prose` flow |
| `styles/motion.css` | The duration, easing and spring scale (its own `@theme static`), every `@keyframes`, the motion utilities, the reduced-motion block |
| `styles/utilities.css` | The few functional utilities left: `mark-inferred`, the toast, safe-area padding, code and terminal colours, the flow canvas, the reply's markdown, the voice orb |

`app/globals.css` is the entry `components.json` names and nothing else:
`tailwindcss`, `shadcn/tailwind.css`, the four imports above, and the `@source`
exclusions. It is still on the guard's
allow-list, but only because two class-shaped rules cannot tell an import
specifier or a documentation comment from a use — it holds no literal of its
own, and `test/foundation/token-source.test.ts` fails the build if it grows a
`@theme`, `@utility`, `@keyframes` or `.type-*` rule.

**The order of the four imports is load-bearing** and the same test asserts it:
tokens → typeset → motion → utilities. Tokens are declared before typeset and
motion read them, and utilities is last because its unlayered rules exist to
win (trap 5).

These four were one file, `app/globals.css`, until the stylesheet boundaries
were established. Before that there were four of a different kind: three held
shader-recipe data — GPU inputs rather than design tokens, which was a
legitimate exception while the product lived here. The product is gone and the
exception went with it. Adding a file back to this list should feel expensive,
and there is no per-line alternative.

**Nothing else is exempt — including the vendored shadcn components.** They used
to be skipped on the grounds that `npx shadcn add` regenerates them. That
exemption was hiding thirteen real violations in the files a new project
inherits first: Tailwind durations in `sidebar`, `text-[0.8rem]` in `calendar`
and `toggle`, `rounded-[2px]` in `tooltip` and `chart`. The cost of removing it
is that regenerating a component fails the check until it is swept back onto the
tokens, which is the only way to find out that stock values came back.

An arbitrary value that computes from a token — `rounded-[calc(var(--radius)-3px)]`
— passes, because it is still token-driven. So does `rounded-[inherit]`, a
keyword rather than an invented value, and `ring-[1.5px]`, the selection ring
(§3), by its exact spelling.

There is no suppression marker and no exempt file: `scripts/check-tokens.mjs`
has an empty `VENDORED_EXEMPT` set and `isAllowed()` returns false. A value that
genuinely cannot come from a token becomes a token, an asset under `public/`, or
a different implementation — never a marker.

### What the guard checks

| Rule | Catches |
|---|---|
| `hex-colour` / `rgb-colour` | `#7c3aed`, `rgba(…)` |
| `arbitrary-font-size` / `-tracking` | `text-[13px]`, `tracking-[0.1em]` |
| `arbitrary-duration` / `-radius` | `duration-[220ms]`, `rounded-[14px]` |
| `stock-palette` | `bg-red-500`, `border-gray-700` — a second colour system |
| `literal-bw` | `text-white`, `bg-black/40` |
| `state-colour-as-text` | `text-destructive`, and `color: var(--warning)` or `color: var(--action)` — §1.4's `-ink` rule, the one colour rule about a token that *is* ours. The declaration half runs on the `styles/*.css` files too |
| `retired-look` | `rounded-pill`, `shadow-e2`, `type-badge`, `bg-value`, `text-info-ink`, `bg-chart-4`, `glass-*`, `bloom-*`, `foil-*`, `sheen-*`, `glow-*`, `starfield` — the names the reading system removed, with their replacements in the message |
| `stock-duration` | `duration-300` — Tailwind's scale, not ours |
| `foreign-animation` | `animate-bounce` — anything not defined in `styles/motion.css` |
| `composed-typography` | `type-small font-semibold` — the weight belongs in the class |
| `composed-typography-call` | the same pair split across one `cn()`/`cva()` call — a base string setting `data-active:font-medium` and a size variant twelve lines below setting `.type-nav`. Only fires on files already using the scale, so unswept vendored components stay silent and a file enrols itself the moment someone sweeps it. Sizes are **not** matched: §2.2 permits the four aliases |
| `arbitrary-easing` / `-ring` | `ease-[cubic-bezier(…)]`, `ring-[3px]` (`ring-[1.5px]` is the selection ring and passes) |
| `arbitrary-spacing` / `-shadow` | `p-[3px]`, `shadow-[0_0_4px]` — there are two shadows, `shadow-sm` and `shadow-lg` |
| `untokenised-easing` / `-duration` | a raw curve or bare `300ms` in any `animation:` |
| `unverifiable-motion` | an interpolated `animation:` with no `allow-dynamic-motion` |

`check:refs` is the second guard and catches the opposite failure — a class or
`var()` that was named but never defined. Both fail silently in the browser, and
only one of them is about values written by hand.

---

## 7. Accessibility contract

- Focus is always visible and never removed: a 2px `--ring` outline, offset
  2px.
- Every text colour clears AA on the surface it sits on; the colours page
  **measures** this live rather than claiming it. `--subtle-foreground` is
  never text (§1.5).
- Nothing a reader needs is under 12px (§2.3).
- Status and money direction each carry **two or more non-colour signals** —
  a glyph and a label, never a hue alone.
- Icon-only controls require `label` (Icon) or `aria-label` (Button).
- Errors ship `aria-invalid` + a written `FieldError` + `aria-describedby`.
- Progress bars carry `role="progressbar"` and a real value label.
- Destructive actions use `AlertDialog` and state the consequence **in the
  button** — "Sell all for $2,481.00", not "Confirm".
- Swipe always has a tap and keyboard fallback.
- **Hit targets ≥ 44px, with one deliberate exception.** The default `Button`
  is 40px, because it has to sit level with a 40px `Input` and the pair is the
  most common row in the system. Where a control is the *primary* target on a
  touch surface, use `size="lg"` (44px) or `xl` (48px) rather than shrinking the input to
  match. Icon-only controls never go below 40px, and anything at 32px
  (`size="sm"`) belongs in a toolbar beside other small controls, never alone
  as the main action.
- **A control nested inside another control** — a dismiss ✕ on an alert, a clear
  ✕ in an input — is exempt from the 40px floor on its *visual* size, but not on
  its *hit* area. Draw it as small as the composition needs and give it back the
  target with negative margin, then measure: `-my-2` and `-my-3` differ by 2px
  and will silently drift from whatever you intended.

---

## 8. Content style

Short, direct, confident. **Open Pack**, **Sell Selected**, **Request
Withdrawal**, **Claim Reward**.

Never: *Proceed*, *Continue Process*, *Execute*, *Submit Action*.

Write the consequence into destructive buttons, and phrase the cancel option as
the safe choice — "Keep my cards", not "Cancel".

No how-to copy: no "scroll sideways", no "click to …". Controls and states speak
for themselves. Every figure closes with a source line (`type-xsmall
text-muted-foreground`): the run, the stage and what was counted. No em dash in
copy.

---

## 9. Before you claim it works

```bash
npm run verify
```

registry:build → check:tokens → check:rules → check:provenance → check:refs →
check:registry → typecheck → lint → build. All of them, every time.

**That is the floor, not the ceiling.** The guard is good at what it does — no
hardcoded colour, type, spacing, radius, shadow, duration or easing, across
every file in `app`, `components`, `lib` and `hooks` — but there are four
classes of failure it structurally cannot see, and
every one of them has shipped here on a green build.

### 1. Dead references

The guard looks for hardcoded values. It cannot look for references that resolve
to **nothing**, and those fail silently: Tailwind drops unknown classes without
a word, and CSS drops any declaration containing an undeclared variable.

A renamed shadow class once left a button with no shadow at all, and a second
incident took a colour reference down the same way — both passed for weeks.
Specifics in
[`docs/references/rules-rationale.md`](docs/references/rules-rationale.md#dead-reference-incidents).

Cross-check every `shadow-*`, `anim-*` and `var(--*)` you wrote against its
definition, and confirm in the browser — if `getComputedStyle` says `none`, the
class does not exist.

#### The built stylesheet is the only authority on whether a class resolves

The two above were dead because **nothing defined them**. The opposite mistake is
now on record too, and it cost more: two pieces of work were planned, briefed and
half-written to "fix" `data-open:` and six `scroll-fade-*` / `scrollbar-*`
utilities that had never been broken. Both were withdrawn. The reason to write
this down is that a *false* dead-reference report is more expensive than a missed
one — it produces a confident sweep through working code.

**`app/globals.css` is not the whole stylesheet.** Its first two lines are
`@import "tailwindcss"` and `@import "shadcn/tailwind.css"`, and the second
defines things this repo uses and does not declare:

- Nine `@custom-variant`s. `data-open`, `data-closed`, `data-checked`,
  `data-unchecked` and `data-active` each match **both** the `data-state="…"`
  form Radix emits and a bare `data-*` attribute; `data-disabled` matches the
  bare attribute but not `data-state`; **`data-selected` is narrower than
  either** — it is `&:where([data-selected="true"])` and nothing else, so
  `data-selected:` against a bare `data-selected` attribute is silent;
  `data-horizontal` and `data-vertical` match `data-orientation`. So
  `data-open:anim-open` on a Radix element is not a dead variant — it is the
  shim doing its job.
- The whole `scroll-fade-*` and `shimmer-*` families, and `no-scrollbar`.

Tailwind v4 itself supplies `scrollbar-none`, `scrollbar-gutter-stable` and the
`scrollbar-thumb-*` / `scrollbar-track-*` colours (verified in
`node_modules/tailwindcss`, v4.3.3).

So neither of these answers the question, and both were used to conclude that
working classes were dead:

- **`grep` in `globals.css`** answers "is it defined *here*", which is a
  different question from "does it resolve".
- **compiling a bare `@import "tailwindcss"`** omits the project's own two other
  imports, and will report every shimmed variant and both shadcn families dead.

`check:refs` does not close this either, and is not meant to: it validates the
namespaces **we** own (`anim-*`, `press-*`, `.type-*`, `--color-*`, `--shadow-*`,
`--font-*`, and the retired `glow-*` / `bloom-*` / `foil-*` / `sheen-*` /
`glass-*` / `ramp-*`, kept so a leftover reads as dead), which is why it has
never had an opinion about `scroll-fade-*`.

The check is the build:

```bash
npm run build && grep -o '[^{}]*<class>[^{}]*{[^}]*}' .next/static/chunks/*.css
```

Emitted means alive. Absent means dead **or never referenced** — a class Tailwind
never saw is not evidence of anything, so put it on an element first, then build,
then grep. State which of the two you established.

Run against the variant that was reported dead, the build answers outright:

```css
.data-open\:anim-open:where([data-state=open]),
.data-open\:anim-open:where([data-open]:not([data-open=false]))
  { animation: ds-open var(--duration-normal) var(--ease-enter) both }
```

**One qualification, and it cuts the other way: a prose file can put a class in
the bundle.** Tailwind v4 scans every tracked, non-binary, non-gitignored file,
markdown included — so a class *named in a document* is extracted and emitted as
if it had been written on an element. This file's own don't-do-this table was
shipping `.bg-red-500`, `.animate-bounce` and `.duration-300`; a planning note
was shipping the arbitrary `bg-[oklch(from var(--primary) …)]`
that §1 forbids, out of the diff that removed it. `app/globals.css` now carries
`@source not "../**/*.md";` to close that, and the exclusion is what makes
*emitted* mean *referenced from code*. If you reinstate markdown as a source, this
whole check weakens to "someone somewhere typed this string".

### 2. Both themes, in a real browser

Not "it compiles". Open it in both themes — the theme follows the system
setting, so switch the setting or the toggle. Check every foreground on every
surface, the accent mark (it inverts: near-black on light, near-white on dark),
the hairlines (white at 10% on dark), the two shadows, and the ink surfaces,
which are dark in both themes and must stay legible on a light page.

Screenshot both. It is the cheapest proof there is — **when you can get one**.
A browser pane that is not displayed does not composite, and every screenshot
call against it fails; the same freeze makes a mid-transition computed style
unreliable. That is a normal condition here, not a fault. When you hit it,
substitute **structural proof** — box heights across states, computed colour in
both themes, `getAnimations()` rather than a frozen `opacity`, no horizontal
overflow — and say in your report that you measured rather than looked. Do not
claim a visual check you did not make.

### 3. Contrast, measured rather than eyeballed

Two tools, and they are not interchangeable:

- **`useContrast`** in `components/ds/token-swatch.tsx` is a React **hook** that
  takes **token names** — `useContrast("--color-action-ink")`. It reads the live
  stylesheet and re-measures on theme change, so a specimen page can print a
  ratio that cannot go stale. It cannot be called from a console probe.
- **Rasterising** a 1×1 canvas is what you want from a browser probe, for any
  real element, and it is the *only* way to read a `color-mix()` or a blended or
  opacity-composited colour — those compute to `oklab()` and cannot be parsed as
  RGB. A contrast ratio in the millions means you parsed one as RGB.

**Disabled controls are exempt** — WCAG 2.1 SC 1.4.3 excludes text that is part
of an inactive component, so a disabled button's low ratio is expected and is
not a defect to chase. Check instead that disabled reads as clearly different from
enabled, and that any *active* helper or error text beside it still clears AA.

A colour from `color-mix()` or under a blend mode has to be **rasterised** to be
read: it computes to `oklab()`, which cannot be parsed as RGB. Paint it into a
1×1 canvas and read the pixel.

### 4. Reduced motion

Turn it on and look. The blanket rule collapses animations to a single frame,
which is right for most of them — but any keyframe that *ends* at `opacity: 0`
freezes to nothing and needs handling of its own (§4, Rules 3).

### Then report honestly

Distinguish **measured** from **looked at** — both are legitimate, conflating
them is not. Name what you did not check. Never state a contrast ratio you did
not compute: this system's premise is measured-not-asserted, and a confident
wrong number does more damage than an admitted gap.

> Agents: the `elattar-uiux-design` plugin (`plugins/elattar-uiux-design/`)
> carries this gate plus the ordered workflow that leads up to it. Use it before
> building any UI.

---

## 10. Taking this into another project

This system is meant to be lifted. What to change, in order:

1. **The four files under `styles/` are the whole system.** Colour, type,
   radius and shadow live in the `@theme static` block at the top of
   `styles/tokens.css`; motion lives in the `@theme static` block at the top of
   `styles/motion.css`. `styles/typeset.css` holds the type roles and
   `styles/utilities.css` the sanctioned effects. `app/globals.css` is the entry
   that imports the four in that order and holds nothing else — see §6. Rebrand
   by editing token *values* — never by editing components. **Re-accenting is
   three lines per theme block**: `--action`, `--action-foreground` and
   `--action-ink` in `:root, .light` and in `.dark` (§1.3).
2. **Keep the token names.** They are shadcn's, plus a small set of our own:
   the `--action*` accent, `--success` / `--warning` and the three `-ink` text
   forms, `--subtle-foreground`, `--chart-track` and the `--ink-*` instrument
   surface. A component reads `bg-card`, not `bg-neutral-900`, so a retheme is
   one file. Copy `public/fonts/` (both Geist faces and `OFL.txt`) with it.
3. **`npm run check:tokens` is the contract.** Nothing is exempt — see §6. Run
   `npm run verify` before claiming anything works.
4. **There is no product family left to delete.** That step is already done —
   `components/ui/*`, `components/agent/*` and the foundations are all generic
   and travel as-is. Add your product's own family beside them and keep it out
   of `ui/`.
5. **The one rule in §0 is the system** — nothing is hardcoded, everything comes
   from a token. Drop it and this stops being a design system and becomes a
   folder of components. (`AGENTS.md` expands it into seven non-negotiables for
   day-to-day work; they are all that rule applied to a different axis.)

> **`npx shadcn add` will fail `check:tokens`.** That is deliberate. Stock shadcn
> is not on this spacing scale, this type scale, or this motion scale, and a
> regenerated file quietly reintroduces all three. Sweep it back onto the tokens
> before committing — §3 lists the values it gets wrong most often.

Two real incidents where a selector-level regression passed every guard, and
the outstanding measured-number decisions that a future rebrand must
re-derive rather than assume, are recorded in
`docs/references/rules-rationale.md` rather than here — that history is worth
keeping but is not itself a rule to enforce.

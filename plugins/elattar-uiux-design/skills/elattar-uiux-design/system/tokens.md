# Tokens

**Read real values from the project's token CSS** (`run.mjs config` prints where it is), never from this file. This file names the roles and the rules; the CSS holds the numbers.

## The two rules everything serves

| Rule | Meaning |
|---|---|
| Nothing is hardcoded | No hex, no `rgba()`, no `text-[13px]`, `tracking-[0.1em]`, `rounded-[14px]`, `duration-[220ms]`. Colour, type, radius, spacing and motion come from tokens. The only exception is the token files themselves. Enforced by `tokens`. |
| One vocabulary, and it is shadcn's | Page `--background`, container `--card`, fill `--muted`, hover surface `--accent`, text `--foreground` / `--muted-foreground`, hairlines `--border` / `--input`. Never invent a parallel name for a value that has one. |

## The look: the reading system

Geist, the shadcn neutral scale, one accent, three signal hues and an ink instrument surface. Per-component class recipes: the project's `docs/reading-system.md`. Eight principles shape every part:

1. **Space and fill, never lines.** No separator, `hr`, row rule or bordered card, callout, code block or table. Groups are gaps plus filled surfaces (`bg-muted`, `bg-background` on `bg-muted`). A line survives only as the focus ring, the dashed inferred mark and the 1.5px selection ring (`ring-[1.5px]`).
2. **Grey first, colour for signal.** Green = done or better, amber = alert, red = harm. No other hue: no info hue, no value hue, no brand gradient.
3. **The accent is `action`.** Every accent mark goes through it; never `bg-foreground` or `bg-primary` for an accent mark.
4. **Dashed means inferred.** `mark-inferred` is the only dashed mark.
5. **12px is the floor.**
6. **No mono.** Geist for every label, number and caption, tabular figures; `type-code` only for code samples.
7. **Slow, smooth motion.** No overshoot, squash, press-shrink, glow or shimmer on surfaces.
8. **Every grey is readable.** Text is `text-foreground` or `text-muted-foreground`; `subtle-foreground` is graphics only.

## Colour roles

| Group | Tokens | Use |
|---|---|---|
| Surfaces | `--background` `--card` `--popover` `--muted` `--accent` (hover fill) `--secondary` (= muted) | the page, panels, fills |
| Text | `--foreground` `--muted-foreground` | every word |
| Graphics only | `--subtle-foreground` | markers, bullets, dashed marks; never text |
| The accent | `--action` `--action-foreground` `--action-ink`; `primary` and `agent` alias it | the primary button, selection, active marks, meters, checked controls |
| Lines (rare) | `--border` `--input` `--ring` | the focus ring, a checkbox's off hairline |
| States ×3 + ink | `--destructive` `--success` `--warning`, each with `-ink` | status |
| Charts | `--chart-1` `--chart-2` `--chart-3` (three greys by weight) `--chart-track` | series and the empty part |
| Ink (always dark) | `--ink-bg` `--ink-surface` `--ink-raised` `--ink-fg` `--ink-muted` `--ink-faint` `--ink-signal` `--ink-success` `--ink-warning` | tooltips, code, instrument figures |

- **One accent, named for its role.** `bg-action text-action-foreground` for a fill with its own label; `bg-action-ink` / `text-action-ink` for a bare mark or glyph. Re-accenting is three lines per theme block (`--action`, `--action-foreground`, `--action-ink`). Every Tailwind hue scale is rejected.
- **Only `-ink` carries text.** `text-success-ink`, `text-warning-ink`, `text-destructive-ink`, `text-action-ink`. Each `-ink` is the hue mixed 72% (amber 62%) toward the foreground. Never `text-destructive` or `color: var(--warning)`. Fills and tints keep the raw hue: `bg-success/14`, `bg-destructive/8`.
- **A mark with no foreground of its own** (progress fill, slider range, tab rule) is judged against its track like text (3:1 minimum).
- **Charts are three greys and a track.** Signal hues only for harm and better. A fourth series is a different chart, never a fourth hue.
- **Money out is never red.** Red means harm. A purchase or withdrawal is plain text with a sign and an outgoing arrow; money in may take `text-success-ink`. A metric moving the wrong way is plain text too; red is only for a reading outside its band.
- **Light and dark are both complete** and follow the system setting (`.dark` on `<html>`). Test both. No component carries a `dark:` variant.
- **Never convey state by colour alone**: pair with a shape, icon or text.
- **Removed, never to return:** the value ramp, `info`, `chart-4/5`, `action-bright/dark`, `glass-*`, `bloom-*`, `foil-*`, `sheen-*`, `glow-*`, `ramp-chip`, `aurora-*`, starfield, page glow. The `tokens` check's `retired-look` rule fails on any of them.

## Type: 22 roles, two faces, one size each

Geist sets every word and number; Geist Serif sets the page title only; monospace is for code samples only. The scale does not change with the viewport. A role owns shape (family, size, line height, weight, tracking, and for `type-label` its uppercase); colour and opacity belong to the component. Never hand-roll a size, and never write `uppercase`: use `type-label`.

| Group | Roles (`.type-*`) | Face |
|---|---|---|
| Page title | `title` (48/52, 400, once per page) | Geist Serif |
| Headings | `display` `h1` `h2` `h3` (the takeaway) `h4` `h5` (Large 18) | Geist |
| Text | `lead` `body` (16/28) `small` (14/400) `nav` (14/500) `control` (14/500, by control size) `cta` (14/600) `xsmall` (12, the floor) `label` (12/500 uppercase 0.05em) | Geist |
| Ids and code | `identifier` (Geist, tracked, tabular) · `code` (monospace) | |
| Figures | `number-sm` `number-base` `number-md` `number-lg` `number-xl` | Geist, tabular |

Each role is also a `--text-*` / `--leading-*` token pair (`text-body`, `leading-body`) for a class string.

## Spacing, radius, elevation

| Scale | Ladder | Rule |
|---|---|---|
| Spacing | 4px base: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 | Space grows with the level of the group: 96 between sections, 20 between paragraphs, 8 inside a group. Half-steps (2, 3, 6, 7, 10, 14, 18) are legal inside one component only. Anything under 2px is a mistake. Stacked type declares its own `gap-*`. |
| Layout | rail 240 · reading column 44rem · rail 240 · header 56 | one reading column, about 70 characters a line |
| Radius | `sm` 6 · `md` 8 · `lg` 10 · `xl` 14 · `2xl` 18 · `full` | small parts sm; icon buttons, menu items md; inputs, rows, tiles lg; cards, callouts, popovers, code xl; figures, dialogs, nodes 2xl; buttons, badges, segmented controls, avatars full. `rounded-pill` is gone. |
| Shadow | `shadow-sm` · `shadow-lg` — the only two | sm: a thumb or a node off its fill. lg: popover, tooltip, menu, dialog, toast, ink figure. Most surfaces have none; buttons, badges and inputs are flat. |
| Safe area | `pt-safe` … `p-safe` | only on something touching the display edge; never stacked with a `p-*` on one element |

## Motion scale

Names and roles only; values live in the token CSS. Continuity rules, `motionPhases` and the stay-mounted recipe: [motion.md](motion.md).

| Duration | Role | Easing | Role |
|---|---|---|---|
| `fast` | hover colour | `ease-enter` | everything that arrives or changes: the one ease-out |
| `normal` | state change: open, select, toggle | `ease-move` | travel and loops |
| `slow` | data change, the on-this-page marker | | |
| `display` | an entrance, the first paint of a figure | | |

`--duration-tick` staggers list rows. No overshoot anywhere: every spring has bounce 0, and nothing shrinks or rises on press. Only signals loop (live dot, spinner, caret, skeleton, a changed node's ring, flow along a wire). Honour `prefers-reduced-motion`; no information may exist only in an animation; never flash.

## Product meaning lives outside `ui/`

`components/ui/*` is generic chassis. A component that encodes money, scarcity, chance or progression moves out into a product family beside `ui/`. Wrap base components, never fork them. Format currency through one helper. Every product component ships its full state set ([states.md](states.md)).

## Component-owned values

A value no token covers, that the user or the design requires, belongs to the component it lives in. Never to the page, never as a bare literal.

| Step | Rule |
|---|---|
| 1 | Use a system token. If none fits, ask (SKILL step 4). |
| 2 | After a yes, declare the value **once**, as a custom property on the component's root: `--<component>-<purpose>`. `<component>` is the file's base name in kebab-case (`index.tsx` uses its folder). |
| 3 | Put `/* owned: <why>, approved <date> */` on the line directly above (`{/* owned: … */}` in JSX). |
| 4 | Inside the component, read it only through `var(--<component>-<purpose>)`. |
| 5 | No other file reads it. When a second component needs the same value it stops being owned: ask to promote it to a system token. |

Two spellings are recognised:

```tsx
{/* owned: track height from the design, approved 2026-10-11 */}
<div className="[--meter-track:13px] h-(--meter-track)" />

/* owned: track height from the design, approved 2026-10-11 */
const style = { "--meter-track": "13px" };
```

A value built from tokens (`var(--x)`, `--spacing(4)`, `theme(…)`) is an alias, not an invented literal: it needs no comment. A literal anywhere else still fails as today.

| Rule | Fires when |
|---|---|
| `owned-value-unmarked` | a `--<component>-*` declaration has no `owned:` comment above |
| `owned-value-leak` | a file other than the declaring one reads the property |
| `owned-value-reused` | the same literal is owned by two or more components: promote it to a token |

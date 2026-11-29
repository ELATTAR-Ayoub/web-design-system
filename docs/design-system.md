# Elattar's Design System — Orientation

Short on purpose. [`RULES.md`](../RULES.md) is the law and the `/design-system`
pages are the living proof of every rule in it; this file only tells you where
things are and which three ideas explain the rest.

> This document used to restate the token tables inline. It had drifted — it
> listed `--color-rarity-*` tokens that no longer existed and a `--card` hex that
> no longer matched the stylesheet. Restating a value is how documentation starts
> lying, which is the exact failure the whole system is built to prevent, so the
> tables are gone. Read the tokens where they are defined, or open
> `/design-system/colors`, which measures them out of the live stylesheet.

## Where things are

| Path | What |
|---|---|
| `styles/tokens.css`, `styles/typeset.css`, `styles/motion.css`, `styles/utilities.css` | **The system.** The two Geist faces, colour, radius, the two shadows and layout tokens; the 22 type roles; durations, easing and named animations; the few functional utilities. The only files allowed literals. |
| `app/globals.css` | The entry `components.json` names. Imports the four files above, in that order, and holds nothing else. |
| `app/design-system/docs/*` | The rendered guides — introduction, installation, CLI, registry, skills, changelog. Theming and Typeset now use the full foundation pages at `/design-system/colors` and `/design-system/typography`; the former primer URLs redirect there. |
| `components/ui/*` | shadcn primitives on Radix, restyled through tokens only, plus `icon.tsx` and `icon-swap.tsx` |
| `components/agent/*` | A complete AI console — transcript, composer, avatar, voice. Product-agnostic. |
| `components/ds/*` | The documentation site's own chrome: nav, page kit, token swatches, theme toggle, logo |
| `lib/agent/mock-transport.ts` | A working `AgentTransport` with nothing behind it. The reference implementation. |
| `lib/ds/nav.ts` | Single source of truth for the design-system tree, including the `docs` group |
| `scripts/check-tokens.mjs` | The guard. Fails the build on any hardcoded value. |
| `scripts/validate-docs.mjs` | Checks nav/link/command integrity and regenerates `public/llms.txt`. |

## The three ideas

The look is **the reading system** (`reading-b.html`, translated into class
recipes in [`reading-system.md`](reading-system.md)): Geist, the shadcn neutral
scale, one accent, three signal hues and an ink instrument surface.

### 1. Grey first, one accent, named for its role

Every surface and every word is a grey from the shadcn neutral scale, with zero
chroma. Green means done or better, amber means alert, red means harm; nothing
else gets a hue. Anything that *accents* — the primary button, the selected
item, the filled meter — reads `--action`, and `primary` and `agent` are aliases
of it. Re-accenting the whole system is three lines per theme block
(`--action`, `--action-foreground`, `--action-ink`), because no component names
a hue and none uses `--foreground` for an accent mark.

This is the difference between a rebrand costing six lines and costing seven
hundred. If you take one idea from this system, take this one.

### 2. Ink, not raw hues

A state hue is chosen as a fill, and the fill is not legible as copy. Its text
form `-ink` is the hue mixed toward the foreground (72%, amber 62%), so it reads
in whichever theme it is in. A component never chooses: it writes
`text-success-ink`, and the theme block answers. This one indirection is why
both themes work without a `dark:` variant in a single component.

### 3. Measured, not asserted

`/design-system/colors` reads every value out of the live stylesheet and
computes every contrast ratio at runtime, in whichever theme you are looking at.
Nothing on it is typed by hand, so it cannot disagree with the stylesheet — and
when you flip the theme it re-measures.

Documentation that restates a value drifts. Documentation that reads the value
cannot.

## Two themes

Both are complete, and the theme follows the reader's system setting:
`next-themes` sets `.dark` on `<html>`; `:root` is light. Dark is the greys
walked to the other end of the scale, plus three things that genuinely change,
all handled in `styles/tokens.css` so no component carries a variant:

- **The accent inverts** — near-black on light, near-white on dark.
- **Lines become light** — `--border` is a grey on light and white at 10% on
  dark.
- **Shadows get heavier** — the two elevations are a few percent of black on
  light and 40–50% on dark.

The ink surface (tooltips, code, instrument figures) is dark in both.

## Before you claim it works

```bash
npm run verify
```

`registry:build` → `check:tokens` → `check:rules` → `check:provenance` →
`check:refs` → `check:registry` → `typecheck` → `lint` → `build`. All of them, every
time.

**`npx shadcn add` will fail `check:tokens`, and that is deliberate.** Stock
shadcn is not on this spacing scale, this type scale or this motion scale. A
regenerated file quietly reintroduces all three, and a failing build is how you
find out.

The `data-open:`, `data-closed:` and `data-active:` variants in `components/ui/*` only
resolve because `app/globals.css` imports `shadcn/tailwind.css`, which registers them as custom variants.

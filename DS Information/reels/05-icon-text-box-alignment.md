# 05 — Stop centering icons with `align-items: center`: the icon + text box

- **Source:** https://www.instagram.com/ariakitjs/reel/DgJCtjkCLIQ/ (posted 2026-11-24, 95 s, 416 likes)
- **Caption:** "Stop centering icons with align-items: center. Here's how to build a flexible box that perfectly aligns icons, text, and the box itself at any size, using CSS and a little math."
- **How this was read:** 16 frames. All code and measurement labels are legible. No audio.
- **Builds on:** [08 — button optical padding](08-button-optical-padding-math.md), the same `--px` formula.

## The component

A callout, toast or list row: an icon, then text that may wrap to several lines ("Your changes are saved as a draft.").

## Step-by-step

### 1. `align-items: center` ✕ "Not on the first line"

```css
.box { --py: 0.75em; display: flex; align-items: center; gap: var(--py); padding: var(--py); }
```

When the text wraps to 3 lines, the icon centres on the whole block, 24 px below the first line. Icons belong to the **first line**.

### 2. `align-items: start` ✕ still off (by 4 px)

The icon's top aligns with the line box's top, but a 16 px icon in a 24 px line sits 4 px high.

### 3. Hard-coded `margin-top: 4px` ✓ at 16 px, ✕ "Wrong at this size" at 24 px

A magic number only works for one icon size.

### 4. Centre the icon in the first line box, at any icon size ✓

```css
.icon {
  --size: 24px;
  width: var(--size);
  height: var(--size);
  margin-block: calc((1lh - var(--size)) / 2);
}
```

`(1lh − size)/2` centres the icon vertically inside one line box. The result is "✓ On the first line" for any `--size`, at any box width (shown resized to 143 × 120 with 4 lines).

### 5. Applying the same to `margin-inline` ✕ "Closer to the side"

With `margin-inline: calc((1lh - var(--size)) / 2)` as well, the icon gets 16 above but only 12 on its sides. The box uses `padding: var(--py)` all around, and text has half-leading above it but none at its sides.

### 6. Single-line case shows the text problem ✕ "Text is closer to the side"

On one line the text sits 18 from the top (py plus half-leading) but only 12 from the right edge.
**Fix:** derive horizontal padding (the reel 08 formula):

```css
.box {
  --py: 0.75em;
  --px: calc(var(--py) + (1lh - 1cap) / 2);
  display: flex;
  align-items: start;
  gap: var(--py);
  padding: var(--py) var(--px);
}
```

The result is "✓ Same space on each side": 18 / 18.

### 7. Now the icon is too far from the edge and the text ✕ (22 / 22 vs 16)

Horizontal padding grew to `--px`, so the icon needs a *negative* inline correction.

### 8. Final icon rule: `margin-inline` uses `cap`, not `lh` ✓

```css
.icon {
  --size: 1lh;                                          /* or 1.25em, 16px … any size works */
  width: var(--size);
  height: var(--size);
  margin-block:  calc((1lh  - var(--size)) / 2);        /* centre in the first line box */
  margin-inline: calc((1cap - var(--size)) / 2);        /* optical horizontal correction */
}

.box {
  --py: 0.75em;
  --px: calc(var(--py) + (1lh - 1cap) / 2);
  display: flex;
  align-items: start;
  gap: var(--px);
  padding: var(--py) var(--px);
}
```

Why it works: the icon's horizontal distance to the edge is `px + (cap − size)/2 = py + (lh − size)/2`, which is exactly its vertical distance to the edge (`py + margin-block`). So:

- "✓ Same space at each size": icon 24 → 12 / 12 / 12, icon 20 → 14 / 14 / 14
- "✓ Same space at each padding": `--py: 0.6em` → 12 around the icon, 16 around the text
- "✓ Same space at each width": wrapping to 3 lines keeps 14 / 14 / 14 around the icon on the first line

### 9. Payoff: "Centered at each size"

A stacked feed of rows sharing one vertical timeline line: a check icon with 2-line text, an avatar "M" with "Maya shared a file", and a small green dot with "Synced just now". **Icons of different sizes all centre on the same vertical axis**, because each is centred on the first line and corrected by the same formula. The connecting line passes through every marker's centre.

## Rules to take into a design system

1. **Never `align-items: center` for icon + text rows that can wrap.** Use `align-items: start`, then centre the icon in the first line with `margin-block: calc((1lh - size) / 2)`.
2. Icon horizontal correction: `margin-inline: calc((1cap - size) / 2)`. Together with derived `--px`, the space around the icon is equal on all sides.
3. Box padding: `--py` is the decision, and `--px = py + (1lh − 1cap)/2` is derived. Use `gap: var(--px)`.
4. Icon size is free (`1lh`, `1.25em`, `16px`). Alignment never needs a magic number.
5. Leading markers (icons, avatars, status dots) share one centre axis across rows, so timelines and feeds line up.
6. Viewer tip worth adopting: `text-wrap: pretty` on toast and callout text.

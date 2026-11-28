# 08 — Button padding with CSS math: optical, not numeric, equality

- **Source:** https://www.instagram.com/ariakitjs/reel/DgDQ5J-iddN/ (posted 2026-11-22, 64 s, square video)
- **Caption:** "Fixing a button with CSS and Math."
- **How this was read:** 11 frames. Code and measurements on screen are fully legible. No audio. This is the **foundation** that reel 02 (pill buttons) builds on, so read this one first.

## Step 1: the usual button

```css
button {
  font-size: 16px;
  line-height: 1.5;
  padding: 8px 16px;
}
```

It looks fine at 16 px.

## Step 2: it breaks when the font size changes

Change `font-size: 32px` and the padding stays `8px 16px`. The measurement overlay shows the vertical space is now **8 (padding) + 12 (half-leading above the glyphs) = 20**, against 16 horizontally. The on-screen label reads **"20 ≠ 16"**. The text looks squashed sideways.

The hatched region is the gap between the **line box** (`1lh`) and the **cap height** (`1cap`). Vertically, the visible empty space around capital letters is `padding + (1lh − 1cap)/2`, not just the padding.

## Step 3: em units fix scaling, not balance

```css
button { font-size: 19px; line-height: 1.5; padding: 0.5em 1em; }
```

Now it scales, but at 19 px the visible vertical space is 10 + 7 = **17** against 19 horizontally. Still unequal. Back at 16 px: **"14 ≠ 16"**.

## Step 4: derive horizontal padding from vertical, plus half-leading

```css
button {
  font-size: 16px;
  line-height: 1.5;
  --py: 0.5em;
  --px: calc(var(--py) + (1lh - 1cap) / 2);
  padding: var(--py) var(--px);
}
```

- At 16 px: the vertical space is 8 + 6 = 14 and horizontal is 14. **"14 = 14"** ✓
- At 30 px: 15 + 12 = 27 and 27. **"27 = 27"** ✓. It holds at any size and any line-height. The line-height is scrubbed live in the video and stays equal.

`--px` is no longer a separate design decision. It's *derived*, so the visible space around the text is the same on all four sides.

## Step 5: add a trailing icon

```css
button {
  /* …as above… */
  gap: var(--px);
}
.icon { width: 1lh; height: 1lh; }
```

The icon is `1lh` tall, so it fills the line box with **no** half-leading around it. Its distance from the top edge is 8 (`--py`), but from the side edge it's 14 (`--px`). On screen: **"8 ≠ 14"**. The icon looks pushed inward.

## Step 6: pull the icon back with a negative inline margin

```css
.icon {
  width: 1lh;
  height: 1lh;
  margin-inline: calc(var(--py) - var(--px));  /* negative: −6 px at 16 px */
}
```

- Icon to edge: `px + (py − px) = py` = **8**
- Icon to text: `gap + (py − px)` = `px + py − px` = **8**
- On screen: **"8 = 8"**, and the icon sits 8 px from every neighbour.

Because `margin-inline` sets both sides, one rule fixes both the edge and the gap. The text keeps its full `--px` on the side without an icon.

## Result: three buttons, one rule set

`Next` · `Next →` · `→` (icon only) all come from the same CSS. Changing `--py: 0.7em` scales every variant together. The icon-only button becomes a perfect square, since `py` is on all sides.

## Comment worth noting

A viewer warned that per-element `calc()` with `lh` and `cap` costs layout work on every row in long lists. It probably doesn't matter for buttons, but it's a reason to resolve the values once on a token or component root, not inside thousands of list rows.

## Rules to take into a design system

1. **Only `--py` is a design decision.** Horizontal padding is derived: `--px = py + (1lh − 1cap)/2`.
2. Use `em` for padding so it scales with font size, and `lh` for icon size so icons fill the line box exactly.
3. Use `gap: var(--px)` between items, so text-to-text spacing matches text-to-edge spacing.
4. Icons get `margin-inline: calc(var(--py) - var(--px))` so they sit `--py` from every edge and neighbour.
5. Size a component variant by changing `--py` only.
6. The check: visible space around the glyphs is equal on all four sides at every font size and line-height.

# 01 — Pill buttons: concentric icon + optical end padding

- **Source:** https://www.instagram.com/ariakitjs/reel/DgQdaYhCFeA/ (posted 2026-11-27, 112 s)
- **Caption:** "You (and Claude) have been styling pill buttons wrong all along … Round ends steal space from the text and push the icon off-center. Here's the CSS that fixes both, with a bit of π."
- **How this was read:** 17 frames sampled across the full video. Audio (AI voiceover) was not captured, so everything below comes from on-screen code, annotations and the caption. Lines marked *(inferred)* were partly typed on screen or reconstructed from the measurements shown.

## The problem

The naive pill button:

```css
button {
  --py: 0.5em;
  --px: 1em;
  --r: 999px;
  padding: var(--py) var(--px);
  gap: max(var(--py), var(--px) - (1lh - 1cap) / 2);
  border-radius: var(--r);
}
```

Measured in the video at the default size: 16 px padding left, 10 px gap, 16 px padding right. Two defects are called out on screen:

1. **"Off-center"**: the leading icon sits inside the round cap, but it is *not concentric* with the cap's circle. The inset from the icon to the curve is 16 horizontally and 8 vertically.
2. **"Optical space 12, not 16"**: on the text side, the semicircle cuts the corners away. Averaged over the height ("space at each height"), the empty space between the text and the edge is only about **12**, not 16. The text looks crammed against the end.

## Fix 1: make the icon concentric with the cap

```css
.icon {
  width: 1lh;
  height: 1lh;
  margin-inline-start: calc(var(--py) - var(--px)); /* negative: pulls icon into the cap */
}
```

- Sizing the icon to `1lh` (one line-height) makes it exactly as tall as the text line, so the vertical inset is `--py`.
- A negative start margin of `py - px` shrinks the horizontal inset from `px` to `py`.
- Result on screen: **"✓ Concentric — 8 all around"**. The icon circle and the button's end circle share a centre.

## Fix 2: give the text end back the area the curve stole

The round end removes the area between an `r × r` corner square and its quarter-circle, which is `r² (1 − π/4)`. Spread that lost area evenly over the cap's height and add it back as width:

- On-screen label: **"same area — r × (1 − π/4) = 4"** (r = 18 px gives 18 × 0.2146 ≈ 3.9 ≈ 4 px).
- After the fix, the measured end padding is **20 px**, and the annotation reads **"✓ Optical space 16"**, matching the 16 px used everywhere else.

To make that math possible the radius must be a real number, not `999px`:

```css
button {
  --py: 0.5em;
  --px: 1em;
  --pill: calc(var(--py) + 0.5lh);  /* true half-height of the button */
  --r: var(--pill);                 /* was 999px */
  padding: var(--py) var(--px);
  gap: max(var(--py), var(--px) - (1lh - 1cap) / 2);
  border-radius: var(--r);
}

.label {
  --edge: calc(var(--r) * (1 - pi / 4) * var(--r) / var(--pill));
}
```

Why `* var(--r) / var(--pill)`: the corner's lost area is `r²(1 − π/4)`, and it is spread over the half-height `--pill`. When `--r == --pill` (a full pill) this simplifies to `r(1 − π/4)`. When `--r` is smaller (a rounded rectangle), the correction shrinks automatically, reaching 0 at `--r: 0`. One formula covers every radius.

## Fix 3: make it direction-agnostic with an `--edge` contract

Later in the video the margins are generalised so the icon can sit on either side:

```css
.icon  { width: 1lh; height: 1lh; --edge: calc(var(--py) - var(--px)); }
.label { --edge: calc(var(--r) * (1 - pi / 4) * var(--r) / var(--pill)); }

button > :first-child { margin-inline-start: var(--edge); } /* (inferred: typed partly on screen) */
button > :last-child  { margin-inline-end:   var(--edge); } /* (inferred) */
```

Each child declares *how it wants to meet the button's edge*. The button applies it to whichever child ends up first or last. Swapping icon and label order (shown at 83–97 s) keeps both fixes: "✓ Optical space 16" and "✓ Concentric — 8 all around".

## It scales

Changing only `--py: 0.7em; --px: 1.5em` gives **"11 all around"**, a gap of 18, a measured end of 29 and an optical average of **24** (= px). Every relationship holds because nothing is a magic number.

An icon-only button (no label) is just the icon with **"8 all around"**: a perfect circle, concentric.

## Supporting details

- **`gap: max(var(--py), var(--px) - (1lh - 1cap) / 2)`**: the icon-to-text gap is at least `--py`. Otherwise it is `px` minus the half-leading `(1lh − 1cap)/2`, because cap-height text already carries visible empty space above and below, which reads as extra gap. So the gap is optically equal to the padding, not numerically equal.
- **Units used:** `em` for padding (scales with font size), `lh` for the icon and the pill height (locks to the line box), `cap` for optical text height, and the CSS `pi` constant inside `calc()`.
- **Browser support:** `lh`, `cap` and `pi` inside `calc()` need recent engines. Check support or provide fallbacks before shipping.

## Audience pushback (from comments, worth knowing)

Several viewers said the "correct" version looks like it has *more* padding on the right when viewed at 1:1 without the redlines. Treat the π correction as a principled starting point and confirm it by eye at real size. Some designers prefer a smaller factor.

## Rules to take into a design system

1. Never use `999px` for pills. Derive the radius from the real half-height (`py + 0.5lh`) so other math can use it.
2. An icon at a rounded end should be concentric with the curve: inset equals `--py` on every side.
3. Text at a rounded end gets extra end padding of `r²(1 − π/4)/pill` to restore optical balance.
4. Children declare an `--edge`, and the container applies it to `:first-child` and `:last-child`. Layout then survives reordering and RTL (logical `inline-start/end` properties).
5. Size icons in `lh`, not px, so they track the text's line box.
6. Gaps are optical: subtract half-leading `(1lh − 1cap)/2`.

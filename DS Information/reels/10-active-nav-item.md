# 10 — Active nav item: making "you are here" visible to everyone

- **Source:** https://www.instagram.com/ariakitjs/reel/Df5keXnClXV/ (posted 2026-11-18, 58 s)
- **How this was read:** 8 frames plus the caption. No audio. The video scores each attempt with a circular **visibility gauge (0–100)**. Those scores are quoted below.

## Caption (the argument in one list)

- 🌓 Low-contrast background: hard to spot.
- 🔤 Heavier font weight: helps, but easy to miss.
- 🌗 More contrast: still not enough for low vision.
- 🍫 Add a high-contrast bar. → On the right it fights the scrollbar. ← On the left it blends into the bezel.
- 🚀 Fix: add room on both sides of the bar.

## Step by step (frames)

The setting is a light-theme sidebar (Home, Inbox, Reports, Team, Calendar, Documents) with "Inbox" active, viewed through a magnifier on a grid.

| Step | What changes | Gauge |
|---|---|---|
| 1 | Active item has only a very faint background (dashed outline marks the item) | low |
| 2 | Active label becomes **bold**, faint background | **34** |
| 3 | Darker grey background, bold label, and the **icon switches to its filled variant** | **61** |
| 4 | High-contrast vertical bar on the **right** edge of the item | **52** (worse) |
| 5 | Same bar, shown next to the panel's scrollbar: **"✕ Blends with the scrollbar"** | **55** |
| 6 | Bar moved to the **left** edge, flush with the screen/device bezel (a thick dark frame) | **82** |
| 7 | Left bar with **a gap on each side**: inset from the bezel *and* from the item background. **"✓ A gap on each side"** | **100** |
| 8 | Final: left bar with gaps, grey background, bold label, filled icon, and the panel scrollbar on the right no longer competes | **100** |

## Why each fails

- **Background tint only:** the difference is under a contrast threshold most people notice, especially on bright or low-quality screens.
- **Weight only:** bold vs regular is a small shape change, easy to miss when scanning.
- **More background contrast:** better, but low-vision users and some colour-vision deficiencies still struggle with a fill-only signal.
- **Right-side bar:** sidebars scroll, and a vertical bar on the right reads as part of the scrollbar.
- **Left bar touching the edge:** on devices with dark bezels, or in fullscreen, a dark bar flush with the edge merges into the bezel.

## The fix

A **high-contrast indicator bar on the inline-start side, separated by a gap on both sides**: from the container edge and from the item's background. A gap makes any shape readable against any neighbour, because the shape's outline is always surrounded by the background colour.

Combine redundant cues: **background + weight + filled icon + bar**. No single cue carries the state alone.

## Implementation sketch

```css
.nav-item[aria-current="page"] {
  background: var(--nav-active-bg);
  font-weight: 600;
  position: relative;
}
.nav-item[aria-current="page"]::before {
  content: "";
  position: absolute;
  inset-block: 25%;
  inset-inline-start: calc(-1 * (var(--bar-gap) + var(--bar-w)));  /* sits outside the item bg */
  inline-size: var(--bar-w);
  border-radius: var(--bar-w);
  background: var(--nav-active-bar);  /* high contrast: ink, not accent tint */
}
/* the list reserves room so the bar never touches the container edge */
.nav { padding-inline-start: calc(var(--bar-gap) * 2 + var(--bar-w)); }
```

Pair it with an icon set that has outline and filled variants, and swap to the filled one on `aria-current`.

## Rules to take into a design system

1. A selected or current state must survive low vision: use at least two independent cues (fill and shape), plus weight or icon fill.
2. Put indicator bars on the **inline-start** side, never next to a scrollbar.
3. Indicators never touch an edge. Leave a gap on both sides so the shape separates from bezels, backgrounds and neighbours.
4. Use the filled icon variant for the active item.
5. Mark the current page with `aria-current="page"`, and style from that attribute so the visual state and the accessible state can't drift apart.

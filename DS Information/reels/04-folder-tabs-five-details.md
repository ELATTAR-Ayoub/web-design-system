# 04 — Folder tabs: 5 details, one per slide (carousel)

- **Source:** https://www.instagram.com/ariakitjs/p/DgQKpAKllsN/ (posted around 2026-11-27 — page showed "2 days ago"; carousel of 7 slides, each a short video)
- **Caption:** "Folder tabs are easy to draw and hard to get right. Every curve depends on another one."
- **Companion to:** [12 — tabs folder shape](12-tabs-folder-shape.md) and [11 — scrollable tabs](11-scrollable-tabs.md). This carousel states the rules from those reels explicitly, so **treat its slide text as authoritative**.
- **How this was read:** one frame per slide, with the slide text quoted closely. No audio.

## 01 / 05: The folder glides

> The selected tab is a folder with a round curve at its foot. It slides to the next tab in **200 ms**, here 20 times slower.

The frame shows convex top radius 12 (yellow), concave foot 12 (pink) and panel corner 12 (blue), with 28 px of space from the panel edge.
**Token:** tab-indicator transition **200 ms**.

## 02 / 05: Padding keeps the corners round

> With more padding, the outer radius grows. The radius of a tab is the outer radius less the padding and the edge.

The frame shows outer radius 20, padding plus edge 9, tab radius 11.

```
tab radius = outer radius − padding − edge (border) width
```

It's concentric nesting again, and it includes the border width. If designers change the tab bar padding, the outer radius has to grow so the inner tab corner stays round instead of collapsing to 0.

## 03 / 05: The first tab gets room

> An indent at the start of the row gives room for two round corners: the curve of the folder and the corner of the panel.

The frame shows outer radius 16, tab radius 11 and a 5 px indent. The tab list has a leading indent, so when the first tab is selected, its concave foot and the panel's own rounded corner both fit without colliding.

## 04 / 05: The edge counts too

> A wider edge takes room from the radius of the tabs. With no outer edge, the curve and the corner share the room.

The frame shows 32 px of space, radius 16 for the top (yellow), radius 16 for the foot (pink) and radius 16 for the panel corner (blue). Without an outer border, the foot curve and the panel corner split the available space: 16 + 16 = 32. Any border width is subtracted from what the radii can use.

## 05 / 05: More tabs scroll

> When the tabs do not fit, a button scrolls the row. The first tab fades out, and the button grows in its place.

The scroll button (`‹`, a rounded square with radius 12, concentric with the bar) **grows in** where the first tab fades out. It doesn't pop in on top. Shown at 0.1× speed.

## Slide 6: "What do you want to see next?"

A recap grid and audience prompt, with no new content.

## The formulas, together

```css
.tabs {
  --edge: 1px;                 /* border of the tab bar / panel */
  --pad: 4px;                  /* tab bar padding */
  --r-outer: 16px;             /* panel & bar corner */
  --r-tab: calc(var(--r-outer) - var(--pad) - var(--edge));   /* = 11 */
  padding-inline-start: calc(var(--pad) + var(--indent));      /* "first tab gets room" */
}
.tab-indicator {
  --r-foot: min(var(--r-tab), var(--space-to-edge) / 2);       /* curves shrink near the panel corner */
  transition: translate 200ms var(--ease-out), width 200ms var(--ease-out);
}
```

## Rules to take into a design system

1. Every nested radius is derived: `inner = outer − padding − border`.
2. Never set a tab radius by eye. Change the outer radius or the padding, and the tab radius follows.
3. Leave a leading indent in tab rows, sized so the folder curve and the panel corner both fit.
4. Borders consume radius room. Account for border width in every curve calculation.
5. The selected tab glides in **200 ms**.
6. Overflow controls grow into the space that the faded tab leaves.

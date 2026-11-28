# 12 — Tabs: the "folder tab" shape, adaptive radii and overflow

- **Source:** https://www.instagram.com/ariakitjs/reel/DfxUCLXi2tj/ (posted 2026-11-15, 40 s)
- **Caption:** "Tabs UI design in detail. I'm thinking about a separate post on the scrollable version. When tabs overflow, the list scrolls without a visible scrollbar, and chevron buttons appear only on the sides with hidden tabs. There are a lot of details I didn't cover here."
- **How this was read:** 11 frames across the video. No on-screen code in this one; it is a visual and geometric breakdown with a magnifier panel showing radii in px. No audio captured.

## The component

A tab list sits on top of a content panel. The **active tab is not a pill floating above the panel**. It is part of the panel: it rises out of the panel's top edge like the tab on a paper folder.

```
 ╭──────────╮
 │ Overview │  Activity │ Members
─╯          ╰───────────────────────╮
 The website redesign is on track…  │
```

## Geometry shown in the magnifier

| Region | Radius | Notes |
|---|---|---|
| Active tab, top corners (convex) | 12 | yellow arcs |
| Where the tab's sides meet the panel (concave "feet") | 12 | pink arcs, curving *outward* into the panel's top edge |
| Panel outer corner | 16 | |
| Tab inside the panel corner, when tab is at the far left | 11 | inner radius = outer 16 − 5 inset → **concentric** |

Key observations:

1. **Convex top and concave foot use the same radius (12 / 12).** That makes the outline one smooth S-curve from the tab into the panel, with no kinks.
2. **The feet are part of the active shape**, not a separate decoration. As the active tab moves, the whole outline (top corners and both feet) moves with it.
3. **Radii adapt to the space available.** The video shows the tab approaching the panel's left edge:
   - With 32 px between the panel edge and the tab, there's room for two full 16-radius curves (2 × 16 = 32).
   - At 19 px, the concave curves **shrink to 9** so they still fit (≈ space / 2), rather than overlapping or clipping.
   - When the first tab is **flush with the panel's edge**, the foot on that side disappears entirely. The tab's top-left radius (12) continues straight down into the panel's side.
   - The rule to take away: `foot radius = min(r, available space / 2)`, and 0 when the tab touches the edge.
4. **Concentric nesting at the corner.** A tab tucked into the panel's 16 px corner with a 5 px inset uses an 11 px radius (16 − 5). It's the same "inner radius = outer radius − inset" rule as the pill-button video.

## Interaction details visible in the frames

- **Hover:** a non-active tab gets a subtle filled rounded background on hover (seen on "Members" while hovered).
- **Separators:** thin vertical dividers sit between inactive tabs and are **hidden next to the active tab**, since the active shape already separates it.
- **Switching tabs:** the active shape travels and morphs from one tab to the next. The video shows it in slow motion (0.05× and 0.1×, with a millisecond timeline), so the motion is clearly designed to be smooth. The real-time duration isn't readable from the frames.
- **Panel content** swaps with the tab ("The website redesign is on track…" ↔ "Maya Chen moved three tasks…").

## Overflow (scrollable tabs)

- With more tabs (Overview, Activity, Members, Files, Reports, Settings, Billing, Integrations), the list **scrolls horizontally with no visible scrollbar**.
- **Chevron buttons appear only on the sides that have hidden tabs.** At the start only `›` shows; after scrolling, `‹` appears on the left.
- The chevron button is a rounded square whose radius is **concentric with the tab bar's corner** (blue 12 in the magnifier).
- The author says the scrollable version deserves its own post, so it's covered only briefly here.

## Rules to take into a design system

1. The active tab and its panel are **one continuous shape**: convex top corners plus concave feet, both with the same radius.
2. The concave foot radius is clamped to the free space: `min(r, gap / 2)`. It is removed when the tab is flush with the container edge.
3. Nested corners are concentric: `inner radius = outer radius − inset`.
4. Hide dividers next to the active tab.
5. Overflowing tab lists scroll without a scrollbar and show directional chevrons only where content is hidden.
6. Animate the active shape between tabs instead of cross-fading two shapes.

## Implementation notes (not from the video)

- The concave feet are usually drawn with a pseudo-element using `radial-gradient` masks, or an SVG path, positioned from the active tab's measured rect (for example with Ariakit's `Tab`/`TabList` plus a shared layout animation). CSS anchor positioning can replace the JS measurement where it's supported.
- To clamp the feet near the edges, the indicator needs the tab's offset from the list's start and end. Compute `--foot-start: min(var(--r), var(--offset-start) / 2)` and the equivalent for the end.

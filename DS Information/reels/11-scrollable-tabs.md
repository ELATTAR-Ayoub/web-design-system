# 11 — Scrollable tabs: scrollbars, fades, chevrons and keyboard

- **Source:** https://www.instagram.com/ariakitjs/reel/Df0BXjQi2MW/ (posted 2026-11-16, 64 s)
- **Follows:** [12 — Tabs: folder shape](12-tabs-folder-shape.md)
- **How this was read:** 11 frames plus a long, explicit caption. No audio captured. The caption carries most of the reasoning and is summarised faithfully below.

## The tension (from the caption)

| Input | Problem | Answer |
|---|---|---|
| 🖱️ Mouse | A visible horizontal scrollbar looks bad, but with no scrollbar, mouse users can't scroll horizontally | Show **chevron buttons** on desktop |
| 📱 Touch | Swiping works without a scrollbar, but users may not know more tabs exist | **Fade out the viewport edges** when there's more content, in pure CSS: `mask` plus a scroll-driven animation |
| 💻 Desktop chevrons | Chevrons are conditionally rendered. At the end of the scroll the chevron disappears from under the pointer, and a repeated click hits whatever is underneath | Keep the chevron **disabled at low opacity while it is still hovered**, and remove it only once the pointer leaves. Built with CSS `:hover`, scroll-driven animations and a little JS for the scroll itself |
| ⌨️ Keyboard | Focus moving through tabs can land under a chevron or the fade | Use CSS **`scroll-padding`** so a focused tab always scrolls fully clear of the chevrons and fade |

## What the frames show

1. **Hidden scrollbar shown as a defect (2 s):** a magnified, highlighted scrollbar strip under the tabs with a red ✕. Don't show a raw horizontal scrollbar.
2. **"?" at the clipped edge (8 s):** the list just ends at the container edge with half-hidden tabs (dashed outlines) beyond it. Without a cue, users can't tell whether there's more.
3. **Touch swipe (14 s):** a touch-point indicator drags the list, and a green `>>` hints at hidden content on the right.
4. **Hover (20 s):** a tab under the pointer gets a filled, rounded hover background (the same treatment as reel 12). The cursor badge shows the input device.
5. **Edge fade (26 s):** the last visible tab ("Integrations") fades to transparent at the edge. That's the CSS mask.
6. **Chevron appears on overflow (32 s):** with a mouse, a `›` button sits at the right end of the tab bar, inside the same rounded container.
7. **Both chevrons (38 s):** after scrolling, a `‹` appears on the left. The magnifier shows the chevron as a **rounded square, concentric with the bar's corner**. A "100%" badge shows its opacity at that point in the scroll-driven animation.
8. **Chevron at the end (44 s):** at the scroll start, the hovered `‹` button stays in place but dims (disabled, low opacity) rather than vanishing under the cursor.
9. **Chevron removed after pointer leaves (50 s):** once the pointer moves away, the left chevron is gone and the first tab sits flush.
10. **Keyboard focus (56 s):** arrow-key navigation to "Settings". The dashed guides show that `scroll-padding` keeps the focused tab, including its folder-shape feet, clear of the `‹` and `›` buttons. Green ✓.
11. **Focus at the edge (62 s):** the active tab "Integrations" is fully visible, and the next tab peeks out and fades.

## Implementation recipe

```css
.tab-list {
  overflow-x: auto;
  scrollbar-width: none;               /* hide scrollbar */
  scroll-padding-inline: var(--chevron-size); /* keyboard focus clears chevrons and fade */
  /* fade edges only when there is overflow on that side */
  mask-image: linear-gradient(
    to right,
    transparent 0, black var(--fade-start),
    black calc(100% - var(--fade-end)), transparent 100%
  );
  animation: tabs-fade linear both;
  animation-timeline: scroll(self inline);
}
@keyframes tabs-fade {               /* scroll-driven: fades track scroll position */
  from { --fade-start: 0px;     --fade-end: var(--fade); }
  to   { --fade-start: var(--fade); --fade-end: 0px; }
}
/* --fade-start / --fade-end must be registered with @property (syntax: '<length>') to animate */

.tab-scroll-button[data-at-end]:hover { opacity: 0.4; pointer-events: auto; } /* dimmed but still there */
.tab-scroll-button[data-at-end]:not(:hover) { display: none; }               /* removed once pointer leaves */
```

The block above is a reconstruction from the caption's description (mask, scroll-driven animation, hover, scroll-padding), not code shown in the video. The "remove on pointer leave" variant can also be driven entirely by a scroll-driven animation on opacity, with `:hover` pausing removal.

- Show chevrons only for fine pointers: `@media (hover: hover) and (pointer: fine)`. On touch, rely on the fade.
- Chevrons are **not** in the tab order. Keyboard users move with arrow keys (Ariakit's `TabList` roving focus), and `scroll-padding` handles visibility.
- The JS part is only `scrollBy({ left: ±pageWidth, behavior: 'smooth' })` on click.

## Rules to take into a design system

1. Never show a raw horizontal scrollbar on a tab bar, and never leave mouse users without a way to scroll.
2. Signal overflow on touch with an edge fade (CSS mask plus a scroll-driven animation), not a scrollbar.
3. Desktop chevrons appear only on the side with hidden content.
4. Never pull a button out from under the pointer: dim and disable it while it's hovered, and remove it when the pointer leaves.
5. Keyboard focus skips the chevrons. Use `scroll-padding` so a focused item is never covered by chevrons or a fade.
6. The chevron button's radius is concentric with the bar's corner.

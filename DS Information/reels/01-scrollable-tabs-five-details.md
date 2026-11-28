# 01 — Scrollable tabs: 5 details for mouse, finger and keyboard (carousel)

- **Source:** https://www.instagram.com/ariakitjs/p/DgX5GxIFg6V/ (newest post — page showed "4 hours ago" on 2026-11-29; carousel of 7 slides)
- **Caption:** "Scrollable tabs look simple until you try them with a mouse, a finger, and a keyboard … All of it is CSS (mask, scroll-driven animations, scroll-padding) and a little JS for the scroll buttons."
- **Companion to:** [11 — scrollable tabs reel](11-scrollable-tabs.md). This carousel is the cleaned-up, rule-per-slide version, so **its slide text is authoritative**.
- **How this was read:** one frame per slide, with the slide text quoted closely. No audio.

## 01 / 05: Fade the edges

> With no scrollbar, a phone gives no sign of more tabs. A fade at the edge says that the row goes on.

The frame shows the row fading out at the right edge, with a green `>>` swipe hint.

## 02 / 05: Buttons for the mouse

> A mouse wheel does not scroll sideways. With a fine pointer, a button shows on each side that has more tabs.

→ `@media (pointer: fine)` (and typically `(hover: hover)`) gates the chevron buttons. Touch gets only the fade.

## 03 / 05: The fade grows with the scroll

> At the start of the row, the fade and the button are small. They grow as the first tab scrolls away.

The frame shows the leading fade width at **38 px** and the `‹` button at **89 %** of its size. Both are driven by **scroll position**, a scroll-driven animation over the first ~tab-width of scroll, not a toggle. At scroll 0 they are 0 % in size. They are fully present once the first tab has scrolled out of view.

## 04 / 05: The button waits for the pointer

> At the start, the button has no use. But it stays under the pointer, disabled, so a fast click does not hit a tab.

When you scroll back to the start with `‹`, the button becomes useless, but it **stays where it is, disabled**, while hovered. Fast repeated clicks then land on a disabled button instead of whatever tab slides under the cursor. It's removed when the pointer leaves.

## 05 / 05: Focus stays clear of the fade

> Arrow keys move focus along the row. With scroll-padding, the focused tab stops before the fade and the button.

The frame shows the failure (red ✕): without `scroll-padding`, the focused tab "Settings" is partly under the `›` button and the fade. Fix: `scroll-padding-inline` is at least the width of button plus fade.

## Slide 6: "What do you want to see next?"

An audience prompt, with no new content.

## Recipe

```css
@property --fade-start { syntax: '<length>'; inherits: false; initial-value: 0px; }
@property --fade-end   { syntax: '<length>'; inherits: false; initial-value: 0px; }

.tab-row {
  overflow-x: auto;
  scrollbar-width: none;
  scroll-padding-inline: calc(var(--scroll-btn) + var(--fade));
  mask-image: linear-gradient(to right,
    transparent, #000 var(--fade-start),
    #000 calc(100% - var(--fade-end)), transparent);
  animation: fade-start linear both, fade-end linear both;
  animation-timeline: scroll(self inline), scroll(self inline);
  animation-range: 0 var(--tab-w), calc(100% - var(--tab-w)) 100%;
}
@keyframes fade-start { from { --fade-start: 0px } to { --fade-start: var(--fade) } }
@keyframes fade-end   { from { --fade-end: var(--fade) } to { --fade-end: 0px } }

@media not ((hover: hover) and (pointer: fine)) { .scroll-btn { display: none; } }
```

The "button scales with scroll" behaviour uses the same timeline with `scale`/`opacity` keyframes on the button (exposed through a timeline scope such as `timeline-scope: --tabs`). This is a reconstruction from the slide text, not code shown on screen. `#000` inside `mask-image` is a mask alpha value, not a colour. Keep it, or use `black`, even in a token-only codebase. If a lint rule forbids it, use `white` or `rgb(0 0 0)` with a disable comment that explains the mask.

## Rules to take into a design system

1. Touch: fade the edges to signal overflow. No scrollbar, no buttons.
2. Fine pointer: scroll buttons on each side that has more content.
3. Fade and button size **scale continuously with scroll position**. They don't pop.
4. A button that has just become useless stays put, disabled, until the pointer leaves.
5. `scroll-padding` keeps keyboard focus clear of fades and buttons.
6. All CSS except the button's `scrollBy`.

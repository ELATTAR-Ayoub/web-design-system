# 09 — App shell: a sidebar toggle that never moves, plus dynamic tabs

- **Source:** https://www.instagram.com/ariakitjs/reel/DgAudA9CJwl/ (posted 2026-11-21, 40 s, 1.9K likes, his most-liked of the batch apart from reel 02)
- **Caption:** "Stop making your sidebar toggle jump around. App shell UI design in detail. Dynamic tabs and collapsible sidebar."
- **How this was read:** 8 frames. No audio. The animation is shown at 0.1× speed with a millisecond timeline: the collapse runs about **300 ms** in real time.

## The setup

A notes app shell:

- **Sidebar** (left): a toggle button, the app name "Notes" with its icon, and the nav (All notes, Travel, Home, Archive).
- **Tab strip** (top, browser-like): document tabs "Trip ✕", "Ideas ✕", then "+".
- **Content panel:** the active tab is fused into the panel with the folder shape from reel 12.

## The problem: the toggle jumps

A common implementation puts the sidebar toggle inside the sidebar header. When the sidebar collapses, the header goes away and the toggle re-flows somewhere else, for example next to the tabs.

The frame at 12 s shows the bad version. After collapsing, the toggle has moved, and a dotted path shows the user's pointer heading back to where the toggle *was*, which is now a tab's **✕ close button**. A second click to reopen the sidebar closes the document instead.

## The fix: the toggle has 0 px of movement

- The frame at 17 s shows the toggle with concentric "target" rings and a green **"0 px"** badge. The toggle stays in exactly the same screen position in both states.
- Everything else moves around it. When collapsed, the app identity ("Notes" plus its icon) slides into the top bar *beside* the toggle, and the tabs shift right.
- So you can click the toggle twice in a row and get open → closed → open, with no pointer movement needed.

## Geometry during the collapse

- The active tab's folder shape keeps radius **14** for its top corners (yellow) and concave feet (pink). Same-radius S-curves, as in reel 12.
- When the sidebar collapses, the content panel's top-left corner, now exposed, gets a **14 px** radius (blue). The same radius family runs through the whole shell.
- With the sidebar open, the foot next to the sidebar is smaller (9) because there's less room. That's the same `min(r, space/2)` clamping as reel 12.

## Dynamic tabs details

- Tabs have per-tab close (✕) buttons, and separators between inactive tabs.
- **"+" (new tab) sits outside the scrolling area.** It's always reachable and never scrolls away.
- When tabs overflow, a `‹` scroll button appears **after the app name, before the first tab**, and `›` appears before the "+". Same rules as reel 11.
- Hovering a tab or button shows a rounded hover fill.

## Rules to take into a design system

1. **Persistent controls must not change position between states.** The sidebar toggle has the same coordinates when the sidebar is open and when it's collapsed. Layout moves around it.
2. Never let a state change put a destructive control (✕ close) where a non-destructive one just was.
3. Collapsing animates over about 300 ms. Shapes morph rather than jump.
4. One radius family across the shell: panel corner = tab corner = tab foot.
5. Utility actions ("+") sit outside scroll containers.

## Implementation notes

```css
.app-shell {
  display: grid;
  grid-template-columns: var(--sidebar-w) 1fr;
  grid-template-rows: auto 1fr;
  transition: grid-template-columns 300ms var(--ease-out);
}
.app-shell[data-collapsed] { --sidebar-w: 0px; }

/* the toggle lives in the shell's top-left, outside the sidebar, so it never reflows */
.sidebar-toggle { grid-area: 1 / 1; position: sticky; inset-inline-start: var(--shell-pad); }
```

Put the toggle in a fixed slot of the shell, not inside the collapsible region. The brand and title are rendered in both regions (or moved with a View Transition) so they appear to slide.

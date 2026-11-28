# Principles — the design logic behind @ariakitjs

Distilled from the 12 posts in [`reels/`](reels/). Each principle cites the notes it comes from, so an agent can open the evidence. These are the *why*. [`formulas.md`](formulas.md) has the *how* and [`component-specs.md`](component-specs.md) has the *what*.

His approach in one sentence: **every spacing, radius and position is derived from a few inputs by a formula, so the component stays correct at every size, and every interaction is judged by what happens to a real pointer, finger or keyboard at the worst moment.**

---

## A. Geometry: derive, never eyeball

### A1. Optical equality beats numeric equality
Equal padding numbers don't produce equal-looking space. Text carries half-leading above and below its glyphs, so the *visible* space around text is `padding + (1lh − 1cap)/2` vertically but just `padding` horizontally. Make the visible space equal, not the numbers.
*Evidence: 08, 05, 02*

### A2. One input, everything else derived
A component exposes **one** spacing decision (`--py`). Horizontal padding, gaps, icon margins and radii are computed from it. Changing `--py` resizes the component without breaking any relationship.
*Evidence: 08 (`--px` from `--py`), 02 (`--pill` from `--py`), 05*

### A3. Concentric nesting
A shape inside a rounded shape shares its centre of curvature: `inner radius = outer radius − padding − border`. It applies to icons in pill caps, tabs in tab bars, chevron buttons in bars, and tabs in panel corners.
*Evidence: 02 ("8 all around"), 04 slide 2, 12, 11, 09*

### A4. Curves steal area, so give it back
A rounded end removes `r²(1 − π/4)` of area from each corner. Content next to a curve looks cramped unless that area is returned as extra padding (`r²(1−π/4)/half-height`).
*Evidence: 02*

### A5. Curves adapt to the room they have
When two curves compete for space (a tab's concave foot and the panel's corner), each radius is clamped to the space available (`min(r, space/2)`) and shrinks to 0 when edges meet. A curve never overlaps, clips or kinks.
*Evidence: 12, 04 slides 3–4, 06 slide 3*

### A6. Borders count
Border width is part of the geometry. It reduces the room for inner radii and must be subtracted.
*Evidence: 04 slide 4*

### A7. Alignment belongs to the first line
Icons, avatars and status dots align to the **first line of text**, centred in its line box, never to the middle of a multi-line block. Every leading marker then shares one centre axis across rows.
*Evidence: 05*

### A8. Size icons in line units
Icons are `1lh` (or any size, corrected by formula). Never use a magic `margin-top: 4px` that only works at one size.
*Evidence: 05, 08, 02*

---

## B. Interaction: protect the pointer

### B1. Controls never move, appear or vanish under the pointer
That's the recurring theme. Concrete forms:
- A persistent toggle has **0 px** movement between states (09, 06).
- A scroll button that has just become useless stays, disabled, until the pointer leaves (11, 01).
- A hover-revealed close button appears under an arriving pointer and gets clicked by mistake, so don't hide it (03).
- A state change must never put a destructive control (✕) where a harmless one was (09).

### B2. Cost of an accidental click decides visibility
Destructive or state-changing actions are always visible. Hover-reveal is allowed only for harmless actions, like opening a menu.
*Evidence: 03*

### B3. Give the primary target room
Items with inline actions get a `min-width`, so the main hit area (select, 59 px) is clearly larger than the secondary one (close, 24 px).
*Evidence: 03*

### B4. Serve every input separately
- **Touch:** no scrollbar, no buttons; edge fades signal more content.
- **Mouse (fine pointer):** a wheel doesn't scroll sideways, so show scroll buttons on sides with more content.
- **Keyboard:** arrow keys move focus, and `scroll-padding` keeps focus clear of fades and buttons. Scroll buttons are skipped by focus.
*Evidence: 11, 01*

### B5. Things that move together are one block
The sidebar toggle and logo sit on one layer and move as a unit. Two separate animations "never quite land" together.
*Evidence: 06 slide 2*

---

## C. State visibility

### C1. Redundant cues for "current" and "selected"
Background tint alone scores 34/100 for visibility. Add weight, a filled icon variant and a high-contrast indicator bar.
*Evidence: 10*

### C2. Indicators never touch an edge
An indicator bar needs a gap on **both** sides (from the container edge and from the item), or it merges with bezels, scrollbars and backgrounds. Put bars on inline-start, never beside a scrollbar.
*Evidence: 10*

### C3. Separate "where I am" from "what I point at"
A position marker (bar, dot, ring, check) and a hover/selection fill are distinct and animate independently.
*Evidence: 07*

### C4. Hide redundant separators
Dividers next to the active tab disappear, because the active shape already separates it.
*Evidence: 12*

---

## D. Motion

### D1. Selection travels
The active indicator (tab folder, nav highlight) glides from the old item to the new one. It never cross-fades. Tabs: **200 ms**. Shell collapse: about **300 ms**. Nav highlight: about 100–200 ms.
*Evidence: 04 slide 1, 09, 07*

### D2. Shapes morph rather than jump
Concave feet shrink as the tab nears a corner. Scroll buttons and fades *scale with scroll position* (scroll-driven), and buttons grow into the space a fading tab leaves.
*Evidence: 01 slide 3, 04 slide 5*

---

## E. Platform-first implementation

### E1. CSS does the work
`lh`, `cap`, `pi` in `calc()`, `mask-image`, scroll-driven animations (`animation-timeline: scroll()`), `scroll-padding` and logical properties. JS only where unavoidable (`scrollBy`, measuring the active element).
*Evidence: 01, 11, 02, 05, 08*

### E2. Logical properties everywhere
Use `margin-inline-start/end` and `padding-inline` so layouts survive RTL and child reordering (`:first-child` / `:last-child` + `--edge`).
*Evidence: 02*

### E3. Children declare how they meet the edge
Each child sets `--edge`, and the container applies it to whichever child is first or last. The component works with any child order.
*Evidence: 02*

---

## F. How he presents (useful for documenting your own DS)

- A **red ✕ / green ✓ verdict chip** on every step ("Off-center", "Optical space 12, not 16" → "✓ Concentric", "✓ Optical space 16").
- **Live redlines**: measured numbers next to each gap, with an equation like "20 ≠ 16" → "14 = 14".
- **Code next to the visual**, with one changed line highlighted per step.
- **Slow motion with a timeline** (0.05×–0.1×, ms readout) for motion details.
- **A scored gauge** (0–100) to compare alternatives (reel 10).
- **Carousels with one rule per slide**, title plus one or two sentences. Those slide texts are the most quotable rules.

Copy this format in `/design-system` specimens: a broken version, the measurement, the fix and the equation.

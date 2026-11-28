# Component specs — buildable from the reels

Each spec says what to build, how it behaves, and how to tell it's right. Formulas are referenced by number from [`formulas.md`](formulas.md). Each spec ends with **acceptance checks**: what an agent must measure (in the browser, at several sizes) before calling it done.

---

## 1. Button (text / text + icon / icon only / pill)

**Source:** reels 08, 02 · **Formulas:** §1, §2, §3, §5–§8

**Anatomy:** `[icon?] [label?] [icon?]`. Any order, any subset.

**Inputs:** `--py` per size (for example sm 0.4em, md 0.5em, lg 0.7em). Nothing else is tuned per size.

**Shape variants:**
- *Rounded rect:* `--r` comes from the radius ladder. The label's end compensation (§7) shrinks automatically with smaller `r`.
- *Pill:* `--r: var(--pill)` (§5). Never `999px`, because §7 needs a real `r`.

**Behaviour:**
- An icon at an end is concentric with the cap (§6): "8 all around" at md.
- A label at a rounded end gets area compensation (§7): optical end space equals `--px`.
- Icon-only buttons are perfect squares, or circles for pills.

**Acceptance checks:**
- [ ] The visible space around the label's cap height is equal on all four sides at font sizes 14, 16, 20 and 30, and at line-heights 1.25 and 1.5.
- [ ] The icon's distance to the top, bottom and nearest side is equal (`--py`).
- [ ] Swapping icon order (leading or trailing) keeps both rules, and RTL mirrors correctly.
- [ ] Changing only `--py` produces a correct sm/md/lg.

---

## 2. Icon + text box (callout, toast, list row, feed item)

**Source:** reel 05 · **Formulas:** §1, §2, §4

**Behaviour:**
- `align-items: start`. The icon is centred on the **first line** at any icon size.
- Equal visible space around the icon on all sides, and around the text.
- Rows in a feed share one marker centre axis (icons, avatars and dots of different sizes line up on a vertical timeline).
- Body text uses `text-wrap: pretty` (viewer suggestion, worth adopting).

**Acceptance checks:**
- [ ] With text wrapping to 1, 2, 3 and 4 lines, the icon stays centred on line 1.
- [ ] Icon sizes 16px, 1.25em and 1lh all keep equal space around the icon.
- [ ] A single-line box has equal text space top and side.
- [ ] Stacked rows with mixed marker sizes have collinear marker centres.

---

## 3. Folder tabs (tab list fused with its panel)

**Source:** reels 12, 04, 06 · **Formulas:** §9, §10, §11, §13

**Anatomy:** tab bar (outer radius, padding, border) → tabs → active "folder" shape (convex top corners plus concave feet) → panel.

**Geometry:**
- Tab radius = outer − padding − border (§9).
- Convex top radius = concave foot radius = panel corner radius. **One radius token.**
- Foot radius clamps to the free space and reaches 0 when the active tab is flush with the panel's edge (§10).
- A leading indent leaves room for the folder curve plus the panel corner (§11).

**Behaviour:**
- The folder glides to the newly selected tab in **200 ms**, with the feet re-clamping as it moves.
- Hover shows a rounded fill on inactive tabs.
- Separators between inactive tabs are hidden on both sides of the active tab.
- Keyboard: arrow keys with roving focus (Ariakit `TabList`, Radix `Tabs`). `aria-selected` and `aria-controls` come from the library.

**Acceptance checks:**
- [ ] No visible kink anywhere along the outline: convex to concave is one smooth S-curve.
- [ ] Selecting the first tab: the foot disappears and the tab edge runs straight into the panel edge.
- [ ] Changing bar padding by ±4px changes the tab radius by the same amount, and the corners never collapse to square.
- [ ] Transition is 200 ms, measured, with reduced motion honoured (snap, no glide).

---

## 4. Scrollable tab row (overflow)

**Source:** reels 11, 01, 06, 09 · **Formulas:** §12

**Behaviour by input:**

| | Touch | Fine pointer | Keyboard |
|---|---|---|---|
| Scrollbar | hidden | hidden | hidden |
| Overflow cue | edge fade | edge fade + scroll buttons | edge fade |
| Scroll buttons | none | only on sides with hidden tabs | not focusable (skipped) |
| Focus visibility | n/a | n/a | `scroll-padding-inline` ≥ button + fade |

- The fade and button size **scale with scroll position** (0 % at scroll start, 100 % once the first tab has scrolled away).
- A scroll button that becomes useless while hovered **stays, disabled, at low opacity** until the pointer leaves. Then it's removed.
- The scroll button grows into the space the fading first tab leaves. It's a rounded square, concentric with the bar (§9).
- Utility buttons ("+") sit outside the scroll container.
- A newly opened tab scrolls into view. Closing the selected tab selects the **previous** tab.

**Note for this repo:** RULES §3 says "do not hide a scrollbar when it is the only visible cue". This pattern complies because the fade and buttons *replace* the scrollbar as the cue. Document that in the component.

**Acceptance checks:**
- [ ] Touch emulation shows no buttons, and the fade appears only on sides with overflow.
- [ ] Mouse: rapid-clicking `‹` at scroll start never activates a tab.
- [ ] Tabbing or arrowing to every tab leaves each fully visible, never under a fade or button.
- [ ] Reduced motion: no smooth scroll, and fades can be static.

---

## 5. App shell (collapsible sidebar + document tabs)

**Source:** reels 09, 06 · **Related:** 3, 4

**Layout:** grid with a sidebar column, a top bar (logo and tabs) and a content panel. The **sidebar toggle and the logo sit on one layer above both regions**, in a fixed slot.

**Behaviour:**
- The toggle has **0 px** movement between expanded and collapsed. Double-clicking it returns to the original state without moving the pointer.
- The logo joins the toggle and moves with it as one block. When the sidebar is open, the logo serves as the sidebar's header.
- Collapse takes about **300 ms**. The panel's newly exposed corner takes the shared radius.
- Never place a destructive control (a tab's ✕) where the toggle was in the other state.

**Acceptance checks:**
- [ ] `getBoundingClientRect()` of the toggle is identical in both states.
- [ ] Panel corner, tab top corners and feet all share one radius token.
- [ ] Collapse duration is measured at about 300 ms, and reduced motion is honoured.

---

## 6. Tab and list item inline actions (close ✕, more ⋯)

**Source:** reel 03

- Destructive actions (✕ close, delete, remove) are **always visible**, at lower emphasis on inactive items.
- Hover/focus-reveal is allowed only for menu triggers (⋯ → Rename, Duplicate, Delete).
- Items carrying an inline action get `min-width` (for example `8em`), so the primary area is much larger than the action (about 59 px vs 24 px).
- Anything revealed on hover is also revealed on `:focus-within` and on touch.

**Acceptance checks:**
- [ ] No ✕ or delete control has `opacity: 0` / `visibility: hidden` at rest.
- [ ] Short labels (`api.ts`) still give a select target at least 2× the close target.

---

## 7. Vertical navigation list (nine marker variants)

**Source:** reels 07, 10

**One component, a `marker` variant:** `edge-bar` · `rail` · `smooth-rail` · `dotted` · `numbered` · `ring` · `disclosure` · `checked` · `toc`. Row height, pill radius and type are identical across variants. Only the marker column changes.

**Current-item treatment (reel 10, scores 100/100):**
- background tint + bold label + **filled icon variant** + a high-contrast bar
- The bar sits on **inline-start**, with **a gap on both sides** (from the container edge and from the item fill), never beside a scrollbar.

**Two indicators:** a sliding hover/selection fill, and a sliding position marker. They animate independently (about 100–200 ms).

**Semantics:** `aria-current="page"` (nav), `"step"` (wizard: numbered/ring/checked) or `"location"` (TOC). Disclosure groups use `aria-expanded`. The TOC variant is driven by `IntersectionObserver` and adds a page minimap.

**Acceptance checks:**
- [ ] The current item is identifiable in greyscale and at 200 % zoom.
- [ ] The bar never touches the container edge (measure the gap > 0 on both sides).
- [ ] The marker column aligns across all variants.

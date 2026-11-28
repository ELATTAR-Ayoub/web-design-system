# Formulas — every calculation, in one place

Each formula below was shown on screen in the reels unless marked *(derived)*, meaning reconstructed from his measurements or slide text. Units: `lh` is the computed line-height, `cap` the cap height of the current font, `em` the font size. `pi` is the CSS constant usable inside `calc()`.

> **Browser support:** `lh`, `cap`, `pi` inside `calc()` and scroll-driven animations (`animation-timeline: scroll()`) are all modern CSS. Their support differs by engine and changes often, so **check caniuse.com for each one at build time** against your target browsers and provide fallbacks (see [`agent-guide.md`](agent-guide.md)). Version numbers aren't listed here on purpose: they weren't verified for this write-up.

---

## 1. Box padding (reels 08, 05)

```css
--py: 0.5em;                                     /* the ONLY spacing decision */
--px: calc(var(--py) + (1lh - 1cap) / 2);        /* derived: equal *visible* space */
padding: var(--py) var(--px);
```

| font-size | line-height | py | half-leading `(lh−cap)/2` | px | visible V / H |
|---|---|---|---|---|---|
| 16px | 1.5 | 8 | 6 | 14 | 14 / 14 |
| 30px | 1.5 | 15 | 12 | 27 | 27 / 27 |

The check: the visible space around capital letters is equal on all four sides.

## 2. Gap between items (reels 08, 05, 02)

```css
gap: var(--px);                                               /* reel 08/05: text-to-text = text-to-edge */
gap: max(var(--py), var(--px) - (1lh - 1cap) / 2);            /* reel 02 variant: at least py */
```

## 3. Icon inside a single-line control (reel 08)

```css
.icon {
  width: 1lh; height: 1lh;
  margin-inline: calc(var(--py) - var(--px));    /* negative; edge distance becomes py */
}
```

Then icon → edge = `py` and icon → text = `py`. An icon-only button is a perfect square.

## 4. Icon beside wrapping text, any icon size (reel 05)

```css
.box  { display: flex; align-items: start; }      /* NOT center */
.icon {
  --size: 1lh;                                    /* any: 16px, 1.25em, 1lh */
  width: var(--size); height: var(--size);
  margin-block:  calc((1lh  - var(--size)) / 2);  /* centre in first line box */
  margin-inline: calc((1cap - var(--size)) / 2);  /* optical horizontal match */
}
```

Proof: horizontal distance to the edge = `px + (cap − size)/2` = `py + (lh − size)/2` = vertical distance.

## 5. Pill radius and half-height (reel 02)

```css
--pill: calc(var(--py) + 0.5lh);                  /* true half-height */
--r: var(--pill);                                 /* never 999px when other math needs r */
border-radius: var(--r);
```

## 6. Concentric icon in a rounded end (reel 02)

```css
.icon { --edge: calc(var(--py) - var(--px)); }    /* icon inset = py on every side */
```

## 7. Area-compensated end padding next to a curve (reel 02)

```css
.label { --edge: calc(var(--r) * (1 - pi / 4) * var(--r) / var(--pill)); }
```

- Area lost per corner: `r² (1 − π/4)` ≈ `0.2146 r²`
- Spread over the half-height `--pill`, it gives `r²(1 − π/4) / pill`
- Full pill (`r = pill`): `≈ 0.2146 r` (r = 18 → about 4 px)
- `r = 0` → 0, so one formula covers every radius

## 8. Edge contract for first and last children (reel 02)

```css
.control > :first-child { margin-inline-start: var(--edge, 0px); }
.control > :last-child  { margin-inline-end:   var(--edge, 0px); }
```

## 9. Nested radius (reels 04, 12, 11, 09, 02)

```
inner radius = outer radius − padding − border width
```

Examples: outer 16, inset 5 → 11 (reel 12). Outer 20, padding plus edge 9 → 11 (reel 04).

## 10. Concave foot radius near an edge (reels 12, 04, 06) *(derived)*

```
foot radius = clamp(0, space to edge / 2, r)
```

Full curves need `2r` of room (32 px for r = 16). At 19 px the curves shrink to about 9, and flush gives 0, so the tab edge becomes the panel edge. Without an outer border, the foot and the panel corner share the room equally (reel 04 slide 4).

## 11. First-tab indent (reel 04)

```
row start indent ≥ foot radius + panel corner radius − (padding + border)
```

*(derived)* It must leave room for "two round corners: the curve of the folder and the corner of the panel".

## 12. Scroll-driven edge fade (reels 01, 11) *(derived from the described technique)*

```css
@property --fade-start { syntax: '<length>'; inherits: false; initial-value: 0px; }
@property --fade-end   { syntax: '<length>'; inherits: false; initial-value: 0px; }
.row {
  mask-image: linear-gradient(to right, transparent, black var(--fade-start),
                              black calc(100% - var(--fade-end)), transparent);
  animation: fade-in-start linear both, fade-out-end linear both;
  animation-timeline: scroll(self inline), scroll(self inline);
  animation-range: 0 var(--tab-w), calc(100% - var(--tab-w)) 100%;
  scroll-padding-inline: calc(var(--scroll-btn) + var(--fade));
}
```

The fade and scroll button scale from 0 → 100 % over the first tab-width of scroll (reel 01: 38 px fade, button at 89 % mid-scroll).

## 13. Motion values (from on-screen timelines)

| Motion | Real duration | Source |
|---|---|---|
| Tab folder glides to the next tab | **200 ms** | 04 slide 1 ("here 20 times slower") |
| Sidebar collapse / shell reflow | about **300 ms** | 09 (timeline ends near 300 ms at 0.1×) |
| Nav highlight travel | about 100–200 ms | 07 (timeline readouts 50–200 ms at 0.1×) |

## 14. Visibility score reference (reel 10)

| Active-item treatment | Score |
|---|---|
| bold + faint tint | 34 |
| + stronger tint + filled icon | 61 |
| + bar on the right (beside the scrollbar) | 52–55 |
| + bar on the left touching the bezel | 82 |
| + bar on the left with a gap each side | **100** |

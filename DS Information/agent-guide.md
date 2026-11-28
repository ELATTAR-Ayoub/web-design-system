# Agent guide — applying this research to Elattar's Design System

You're an agent asked to build or extend this design system using the @ariakitjs research in this folder. Read this file first, then [`principles.md`](principles.md), [`formulas.md`](formulas.md) and [`component-specs.md`](component-specs.md). Open the individual [`reels/`](reels/) notes when you need the evidence or exact on-screen code.

## 0. Ground rules (this repo wins on conflicts)

1. **`RULES.md` is the law of this codebase.** This research is input to it, not a replacement. Where they disagree, follow `RULES.md` and surface the disagreement to the owner (see §3). Don't silently change a rule.
2. **Nothing is hardcoded.** His CSS uses literals (`0.5em`, `16px`, `999px`, `#000` in masks). Here every value comes from `styles/tokens.css`, `styles/typeset.css`, `styles/motion.css` or `styles/utilities.css`, the only four files where literals are allowed (RULES §6). `npm run check:tokens` enforces this.
3. **One vocabulary, shadcn's.** This repo is shadcn on Radix, not Ariakit. Apply his *design logic*. Only bring in Ariakit components if the owner asks.
4. **Before claiming done:** `npm run verify`, then measure the acceptance checks in [`component-specs.md`](component-specs.md) **in a real browser, in both light and dark themes, and with reduced motion on** (RULES §9).

## 1. Where each formula should live

| What | Put it in | Why |
|---|---|---|
| `--py` per control size (sm/md/lg) | `styles/tokens.css` | They're design decisions, so they become tokens |
| Derived `--px`, `--pill`, `--edge` and the icon-margin formulas | `styles/utilities.css` as sanctioned utilities (for example `@utility optical-box`, `@utility optical-icon`, `@utility pill-edge`) | Shared derivations with one definition. Components apply the class rather than re-typing `calc()` |
| Tab-indicator and shell-collapse durations | `styles/motion.css` | Every duration and easing lives there. Don't write `duration-[200ms]` |
| Scroll-driven fade `@keyframes` and `@property` registrations | `styles/motion.css` | RULES §4: every keyframe lives in `motion.css` |
| Mask gradient | the utility in `styles/utilities.css` | Use an opaque token colour (for example `var(--foreground)`) instead of `#000`. Masks only read alpha, and `#000` fails `hex-colour` |

An arbitrary value that computes from a token, such as `rounded-[calc(var(--radius)-3px)]`, passes `check:tokens` (RULES §6). Still prefer a named utility when the same formula appears more than once.

## 2. What already exists here, and how the research maps onto it

| Existing piece | Research | Action |
|---|---|---|
| `components/ui/button.tsx`, pills (RULES §3 "Pill padding: 16px horizontal clearance") | Reels 08, 02: derived `--px`, concentric icon, π end compensation | Replace the fixed 16px clearance with formulas §1/§5–§8. Gives the same intent (content clears the curve) but scales with font size |
| `components/ui/active-indicator.tsx` (`useActiveIndicator`), RULES §4 "Selection travels" | Reels 04, 07, 12: the indicator glides | **Already aligned.** Extend the tabs indicator to the folder shape (spec 3) |
| `components/ui/tabs.tsx` (RULES §3: 40px track, 4px inset, 32px triggers) | Reels 04, 12: inner radius = outer − padding − border | Check that trigger radius = track radius − inset − border. Folder shape and feet are a new `variant` |
| `components/ui/sidebar.tsx` (RULES §5 "Sidebar: the contract") | Reels 09, 06: the toggle never moves, logo joins the toggle | Audit: measure the toggle's rect collapsed vs expanded. It must be identical |
| Sidebar/nav active row | Reel 10: bar on inline-start with a gap each side, filled icon | Audit the current-row treatment against the 100/100 recipe |
| `components/ui/alert.tsx`, `toaster.tsx`, `item.tsx`, `message.tsx` | Reel 05: icon on the first line, `align-items: start` | Audit for `items-center` on wrapping icon+text rows |
| Any tab/row with a hover-only ✕ | Reel 03 | Make destructive actions always visible. Hover-reveal only for `⋯` menus |
| Horizontal scrolling rows | Reels 11, 01 | Fade plus fine-pointer buttons plus `scroll-padding`. Compliant with RULES §3's scrollbar rule because the fade and buttons are the cue |

## 3. Decisions the owner must make (ask, don't assume)

1. **Motion tokens.** He uses 200 ms for the tab glide and about 300 ms for the shell collapse. `styles/motion.css` currently defines `--duration-fast: 240ms` and `--duration-normal: 420ms`. Either map to the existing tokens or add new ones. That's the owner's call.
2. **The repo disagrees with itself.** `RULES.md` §4 lists durations "tick 80 · fast 150 · normal 250 · slow 400", but `styles/motion.css` defines 60 / 240 / 420 / 700. `RULES.md` §3 lists radius "lg 12 · xl 16", but `styles/tokens.css` defines `--radius-lg` 10 and `--radius-xl` 14. Treat the `.css` files as the source of truth and flag the mismatch. Don't fix it unasked.
3. **π end compensation.** Some viewers said the corrected pill looks heavier on the text side at 1:1 (reel 02 comments). Ship it behind a factor token (`--curve-compensation: 1`) so it can be tuned by eye.
4. **Browser support** for `cap`, `lh`, `pi` in `calc()` and scroll-driven animations. Confirm the support matrix, and decide on fallbacks (for example `@supports not (width: 1cap)` → approximate `1cap` as `0.7em`, and static fades without scroll timelines).
5. **Ariakit adoption.** His implementations assume Ariakit (`TabList`, `Disclosure`, roving focus). This repo uses Radix. Keep Radix unless the owner says otherwise.

## 4. Suggested build order

Each step depends on the one before.

1. **Foundation utilities:** `optical-box` (formula §1–§2) and `optical-icon` (§3/§4) in `styles/utilities.css`, plus `--py` tokens. Add a `/design-system` specimen in his style: broken → measured → fixed, with the equation.
2. **Button:** adopt the foundation, then add pill math (§5–§8) and `--edge` children.
3. **Icon + text rows:** alert, toast, item, message (spec 2).
4. **Tabs:** concentric radii audit, then the folder variant (spec 3).
5. **Scrollable tab row** (spec 4).
6. **Navigation:** current-item recipe (reel 10), then the nine marker variants (spec 7) as one component.
7. **App shell audit:** toggle stability, the logo block, a shared radius (spec 5).
8. **Interaction audit:** hover-only destructive actions, and controls that move under the pointer (spec 6, principles B1–B3).

## 5. Checklist an agent runs on any component it touches

- [ ] Only one spacing input (`--py`). Everything else is derived.
- [ ] Visible space around text is equal on all sides, at 3 font sizes.
- [ ] Icons are centred on the first line and have equal space on all sides.
- [ ] Nested radii are concentric (`outer − padding − border`).
- [ ] Curves never overlap or kink, and they shrink when space runs out.
- [ ] No control moves, appears or vanishes under the pointer on a state change.
- [ ] Destructive actions are never hover-only.
- [ ] Current/selected state uses at least 2 independent cues, and indicators have gaps from edges.
- [ ] Touch, mouse and keyboard each have a working path. Focus is never covered.
- [ ] Motion travels rather than blinks, uses a token duration and honours reduced motion.
- [ ] Logical properties only (`inline-start/end`), and it works in RTL.
- [ ] `npm run verify` passes, both themes are checked in a browser, and numbers are measured, not assumed.

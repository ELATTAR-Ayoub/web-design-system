<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Elattar's Design System

## Building or changing UI? Use the `elattar-uiux-design` plugin

The UI/UX skill ships as a Claude plugin in `plugins/elattar-uiux-design/`
(install: `/plugin marketplace add ELATTAR-Ayoub/web-design-system`, then
`/plugin install elattar-uiux-design@elattar`). It carries the design rules, the
ordered workflow and its own checks (`checks/run.mjs`), and flags invalid
component props and variants after every edit.

**Read `RULES.md` before writing any UI.** Every rule for this codebase is in
that one file — colour, typography, spacing, motion, components, accessibility
and content style.

`docs/design-system.md` is the short orientation: where things are, and the
three ideas that explain the rest.

Quick orientation:

- Live reference: `npm run dev` → `/design-system`
- Tokens: `styles/tokens.css` (Tailwind v4 CSS-first `@theme`). The system is
  four files — `styles/tokens.css`, `styles/typeset.css`, `styles/motion.css`,
  `styles/utilities.css` — and `app/globals.css` is the entry that imports them
  in that order and holds nothing else. RULES §6 says which owns what
- Base components: `components/ui/*` — shadcn on Radix, restyled via tokens
  only, plus `icon.tsx` and `icon-swap.tsx`
- Agent workspace: `components/agent/*` — a whole AI chat surface, product-agnostic,
  composed from AI Elements. Read `docs/agent-workspace.md`, then `lib/agent/mock-transport.ts` before
  pointing it at a real agent
- DS tree source of truth: `lib/ds/nav.ts`
- There is no product family. Add yours beside `ui/` and `agent/`, never inside
  `ui/`.

The look is the reading system — `docs/reading-system.md` gives the class
recipe for every component; RULES §1–§4 is the law behind it.

Non-negotiables: nothing is hardcoded · one vocabulary, and it is shadcn's ·
light and dark are both complete, and follow the system setting · grey first,
colour for signal (green better, amber alert, red harm; no other hue) · one
accent, `action`, re-accented in three lines per theme · only `-ink` carries
text · space and fill, never lines · two shadows, `shadow-sm` and `shadow-lg` ·
Geist for everything, Geist Serif for the page title only, no mono outside code
samples, 12px floor · `type-label` owns uppercase · motion on `ease-enter`,
nothing overshoots · money out is never red · controls of one size share one
height, one text and one corner (`size`, never `h-*`).

**Nothing is hardcoded.** No hex, no `rgba()`, no `text-[13px]`, no
`tracking-[0.1em]`, no `rounded-[14px]`, no `duration-[220ms]` — anywhere except
the four `styles/*.css` files, which are where the system is defined. Colour,
typography, radius, spacing and motion all come from tokens. This is enforced:
`npm run check:tokens` fails the build on any violation.

Before claiming work is done: `npm run verify`
(registry:build → check:tokens → check:rules → check:provenance → check:refs →
check:registry → typecheck → lint → build).

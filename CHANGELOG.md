# Changelog

This file records what actually changed in the web design system, newest
first. Versions are git tags (`v0.2.0`) with a GitHub release. It does not
claim deployment: a tag says what the code is, not where it runs.

## Unreleased

### Changed — the reading system (re-theme, breaking)
The whole look is replaced by the reading system from `reading-b.html`: a minimal theme for pages that carry long text, charts and diagrams. `styles/tokens.css`, `typeset.css`, `motion.css` and `utilities.css` are rewritten; `RULES.md` §1–§4 describe them and `docs/reading-system.md` gives the class recipe for every component.

- **Colour.** The shadcn neutral scale (zero chroma) under the semantic tokens. One accent role, `action` (`--action`, `--action-foreground`, `--action-ink`); `primary` and `agent` alias it, so re-accenting a theme is three lines per theme block. Three state hues, `destructive`, `success` and `warning`, whose text form `-ink` is the hue mixed 72% (amber 62%) toward the foreground. Charts are three greys (`chart-1..3`) and `chart-track`. A new ink instrument surface (`bg-ink`, `bg-ink-surface`, `bg-ink-raised`, `text-ink-foreground|muted|faint`, `ink-signal|success|warning`) is dark in both themes, for tooltips, code and figures. `--subtle-foreground` is for graphics only. Grey first, colour for signal: no other hue exists.
- **Typography.** Geist for everything, Geist Serif for the page title only, the platform monospace for code samples only, tabular figures on `body`. Both faces are self-hosted by `@font-face` in `tokens.css` from `public/fonts/geist-variable.woff2` and `public/fonts/geist-serif-variable.woff2`. Twenty-one roles, one size each at every width (the phone/tablet/desktop steps are gone); 12px is the floor.
- **Space, radius, depth.** Space and fill, never lines: no separators, row rules or bordered cards. Radius 6 / 8 / 10 / 14 / 18 / full. Two shadows, `shadow-sm` and `shadow-lg`, reading `--elevation-sm|lg` per theme. Layout tokens for the app shell: `--width-prose` 44rem, `--width-rail` 240px, `--height-site-header` 56px, `--gap-section` 96px.
- **Motion.** 240 / 420 / 700 / 1100ms (`duration-fast|normal|slow|display`) on one ease-out, `ease-enter`, plus `ease-move` for travel. No overshoot, no squash, no press-shrink; every spring has bounce 0. New `anim-breathe`, `anim-grow-x`, `anim-flow`. Seventeen keyframes.
- **Themes.** Light and dark are both complete, and the theme follows the system setting through next-themes' `.dark` class (dark is no longer the default).

**New roles:** `type-title` (serif 48/52, the page title), `type-xsmall` (12/16), `type-label` (12/16 · 500 · uppercase · 0.05em — it owns its case, so no call site needs `uppercase`, and `check:rules` rejects that class).

**Breaking renames:** `type-badge` → `type-label` · `rounded-pill` → `rounded-full` · `shadow-e1` / `shadow-e2` → `shadow-sm` · `shadow-e3` / `shadow-e4` → `shadow-lg` · the value ramp (`*-value*`) → `action` · Inter → Geist · Geist Mono → Geist with tabular figures (`type-identifier` for ids, `type-code` for code).

**Removed:** the value ramp; `info` (an info alert, toast or icon tone is grey); `chart-4` / `chart-5`; the `action-bright` / `action-dark` ends; `glass-*`; `bloom-*` (including `bloom-cosmic` on toasts and alerts); `foil-*`; `sheen-*`; `glow-*`; `ramp-chip`; `aurora-*`; the starfield; the page glow; the rim, wall, key, btn, chip and pressed shadows; `rounded-pill`; `ease-emphasized` and the overshoot springs; the `geist` npm package and Inter. The registry's `source-foundation` item no longer depends on `geist` or `tw-animate-css`, and its manual step is now the two Geist woff2 files and their `OFL.txt`.

**Guards and tests.** `check:tokens` gains `retired-look`, which fails on any removed name with its replacement in the message; `arbitrary-ring` accepts `ring-[1.5px]`, the selection ring, by its exact spelling; `state-colour-as-text` covers `destructive|success|warning` and `color: var(--action)`. `check:refs` no longer expects `--font-geist-mono` and knows the new type keys. `check:registry` requires each `--text-*` / `--leading-*` to be declared exactly once. New `test/foundation/reading-system.test.ts` asserts the roles, faces, accent aliases, `-ink` recipe, chart greys, ink surface and the absence of every removed name. The tests for glass, foil, bloom, sheen, starfield and the page glow are deleted; `press`, `surface`, `media-scrim`, the radius ladder, the motion scale and the font count assert the new values. Audit and certification records keep their history; the values they measured belong to the old theme.

### Changed — every component follows the front-end rules
- Typography comes only from a `.type-*` role. Every stock size, weight, family, tracking, leading and case utility in `components/ui`, `components/agent`, `components/ai-elements`, the docs and the app is replaced by a role (`text-sm`/`text-xs` → `type-small`, a medium label or menu item → `type-nav`, an input → `type-body`, a title → `type-h5`).
- Motion uses the system curves only: `ease-out` → `ease-enter`, `ease-in` → `ease-exit`, `ease-linear`/`ease-in-out` → `ease-move`.
- Raw `<button>`, `<label>`, `<table>` and `<hr>` outside `components/ui` are replaced by `Button`, `Label`, `Table` and `Separator`, and the theme toggle and toast preview draw their glyphs through `Icon`.

### Changed — irreversible actions ask first
- `AlertDialogConfirm` (in `components/ui/alert-dialog.tsx`) is the whole confirmation in one element: a title, an optional description, the action's verb, and `onConfirm`, which runs only from the confirming button. Wrap the trigger, or drive it with `open` / `onOpenChange` from a menu item.
- Clearing the terminal, removing an attachment, removing a queued message and deleting a conversation from the agent history now ask first. The history keeps its Undo toast after a confirmed delete.

### Changed — layout
- `Button` wraps plain-text children in `ButtonLabel`, so a label that runs out of room ends in an ellipsis instead of being cut off.
- The docs header uses tighter padding below 640px, so a 320px screen no longer scrolls sideways.
- Docs text breaks a long code name rather than spilling out of its column, and `Meta` rows wrap their keys.
- `SelectValue` truncates with an ellipsis (its `line-clamp` was cancelled by `flex`), and `SelectTrigger` shrinks inside a narrow parent.
- `AvatarGroupCount` grows into a pill when the number is wider than the circle, so "+248" stays inside it.
- State grids in the docs choose their columns from the width they actually get (container queries), so a cell stays roughly 170px or wider even when the rail and the contents list are both shown; on phones they show one cell per row.
- The Typeset page, the docs home and the project docs say nineteen roles, not seventeen.
- The sidebar demo's team and version menus open below on mobile instead of off the left edge.
- The full-screen live workspace page no longer renders the docs header and rail hidden behind it.
- The stack trace header wraps its message to its own line when the row is narrow, instead of squeezing it to a few pixels.
- Docs frames (the page column, the preview stage and `Panel`) use 16px padding below 640px, giving phone specimens 48px more room.
- `Command` no longer scrolls the page on load. cmdk scrolls its auto-selected first item into view when it mounts, which jumped a page with an inline command below the fold; `Command` puts the page back unless focus is already inside it.

### Added — check:registry
- `npm run check:registry` (`scripts/check-registry.mjs`, in `verify` and `verify:fast`) restores the non-Flutter checks the parity script used to run: registry renames and removals, namespaced registry dependencies, the generated `public/r` index and install commands against `registry.json`, the docs catalogue against the contract, every type role declared in both the contract and `styles/typeset.css` with three steps each, and the public agent barrel.

### Added — type roles
- `type-h5` (14/20 · 15/22 · 16/24, semibold): the title of a dialog, sheet, drawer, alert dialog or card.
- `type-cta` (12/16 · 13/18 · 14/20, semibold, normal tracking, case left to the text): the call-to-action role. `Button emphasis="caps"` now sets `type-cta` in place of the size's role and no longer uppercases. Large and extra-large buttons use `type-h5`; the rest use `type-nav`.
- There are now nineteen public roles.

### Changed — type-lead
- `type-lead` is 2px smaller: 16/20 · 17/22 · 18/24.

### Changed — the tests
- `npm run check:rules` (`scripts/check-rules.mjs`, in `verify` and `verify:fast`) reads every source file's class strings, inline styles and CSS, and fails on hard-coded typography, colour or motion, an unknown `type-*` role, a raw element a DS component replaces, or a Lucide icon rendered directly instead of through `Icon` (a documented `// allow-direct-icon:` line above it is the one exception). `test/rules/{typography,colour,motion,components}.test.ts` run the same scan.
- `test/rules/component-tests.test.ts` requires every component in `components/ui`, `components/agent` and `components/ai-elements` to have its own test.
- `e2e/layout.spec.ts` opens every docs page at 320, 375, 768, 1024, 1280 and 1440px and fails on sideways scroll, text that spills or is clipped, controls something covers, and popups or dialogs that leave the screen.
- `e2e/irreversible.spec.ts` presses every destructive action (delete, remove, clear, discard, reset and the like) and fails if it changes the page without an Alert Dialog confirmation first.
- Removed the role-count tests (`typography-contract`, `typography-ownership`, `color-contract`) and `skill-contract`; the rule scan replaces them.

### Removed — Flutter parity checks
- The web system is no longer checked against the Flutter design system. Removed `npm run check:parity`, `check:audit` and `ledger` (and their place in `verify`, `verify:fast` and `verify:full`); the scripts `check-platform-parity.mjs`, `check-audit.mjs`, `build-ledger.mjs`, `build-docs-ledger.mjs` and `verify-flutter-symbols.mjs`; `e2e/ledger-evidence.spec.ts` and `test/foundation/audit-guard.test.ts`; and the data they read (`docs/contracts/`, `docs/architecture/platform-parity.md`, `docs/migrations/flutter-0.0.3-web.md`).
- The `flutter` field is gone from `lib/motion-names.ts` and the docs motion page; `flutterName`, `flutterOwnership`, `origin` and `FLUTTER_SNAPSHOT` are gone from `lib/ds/platform-contract.ts`. The Flutter assertions in the foundation tests are removed.

### Changed — model logo badges
- `ModelSelectorLogo` draws its monogram on the system: `type-badge`, foreground on the secondary surface, a 20px round chip with a border ring (14:1 contrast in dark, 18:1 in light). A caller-supplied `src` logo is 20px and never colour-inverted. `ModelSelectorLogoGroup` separates logos with a background outline instead of a dark-mode fill. The model selector demo now shows a badge on the button (re-entering on `anim-enter` when the provider changes), on every row, and a stacked group of the providers.

### Changed — the voice orb is a glass sphere again
- `VoiceOrb` is redrawn as a dark glass sphere: a lit body, two reflections turning against each other, a highlight and a rim light. It has five states (`idle`, `listening`, `thinking`, `speaking`, `asleep`), each with its own pace and motion, from the `voice-orb` utility, the `--orb-*` tokens and three new keyframes (`orb-breathe`, `orb-speak`, `orb-ripple`). Still original code with no canvas, WebGL or network request.

### Changed — cleaner source
- Explanatory essay comments are removed across `components`, `lib`, `hooks` and `app`; only lint directives, the AI Elements `Vendored change:` notes and one-line guards on non-obvious code remain. Every file compiles to the same output as before.
- Removed unused files: the AI Elements study notes, an unused docs helper, empty public placeholders, and the showcase-only `--height-cta` / `--*-showcase` tokens.

### Changed — the terminal renders its own colours
- `TerminalText` (`lib/terminal-text.tsx`) is new, original code. It reads terminal colour
  codes (16 colours, bright, 256-colour, truecolor, bold, dim, italic, underline, blink,
  inverse, hidden, strikethrough), applies carriage returns, backspaces and erase-line so
  progress output redraws in place, strips other control sequences, and can turn
  http(s), www and email text into links with a single forward scan.
- The AI Terminal uses it. `ansi-to-react`, `anser`, `escape-carriage` and `linkify-it` are
  removed, and with them the two high `npm audit` advisories.
- Output classes are `term-fg-*`, `term-bg-*` and `term-<decoration>`, resolved by the
  `terminal-colors` utility (was `terminal-ansi` with `ansi-*` classes).

### Added
- The project is released under the MIT licence (`LICENSE`). `THIRD_PARTY_NOTICES.md` credits every vendored source, and `components/ai-elements/` carries the full Apache-2.0 text beside its `NOTICE.md`.
- `docs/known-issues.md` records the dependency advisories that are known and accepted.

### Changed
- `ModelSelectorLogo` draws a local monogram. Pass your own logo through `src`; nothing is fetched from another host.
- Next.js is pinned to 16.4.0.
- The shadcn CLI is a devDependency.
- Next.js anonymous telemetry is switched off for `dev`, `build` and `start` through `scripts/next.mjs`.
- The sample images were replaced.
- The agent workspace's web-preview demo loads a page served by the app instead of an external address.

### Removed
- The per-provider `OpenIn` components. Use `OpenInLink` and the `openIn` prop.
- `Persona`. Use `VoiceOrb`.
- The earlier image-refinement frame component. Use `GeneratedImage`.
- The retired showcase page and the game-style theme experiment.

## 0.2.0 — 2026-10-03

The first tagged version. Everything since the 2026-09-04 shadcn-parity
migration.

### Added — GeneratedImage (original)
- `GeneratedImage` (`components/agent/parts/generated-image.tsx`, original): the frame a tool-generated image appears in. It holds the image's place in the reply, shows progress as clarity (heavily blurred while queued or generating, lightly blurred while refining, sharp when complete), names the stage in a small pill that leaves after Done, and offers Retry on a failure — on the system's tokens, utilities and Button.
- The AgentWorkspace draws every image a tool is making in one, from the first stage it reports to the finished picture, with Retry on a failure. The mock's Tools conversation generates a 4:3 dusk landscape to show it.

### Fixed
- Navigation Menu: the caret under the open item follows it again. `anim-enter` / `anim-exit` fill `both` and ended on `transform: none`, which outranked Radix's inline position, so it sat under the first item whatever was open.
- Removed five dependencies nothing imported: `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`, `motion`.

### Changed — the agent family is the AgentWorkspace
- `AgentWorkspace` (`components/agent/agent-workspace.tsx`, composed from Vercel AI Elements in `components/ai-elements/`, Apache-2.0, `NOTICE.md`) is now the whole agent family. The guide is `docs/agent-workspace.md`, which replaces `docs/agent-console.md`.
- Removed: the AgentConsole system — `AgentConsole`, `AgentLauncher`, `PromptBar`, the console's message, markdown, card, chip and palette parts, the Matrix and Matrix Loader, the voice orb, `VoicePill`, the Voice Indicator and its pickers, `useDictation`, and the console's third-party-derived parts (`GlideSelect`, `ThoughtLine`, `StatusMark`, `CallChip`, `SwipeRow`, `BellToggle`, and the console's image frame, since replaced by `GeneratedImage` — see Added). The OD1 "site-only" rule goes with them.
- `EffortSlider` and `SparkField` are original code (`components/agent/parts/`).
- Kept: the transport contract and run model (`components/agent/core/*`), the animated avatar (`components/agent/avatar/*`), the browser speech adapter (`components/agent/voice/speech.ts`) and the mock transport, which now plays seven conversations.
- The registry ships the `agent-workspace` block in place of `agent-console`.
- The docs code viewer moved to `components/ds/code-block.tsx`. The Bubble, Message and Message Scroller pages compare themselves with AI Message and AI Conversation (section ids `vs-ai-message`, `vs-ai-conversation`) instead of the deleted console.

### Changed — motion vocabulary is now fourteen names
- 54 keyframes → 11 system keyframes (+7 surface timelines that were never motion vocabulary).
- `press` is the one click feel (scale 0.9). `click-spring`, `press-spring`, `press-key`, `btn-spring`, `lift` retired.
- Every overlay opens on `anim-open` / `anim-close`; `tw-animate-css` removed. Sheet (and so the mobile Sidebar) keeps its edge slide as component-owned motion in `components/ui/sheet.css`.
- Avatar cube keyframes live with the avatar; the docs site's intro lives with the docs site. Neither ships in `source-foundation`.

### Typography: exactly 17 public roles

Public typography was cut down to exactly 17 roles, each owning shape only —
family, size, line height, weight, tracking — never color, case, or product
meaning:

`display` · `h1` · `h2` · `h3` · `h4` · `lead` · `body` · `small` · `nav` ·
`badge` · `code` · `identifier` · `number-sm` · `number-base` · `number-md` ·
`number-lg` · `number-xl`.

Fonts: Inter for words, Geist Mono for code and numerics. The Redaction font
and the `accent` role were removed completely; uppercase transforms were
removed system-wide (case now belongs to the component that needs it, never
to a type role). Breakpoints are 768px and 1024px only.

Retired role → replacement:

| Retired | Replacement | Notes |
|---|---|---|
| `accent` | `display` or the correct heading | Redaction font removed |
| `nav-sm` | `nav` | |
| `caption` | `small` | Muted ink only where component semantics require it |
| `label` | `body` or `small` | Weight/case/tracking belong to the label component |
| `section` | `small` | Case/tracking belong to the section-header component |
| `wordmark` | `nav` | Brand treatment belongs to the wordmark component |
| `serial` | `identifier` | Case/tracking belong to the serial-bearing component |
| `micro` | `small` | Removed uses unreadable at 14px |
| `tag` | `badge` | Case/tracking belong to Badge/the owning chip |
| `chip` | `badge` | |
| `num-xs`, `num-sm` | `number-sm` | |
| `num` | `number-base` | |
| `num-md` | `number-md` | |
| `num-lg` | `number-lg` | |
| `num-xl` | `number-xl` | |

Breaking: any consumer still spending a retired class name (`.type-accent`,
`.type-label`, `.type-num`, etc.) will fail `check:refs` and render nothing
sized — these classes no longer exist in `styles/typeset.css`. Owner-visible
size identity changes as part of this pass: `text-xs` 12→14 (kbd, chart
ticks, menu shortcuts), `text-sm` 13→14, `text-base` 15→16, `text-lg` 17→18,
`nav` 13.5→16, `micro` 10.5→14.

### Canonical stylesheet boundaries

The system's definition now lives in exactly four files, imported in order by
`app/globals.css` (which holds nothing else):

- `styles/tokens.css` — colour, radius, shadow, spacing
- `styles/typeset.css` — the 17 type roles
- `styles/motion.css` — durations, easing, named animations
- `styles/utilities.css` — sanctioned effect utilities

`npm run check:tokens` fails the build on any hardcoded colour, type size,
tracking, radius, duration or easing literal anywhere outside those four
files, including vendored shadcn components. `npm run check:refs` fails on
any class or `var()` reference that resolves to nothing. Both guards ran
clean across every source file in this migration's final gate (see the
release report for the exact file count).

### Component corrections (by batch, `docs/audits/web-component-audit.md`)

- **Batch 1** (buttons, forms, selects/pickers, selection controls — 22
  rows): 15/22 release-ready. RadioGroup's arrow-key selection race
  (Radix roving-focus vs. document-level keydown ordering), Checkbox/
  RadioGroupItem/Switch hit targets short of 44×44 at the current row
  pitch, and Calendar's 28×28 day cell are recorded as owner decisions,
  not fixed in place — re-implementing Radix's roving focus or widening
  hit targets without an owner call on row spacing would fork the
  primitive. Combobox and Command are `blocked(docs)`: several exported
  parts (chips, CommandDialog, etc.) have no specimen yet.
- **Batch 2** (dialogs/overlays, menus — 10 rows): 7/10 release-ready.
  DropdownMenu, ContextMenu and Menubar are `blocked(accessibility)` on
  the same 224×36 menu-row pitch as batch 1's targets — one owner decision
  spans both batches. Fixed in place: an untrue "tooltip captured" claim
  on AlertDialog's truncation-gated tooltip (replaced with a real
  clipped-label Playwright assertion), an unnamed Popover trigger, and a
  viewport-fit guard that ignored the bottom edge and scrollbar width.
- **Batch 3** (disclosure, feedback, data display — 25 rows): 24/25
  release-ready, seventeen corrections (thirteen real defects: a
  filled-forwards accordion animation permanently pinning a panel's open
  height, an `ItemGroup` rendering null/boolean children as empty list
  items, a `Spinner` with `role="status"` and no announced content,
  among others). Tabs is `blocked(accessibility)`: a 70×32 trigger against
  the 44 floor, on the same row-pitch decision.
- **Batch 4** (charts, layout primitives, sidebar — 15 rows): 15/15
  release-ready after this session's screenshot review closed the last
  three rows (IconSwap, Icon, Prose) that were blocked on visual evidence
  no one had actually looked at.
- **Batch 5** (agent console, history, composer, attachments — 34 rows):
  30/34 release-ready. A `setTimeout`-based rename race in one history
  control was replaced with an armed-flag pattern; rows 84/85 (waveform/
  visualiser motion) are honestly `pending(motion, visual)`, not
  `complete` — a behaviour test exists but no test drives the actual CSS
  keyframes. Rows 102/103 (the vendored WebGL orb) stay `blocked` on a
  documented WebGL/RAF limitation, not fixed.
- **Batch 6** (site chrome, sections, motion specimens — 31 rows): 31/31
  release-ready. `SiteHeader`'s 768–1023px navigation gap was fixed; every
  motion component now has a live specimen instead of a static frame.

### Documentation redesign

The root route (`/`) now presents the design system landing page. A new `/design-system/docs/*` section (Introduction, Installation, Theming,
Typeset, CLI, Registry, Skills, Changelog) was added. All 26 component
specimen pages under `/design-system/components/**` were restructured into a
fixed Installation → Usage → API → Accessibility contract, with every install
command sourced from the generated registry catalog (`commandFor()`) instead
of hand-typed — 71 call sites across all 26 pages, verified byte-for-byte
against `public/r/commands.json` by `npm run docs:validate`.

A real defect surfaced and was fixed during this work: `CodeBlock`'s
recognized-language render branch (used by every `bash` command block,
including the root page's install command) was missing `overflow-x-auto`,
letting a long registry URL push the whole page wider than a 375px viewport.
Fixed in `components/agent/parts/code-block.tsx` — the owning primitive, not
a page-level patch.

### shadcn-compatible registry

76 registry items — 1 foundation, 67 `registry:ui` (66 `components/ui/*` +
`use-replay-on-state-change`), 3 hooks (`use-mobile`, `use-latest`,
`use-reduced-motion`), 5 blocks (`agent-console`, `site-chrome`,
`site-reading-nav`, `site-sections`, `site-layout`) — built with the real
`shadcn build` CLI and validated against `shadcn`'s own zod schema (170
tests). Every `dependencies`/`registryDependencies` entry is derived from
real parsed imports, not hand-typed, so a declared dependency can never
silently drift from what a file actually imports.

Install: `npx shadcn@latest add @elattar/foundation`, then any component or
block by name (exact commands on `/design-system/docs/registry`, generated
from the catalog). A real rehearsal against a fresh `create-next-app`
consumer installed foundation, Button, Dialog, Form, Select, Sidebar, the
`agent-console` block and the `site-chrome` block over HTTP; `tsc --noEmit`
and `next build` both passed in the consumer.

**Dev-only caveat:** the registry base URL baked into `public/r/commands.json`
and `public/llms.txt` today is `http://127.0.0.1:3200/r` — a local static
server this repository starts for rehearsal, not a public host. No install
command on any documentation page will work for an outside consumer until a
production `REGISTRY_URL` (see `scripts/registry-manifest.mjs`) is set and
the registry is actually hosted somewhere reachable. `public/fonts/
inter-variable.woff2` cannot be delivered through a registry item (binary
content does not round-trip through the JSON string `content` field) — the
foundation item's `docs` field documents the one manual copy step instead.

### AI skill update

`.claude/skills/elattar-building-ui/SKILL.md` and its four reference files
(`component-contracts.md`, `traps.md`, `verify.md`, `state-inventory.md`)
were updated to name only current APIs, roles, commands and verification
gates — every retired type role, dead font reference, and superseded
component API was swept out. `test/docs/skill-contract.test.ts` (72 assertions,
71 passing / 1 skipped pending a built registry) guards the skill text
against drift: it fails if a retired role or a stale command reappears.

### Breaking: motion vocabulary renamed to Flutter role names

Every web motion token, utility and keyframe was renamed from a private,
product/feel vocabulary (`jelly`, `pulls-*`, `spring` as a curve
name, `base`) to the role names `flutter-design-system` already uses —
`MotionDurations`, `MotionCurves`, and the `*Motion` widget family. **No value
changed**: every duration, cubic-bezier and keyframe body is byte-identical
before and after this rename; only the name changed. There are no
compatibility aliases for any retired name — the only aliases kept are the
three Tailwind vocabulary repoints `--ease-in`, `--ease-out`, `--ease-in-out`,
which point at the renamed role tokens exactly as `--text-sm` points at
`--text-small`.

**Migration for consumers who copied components out of this repo:**
`node scripts/rename-motion.mjs` — the one-pass anchored rename this project
used on itself, driven by `lib/motion-names.ts`.

**Durations (`--duration-*`)**

| Before | After | Flutter |
|---|---|---|
| `--duration-base` 250ms | `--duration-normal` | `MotionDurations.normal` |
| `--duration-overlay` 320ms | `--duration-overlay-enter` | `MotionDurations.overlayEnter` |
| `--duration-jelly` 420ms | `--duration-open` | `MotionDurations.open` |

Every other duration token (`tick`, `fast`, `slow`, `reward`, `bloom`, `sway`,
`sway-alt`) is unchanged. Twenty new tokens were also added, each replacing a
literal previously written by hand inside a `@utility` — `--duration-pop-in`,
`--duration-state-change`, `--duration-spring-up`, `--duration-sign-on`,
`--duration-spin`, `--duration-caret`, `--duration-check-draw`,
`--duration-dash-draw`, `--duration-dot-pop`, `--duration-ratchet`,
`--duration-shimmer`, `--duration-shimmer-text`, `--duration-pulse-live`,
`--duration-press-in`, `--duration-press-spring-up`, `--duration-beat-hover`,
`--duration-beat-press`, `--duration-foil-drift`, `--duration-glint`,
`--duration-cosmic-drift-deep`, `--duration-cosmic-drift-near` — same values,
new names.

**Easings (`--ease-*`)**

| Before | Value | After | Flutter |
|---|---|---|---|
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `--ease-emphasized` | `MotionCurves.emphasized` |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | `--ease-enter` | `MotionCurves.enter` |
| `--ease-in` | `cubic-bezier(0.7, 0, 0.84, 0)` | `--ease-exit` | `MotionCurves.exit` |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | `--ease-move` | `MotionCurves.move` |

`--ease-out-flex`, `--ease-settle` and `--ease-standard` are unchanged.
`--ease-in`, `--ease-out` and `--ease-in-out` still exist as Tailwind's own
vocabulary, repointed at the renamed tokens above — the one exception to "no
compatibility aliases."

**Utilities (`@utility anim-*`)**

| Before | After | Flutter |
|---|---|---|
| `anim-jelly-in` | `anim-open` | `OpenMotion` |
| `anim-jelly-out` | `anim-close` | exit half of `OpenMotion` |
| `anim-jelly` | `anim-state-change` | `StateChangeMotion` |
| `anim-spring-up` | `anim-spring-entrance` | `SpringEntranceMotion` |
| `anim-pop-in` | `anim-entrance` | `EntranceMotion` |
| `anim-ratchet` | `anim-discrete-progress` | `DiscreteProgressMotion` |
| `anim-sign-on` | `anim-text-reveal` | `TextRevealMotion` |
| `anim-shimmer` | `anim-loading-shimmer` | `LoadingShimmerMotion` |
| `anim-pulse-live` | `anim-live-pulse` | `LivePulseMotion` |
| `anim-unfold` | `anim-expand` | `expand` |
| `anim-fold` | `anim-collapse` | `collapse` |

Every other utility (`anim-fade-up`, `anim-reveal`, `anim-spin`, `anim-caret`,
`anim-progress-indeterminate`, `anim-check-draw`, `anim-dash-draw`,
`anim-dot-pop`, `anim-panel-in`, `anim-fade-in`, `anim-row-in`, `anim-row-out`,
`anim-swap-in`, `anim-split-in`, `anim-blur-word-in`, `anim-intro-rise`,
`anim-intro-panel`, `anim-intro-glow`, `anim-shimmer-text`, `anim-confirm-in`,
`anim-confirm-out`, `anim-blur-out`, `anim-blur-in`, `slide-pill`,
`swap-roll`, `press`, `click-spring`, `press-spring`, `press-key`, `lift`,
`btn-spring`) is unchanged.

**Keyframes (`@keyframes`)**

| Name before | After |
|---|---|
| Fourteen older keyframes | `ds-*`, one-to-one — the old names are retired in favour of `ds-*` |
| `pulls-*` (21 keyframes) | `ds-*`, one-to-one |

`pulls-pop-in` was deleted outright rather than renamed: no `@utility`
referenced it. Every keyframe outside those two groups (`agent-cube-*`,
`star-sway*`, `cosmic-drift-*`, `value-foil-drift`, `value-glint`,
`action-beat`, `check-draw`, `dash-draw`, `dot-pop`, `ds-sweep`, `ds-travel`)
is unchanged.

Every value was re-verified against `styles/motion.css`. Machine-readable
source: `lib/motion-names.ts`. Flutter parity: `docs/contracts/flutter-web-foundation-parity.md`
§8.

### Verified breaking migrations

Consumers of the previous system will break, by design, on:

- Any class name from the retired-role table above (`check:refs` catches it).
- The uppercase text-transform previously applied by several type roles —
  removed; a component that relied on a role for case must now apply it
  itself.
- `text-xs`/`text-sm`/`text-base`/`text-lg` size identities listed above.
- Any import of the removed Redaction font.
- Any class name from the motion rename above (`anim-jelly-in`, `anim-unfold`,
  `--duration-jelly`, `--ease-spring`, and the rest of the retired names) —
  `check:tokens`' `retired-motion-name` rule catches it.

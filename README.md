# Elattar's Design System

A token-driven design system in light and dark, built to be lifted into other products — every colour, size, radius and curve comes from a token, enforced at build time. Its look is **the reading system**: Geist, the shadcn neutral scale, one accent, three signal hues and an ink instrument surface, made for pages that carry long text, charts and diagrams.

**→ [`/design-system`](http://localhost:3000/design-system) is the live reference** (`npm run dev` first). **→ [`/design-system/docs/introduction`](http://localhost:3000/design-system/docs/introduction)** is the rendered documentation — start there for the three ideas that explain the rest. **→ Read [`RULES.md`](RULES.md) before writing any UI** — every rule for this codebase is in that one file, and §10 covers taking the system into a new project. **→ [`CHANGELOG.md`](CHANGELOG.md)** records what changed in the current migration, including breaking type-role renames.

Release status: not yet published. `docs/audits/web-component-audit.md` carries the component-by-component release ledger: per-axis evidence, and what is `release`-ready versus `blocked` or `pending`, and why. Accepted dependency advisories and other known limits are in [`docs/known-issues.md`](docs/known-issues.md).

## Install

The system ships as a shadcn-compatible registry — install exactly the files a project needs with the CLI you already have:

```bash
npx shadcn@latest init
```

Then add the foundation item — its exact, copy-pasteable command (read live from the built registry, never typed by hand) is on [`/design-system/docs/installation`](http://localhost:3000/design-system/docs/installation). The foundation installs `styles/tokens.css`, `styles/typeset.css`, `styles/motion.css`, `styles/utilities.css`, `app/globals.css`, `lib/utils.ts` and `components/ui/{icon,icon-swap}.tsx`. Every other item declares it as a registry dependency, so installing any component pulls it in automatically. Every item and its exact install command are listed at [`/design-system/docs/registry`](http://localhost:3000/design-system/docs/registry).

The base URL baked into those commands comes from a single `REGISTRY_URL` environment variable (default `http://127.0.0.1:3200/r` for local dev) — set it to your deployed origin and run `npm run registry:build` to publish a production registry, no code changes needed.

## Your first component

The exact command for any component (e.g. `button`) is on the [Registry](http://localhost:3000/design-system/docs/registry) page. Once installed:

```tsx
import { Button } from "@/components/ui/button";

export function Example() {
  return <Button>Continue</Button>;
}
```

Every base component reads tokens — `bg-card`, not `bg-neutral-900` — so a rebrand is an edit to `styles/tokens.css`, not a sweep through the component tree.

The foundation item cannot carry binary files, so copy `public/fonts/geist-variable.woff2`, `public/fonts/geist-serif-variable.woff2` and `public/fonts/OFL.txt` into your project's `public/fonts/` by hand; `styles/tokens.css` already declares the `@font-face` rules that load them.

## Architecture

**Nothing is hardcoded.** No hex, no `rgba()`, no `text-[13px]`, no `duration-[220ms]`, no Tailwind stock palette — anywhere except four files under `styles/`, which is where the system is defined: `styles/tokens.css` (the faces, colour, radius, the two shadows, layout measures), `styles/typeset.css` (the 22 type roles and the prose flow), `styles/motion.css` (durations, easing, named animations) and `styles/utilities.css` (the sanctioned effects). `app/globals.css` is the entry `components.json` names — it imports the four in that order and holds nothing else.

This is enforced, not aspirational: `npm run check:tokens` fails the build on any hardcoded literal, across every file including the vendored shadcn components. `npm run check:refs` is its mirror — it catches a reference that resolves to **nothing** (an unknown Tailwind class, an undeclared `var()`, a `.type-*` that does not exist), which is otherwise completely silent in a browser.

The exhaustive component ledger and repeatable browser checks are recorded in [`docs/component-certification.md`](docs/component-certification.md).

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind v4 (CSS-first `@theme`) · shadcn/ui on Radix · next-themes · three.js · Lucide

**Grey first, colour for signal.** The surfaces and text are the shadcn neutral scale, with zero chroma. Green means done or better, amber means alert, red means harm; nothing else gets a hue. Charts use three greys and a track. Groups are made with space and fill, never lines: no separators, no row rules, no bordered cards.

**One accent, named for its role.** `--action` is whatever the theme accents with — the primary button, the selected item, the filled meter, the changed node — and `primary` and `agent` are aliases of it. In this theme it is near-black on light and near-white on dark. **Re-accenting the whole system is three lines per theme block** (`--action`, `--action-foreground`, `--action-ink`), because no component names a hue.

**Light and dark are both complete**, and the theme follows the reader's system setting: `next-themes` sets `.dark` on `<html>`; `:root` is light. Only `-ink` carries text: each state hue's text form is the hue mixed toward the foreground, so `text-success-ink` reads in either theme. Tooltips, code and instrument figures sit on the ink surface, which is dark in both. **If a colour needs a `dark:` variant, the token is wrong.**

**Typography:** Geist for everything, Geist Serif for the page title only, monospace for code samples only, tabular figures throughout, 12px as the floor. **Motion:** 240 / 420 / 700 / 1100ms on one ease-out curve, nothing overshoots.

### What's here

| Route | Contents |
|---|---|
| `/design-system` | Hub — foundations index, component families, the hard rules |
| `/design-system/docs/*` | Rendered documentation — introduction, installation, theming, typeset, CLI, registry, skills, changelog |
| `/design-system/colors` | The neutral scale, surfaces, the accent, the three states and their `-ink`, chart greys, the ink surface, measured contrast ratios in both themes |
| `/design-system/typography` | Geist and Geist Serif, all 21 type-role specimens, tabular-numeral proof |
| `/design-system/spacing` | The 4px ladder, the radius steps, the app shell, breakpoints |
| `/design-system/shadows` | The two shadows, and the fills that make most surfaces need none |
| `/design-system/motion` | Durations, easing curves and named animations — all running live |
| `/design-system/icons` | The `Icon` component and the curated glyph set, one meaning per glyph |
| `/design-system/components/base` | shadcn primitives restyled through tokens |
| `/design-system/components/agent` | A complete AI console — transcript, composer, avatar, voice |

**Base** is generic chassis any product could use. **Agent** is a complete AI console pointed at a transport you supply — written from scratch, but product-agnostic by construction, so it travels with the system. There is no product family in this repository; add your own beside `ui/` and `agent/`, never inside `ui/`.

## Development commands

```bash
npm install
npm run dev             # localhost:3000 → /design-system
npm run build
npm run typecheck
npm run lint
npm run check:tokens    # literals that should be tokens
npm run check:refs      # token references that resolve to nothing
npm run docs:validate   # nav/link/command integrity, regenerates public/llms.txt
npm run verify          # tokens → refs → typecheck → lint → build
```

## Contributing

**[`docs/design-system.md`](docs/design-system.md)** is the short orientation. **[`docs/project-structure.md`](docs/project-structure.md)** lists every folder and what each file does. **[`RULES.md`](RULES.md)** is the law — read it before writing any UI. If you are an agent, `AGENTS.md` is the entry point and it routes to the **`elattar-uiux-design`** plugin in `plugins/elattar-uiux-design/` — the UI/UX skill with its rules, workflow and checks.

The hard rules in short:

1. Nothing is hardcoded — the four `styles/*.css` files are the only ones with literals
2. One vocabulary, and it is shadcn's
3. Grey first, colour for signal — green better, amber alert, red harm
4. One accent, `action`; re-accent in three lines per theme
5. Only `-ink` carries text
6. Space and fill, never lines; two shadows, `sm` and `lg`
7. Geist for words and numbers; the serif for the page title only; 12px is the floor
8. Money out is not red — red means harm

Before opening a change, run `npm run verify` and `npm run docs:validate`; both are enforced in CI.

## License

MIT — see [LICENSE](LICENSE). Third-party notices: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

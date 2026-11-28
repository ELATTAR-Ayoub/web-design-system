# 07 — Nine vertical navigation patterns (Ariakit Recipes preview)

- **Source:** https://www.instagram.com/ariakitjs/reel/DgGo9CTiYUJ/ (posted 2026-11-23, 54 s, 936 likes)
- **Caption:** "9 types of navigation UI I'm working on for Ariakit Recipes. Which one do you prefer?"
- **How this was read:** 10 frames, one per pattern plus the closing overview grid. No audio. Each pattern is demoed with a moving **"following highlight bar"** in slow motion (0.1× speed, real transitions shown as roughly 50–200 ms).
- A viewer asked "What is the name of that following highlight bar?" The pattern is an animated active indicator that slides between items, usually built with a shared layout animation.

## Shared anatomy (all nine)

- Dark surface, a small section title above the list ("Edge bar", "Rail guide" …).
- **Two separate indicators:**
  1. A **hover/active pill**: a rounded, filled background behind the item under the pointer or the selected item.
  2. A **current-position marker**: a thin, high-contrast vertical bar (or dot or ring) on the inline-start side. It slides to the active item.
- Active item text turns bold and bright, while inactive items stay muted.
- Hierarchy is shown with indentation plus a guide line.

## The nine patterns

| # | Name | Use it for | Distinctive detail |
|---|---|---|---|
| 1 | **Edge bar** | App sidebar (Home, Inbox, Reports, Team, Billing, Settings) | Icon + label rows. A short vertical bar sits *outside* the item's pill on the left (with a gap, see reel 10). |
| 2 | **Rail guide** | Docs nav with nesting (Overview → Components → Button → Dialog → Modal → Theming) | A continuous thin vertical rail runs down the whole list, and the active segment of the rail lights up. Nested levels are indented. |
| 3 | **Smooth guide** | Docs nav, deeper nesting (Installation → Vite / Next.js → App Router) | Like the rail, but the rail **steps in and out with rounded corners** as nesting changes. The indicator follows the curve. |
| 4 | **Dotted** | Linear process or timeline (Research → Design → Prototype → Build → Test → Launch) | A small dot per item on a faint vertical line. The active dot is bright. |
| 5 | **Numbered** | Steps with sub-steps (Create the project, Add the database → Choose a provider / Run the setup, Connect the API, Deploy) | Numbered circular badges for top-level steps. Sub-steps hang off a guide line. |
| 6 | **Ring markers** | Wizard or onboarding (Account, Profile, Workspace, Integrations, Invite the team, Finish) | Numbers in filled circles. The current step is an **outlined ring**. |
| 7 | **Disclosure** | Collapsible groups (Guides ▾ Install / Deploy, Reference ▸) | Chevron toggles. Children appear under a guide line, and the active-bar marks the current child. |
| 8 | **Checked** | Course or progress tracking (Basics ✓, State 2 ▾ Adding state ✓, Derived state, Effects, Refs) | Completed items get a blue filled check. In-progress groups show a **progress ring** around their count. Unvisited items get an empty circle. |
| 9 | **Table of contents** | On-page TOC with a scroll minimap (Overview, Examples → Basic tabs / Vertical tabs, Styling → Active tab / Tab panels, Accessibility) | The guide line **bends** around indented items (a curved, rail-like path), with dots on the path at the visible headings. A minimap of the page sits on the right, with highlighted blocks. |

## Design principles visible across the set

1. **Separate "where I am" from "what I'm pointing at."** The marker bar shows the current location. The filled pill shows hover or selection, and both animate independently.
2. **Indicators move; they don't blink.** The highlight slides between items (a shared-element motion) in about 100–200 ms.
3. **Hierarchy is drawn, not just indented.** Rails, smooth rails, dotted lines and bent TOC lines make nesting legible.
4. **Status lives in the marker slot.** Number, dot, ring, check or progress ring all occupy the same inline-start column, so lists of different types line up.
5. **Same metrics for every variant:** row height, pill radius and text styles are identical across all nine. Only the marker changes. That makes them one component with a `marker` variant, not nine components.

## Building it as a DS component

```tsx
<NavList variant="edge-bar" | "rail" | "smooth-rail" | "dotted" | "numbered" | "ring" | "disclosure" | "checked" | "toc">
  <NavItem href="/inbox" icon={<InboxIcon />} current>Inbox</NavItem>
  <NavGroup label="State" status={{ done: 1, total: 4 }}>
    <NavItem status="done">Adding state</NavItem>
    <NavItem current>Derived state</NavItem>
  </NavGroup>
</NavList>
```

- Use `aria-current="page"` (or `"step"` for wizards and `"location"` for a TOC) on the current item.
- For the TOC variant, drive `current` from an `IntersectionObserver` over the page headings.
- Disclosure groups use `aria-expanded` on the toggle. Ariakit's `Disclosure` covers this.

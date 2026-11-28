# DS Information — research from @ariakitjs

Design-system research taken from the Instagram account **[@ariakitjs](https://www.instagram.com/ariakitjs/)** (Ariakit, the accessible React component toolkit by Diego Haz). The account describes itself as "building a collection of design patterns and code recipes for your AI agents", and the posts are short, precise breakdowns of UI geometry and interaction details.

## Start here

| If you are… | Read |
|---|---|
| an agent about to build or change UI in this repo | [`agent-guide.md`](agent-guide.md), then the spec you need |
| looking for the reasoning | [`principles.md`](principles.md) |
| implementing a calculation | [`formulas.md`](formulas.md) |
| building a component | [`component-specs.md`](component-specs.md) |
| checking what a reel actually showed | [`reels/`](reels/) |

## The 12 posts analysed (newest first)

| # | Post | Topic | Type |
|---|---|---|---|
| 01 | [DgX5GxIFg6V](reels/01-scrollable-tabs-five-details.md) | Scrollable tabs: 5 details for mouse, finger, keyboard | carousel |
| 02 | [DgQdaYhCFeA](reels/02-pill-button-optical-padding.md) | Pill buttons: concentric icon, π end compensation | reel 112 s |
| 03 | [DgNkLyhvAyp](reels/03-hover-only-actions.md) | Stop hiding close buttons behind hover | reel 28 s |
| 04 | [DgQKpAKllsN](reels/04-folder-tabs-five-details.md) | Folder tabs: 5 details | carousel |
| 05 | [DgJCtjkCLIQ](reels/05-icon-text-box-alignment.md) | Icon + wrapping text box; stop using `align-items: center` | reel 95 s |
| 06 | [DgLBG5PllsW](reels/06-app-shell-five-details.md) | App shell: 5 details | carousel |
| 07 | [DgGo9CTiYUJ](reels/07-nine-navigation-patterns.md) | 9 vertical navigation patterns | reel 54 s |
| 08 | [DgDQ5J-iddN](reels/08-button-optical-padding-math.md) | Button padding with CSS math (**foundation, read first**) | reel 64 s |
| 09 | [DgAudA9CJwl](reels/09-app-shell-sidebar-toggle.md) | Sidebar toggle that never moves | reel 40 s |
| 10 | [Df5keXnClXV](reels/10-active-nav-item.md) | Active nav item visibility | reel 58 s |
| 11 | [Df0BXjQi2MW](reels/11-scrollable-tabs.md) | Scrollable tabs (first version) | reel 64 s |
| 12 | [DfxUCLXi2tj](reels/12-tabs-folder-shape.md) | Tabs: the folder shape | reel 40 s |

Logical reading order for the geometry: **08 → 05 → 02 → 12 → 04 → 11 → 01 → 09 → 06**, then 10, 07 and 03.

## How this was gathered, and its limits

- **Method:** each post was opened in a browser **without logging in**. Reels were sampled frame by frame, every 4–7 seconds (8–17 frames per reel). Carousels were read one slide at a time. Captions and visible comments were read as text. Code, measurements and verdict labels were transcribed from the frames.
- **No audio.** His reels have voiceover, which wasn't captured. Everything here comes from on-screen code, annotations, slide text and captions. Lines marked *(inferred)* or *(derived)* were reconstructed rather than shown verbatim.
- **12 posts, not 20.** The request was the latest 20 videos. Logged out, Instagram only shows the 12 most recent posts of the account's 40, and web search doesn't index the older ones. The 12 here are the 9 reels and 3 video carousels that were reachable. Getting the remaining 8+ needs either a logged-in browser session or video files saved locally.
- Collected on 2026-11-29.

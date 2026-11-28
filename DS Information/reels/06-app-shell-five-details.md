# 06 — App shell: 5 details you only notice when they're missing (carousel)

- **Source:** https://www.instagram.com/ariakitjs/p/DgLBG5PllsW/ (posted around 2026-11-25 — page showed "4 days ago"; carousel of 7 slides, each a short video)
- **Companion to:** [09 — sidebar toggle](09-app-shell-sidebar-toggle.md) (his pinned reel), with [12 — tabs](12-tabs-folder-shape.md) and [11 — scrollable tabs](11-scrollable-tabs.md)
- **How this was read:** one frame per slide. Every slide carries its own title and explanation as text, quoted closely below. No audio.

## Slide 0: overview

The title "5 details of an app shell", with the shell annotated ①–⑤: ① sidebar toggle, ② logo plus "Notes", ③ the active tab "Trip", ④ the tab scroll button `›`, ⑤ the "+" new-tab button.

## 01 / 05: The button stays put

> The button sits on a layer above the sidebar and the tabs. It opens and closes the sidebar from one place, so the pointer never moves.

The frame shows the toggle with a green **"0 px"** movement badge.
**Implementation:** the toggle is not a child of the sidebar or the tab bar. It's on its own layer (a higher stacking context, fixed to the shell's corner), and both regions lay out *around* it.

## 02 / 05: The logo joins the button

> The logo sits beside the button, on the same layer. When the sidebar opens, the logo is the header of the sidebar.

The logo ("Notes" plus its icon) is grouped with the toggle on the top layer, so when the sidebar collapses, the logo stays put alongside the button and the tabs make room. A commenter's point: animating the logo separately "never quite lands with the button". Keeping toggle and logo as one block turns the collapse into a single motion.

## 03 / 05: The corners line up

> The tab, its curve, and the panel have one radius. As the tab comes to the corner of the panel, the curves shrink until the two edges join.

The frame shows radius **14** at 0.1× speed (240 ms on the timeline). This is the rule from reel 12: the concave foot radius shrinks toward 0 as the active tab reaches the panel's corner, and the tab's edge then becomes the panel's edge.

## 04 / 05: The tabs scroll

> When the tabs do not fit, the row scrolls. A scroll button shows on each side that has more tabs.

The `‹` button sits between the logo and the first tab. See reel 11 for the full overflow rules (fade on touch, dim while hovered, `scroll-padding` for keyboard).

## 05 / 05: Tabs open and close

> A new tab comes into view, and the row scrolls when it is full. When the selected tab closes, the tab before it takes the selection.

Two behaviour rules:

1. **Opening:** a new tab is scrolled into view automatically.
2. **Closing the selected tab:** selection moves to the **previous** tab, the one before it, not the next one. That matches browser and editor conventions and keeps the user's place.

## Slide 6: "What do you want to see next?"

A recap grid (01 Button, 02 Logo, 03 Corners, 04 Scroll, 05 Tabs, 06 Your pick). It's an audience prompt, with no new content.

## Rules to take into a design system

1. A shell's persistent controls (sidebar toggle plus logo) live on **one layer above the collapsible regions** and never move.
2. Elements that should move together are one block, not two animations.
3. Tabs and panel share one radius token. Concave feet shrink to 0 at the panel's corner.
4. Overflowing tab rows scroll, with scroll buttons only on sides that have hidden tabs.
5. Newly opened tabs scroll into view. Closing the selected tab selects the previous one.

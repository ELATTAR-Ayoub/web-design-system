# 03 — Stop hiding close buttons behind hover

- **Source:** https://www.instagram.com/ariakitjs/reel/DgNkLyhvAyp/ (posted 2026-11-25, 28 s)
- **How this was read:** 7 frames plus the caption. No audio.

## Caption

> Stop hiding close buttons behind hover. A UI design tip on actions that show only on hover:
> ❌ It shows under your pointer, and you close a tab by mistake.
> ✅ Show destructive actions always.
> ↔️ Give the label room with min-width.
> 📂 Hover is fine for a button that only opens a menu.

## What the frames show

1. **"Closed by mistake":** editor tabs (`styles.css`, `utils.ts`). The ✕ appears only on hover. The user moves to click the tab, the ✕ appears under the pointer as it arrives, and the click closes the tab.
2. **"Visible for 0.11 s":** slowed to 0.1×, the ✕ on `api.ts` was visible for only 0.11 s before the click landed on it. That's no time to notice it.
3. **"Always visible":** every tab shows its ✕ permanently (highlighted rings around each close button).
4. **`min-width: 8em`, with "Selects 59px" and "Closes 24px":** each tab gets a minimum width, so the selectable label area (59 px) stays much larger than the close target (24 px) even for short names like `api.ts`.
5. **Result:** `api.ts ✕ | styles.css ✕ | utils.ts ✕`, with close buttons always shown, quieter on inactive tabs.
6. **Where hover-reveal *is* fine:** a vertical file list where hovering a row reveals a `⋯` button that **only opens a menu** (Rename, Duplicate, Delete). Clicking it by accident only opens a menu, which is harmless. The destructive "Delete" is one more deliberate step inside the menu.
7. **Resting state:** the file list with no visible actions until hover.

## The principle

An action that appears under the pointer *as the pointer arrives* can be clicked before the user knows it's there. Whether that's acceptable depends on **what an accidental click costs**:

| Revealed action | Accidental click | Verdict |
|---|---|---|
| ✕ close tab, delete, remove | Loses work or state | **Always visible** |
| `⋯` opens a menu | Opens a menu, nothing lost | Hover-reveal is OK |

## Rules to take into a design system

1. **Destructive or state-changing actions are never hover-only.** Always render them, styled at lower emphasis on inactive items if needed.
2. Hover-reveal is allowed only for actions whose accidental activation is harmless, like opening a menu or popover.
3. Items with inline actions get a `min-width` (for example `8em`), so the primary hit area stays clearly larger than the action's hit area.
4. Keyboard and touch users can't hover. Any hover-revealed control must also show on `:focus-within` and be reachable without hover, as Ariakit menus are.
5. Related: reel 11 (don't pull a button from under the pointer) and reel 09 (don't put a close button where a toggle was). It's the same theme: **controls must not appear, move or vanish under the pointer**.

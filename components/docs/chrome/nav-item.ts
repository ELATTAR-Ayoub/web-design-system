/* The docs chrome's nav item: the views rail, the drawer, on-this-page.
 *
 * Box: an optical row (styles/utilities.css), 32 tall on 14/20 text, so the
 * label clears the edge by what it clears the top. No hand padding.
 *
 * Current item (reel 10, "DS Information/reels/10-active-nav-item.md"): three
 * cues, never one. A tint, the strong weight, and a high-contrast bar on the
 * inline-start side that sits OUTSIDE the fill with a gap each side, so it
 * never meets the item's tint, the container edge or a scrollbar. The bar is
 * 3 wide and 4 off the fill: a list using it must leave at least 3 spacing
 * (12px) at its inline start. Styled from `aria-current`, so the visual state
 * and the accessible state cannot drift apart. */

export const NAV_ITEM =
  "relative flex items-center optical optical-md rounded-md transition-colors duration-fast ease-enter";

const BAR =
  "before:pointer-events-none before:absolute before:inset-y-1/4 before:-start-1.75 before:w-0.75 before:rounded-full before:bg-foreground";

export const NAV_ITEM_REST =
  "type-small text-muted-foreground hover:bg-accent hover:text-foreground active:bg-accent";

export const NAV_ITEM_CURRENT = `type-nav bg-accent text-foreground ${BAR}`;

/** The bar alone, for a list whose tint travels on its own element
 *  (on-this-page): put it on the travelling indicator. */
export const NAV_BAR = BAR;

/** The top bar's links: the same box and cues, the bar on the block-end side
 *  (a horizontal list has no inline-start edge to give it), 4 below the fill. */
export const TOP_NAV_ITEM_CURRENT =
  "type-nav bg-accent text-foreground after:pointer-events-none after:absolute after:inset-x-1/4 after:-bottom-1.75 after:h-0.75 after:rounded-full after:bg-foreground";

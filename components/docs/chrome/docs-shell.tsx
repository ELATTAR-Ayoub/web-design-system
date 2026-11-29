"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

import { DocsHeader } from "@/components/docs/chrome/docs-header";
import { DocsRail } from "@/components/docs/chrome/docs-rail";
import { OnThisPage } from "@/components/docs/chrome/on-this-page";
import { SkipLink } from "@/components/docs/chrome/skip-link";
import type { RailGroup } from "@/components/docs/chrome/rail-groups";
import { DS_ROOT } from "@/lib/ds/nav";
import { cn } from "@/lib/utils";

// Pages that own the whole viewport. The docs chrome is not rendered under them,
// so nothing sits hidden but focusable behind the page.
const FULL_SCREEN = new Set([`${DS_ROOT}/components/agent-workspace/live`]);

/**
 * The app shell from the reading system: a top bar, the views on the left
 * (240), one centred reading column, and on-this-page on the right (240).
 * Under 1200px the right column goes; under 900px the views open as a drawer.
 * Space and fill only: no rule between the areas.
 *
 * Prose pages read in the 44rem column. Component pages carry specimens and
 * take the wider content measure.
 */
export function DocsShell({
  railGroups,
  children,
}: {
  /** Built on the server (`buildRailGroups`), so the catalog never ships. */
  railGroups: readonly RailGroup[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [viewsHidden, setViewsHidden] = useState(false);

  if (FULL_SCREEN.has(pathname)) return <main id="main">{children}</main>;

  // Component pages and the controls comparison need room for a row of
  // specimens; every other page keeps the reading column.
  const wide =
    pathname.startsWith(`${DS_ROOT}/components`) || pathname === `${DS_ROOT}/controls`;

  return (
    <div className="flex min-h-dvh flex-col">
      {/* First focusable element: jumps to `#main`, which takes focus via tabIndex={-1}. */}
      <SkipLink targetId="main" />
      <DocsHeader railGroups={railGroups} viewsHidden={viewsHidden} onToggleViews={() => setViewsHidden((v) => !v)} />

      <div
        className={cn(
          "grid flex-1 grid-cols-1 items-start",
          viewsHidden
            ? "min-[900px]:grid-cols-[0_minmax(0,1fr)] min-[1200px]:grid-cols-[0_minmax(0,1fr)_var(--width-rail)]"
            : "min-[900px]:grid-cols-[var(--width-rail)_minmax(0,1fr)] min-[1200px]:grid-cols-[var(--width-rail)_minmax(0,1fr)_var(--width-rail)]",
        )}
      >
        <DocsRail groups={railGroups} hidden={viewsHidden} />
        <main
          id="main"
          tabIndex={-1}
          className="min-w-0 px-4 pt-14 pb-32 wrap-break-word focus:outline-none sm:px-10"
        >
          <div
            className={cn(
              "mx-auto w-full min-w-0",
              wide ? "max-w-(--width-content)" : "max-w-(--width-prose)",
            )}
          >
            {children}
          </div>
        </main>
        <div
          className="sticky top-(--height-site-header) hidden overflow-y-auto px-4 pt-14 pb-8 scrollbar-thin min-[1200px]:block"
          style={{ maxHeight: "calc(100dvh - var(--height-site-header))" }}
        >
          <OnThisPage />
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

import { NAV_ITEM, NAV_ITEM_CURRENT, NAV_ITEM_REST } from "./nav-item";
import type { RailGroup } from "./rail-groups";

export function DocsRailTree({
  groups,
  onNavigate,
}: {
  groups: readonly RailGroup[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const railRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const selected = rail.querySelector<HTMLElement>('[aria-current="page"]');
    if (!selected) return;

    const railBox = rail.getBoundingClientRect();
    const rowBox = selected.getBoundingClientRect();
    if (rowBox.top >= railBox.top && rowBox.bottom <= railBox.bottom) return;

    // `nearest`: `center` would also scroll the article.
    selected.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  return (
    <nav ref={railRef} aria-label="Documentation" className="flex flex-col gap-7 pb-16">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-0.5">
          <p className="type-xsmall px-3 pb-2 text-muted-foreground">{group.label}</p>
          {group.entries.map((entry) => {
            const active = pathname === entry.href;
            return (
              <Link
                key={entry.href}
                href={entry.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(NAV_ITEM, active ? NAV_ITEM_CURRENT : NAV_ITEM_REST)}
              >
                {entry.title}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

/** The views column: sticky under the top bar, scrolling on its own, with no
 *  rule beside it. Space separates it from the reading column. */
export function DocsRail({
  groups,
  hidden = false,
}: {
  groups: readonly RailGroup[];
  hidden?: boolean;
}) {
  return (
    <aside
      aria-label="Views"
      inert={hidden}
      style={{ height: "calc(100dvh - var(--height-site-header))" }}
      className={cn(
        "sticky top-(--height-site-header) hidden overflow-y-auto overscroll-contain py-6 ps-4 pe-3 scrollbar-thin min-[900px]:block",
        "transition-[opacity,translate] duration-slow ease-enter",
        hidden && "pointer-events-none -translate-x-4 opacity-0",
      )}
    >
      <DocsRailTree groups={groups} />
    </aside>
  );
}

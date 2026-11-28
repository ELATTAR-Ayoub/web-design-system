"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { docRoute, railEntriesIn } from "@/lib/ds/docs/catalog";
import { FAMILY_LABEL, FAMILY_LANDING, FAMILY_ORDER } from "@/lib/ds/families";
import { DOC_SECTIONS, DS_ROOT } from "@/lib/ds/nav";
import { foundationCopy } from "@/components/ds/foundation-copy";
import { cn } from "@/lib/utils";

type RailEntry = { title: string; href: string };
type RailGroup = { label: string; entries: RailEntry[] };

const RAIL_GROUPS: RailGroup[] = (() => {
  const groups: RailGroup[] = [{
    label: "Sections",
    entries: DOC_SECTIONS.map(({ title, href }) => ({
      title: foundationCopy(href)?.title ?? title,
      href,
    })),
  }];

  for (const family of FAMILY_ORDER) {
    const landing = FAMILY_LANDING[family];
    const entries: RailEntry[] = [
      ...(landing
        ? [{ title: landing.title, href: `${DS_ROOT}/components/${landing.slug}` }]
        : []),
      ...railEntriesIn(family).map(({ meta, contract }) => ({
        title: contract.title,
        href: docRoute(meta.name),
      })),
    ];
    if (!entries.length) continue;
    groups.push({ label: FAMILY_LABEL[family], entries });
  }

  return groups;
})();

export function DocsRailTree({ onNavigate }: { onNavigate?: () => void }) {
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
      {RAIL_GROUPS.map((group) => (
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
                className={cn(
                  "flex items-center justify-between rounded-md px-3 py-1.75 transition-colors duration-fast ease-enter",
                  active
                    ? "type-nav bg-accent text-foreground"
                    : "type-small text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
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
export function DocsRail({ hidden = false }: { hidden?: boolean }) {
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
      <DocsRailTree />
    </aside>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Icon } from "@/components/ui/icon"

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/ds/logo";
import { categoryHref, DS_GROUPS, DS_ROOT, type DsCategory } from "@/lib/ds/nav";
import type { DocFamily } from "@/lib/ds/platform-contract";

const FAMILY_LABEL: Record<DocFamily, string> = {
  components: "Components",
  effects: "Effects",
  agent: "Agent",
  charts: "Charts",
};

const FAMILY_ORDER: DocFamily[] = ["components", "effects", "agent", "charts"];

function groupByFamily(
  categories: DsCategory[],
): { family: DocFamily | null; entries: DsCategory[] }[] {
  if (!categories.some((c) => c.family)) return [{ family: null, entries: categories }];

  const out: { family: DocFamily | null; entries: DsCategory[] }[] = [];
  for (const family of FAMILY_ORDER) {
    const entries = categories.filter((c) => c.family === family);
    if (entries.length) out.push({ family, entries });
  }
  const unfamilied = categories.filter((c) => !c.family);
  if (unfamilied.length) out.unshift({ family: null, entries: unfamilied });
  return out;
}

// A nav row on the optical box (32 at 14/20). The current page carries more
// than a fill (reel 10): weight, the fill, and an ink bar on the inline-start
// side with a gap on both sides — off the item and off the panel edge.
const NAV_ITEM =
  "optical optical-md relative flex rounded-md transition-colors duration-fast ease-enter focus-ring";
const NAV_ITEM_CURRENT =
  "type-nav bg-accent text-foreground before:absolute before:inset-y-2 before:-start-2.5 before:w-0.75 before:rounded-full before:bg-foreground";
const NAV_ITEM_REST = "type-small text-muted-foreground hover:bg-accent hover:text-foreground";

// DS_GROUPS is static: group it once, not on every render and route change.
const GROUPED = DS_GROUPS.map((group) => ({ group, families: groupByFamily(group.categories) }));

function NavTree({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Design system" className="pb-16">
      {GROUPED.map(({ group, families }) => {
        const isIndexActive = pathname === group.href;
        return (
          <div key={group.id} className="mb-8">
            <Link
              href={group.href}
              onClick={onNavigate}
              aria-current={isIndexActive ? "page" : undefined}
              className={cn(
                "type-label focus-ring mb-3 block rounded-sm transition-colors duration-fast ease-enter",
                isIndexActive ? "text-action-ink" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {group.title}
            </Link>

            {families.map(({ family, entries }) => (
              <div key={family ?? "_"} className={family ? "mb-5" : undefined}>
                {family && (
                  // The inset is derived at the rows' 14px, so the label's
                  // text starts where theirs does.
                  <p className="type-small optical-inline optical-md pb-2 text-muted-foreground">
                    <span className="type-xsmall">{FAMILY_LABEL[family]}</span>
                  </p>
                )}
                <ul className="flex flex-col gap-0.5">
                  {entries.map((category) => {
                    const href = categoryHref(group, category);
                    const active = pathname === href;
                    return (
                      <li key={category.slug}>
                        <Link
                          href={href}
                          onClick={onNavigate}
                          aria-current={active ? "page" : undefined}
                          className={cn(NAV_ITEM, active ? NAV_ITEM_CURRENT : NAV_ITEM_REST)}
                        >
                          {category.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        );
      })}
    </nav>
  );
}

export function DsSidebar() {
  return (
    <aside className="sticky top-(--height-site-header) hidden h-[calc(100dvh-var(--height-site-header))] w-60 shrink-0 overflow-y-auto px-4 pt-6 scrollbar-thin lg:block">
      <NavTree />
    </aside>
  );
}

export function DsMobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="lg:hidden">
          <Icon icon={Menu} />
          <span className="sr-only">Open design system navigation</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 overflow-y-auto px-6">
        <SheetHeader className="px-0">
          <SheetTitle asChild>
            <Link href={DS_ROOT}>
              <Logo />
            </Link>
          </SheetTitle>
        </SheetHeader>
        <NavTree />
      </SheetContent>
    </Sheet>
  );
}

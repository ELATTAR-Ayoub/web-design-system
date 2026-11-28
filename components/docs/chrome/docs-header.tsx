"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Logo } from "@/components/ds/logo";
import { ThemeToggle } from "@/components/ds/theme-toggle";
import { DS_ROOT } from "@/lib/ds/nav";
import { cn } from "@/lib/utils";

import { DocsRailTree } from "./docs-rail";
import { DocsSearch } from "./docs-search";

const DESTINATIONS = [
  { title: "Documentation", href: `${DS_ROOT}/docs/introduction` },
  { title: "Components", href: `${DS_ROOT}/components` },
  { title: "Charts", href: `${DS_ROOT}/components/charts` },
  { title: "Agent", href: `${DS_ROOT}/components/agent` },
] as const;

function useIsActive() {
  const pathname = usePathname();
  return (href: string) => pathname === href || pathname.startsWith(`${href}/`);
}

/** The top bar: 56px, sticky, the page showing through a blur, no rule under
 *  it. The views button hides the views column on a wide screen and opens it
 *  as a drawer under 900px. */
export function DocsHeader({
  viewsHidden,
  onToggleViews,
}: {
  viewsHidden: boolean;
  onToggleViews: () => void;
}) {
  const isActive = useIsActive();
  const [drawer, setDrawer] = useState(false);

  const toggle = () => {
    if (window.matchMedia("(min-width: 900px)").matches) onToggleViews();
    else setDrawer(true);
  };

  return (
    <header className="sticky top-0 z-40 flex h-(--height-site-header) shrink-0 items-center gap-6 bg-background/82 px-4 backdrop-blur-md">
      <div className="flex items-center gap-2.5">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={toggle}
          aria-label={viewsHidden ? "Show views" : "Hide views"}
          aria-expanded={!viewsHidden}
          className="rounded-md text-muted-foreground hover:text-foreground"
        >
          <Icon icon={PanelLeftIcon} size="md" tone="inherit" />
        </Button>
        <Link href={DS_ROOT} className="shrink-0 rounded-md">
          <Logo />
        </Link>
      </div>

      <nav aria-label="Primary" className="hidden min-w-0 items-center gap-1 min-[900px]:flex">
        {DESTINATIONS.map((destination) => {
          const current = isActive(destination.href);
          return (
            <Link
              key={destination.href}
              href={destination.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "rounded-md px-2.5 py-1.5 transition-colors duration-fast ease-enter",
                current
                  ? "type-nav text-foreground"
                  : "type-small text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {destination.title}
            </Link>
          );
        })}
      </nav>

      <div className="ms-auto flex shrink-0 items-center gap-3">
        <DocsSearch />
        <ThemeToggle className="hidden sm:inline-flex" />
      </div>

      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent side="left" className="w-(--width-sidebar-mobile) overflow-y-auto px-4">
          <SheetHeader className="px-0">
            <SheetTitle asChild>
              <Link href={DS_ROOT} onClick={() => setDrawer(false)}>
                <Logo />
              </Link>
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-7">
            <nav aria-label="Primary" className="flex flex-col gap-0.5">
              {DESTINATIONS.map((destination) => {
                const current = isActive(destination.href);
                return (
                  <Link
                    key={destination.href}
                    href={destination.href}
                    onClick={() => setDrawer(false)}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "rounded-md px-3 py-1.75 transition-colors duration-fast ease-enter",
                      current
                        ? "type-nav bg-accent text-foreground"
                        : "type-small text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                  >
                    {destination.title}
                  </Link>
                );
              })}
            </nav>
            <div className="flex flex-col gap-2 px-3">
              <p className="type-xsmall text-muted-foreground">Theme</p>
              <ThemeToggle className="self-start" />
            </div>
            <DocsRailTree onNavigate={() => setDrawer(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

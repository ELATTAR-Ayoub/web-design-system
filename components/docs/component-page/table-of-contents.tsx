"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { ExpandAllToggle } from "./doc-section";
import { anchorsFor, tocFor, type ComponentDocSpec } from "./types";

/* The wide-screen "On this page" list is the shell's (`chrome/on-this-page`),
   read from the sections' `data-toc`. Under 1200px that column goes, and this
   strip of filled pills takes its place at the top of the page. */

function useActiveAnchor(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);
  const key = ids.join(",");

  useEffect(() => {
    const anchors = key ? key.split(",") : [];
    if (anchors.length === 0) return;
    const observer = new IntersectionObserver(
      (records) => {
        const visible = records
          .filter((record) => record.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    );
    for (const id of anchors) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [key]);

  return active;
}

export function AnchorStrip({
  spec,
}: {
  spec: ComponentDocSpec;
}) {
  const entries = tocFor(spec);
  const active = useActiveAnchor(anchorsFor(spec));

  if (entries.length === 0) return null;

  return (
    <nav
      aria-label="Sections"
      className="-mx-4 overflow-x-auto px-4 pt-8 scrollbar-thin sm:-mx-6 sm:px-6 min-[1200px]:hidden"
    >
      <ul className="flex w-max items-center gap-1.5">
        <li>
          <ExpandAllToggle />
        </li>
        {entries.map((entry) => {
          const current = entry.id === active;
          return (
            <li key={entry.id}>
              <a
                href={`#${entry.id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "block rounded-full px-3 py-1.5 whitespace-nowrap transition-colors duration-fast ease-enter",
                  current
                    ? "type-nav bg-accent text-foreground"
                    : "type-small bg-muted text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                {entry.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

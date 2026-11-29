"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

import { NAV_BAR, NAV_ITEM } from "./nav-item";

/* On this page: a text list of the page's sections, read from the DOM. Any
   element inside `#main` with an `id` and a `data-toc` label is an entry
   (`DsSection` and the component-page sections set both); `data-toc-depth="2"`
   indents it under the one before. The current section takes the nav item's
   three cues (reel 10, `nav-item.ts`): the strong weight on the row, and a
   travelling `bg-accent` indicator carrying the inline-start bar, so the tint
   and the bar slide together instead of each row repainting. */

type Entry = { id: string; title: string; depth: 1 | 2 };

function readEntries(): Entry[] {
  const main = document.getElementById("main");
  if (!main || main.querySelector("[data-toc-off]")) return [];
  return Array.from(main.querySelectorAll<HTMLElement>("[data-toc]"))
    .filter((el) => el.id && el.dataset.toc)
    .map((el) => ({
      id: el.id,
      title: el.dataset.toc as string,
      depth: el.dataset.tocDepth === "2" ? 2 : 1,
    }));
}

const keyOf = (entries: Entry[]) => entries.map((e) => `${e.id}:${e.title}:${e.depth}`).join("|");

function usePageEntries(): Entry[] {
  const pathname = usePathname();
  const [entries, setEntries] = useState<Entry[]>([]);

  useEffect(() => {
    let last = "";
    const sync = () => {
      const next = readEntries();
      const key = keyOf(next);
      if (key === last) return;
      last = key;
      setEntries(next);
    };
    sync();
    const main = document.getElementById("main");
    if (!main) return;
    // Sections can mount after the first paint (a client page, a lazy
    // specimen). A live specimen can mutate the DOM every frame, so the
    // re-read is coalesced to at most one per frame instead of one per
    // mutation batch.
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        sync();
      });
    };
    const observer = new MutationObserver(schedule);
    observer.observe(main, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return entries;
}

function useActiveId(entries: Entry[]): [string | null, (id: string) => void] {
  const [active, setActive] = useState<string | null>(null);
  const key = keyOf(entries);

  useEffect(() => {
    const ids = key ? key.split("|").map((part) => part.split(":")[0]) : [];
    if (ids.length === 0) return;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    // The current section is the last one whose top has passed the upper
    // fifth of the viewport; before the first, it is the first.
    const pick = () => {
      const line = window.innerHeight * 0.2;
      let current = elements[0]?.id ?? null;
      for (const el of elements) {
        if (el.getBoundingClientRect().top - line <= 0) current = el.id;
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atEnd && elements.length) current = elements[elements.length - 1].id;
      setActive(current);
    };

    // Scroll fires many times a frame; the layout read runs once per frame.
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        pick();
      });
    };

    pick();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [key]);

  return [active, setActive];
}

export function OnThisPage({ className }: { className?: string }) {
  const entries = usePageEntries();
  const [active, setActive] = useActiveId(entries);
  const listRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);

  const place = useCallback(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;
    const link = active
      ? list.querySelector<HTMLElement>(`a[data-target="${CSS.escape(active)}"]`)
      : null;
    if (!link) {
      indicator.style.opacity = "0";
      return;
    }
    if (!placed.current) {
      // The first placement jumps; only later moves travel.
      indicator.style.transition = "none";
    }
    indicator.style.transform = `translateY(${link.offsetTop}px)`;
    indicator.style.height = `${link.offsetHeight}px`;
    indicator.style.opacity = "1";
    if (!placed.current) {
      void indicator.offsetHeight;
      indicator.style.transition = "";
      placed.current = true;
    }
  }, [active]);

  useLayoutEffect(() => {
    place();
  }, [place, entries]);

  useEffect(() => {
    window.addEventListener("resize", place);
    if (document.fonts?.ready) void document.fonts.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [place]);

  if (entries.length === 0) return null;

  return (
    <nav ref={listRef} aria-label="On this page" className={cn("relative flex flex-col gap-0.5", className)}>
      <p className="type-nav optical-inline optical-md pb-2 text-foreground">On this page</p>
      {entries.map((entry) => {
        const current = entry.id === active;
        return (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            data-target={entry.id}
            aria-current={current ? "location" : undefined}
            onClick={() => setActive(entry.id)}
            className={cn(
              NAV_ITEM,
              "z-10",
              current
                ? "type-nav text-foreground"
                : "type-small text-muted-foreground hover:text-foreground",
            )}
          >
            {/* The indent is inside the box, so the row keeps its optical
                padding and the indicator still spans the list. */}
            {entry.depth === 2 ? <span className="ps-3">{entry.title}</span> : entry.title}
          </a>
        );
      })}
      <span
        ref={indicatorRef}
        aria-hidden
        className={cn(
          "toggle-slide pointer-events-none absolute inset-x-0 top-0 z-0 rounded-md bg-accent opacity-0",
          NAV_BAR,
        )}
      />
    </nav>
  );
}

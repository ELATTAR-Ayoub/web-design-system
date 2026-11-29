"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { SearchIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

/* The search button and its shortcut. The palette (cmdk and the whole docs
   index) is a separate chunk: it starts loading when the pointer or focus
   reaches the button, and mounts on first open, so no page pays for it up
   front. Once mounted it stays mounted, so later opens are instant. */
const loadDialog = () => import("./docs-search-dialog");
const DocsSearchDialog = dynamic(loadDialog, { ssr: false });

function isEditing(el: Element | null) {
  return (
    el instanceof HTMLElement &&
    (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)
  );
}

export function DocsSearch({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  // Mounted on first open and kept, so the palette's own close motion runs.
  const [mounted, setMounted] = useState(false);
  const openRef = useRef(open);
  // Where focus was when the palette opened. The palette has no DialogTrigger
  // (it opens from a shortcut as often as from the button), and Radix returns
  // focus to the trigger alone, so without this it fell to <body> on close.
  const returnRef = useRef<HTMLElement | null>(null);
  const router = useRouter();

  const setPaletteOpen = useCallback((next: boolean) => {
    if (next && !openRef.current) {
      returnRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    if (!next && openRef.current) {
      const target = returnRef.current;
      // A task later: after Radix's own close handling, so nothing moves it again.
      setTimeout(() => target?.isConnected && target.focus(), 0);
    }
    openRef.current = next;
    if (next) setMounted(true);
    setOpen(next);
  }, []);

  // Subscribed once: the handler reads the open state through a ref.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "k" || !(event.metaKey || event.ctrlKey)) return;
      if (isEditing(document.activeElement) && !openRef.current) return;
      event.preventDefault();
      setPaletteOpen(!openRef.current);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setPaletteOpen]);

  const go = useCallback(
    (href: string) => {
      setPaletteOpen(false);
      router.push(href);
    },
    [router, setPaletteOpen],
  );

  const preload = useCallback(() => void loadDialog(), []);

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setPaletteOpen(true)}
        onPointerEnter={preload}
        onFocus={preload}
        // The shortcut, said the way assistive tech reads it (the visible Kbd is hidden).
        aria-keyshortcuts="Control+K Meta+K"
        className={cn("text-muted-foreground hover:text-foreground", className)}
      >
        <Icon icon={SearchIcon} size="sm" tone="inherit" />
        <span className="type-small hidden sm:inline">Search</span>
        {/* Decorative: the button is already named "Search", and a screen
            reader reading "Search Control K" as one name is worse than not
            knowing the shortcut. */}
        <Kbd className="hidden bg-background md:inline-flex" aria-hidden>
          ⌘K
        </Kbd>
        {/* Carries the name at every width, because the visible word is gone
            below `sm` and a button with only a glyph in it has none. */}
        <span className="sr-only sm:hidden">Search</span>
      </Button>

      {mounted && <DocsSearchDialog open={open} onOpenChange={setPaletteOpen} onSelect={go} />}
    </>
  );
}

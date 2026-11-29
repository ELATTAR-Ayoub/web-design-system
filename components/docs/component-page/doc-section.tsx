"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { OPEN_BY_DEFAULT } from "@/lib/ds/docs/section-order";
import { cn } from "@/lib/utils";

export const SECTIONS_PREFERENCE_KEY = "ds:doc-sections";

export function readSectionsPreference(): "open" | "closed" {
  try {
    return window.localStorage.getItem(SECTIONS_PREFERENCE_KEY) === "open" ? "open" : "closed";
  } catch {
    return "closed";
  }
}

export function writeSectionsPreference(value: "open" | "closed") {
  try {
    window.localStorage.setItem(SECTIONS_PREFERENCE_KEY, value);
  } catch {
    // Storage can be blocked; the page still works without it.
  }
  window.dispatchEvent(new CustomEvent(SECTIONS_PREFERENCE_KEY, { detail: value }));
}

function useExternalOpen(id: string) {
  const subscribe = React.useCallback((onChange: () => void) => {
    window.addEventListener("hashchange", onChange);
    window.addEventListener(SECTIONS_PREFERENCE_KEY, onChange);
    return () => {
      window.removeEventListener("hashchange", onChange);
      window.removeEventListener(SECTIONS_PREFERENCE_KEY, onChange);
    };
  }, []);
  const byDefault = OPEN_BY_DEFAULT.has(id);
  const getSnapshot = React.useCallback(
    () => byDefault || readSectionsPreference() === "open" || window.location.hash === `#${id}`,
    [id, byDefault],
  );
  return React.useSyncExternalStore(subscribe, getSnapshot, () => byDefault);
}

export function CollapsibleDocSection({
  id,
  title,
  description,
  children,
  className,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const external = useExternalOpen(id);
  const [override, setOverride] = React.useState<{ external: boolean; open: boolean } | null>(null);
  const open = override && override.external === external ? override.open : external;

  return (
    <section id={id} data-toc={title} className={cn("min-w-0 pt-12", className)}>
      <details
        open={open}
        onToggle={(event) =>
          setOverride({ external, open: (event.currentTarget as HTMLDetailsElement).open })
        }
        className="group/section"
        data-slot="doc-section"
      >
        {/* A filled bar, not a rule: the reading system's `details.more`.
            An optical row in the heading's own type, so the chevron is centred
            on the title's FIRST line with the same space above it as beside
            it, however far the description wraps. No hand margin on it. */}
        <summary
          className={cn(
            "optical-row optical-lg type-h4 cursor-pointer list-none rounded-xl bg-muted select-none",
            "transition-colors duration-fast ease-enter hover:bg-accent active:bg-accent",
            "[&::-webkit-details-marker]:hidden",
          )}
        >
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <h2 className="type-h4 text-foreground">{title}</h2>
            {description && <p className="type-small text-muted-foreground">{description}</p>}
          </span>
          <Icon
            icon={ChevronDown}
            size="md"
            tone="muted"
            className="transition-transform duration-normal ease-enter group-open/section:rotate-180"
          />
        </summary>
        <div className="min-w-0 pt-6">{children}</div>
      </details>
    </section>
  );
}

export function ExpandAllToggle() {
  const value = React.useSyncExternalStore(
    (onChange) => {
      window.addEventListener(SECTIONS_PREFERENCE_KEY, onChange);
      return () => window.removeEventListener(SECTIONS_PREFERENCE_KEY, onChange);
    },
    readSectionsPreference,
    () => "closed" as const,
  );
  const next = value === "open" ? "closed" : "open";
  return (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      onClick={() => writeSectionsPreference(next)}
      // No aria-pressed: the label already names what a press does, and a
      // pressed "Collapse all" would read the state twice.
    >
      {value === "open" ? "Collapse all" : "Expand all"}
    </Button>
  );
}

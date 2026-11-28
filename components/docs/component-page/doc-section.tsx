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
        {/* A filled bar, not a rule: the reading system's `details.more`. */}
        <summary
          className={cn(
            "flex cursor-pointer list-none items-start justify-between gap-4 rounded-xl bg-muted px-4.5 py-3.5 outline-none select-none",
            "transition-colors duration-fast ease-enter hover:bg-accent",
            "[&::-webkit-details-marker]:hidden",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          )}
        >
          <span className="flex min-w-0 flex-col gap-1">
            <h2 className="type-h4 text-foreground">{title}</h2>
            {description && <p className="type-small text-muted-foreground">{description}</p>}
          </span>
          <Icon
            icon={ChevronDown}
            size="md"
            tone="muted"
            className="mt-1.5 shrink-0 transition-transform duration-normal ease-enter group-open/section:rotate-180"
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
      aria-pressed={value === "open"}
    >
      {value === "open" ? "Collapse all" : "Expand all"}
    </Button>
  );
}

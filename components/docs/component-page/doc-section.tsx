"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { OPEN_BY_DEFAULT } from "@/lib/ds/docs/section-order";
import { cn } from "@/lib/utils";

export const SECTIONS_PREFERENCE_KEY = "ds:doc-sections";

export function readSectionsPreference(): "open" | "closed" {
  try {
    return window.localStorage.getItem(SECTIONS_PREFERENCE_KEY) === "open"
      ? "open"
      : "closed";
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
  window.dispatchEvent(
    new CustomEvent(SECTIONS_PREFERENCE_KEY, { detail: value }),
  );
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
    () =>
      byDefault ||
      readSectionsPreference() === "open" ||
      window.location.hash === `#${id}`,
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
  const [override, setOverride] = React.useState<{
    external: boolean;
    open: boolean;
  } | null>(null);
  const open =
    override && override.external === external ? override.open : external;
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;
  const bodyId = `${id}-body`;

  // A closed body is `hidden="until-found"`, so the browser's find-in-page
  // still reaches its text and opens the section (what `<details>` did).
  // React renders the plain `hidden` for the server; this upgrades it.
  React.useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    if (!open) body.setAttribute("hidden", "until-found");
    const reveal = () => setOverride({ external, open: true });
    body.addEventListener("beforematch", reveal);
    return () => body.removeEventListener("beforematch", reveal);
  }, [open, external]);

  return (
    <Collapsible
      asChild
      open={open}
      onOpenChange={(next) => setOverride({ external, open: next })}
    >
      <section
        id={id}
        data-toc={title}
        data-slot="doc-section"
        className={cn("group/section min-w-0 pt-12", className)}
      >
        {/* The heading comes first and holds the disclosure button (the
          accordion pattern), so a screen reader's heading list names every
          section; the button is named by the title alone and described by
          the blurb. The bar is the reading system's `details.more`: an
          optical row in the heading's own type, so the chevron sits on the
          title's FIRST line with the same space above it as beside it. */}
        <h2>
          <CollapsibleTrigger
            // The body is this file's own element (so it can be
            // `hidden="until-found"`), so the trigger points at it.
            aria-controls={bodyId}
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            className={cn(
              "optical-row optical-lg type-h4 w-full cursor-pointer rounded-xl bg-muted text-start select-none focus-ring",
              "transition-colors duration-fast ease-enter hover:bg-accent active:bg-accent",
            )}
          >
            <span className="flex min-w-0 flex-1 flex-col gap-1">
              <span id={titleId} className="text-foreground">
                {title}
              </span>
              {description && (
                <span
                  id={descriptionId}
                  className="type-small text-muted-foreground"
                >
                  {description}
                </span>
              )}
            </span>
            <Icon
              icon={ChevronDown}
              size="md"
              tone="muted"
              className="transition-transform duration-normal ease-enter group-data-[state=open]/section:rotate-180"
            />
          </CollapsibleTrigger>
        </h2>
        <div ref={bodyRef} id={bodyId} hidden={!open} className="min-w-0 pt-6">
          {children}
        </div>
      </section>
    </Collapsible>
  );
}

export function ExpandAllToggle() {
  const value = React.useSyncExternalStore(
    (onChange) => {
      window.addEventListener(SECTIONS_PREFERENCE_KEY, onChange);
      return () =>
        window.removeEventListener(SECTIONS_PREFERENCE_KEY, onChange);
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

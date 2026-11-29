"use client";

import { useId, useState } from "react";

import { CodeBlock } from "@/components/ds/code-block";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

type View = "preview" | "code";

export function PreviewCode({
  label,
  note,
  children,
  source,
  language = "tsx",
  flush = false,
  className,
  stageClassName,
}: {
  label: string;
  note?: string;
  children: React.ReactNode;
  source?: string;
  language?: string;
  flush?: boolean;
  className?: string;
  stageClassName?: string;
}) {
  const [view, setView] = useState<View>("preview");
  // The source is highlighted on first request, not with the page: a long
  // page carries dozens of specimens, and highlighting every hidden source on
  // load cost both the HTML and the hydration. Kept once shown.
  const [codeShown, setCodeShown] = useState(false);
  const headingId = useId();

  const hasCode = Boolean(source);

  return (
    <div className={cn("min-w-0 rounded-xl bg-muted p-1.5", className)}>
      {/* The header band: optical padding at the small size on 14/20, so the
          label clears the band's edge by what it clears its top. */}
      <div className="optical optical-sm type-small flex flex-wrap items-center justify-between gap-y-2">
        <span id={headingId} className="type-label text-muted-foreground">
          {label}
        </span>

        <div className="flex items-center gap-4">
          {note && <span className="type-xsmall text-muted-foreground">{note}</span>}
          {hasCode && (
            <ToggleGroup
              data-slot="preview-code-toggle"
              type="single"
              size="sm"
              value={view}
              // An empty `next` is the deselect gesture; ignoring it keeps one option selected.
              onValueChange={(next) => {
                if (next === "code") setCodeShown(true);
                if (next === "preview" || next === "code") setView(next);
              }}
              aria-label={`${label}: preview or code`}
            >
              <ToggleGroupItem value="preview">Preview</ToggleGroupItem>
              <ToggleGroupItem value="code">Code</ToggleGroupItem>
            </ToggleGroup>
          )}
        </div>
      </div>

      {/* One stage. `hidden` rather than a conditional render, so a specimen
          that holds state — an open disclosure, a typed value, a running
          animation — is not torn down and rebuilt every time the reader looks
          at the source and comes back. `[hidden]` is display:none, so nothing
          inside is focusable while it is the unselected view. */}
      <div
        data-slot="preview-stage"
        hidden={view !== "preview"}
        // Concentric with the frame: 14 outer − 6 padding = 8, `rounded-md`.
        className={cn("overflow-hidden rounded-md bg-background", flush ? "" : "p-4 sm:p-6", stageClassName)}
      >
        {children}
      </div>

      {hasCode && codeShown && (
        <div hidden={view !== "code"}>
          {/* Concentric like the stage: the block's corner is md (8), and its
              copy button, 6 inside it, follows at 8 − 6 = 2. */}
          <CodeBlock
            code={source!}
            language={language}
            className="max-h-(--height-doc-code) overflow-auto scrollbar-thin [--outer-r:var(--radius-md)]"
          />
        </div>
      )}
    </div>
  );
}

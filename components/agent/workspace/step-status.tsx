import { CheckIcon, CircleIcon, MinusIcon, XIcon } from "lucide-react";

import type { StepStatus } from "@/components/agent/core/run";
import { Icon } from "@/components/ui/icon";

export const STEP_STATUS_LABEL: Record<StepStatus, string> = {
  pending: "Waiting",
  running: "Running",
  done: "Done",
  failed: "Failed",
  skipped: "Skipped",
};

export function formatDuration(ms: number): string {
  return ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(1)} s`;
}

export function StepStatusMark({ status, decorative = false }: { status: StepStatus; decorative?: boolean }) {
  const label = decorative ? undefined : STEP_STATUS_LABEL[status];
  switch (status) {
    case "done":
      return <Icon icon={CheckIcon} label={label} size="sm" tone="success" />;
    case "failed":
      return <Icon icon={XIcon} label={label} size="sm" tone="error" />;
    case "skipped":
      return <Icon icon={MinusIcon} label={label} size="sm" tone="muted" />;
    case "running":
      // The dot sits in a box the size of its sibling glyphs, so every mark in
      // a list shares one centre axis and an optical row can place it.
      return (
        <span
          aria-hidden={decorative || undefined}
          aria-label={label}
          role={decorative ? undefined : "img"}
          data-optical-icon=""
          className="glyph-sm inline-grid size-(--icon-size) shrink-0 place-items-center"
        >
          <span className="size-2 rounded-full bg-action-ink anim-pulse" />
        </span>
      );
    default:
      return <Icon icon={CircleIcon} label={label} size="xs" tone="muted" />;
  }
}

/** A status mark (glyph, dot) beside text that may wrap, inside a container
 *  that already has its padding: the mark sits centred on the FIRST line, never
 *  `items-center`. `optical-row` without the box; see the utility request in
 *  the optical sweep report (`optical-mark`). */
export const MARK_ROW =
  "flex items-start gap-2 [&>svg]:my-[calc((var(--lh)-var(--icon-size))/2)] [&>[data-optical-icon]]:my-[calc((var(--lh)-var(--icon-size))/2)]";

export const RECORD_CONFIRMATION = "before:hidden after:hidden [&>[data-slot=alert-stars]]:hidden";

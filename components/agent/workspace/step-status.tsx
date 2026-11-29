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

export const RECORD_CONFIRMATION = "before:hidden after:hidden [&>[data-slot=alert-stars]]:hidden";

/* The workflow dialog's footprint, shared by the dialog (workflow-dialog.tsx,
   loaded on demand) and its loading shell (run-inline.tsx), so the shell and
   the graph open at the same size and nothing jumps when the graph lands. */
export const WORKFLOW_PANEL = "flex h-3/4 flex-col sm:max-w-5xl";
export const WORKFLOW_CANVAS = "min-h-0 flex-1 overflow-hidden rounded-xl bg-muted";

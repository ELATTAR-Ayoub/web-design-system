"use client";

import * as React from "react";
import { AlertCircleIcon, RotateCcwIcon } from "lucide-react";

import { usePresence } from "@/components/agent/core/use-presence";
import type { ImageStage } from "@/components/agent/workspace/tool-output";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

const LABELS: Record<ImageStage, string> = {
  queued: "Queued",
  generating: "Generating",
  refining: "Refining",
  complete: "Done",
  error: "Couldn't generate",
};

// The picture comes into focus in grey and takes its colour only when it is
// done: no bloom, no tinted haze while it works.
const CLARITY: Record<ImageStage, string> = {
  queued: "blur-xl grayscale",
  generating: "blur-xl grayscale",
  refining: "blur-sm grayscale",
  complete: "blur-none grayscale-0",
  error: "blur-none grayscale opacity-40",
};

export function GeneratedImage({
  stage,
  onRetry,
  children,
  className,
}: {
  stage: ImageStage;
  onRetry?: () => void;
  children?: React.ReactNode;
  className?: string;
}) {
  const label = LABELS[stage];
  const failed = stage === "error";
  const hasChild = React.Children.count(children) > 0;
  const pill = usePresence(stage !== "complete");

  return (
    <div
      role="group"
      aria-label="Generated image"
      data-slot="generated-image"
      data-stage={stage}
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-xl",
        hasChild || failed ? "bg-muted" : "bg-muted anim-pulse",
        className,
      )}
    >
      {hasChild ? (
        <div
          data-part="image"
          className={cn("size-full transition-[filter] duration-slow ease-enter *:size-full *:object-cover", CLARITY[stage])}
        >
          {children}
        </div>
      ) : null}

      {pill.mounted ? (
        <span
          aria-hidden="true"
          data-part="pill"
          className={cn(
            "type-label optical optical-xs optical-rounded glyph-sm absolute bottom-2 start-2 inline-flex items-center bg-background",
            failed ? "text-destructive-ink" : "text-foreground",
            pill.className,
          )}
        >
          {failed ? <Icon icon={AlertCircleIcon} size="sm" tone="inherit" /> : <Spinner aria-hidden="true" data-optical-icon="" />}
          {label}
        </span>
      ) : null}

      {failed && onRetry ? (
        <div className="absolute inset-0 grid place-items-center">
          <Button size="sm" variant="outline" onClick={onRetry}>
            <Icon icon={RotateCcwIcon} size="sm" tone="inherit" />
            Retry
          </Button>
        </div>
      ) : null}

      <span role="status" className="sr-only">
        {label}
      </span>
    </div>
  );
}

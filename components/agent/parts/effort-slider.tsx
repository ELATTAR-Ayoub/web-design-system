"use client";

import * as React from "react";
import { CircleHelpIcon } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export const THUMB_HALF_PX = 11;
const FILL_OVERSHOOT_PX = THUMB_HALF_PX / 1.5;

const HELP_TEXT = "Higher effort thinks longer before answering";

export type EffortSliderProps = {
  efforts: string[];
  value: string;
  onValueChange: (level: string) => void;
  onEscape?: () => void;
  /** Read-only: shown at its value, not focusable, not draggable. */
  disabled?: boolean;
  className?: string;
};

export const isMaxEffort = (efforts: string[], value: string | undefined) =>
  efforts.length > 1 && value === efforts[efforts.length - 1];

export function indexFromOffset(x: number, width: number, count: number) {
  const usable = Math.max(1, width - 2 * THUMB_HALF_PX);
  return Math.round(((x - THUMB_HALF_PX) / usable) * (count - 1));
}

const notchLeft = (i: number, count: number) =>
  `calc(${THUMB_HALF_PX}px + (100% - ${THUMB_HALF_PX * 2}px) * ${i / Math.max(1, count - 1)})`;

const fillWidth = (i: number, count: number) =>
  i === count - 1 ? "100%" : `calc(${notchLeft(i, count)} + ${FILL_OVERSHOOT_PX}px)`;

const STEP_BY_KEY: Record<string, number> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
};

/** The track runs from the inline start, so in a right-to-left page the
 *  horizontal arrows swap (ArrowLeft moves toward the end). Read at event
 *  time, never in render. */
const isRtl = (el: Element) => getComputedStyle(el).direction === "rtl";

export function EffortSlider({ efforts, value, onValueChange, onEscape, disabled = false, className }: EffortSliderProps) {
  const last = efforts.length - 1;
  const index = Math.max(0, efforts.indexOf(value));
  const maxed = isMaxEffort(efforts, value);

  const select = (target: number) => {
    if (disabled) return;
    const next = Math.max(0, Math.min(last, target));
    if (next !== index) onValueChange(efforts[next]);
  };

  const followPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const fromStart = isRtl(event.currentTarget) ? rect.right - event.clientX : event.clientX - rect.left;
    select(indexFromOffset(fromStart, rect.width, efforts.length));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = STEP_BY_KEY[event.key];
    if (step) {
      event.preventDefault();
      const flip = event.key.startsWith("ArrowL") || event.key.startsWith("ArrowR");
      select(index + (flip && isRtl(event.currentTarget) ? -step : step));
    } else if (event.key === "Home") {
      event.preventDefault();
      select(0);
    } else if (event.key === "End") {
      event.preventDefault();
      select(last);
    } else if (event.key === "Escape") {
      onEscape?.();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || event.button !== 0) return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // A synthetic pointer has nothing to capture.
    }
    event.currentTarget.focus({ preventScroll: true });
    followPointer(event);
  };

  return (
    <div
      data-slot="effort-slider"
      data-max={maxed ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn("disabled-dim", className)}
    >
      <div className="type-small flex items-center gap-2">
        <span className="text-muted-foreground">Effort</span>
        <span className="text-foreground">{value}</span>
        <span className="text-muted-foreground ms-auto inline-flex" title={HELP_TEXT}>
          <Icon icon={CircleHelpIcon} size="sm" tone="inherit" label={HELP_TEXT} />
        </span>
      </div>
      <div className="type-small text-muted-foreground mt-4 flex justify-between">
        <span>Faster</span>
        <span>Smarter</span>
      </div>
      <div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        aria-label="Effort"
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={index}
        aria-valuetext={value}
        className="group/effort focus-ring relative mt-2.5 h-5.5 cursor-pointer touch-none select-none rounded-full aria-disabled:cursor-not-allowed"
        onPointerDown={handlePointerDown}
        onPointerMove={(event) => {
          if (event.buttons & 1) followPointer(event);
        }}
        onKeyDown={handleKeyDown}
      >
        {/* The reading system's meter: a muted track, the filled part and the
            thumb in the accent, the thumb lifted off the fill by a ring of
            the page. Every part is centred on the track by inset-y-0 + my-auto,
            so no part needs a hand margin. Hover and press deepen the track. */}
        <span
          aria-hidden
          className="absolute inset-x-0 inset-y-0 my-auto h-2.5 rounded-full bg-muted transition-colors duration-fast ease-enter group-hover/effort:bg-accent group-active/effort:bg-accent group-aria-disabled/effort:bg-muted"
        />
        <span
          data-slot="effort-fill"
          className={cn(
            "effort-glide absolute inset-y-0 start-0 my-auto h-2.5 rounded-full",
            maxed ? "bg-agent" : "bg-action-ink",
          )}
          style={{ width: fillWidth(index, efforts.length) }}
        />
        {efforts.map((label, i) => (
          <i
            key={label}
            data-slot="effort-notch"
            className="bg-subtle-foreground absolute inset-y-0 my-auto -ms-0.5 size-1 rounded-full"
            style={{ insetInlineStart: notchLeft(i, efforts.length) }}
          />
        ))}
        <span
          data-slot="effort-thumb"
          className={cn(
            "effort-glide absolute inset-y-0 my-auto -ms-2.25 size-4.5 rounded-full ring-4 ring-background",
            maxed ? "bg-agent" : "bg-action-ink",
          )}
          style={{ insetInlineStart: notchLeft(index, efforts.length) }}
        />
      </div>
    </div>
  );
}

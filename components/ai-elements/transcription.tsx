"use client";

import { useControllableState } from "@radix-ui/react-use-controllable-state";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Experimental_TranscriptionResult as TranscriptionResult } from "ai";
import type { ComponentProps, ReactNode } from "react";
import { createContext, useCallback, useContext, useMemo } from "react";

type TranscriptionSegment = TranscriptionResult["segments"][number];

interface TranscriptionContextValue {
  segments: TranscriptionSegment[];
  currentTime: number;
  onTimeUpdate: (time: number) => void;
  onSeek?: (time: number) => void;
}

const TranscriptionContext = createContext<TranscriptionContextValue | null>(
  null
);

const useTranscription = () => {
  const context = useContext(TranscriptionContext);
  if (!context) {
    throw new Error(
      "Transcription components must be used within Transcription"
    );
  }
  return context;
};

export type TranscriptionProps = Omit<ComponentProps<"div">, "children"> & {
  segments: TranscriptionSegment[];
  currentTime?: number;
  onSeek?: (time: number) => void;
  children: (segment: TranscriptionSegment, index: number) => ReactNode;
  /** Shown, muted, when there is no spoken text yet. Nothing by default. */
  empty?: ReactNode;
};

export const Transcription = ({
  segments,
  currentTime: externalCurrentTime,
  onSeek,
  className,
  children,
  empty,
  ...props
}: TranscriptionProps) => {
  const [currentTime, setCurrentTime] = useControllableState({
    defaultProp: 0,
    onChange: onSeek,
    prop: externalCurrentTime,
  });

  const contextValue = useMemo(
    () => ({ currentTime, onSeek, onTimeUpdate: setCurrentTime, segments }),
    [currentTime, onSeek, setCurrentTime, segments]
  );

  const spoken = useMemo(
    () => segments.filter((segment) => segment.text.trim()),
    [segments]
  );

  return (
    <TranscriptionContext.Provider value={contextValue}>
      <div
        className={cn("type-body flex flex-wrap gap-1", className)}
        data-slot="transcription"
        {...props}
      >
        {spoken.length > 0
          ? spoken.map((segment, index) => children(segment, index))
          : empty != null && (
              <span className="text-muted-foreground" data-slot="transcription-empty">
                {empty}
              </span>
            )}
      </div>
    </TranscriptionContext.Provider>
  );
};

export type TranscriptionSegmentProps = ComponentProps<"button"> & {
  segment: TranscriptionSegment;
  index: number;
};

export const TranscriptionSegment = ({
  segment,
  index,
  className,
  onClick,
  ...props
}: TranscriptionSegmentProps) => {
  const { currentTime, onSeek } = useTranscription();

  const isActive =
    currentTime >= segment.startSecond && currentTime < segment.endSecond;
  const isPast = currentTime >= segment.endSecond;

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (onSeek) {
        onSeek(segment.startSecond);
      }
      onClick?.(event);
    },
    [onSeek, segment.startSecond, onClick]
  );

  return (
    // Vendored change: each word is the `link` Button — the one variant with no optical box — because a word in running text is not a control box: it takes no padding, height or radius of its own (as a ghost Button it needed eight overrides to undo them). `[font:inherit]` keeps the transcript's body role.
    <Button
      className={cn(
        "inline rounded-sm text-start [font:inherit] whitespace-normal no-underline select-text transition-colors duration-fast ease-enter",
        isActive && "text-action-ink",
        // Vendored change: every grey is readable — read words are the foreground, words still to come are the muted grey (upstream faded them to 60%).
        isPast && "text-foreground",
        !(isActive || isPast) && "text-muted-foreground",
        onSeek ? "cursor-pointer hover:text-foreground" : "cursor-default",
        className
      )}
      // The word being spoken is the current one for a screen reader too.
      aria-current={isActive || undefined}
      data-active={isActive}
      data-index={index}
      data-slot="transcription-segment"
      onClick={handleClick}
      type="button"
      variant="link"
      {...props}
    >
      {/* A fragment, so Button does not wrap the word in its truncating label. */}
      <>{segment.text}</>
    </Button>
  );
};

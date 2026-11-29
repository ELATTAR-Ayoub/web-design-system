"use client";

import { Button } from "@/components/ui/button";
import {
  ButtonGroup,
  ButtonGroupText,
} from "@/components/ui/button-group";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import type { Experimental_SpeechResult as SpeechResult } from "ai";
import {
  MediaControlBar,
  MediaController,
  MediaDurationDisplay,
  MediaMuteButton,
  MediaPlayButton,
  MediaSeekBackwardButton,
  MediaSeekForwardButton,
  MediaTimeDisplay,
  MediaTimeRange,
  MediaVolumeRange,
} from "media-chrome/react";
import type { ComponentProps, CSSProperties, SyntheticEvent } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

// Vendored change: the player knows whether its audio is loading, ready or
// failed (from the element's own media events), so the control bar can show a
// spinner while it waits and an error with a retry when the source fails.
type AudioPlayerStatus = "idle" | "loading" | "ready" | "error";

interface AudioPlayerContextValue {
  status: AudioPlayerStatus;
  setStatus: (status: AudioPlayerStatus) => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);

export type AudioPlayerProps = Omit<
  ComponentProps<typeof MediaController>,
  "audio"
>;

export const AudioPlayer = ({
  children,
  style,
  ...props
}: AudioPlayerProps) => {
  const [status, setStatus] = useState<AudioPlayerStatus>("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const contextValue = useMemo(
    () => ({ audioRef, setStatus, status }),
    [status]
  );

  return (
    <AudioPlayerContext.Provider value={contextValue}>
      <MediaController
        aria-busy={status === "loading" || undefined}
        audio
        data-slot="audio-player"
        data-state={status}
        style={
          {
            "--media-background-color": "transparent",
            "--media-button-icon-height": "calc(var(--spacing) * 4)",
            "--media-button-icon-width": "calc(var(--spacing) * 4)",
            "--media-control-background": "transparent",
            "--media-control-hover-background": "var(--color-accent)",
            "--media-control-padding": "0",
            "--media-font": "var(--font-sans)",
            "--media-font-size": "var(--text-small)",
            "--media-icon-color": "currentColor",
            "--media-preview-time-background": "var(--color-popover)",
            "--media-preview-time-border-radius": "var(--radius-lg)",
            "--media-preview-time-text-shadow": "none",
            "--media-primary-color": "var(--color-action-ink)",
            "--media-range-bar-color": "var(--color-action-ink)",
            "--media-range-track-background": "var(--color-muted)",
            "--media-secondary-color": "var(--color-muted)",
            "--media-text-color": "var(--color-foreground)",
            "--media-tooltip-arrow-display": "none",
            "--media-tooltip-background": "var(--color-popover)",
            "--media-tooltip-border-radius": "var(--radius-lg)",
            ...style,
          } as CSSProperties
        }
        {...props}
      >
        {children}
      </MediaController>
    </AudioPlayerContext.Provider>
  );
};

export type AudioPlayerElementProps = Omit<ComponentProps<"audio">, "src"> &
  (
    | {
        data: SpeechResult["audio"];
      }
    | {
        src: string;
      }
  );

// Each media event moves the status, then still reaches the caller's handler.
const useStatusHandler = (
  next: AudioPlayerStatus,
  handler: ((event: SyntheticEvent<HTMLAudioElement>) => void) | undefined
) => {
  const setStatus = useContext(AudioPlayerContext)?.setStatus;
  return useCallback(
    (event: SyntheticEvent<HTMLAudioElement>) => {
      setStatus?.(next);
      handler?.(event);
    },
    [setStatus, next, handler]
  );
};

export const AudioPlayerElement = ({
  onLoadStart,
  onWaiting,
  onCanPlay,
  onPlaying,
  onError,
  ...props
}: AudioPlayerElementProps) => {
  const audioRef = useContext(AudioPlayerContext)?.audioRef;
  const handleLoadStart = useStatusHandler("loading", onLoadStart);
  const handleWaiting = useStatusHandler("loading", onWaiting);
  const handleCanPlay = useStatusHandler("ready", onCanPlay);
  const handlePlaying = useStatusHandler("ready", onPlaying);
  const handleError = useStatusHandler("error", onError);

  // Vendored change: `data` and `src` no longer leak onto the element as
  // attributes (upstream spread the whole props object after `src`).
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { data: _data, src: _src, ...rest } = props as typeof props & {
    data?: SpeechResult["audio"];
    src?: string;
  };

  return (
    // oxlint-disable-next-line eslint-plugin-jsx-a11y(media-has-caption) -- audio player captions are provided by consumer
    <audio
      data-slot="audio-player-element"
      onCanPlay={handleCanPlay}
      onError={handleError}
      onLoadStart={handleLoadStart}
      onPlaying={handlePlaying}
      onWaiting={handleWaiting}
      ref={audioRef}
      slot="media"
      src={
        "src" in props
          ? props.src
          : `data:${props.data.mediaType};base64,${props.data.base64}`
      }
      {...rest}
    />
  );
};

// Readouts and ranges sit in the group as bare text: no chip fill.
const bareText = "bg-transparent";

// The status the bar shows at its end: a 32px spinner box while the audio
// loads (the same footprint as an icon-sm button, so nothing moves), and on
// failure a short message with a retry that reloads the source.
const AudioPlayerStatusSlot = () => {
  const context = useContext(AudioPlayerContext);
  const retry = useCallback(() => {
    context?.setStatus("loading");
    context?.audioRef.current?.load();
  }, [context]);

  if (!context || context.status === "idle" || context.status === "ready") {
    return null;
  }

  if (context.status === "loading") {
    return (
      <span
        className="optical optical-md inline-flex items-center type-nav"
        data-slot="audio-player-status"
      >
        <Spinner aria-label="Loading audio" data-optical-icon="" />
      </span>
    );
  }

  return (
    <ButtonGroupText
      className={cn(bareText, "text-destructive-ink")}
      data-slot="audio-player-status"
      role="alert"
    >
      Couldn&apos;t load the audio.
      <Button onClick={retry} size="xs" type="button" variant="ghost">
        Try again
      </Button>
    </ButtonGroupText>
  );
};

export type AudioPlayerControlBarProps = ComponentProps<typeof MediaControlBar>;

export const AudioPlayerControlBar = ({
  children,
  ...props
}: AudioPlayerControlBarProps) => (
  <MediaControlBar data-slot="audio-player-control-bar" {...props}>
    <ButtonGroup orientation="horizontal">
      {children}
      <AudioPlayerStatusSlot />
    </ButtonGroup>
  </MediaControlBar>
);

// Icon-only controls are the system's icon-sm Button (32px). media-chrome
// draws the glyph in its shadow root at `--media-button-icon-*`, where the
// optical box cannot see it, so `optical-square` forces the square.
export type AudioPlayerPlayButtonProps = ComponentProps<typeof MediaPlayButton>;

export const AudioPlayerPlayButton = ({
  className,
  ...props
}: AudioPlayerPlayButtonProps) => (
  <Button asChild className="optical-square" size="icon-sm" variant="ghost">
    <MediaPlayButton
      className={className}
      data-slot="audio-player-play-button"
      {...props}
    />
  </Button>
);

export type AudioPlayerSeekBackwardButtonProps = ComponentProps<
  typeof MediaSeekBackwardButton
>;

export const AudioPlayerSeekBackwardButton = ({
  seekOffset = 10,
  ...props
}: AudioPlayerSeekBackwardButtonProps) => (
  <Button asChild className="optical-square" size="icon-sm" variant="ghost">
    <MediaSeekBackwardButton
      data-slot="audio-player-seek-backward-button"
      seekOffset={seekOffset}
      {...props}
    />
  </Button>
);

export type AudioPlayerSeekForwardButtonProps = ComponentProps<
  typeof MediaSeekForwardButton
>;

export const AudioPlayerSeekForwardButton = ({
  seekOffset = 10,
  ...props
}: AudioPlayerSeekForwardButtonProps) => (
  <Button asChild className="optical-square" size="icon-sm" variant="ghost">
    <MediaSeekForwardButton
      data-slot="audio-player-seek-forward-button"
      seekOffset={seekOffset}
      {...props}
    />
  </Button>
);

export type AudioPlayerTimeDisplayProps = ComponentProps<
  typeof MediaTimeDisplay
>;

export const AudioPlayerTimeDisplay = ({
  className,
  ...props
}: AudioPlayerTimeDisplayProps) => (
  <ButtonGroupText asChild className={bareText}>
    <MediaTimeDisplay
      className={cn("tabular-nums", className)}
      data-slot="audio-player-time-display"
      {...props}
    />
  </ButtonGroupText>
);

export type AudioPlayerTimeRangeProps = ComponentProps<typeof MediaTimeRange>;

export const AudioPlayerTimeRange = ({
  className,
  ...props
}: AudioPlayerTimeRangeProps) => (
  <ButtonGroupText asChild className={bareText}>
    <MediaTimeRange
      className={cn("min-h-(--size-target-min)", className)}
      data-slot="audio-player-time-range"
      {...props}
    />
  </ButtonGroupText>
);

export type AudioPlayerDurationDisplayProps = ComponentProps<
  typeof MediaDurationDisplay
>;

export const AudioPlayerDurationDisplay = ({
  className,
  ...props
}: AudioPlayerDurationDisplayProps) => (
  <ButtonGroupText asChild className={bareText}>
    <MediaDurationDisplay
      className={cn("tabular-nums", className)}
      data-slot="audio-player-duration-display"
      {...props}
    />
  </ButtonGroupText>
);

export type AudioPlayerMuteButtonProps = ComponentProps<typeof MediaMuteButton>;

// Vendored change: mute is an icon-only control like play and seek, so it is
// the same icon-sm Button (upstream styled it as a group text chip).
export const AudioPlayerMuteButton = ({
  className,
  ...props
}: AudioPlayerMuteButtonProps) => (
  <Button asChild className="optical-square" size="icon-sm" variant="ghost">
    <MediaMuteButton
      className={className}
      data-slot="audio-player-mute-button"
      {...props}
    />
  </Button>
);

export type AudioPlayerVolumeRangeProps = ComponentProps<
  typeof MediaVolumeRange
>;

export const AudioPlayerVolumeRange = ({
  className,
  ...props
}: AudioPlayerVolumeRangeProps) => (
  <ButtonGroupText asChild className={bareText}>
    <MediaVolumeRange
      className={cn("min-h-(--size-target-min)", className)}
      data-slot="audio-player-volume-range"
      {...props}
    />
  </ButtonGroupText>
);

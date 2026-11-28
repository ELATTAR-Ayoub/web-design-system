"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import {
  CheckIcon,
  ChevronDownIcon,
  CircleAlertIcon,
  CopyIcon,
  FileIcon,
  GitCommitIcon,
  MinusIcon,
  PlusIcon,
} from "lucide-react";
import type { ComponentProps, HTMLAttributes } from "react";
import { Children, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

export type CommitProps = ComponentProps<typeof Collapsible>;

export const Commit = ({ className, children, ...props }: CommitProps) => (
  <Collapsible
    className={cn("rounded-2xl bg-muted", className)}
    {...props}
  >
    {children}
  </Collapsible>
);

export type CommitHeaderProps = ComponentProps<typeof CollapsibleTrigger>;

// The disclosure row of the card: avatar, message and metadata, actions, and
// a trailing chevron that says it opens. One optical box spaces all of it;
// flush to the 18px card, it takes the same 18px corners.
export const CommitHeader = ({
  className,
  children,
  ...props
}: CommitHeaderProps) => (
  <CollapsibleTrigger asChild {...props}>
    {/* Vendored change: the header holds its own buttons (copy), so it cannot be a <button>; upstream left a bare div that the keyboard could not reach. */}
    <div
      className={cn(
        "group/disclosure optical optical-lg flex w-full cursor-pointer items-center rounded-2xl text-start outline-none transition-colors duration-fast ease-enter hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.currentTarget.click();
        }
      }}
      role="button"
      tabIndex={0}
    >
      {children}
      <Icon
        className="transition-transform duration-normal ease-enter group-data-[state=open]/disclosure:rotate-180"
        icon={ChevronDownIcon}
        tone="muted"
      />
    </div>
  </CollapsibleTrigger>
);

export type CommitHashProps = HTMLAttributes<HTMLSpanElement>;

export const CommitHash = ({
  className,
  children,
  ...props
}: CommitHashProps) => (
  <span className={cn("type-identifier inline-flex items-center gap-1", className)} {...props}>
    <Icon icon={GitCommitIcon} size="xs" tone="muted" />
    {children}
  </span>
);

export type CommitMessageProps = HTMLAttributes<HTMLSpanElement>;

export const CommitMessage = ({
  className,
  children,
  ...props
}: CommitMessageProps) => (
  <span className={cn("type-nav", className)} {...props}>
    {children}
  </span>
);

export type CommitMetadataProps = HTMLAttributes<HTMLDivElement>;

export const CommitMetadata = ({
  className,
  children,
  ...props
}: CommitMetadataProps) => (
  <div
    className={cn(
      "type-small flex flex-wrap items-center gap-2 text-muted-foreground",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export type CommitSeparatorProps = HTMLAttributes<HTMLSpanElement>;

export const CommitSeparator = ({
  className,
  children,
  ...props
}: CommitSeparatorProps) => (
  <span className={className} {...props}>
    {children ?? "•"}
  </span>
);

export type CommitInfoProps = HTMLAttributes<HTMLDivElement>;

export const CommitInfo = ({
  className,
  children,
  ...props
}: CommitInfoProps) => (
  <div className={cn("flex min-w-0 flex-1 flex-col", className)} {...props}>
    {children}
  </div>
);

export type CommitAuthorProps = HTMLAttributes<HTMLDivElement>;

export const CommitAuthor = ({
  className,
  children,
  ...props
}: CommitAuthorProps) => (
  <div className={cn("flex items-center", className)} {...props}>
    {children}
  </div>
);

export type CommitAuthorAvatarProps = ComponentProps<typeof Avatar> & {
  initials: string;
};

export const CommitAuthorAvatar = ({
  initials,
  className,
  ...props
}: CommitAuthorAvatarProps) => (
  <Avatar className={className} {...props}>
    {/* On the muted card the fallback disc is the page colour, not muted on muted. */}
    <AvatarFallback className="bg-background type-small">{initials}</AvatarFallback>
  </Avatar>
);

export type CommitTimestampProps = HTMLAttributes<HTMLTimeElement> & {
  date: Date;
};

const relativeTimeFormat = new Intl.RelativeTimeFormat("en", {
  numeric: "auto",
});

const formatRelativeDate = (date: Date) => {
  const days = Math.round(
    (date.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );
  return relativeTimeFormat.format(days, "day");
};

const subscribeNever = () => () => {};

export const CommitTimestamp = ({
  date,
  className,
  children,
  ...props
}: CommitTimestampProps) => {
  // Vendored change: the vendor set state inside an effect to avoid an SSR/client mismatch (react-hooks/set-state-in-effect).
  const formatted = useSyncExternalStore(
    subscribeNever,
    () => formatRelativeDate(date),
    () => ""
  );

  return (
    <time
      className={cn("type-small", className)}
      dateTime={date.toISOString()}
      {...props}
    >
      {children ?? formatted}
    </time>
  );
};

export type CommitActionsProps = HTMLAttributes<HTMLDivElement>;

const handleActionsClick = (e: React.MouseEvent) => e.stopPropagation();
const handleActionsKeyDown = (e: React.KeyboardEvent) => e.stopPropagation();

export const CommitActions = ({
  className,
  children,
  ...props
}: CommitActionsProps) => (
  <div
    className={cn("flex items-center gap-1", className)}
    onClick={handleActionsClick}
    onKeyDown={handleActionsKeyDown}
    role="group"
    {...props}
  >
    {children}
  </div>
);

const COPY_GLYPH = { copied: CheckIcon, error: CircleAlertIcon, idle: CopyIcon } as const;
const COPY_LABEL = {
  copied: "Commit hash copied",
  error: "Copy failed. Try again",
  idle: "Copy commit hash",
} as const;
const COPY_TONE = { copied: "success", error: "error", idle: "inherit" } as const;

export type CommitCopyButtonProps = ComponentProps<typeof Button> & {
  hash: string;
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
};

export const CommitCopyButton = ({
  hash,
  onCopy,
  onError,
  timeout = 2000,
  children,
  className,
  ...props
}: CommitCopyButtonProps) => {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timeoutRef = useRef<number>(0);

  // Vendored change: a failed copy shows on the button (alert glyph, "try
  // again" name) as well as through `onError`, then returns to idle.
  const settle = useCallback(
    (next: "copied" | "error") => {
      setState(next);
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setState("idle"), timeout);
    },
    [timeout]
  );

  const copyToClipboard = useCallback(async () => {
    if (typeof window === "undefined" || !navigator?.clipboard?.writeText) {
      onError?.(new Error("Clipboard API not available"));
      settle("error");
      return;
    }

    try {
      if (state !== "copied") {
        await navigator.clipboard.writeText(hash);
        settle("copied");
        onCopy?.();
      }
    } catch (error) {
      onError?.(error as Error);
      settle("error");
    }
  }, [hash, onCopy, onError, settle, state]);

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
    },
    []
  );

  const Glyph = COPY_GLYPH[state];

  return (
    <Button
      // Vendored change: an icon-only button needs a name; a caller's own aria-label (spread after) still wins.
      aria-label={COPY_LABEL[state]}
      className={className}
      data-state={state}
      onClick={copyToClipboard}
      size="icon"
      variant="ghost"
      {...props}
    >
      {children ?? <Icon icon={Glyph} size="sm" tone={COPY_TONE[state]} />}
    </Button>
  );
};

export type CommitContentProps = ComponentProps<typeof CollapsibleContent>;

export const CommitContent = ({
  className,
  children,
  ...props
}: CommitContentProps) => (
  <CollapsibleContent className={cn("px-2 pb-2", className)} {...props}>
    {children}
  </CollapsibleContent>
);

export type CommitFilesProps = HTMLAttributes<HTMLDivElement>;

export const CommitFiles = ({
  className,
  children,
  ...props
}: CommitFilesProps) => (
  // 8px in from the 18px card: 10px corners; rows 8px in again take 6px.
  <div className={cn("flex flex-col gap-0.5 rounded-lg bg-background p-2", className)} {...props}>
    {Children.count(children) === 0 ? (
      <p className="optical-row optical-sm type-small text-muted-foreground">
        No file changes in this commit.
      </p>
    ) : (
      children
    )}
  </div>
);

export type CommitFileProps = HTMLAttributes<HTMLDivElement>;

export const CommitFile = ({
  className,
  children,
  ...props
}: CommitFileProps) => (
  <div
    className={cn(
      "optical optical-sm flex items-center rounded-sm type-small transition-colors duration-fast ease-enter hover:bg-accent",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export type CommitFileInfoProps = HTMLAttributes<HTMLDivElement>;

// A grouping for callers only: `contents` hands the status, the glyph and the
// path straight to the row's optical box, so the glyph is spaced as an icon.
export const CommitFileInfo = ({
  className,
  children,
  ...props
}: CommitFileInfoProps) => (
  <div className={cn("contents", className)} {...props}>
    {children}
  </div>
);

const fileStatusStyles = {
  added: "text-success-ink",
  deleted: "text-destructive-ink",
  modified: "text-warning-ink",
  renamed: "text-muted-foreground",
};

const fileStatusLabels = {
  added: "A",
  deleted: "D",
  modified: "M",
  renamed: "R",
};

export type CommitFileStatusProps = HTMLAttributes<HTMLSpanElement> & {
  status: "added" | "modified" | "deleted" | "renamed";
};

export const CommitFileStatus = ({
  status,
  className,
  children,
  ...props
}: CommitFileStatusProps) => (
  <span
    className={cn(
      "type-identifier",
      fileStatusStyles[status],
      className
    )}
    {...props}
  >
    {children ?? fileStatusLabels[status]}
  </span>
);

export type CommitFileIconProps = ComponentProps<typeof FileIcon>;

export const CommitFileIcon = ({
  className,
  ...props
}: CommitFileIconProps) => (
  <Icon
    {...props}
    className={className}
    icon={FileIcon}
    size="sm"
    tone="muted"
  />
);

export type CommitFilePathProps = HTMLAttributes<HTMLSpanElement>;

export const CommitFilePath = ({
  className,
  children,
  ...props
}: CommitFilePathProps) => (
  <span className={cn("type-identifier min-w-0 flex-1 truncate", className)} {...props}>
    {children}
  </span>
);

export type CommitFileChangesProps = HTMLAttributes<HTMLDivElement>;

export const CommitFileChanges = ({
  className,
  children,
  ...props
}: CommitFileChangesProps) => (
  <div
    className={cn(
      "type-number-sm flex shrink-0 items-center gap-1",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export type CommitFileAdditionsProps = HTMLAttributes<HTMLSpanElement> & {
  count: number;
};

export const CommitFileAdditions = ({
  count,
  className,
  children,
  ...props
}: CommitFileAdditionsProps) => {
  if (count <= 0) {
    return null;
  }

  return (
    <span className={cn("inline-flex items-center text-success-ink", className)} {...props}>
      {children ?? (
        <>
          <Icon icon={PlusIcon} size="xs" tone="success" />
          {count}
        </>
      )}
    </span>
  );
};

export type CommitFileDeletionsProps = HTMLAttributes<HTMLSpanElement> & {
  count: number;
};

export const CommitFileDeletions = ({
  count,
  className,
  children,
  ...props
}: CommitFileDeletionsProps) => {
  if (count <= 0) {
    return null;
  }

  return (
    <span className={cn("inline-flex items-center text-destructive-ink", className)} {...props}>
      {children ?? (
        <>
          <Icon icon={MinusIcon} size="xs" tone="error" />
          {count}
        </>
      )}
    </span>
  );
};

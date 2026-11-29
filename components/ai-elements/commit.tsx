"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { CopyStatusIcon } from "@/components/ui/icon-swap";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { cn } from "@/lib/utils";
import {
  ChevronDownIcon,
  FileIcon,
  GitCommitIcon,
  MinusIcon,
  PlusIcon,
} from "lucide-react";
import type { ComponentProps, HTMLAttributes } from "react";
import { Children, useCallback, useSyncExternalStore } from "react";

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
        "disclosure-row optical optical-lg cursor-pointer rounded-2xl",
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
        data-disclosure-chevron=""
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

const COPY_LABEL = {
  copied: "Commit hash copied",
  error: "Copy failed. Try again",
  idle: "Copy commit hash",
} as const;

export type CommitCopyButtonProps = ComponentProps<typeof Button> & {
  hash: string;
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
  /** Where the text goes instead of the system clipboard (an embedding host,
   * a docs specimen showing copied / failed). Defaults to the clipboard. */
  write?: (text: string) => Promise<void>;
};

export const CommitCopyButton = ({
  hash,
  onCopy,
  onError,
  timeout = 2000,
  write,
  children,
  className,
  ...props
}: CommitCopyButtonProps) => {

  // Vendored change: a failed copy shows on the button as well as through
  // `onError`, then returns to idle.
  const { status, copy } = useCopyToClipboard({ timeout, onCopy, onError, write });
  const state = status === "failed" ? "error" : status;
  const copyToClipboard = useCallback(() => copy(hash), [copy, hash]);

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
      {children ?? <CopyStatusIcon status={status} />}
    </Button>
  );
};

export type CommitContentProps = ComponentProps<typeof CollapsibleContent>;

export const CommitContent = ({
  className,
  children,
  ...props
}: CommitContentProps) => (
  <CollapsibleContent className={cn("disclosure-body", className)} {...props}>
    {children}
  </CollapsibleContent>
);

export type CommitFilesProps = HTMLAttributes<HTMLDivElement>;

export const CommitFiles = ({
  className,
  children,
  ...props
}: CommitFilesProps) => (
  // 8px in from the 18px card: 18 − 8 = 10. The rows sit 4 in from that,
  // so their hover fill takes 10 − 4 = 6 (`rounded-sm`).
  <div className={cn("flex flex-col gap-0.5 rounded-[calc(var(--radius-2xl)-var(--spacing)*2)] bg-background p-1", className)} {...props}>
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

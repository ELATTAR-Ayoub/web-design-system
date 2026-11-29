"use client";

import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia } from "@/components/ui/empty";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { UIMessage } from "ai";
import { ArrowDownIcon, DownloadIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { useCallback } from "react";
import { StickToBottom, useStickToBottomContext } from "use-stick-to-bottom";

export type ConversationProps = ComponentProps<typeof StickToBottom>;

export const Conversation = ({ className, ...props }: ConversationProps) => (
  <StickToBottom
    className={cn("relative flex-1 overflow-y-hidden outline-none", className)}
    initial="smooth"
    resize="smooth"
    role="log"
    // Focusable by script only: the scroll button hands focus here when it
    // disappears at the bottom (see ConversationScrollButton).
    tabIndex={-1}
    {...props}
  />
);

export type ConversationContentProps = ComponentProps<
  typeof StickToBottom.Content
>;

export const ConversationContent = ({
  className,
  ...props
}: ConversationContentProps) => (
  <StickToBottom.Content
    className={cn("flex flex-col gap-8 p-4", className)}
    {...props}
  />
);

export type ConversationEmptyStateProps = ComponentProps<"div"> & {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
};

// Vendored change: the empty state is the system's Empty (its padding, its
// header stack, its 40px icon circle) on the log's own ground, so nothing here
// is padded or sized by hand. The circle is muted because the log is the
// page's background, where Empty's own background-filled circle would vanish.
export const ConversationEmptyState = ({
  className,
  title = "No messages yet",
  description = "Start a conversation to see messages here",
  icon,
  children,
  ...props
}: ConversationEmptyStateProps) => (
  <Empty className={cn("size-full bg-transparent", className)} {...props}>
    {children ?? (
      <EmptyHeader>
        {icon && (
          <EmptyMedia className="bg-muted" variant="icon">
            {icon}
          </EmptyMedia>
        )}
        <h3 className="type-nav text-foreground">{title}</h3>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
    )}
  </Empty>
);

export type ConversationScrollButtonProps = ComponentProps<typeof Button>;

export const ConversationScrollButton = ({
  className,
  ...props
}: ConversationScrollButtonProps) => {
  const { isAtBottom, scrollToBottom } = useStickToBottomContext();

  // The button unmounts once the log reaches the bottom. If it had focus, the
  // focus goes to the log itself rather than falling to the page.
  const handleScrollToBottom = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const button = event.currentTarget;
      const log = button.closest<HTMLElement>('[role="log"]');
      if (document.activeElement === button) {
        log?.focus({ preventScroll: true });
      }
      scrollToBottom();
    },
    [scrollToBottom]
  );

  // Vendored change: `left-[50%] translate-x-[-50%]` is the same centring as the token utility `left-1/2 -translate-x-1/2` already used elsewhere in this repo, just spelled as an arbitrary value.
  return (
    !isAtBottom && (
      <Button
        // Vendored change: an icon-only button needs a name; a caller's own aria-label (spread after) still wins.
        aria-label="Scroll to the latest message"
        className={cn("absolute bottom-4 left-1/2 -translate-x-1/2 bg-popover shadow-lg hover:bg-accent", className)}
        onClick={handleScrollToBottom}
        size="icon"
        type="button"
        variant="secondary"
        {...props}
      >
        <Icon icon={ArrowDownIcon} tone="inherit" />
      </Button>
    )
  );
};

const getMessageText = (message: UIMessage): string =>
  message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");

export type ConversationDownloadProps = Omit<
  ComponentProps<typeof Button>,
  "onClick"
> & {
  messages: UIMessage[];
  filename?: string;
  formatMessage?: (message: UIMessage, index: number) => string;
};

const defaultFormatMessage = (message: UIMessage): string => {
  const roleLabel =
    message.role.charAt(0).toUpperCase() + message.role.slice(1);
  return `**${roleLabel}:** ${getMessageText(message)}`;
};

export const messagesToMarkdown = (
  messages: UIMessage[],
  formatMessage: (
    message: UIMessage,
    index: number
  ) => string = defaultFormatMessage
): string => messages.map((msg, i) => formatMessage(msg, i)).join("\n\n");

export const ConversationDownload = ({
  messages,
  filename = "conversation.md",
  formatMessage = defaultFormatMessage,
  className,
  children,
  ...props
}: ConversationDownloadProps) => {
  const handleDownload = useCallback(() => {
    const markdown = messagesToMarkdown(messages, formatMessage);
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, [messages, filename, formatMessage]);

  // Vendored change: same redundant `rounded-full`/`dark:` overrides as ConversationScrollButton, dropped for the same reason.
  return (
    <Button
      // Vendored change: an icon-only button needs a name; a caller's own aria-label (spread after) still wins.
      aria-label="Download conversation"
      className={cn("absolute end-4 top-4", className)}
      // Nothing to download yet: the empty conversation disables it.
      disabled={messages.length === 0}
      onClick={handleDownload}
      size="icon"
      type="button"
      variant="ghost"
      {...props}
    >
      {children ?? <Icon icon={DownloadIcon} tone="inherit" />}
    </Button>
  );
};

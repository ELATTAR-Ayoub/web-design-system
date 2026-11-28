"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Icon } from "@/components/ui/icon";
import { Shimmer } from "./shimmer";
import { SYSTEM_CODE_THEME } from "@/lib/code-theme";
import { cn } from "@/lib/utils";
import { cjk } from "@streamdown/cjk";
import { code } from "@streamdown/code";
import { math } from "@streamdown/math";
import { mermaid } from "@streamdown/mermaid";
import type { UIMessage } from "ai";
import { ChevronLeftIcon, ChevronRightIcon, TriangleAlertIcon } from "lucide-react";
import type { ComponentProps, HTMLAttributes, ReactElement } from "react";
import {
  createContext,
  createElement,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Streamdown,
  type Components,
  type ExtraProps,
  type LinkSafetyModalProps,
  type MermaidErrorComponentProps,
} from "streamdown";

export type MessageProps = HTMLAttributes<HTMLDivElement> & {
  from: UIMessage["role"];
};

export const Message = ({ className, from, ...props }: MessageProps) => (
  <div
    className={cn(
      "group flex w-full max-w-[95%] flex-col gap-2",
      from === "user" ? "is-user ml-auto justify-end" : "is-assistant",
      className
    )}
    {...props}
  />
);

export type MessageContentProps = HTMLAttributes<HTMLDivElement>;

// Vendored change: `is-user:dark` used an unregistered Tailwind variant (`is-user`) — this repo's only custom variant is `dark` itself, so the class never compiled to anything and was dead.
export const MessageContent = ({
  children,
  className,
  ...props
}: MessageContentProps) => (
  <div
    className={cn(
      "flex w-fit min-w-0 max-w-full flex-col gap-2 overflow-hidden type-body",
      "group-[.is-user]:ml-auto group-[.is-user]:rounded-2xl group-[.is-user]:bg-muted group-[.is-user]:px-4.5 group-[.is-user]:py-3 group-[.is-user]:text-foreground",
      "group-[.is-assistant]:text-foreground",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export type MessageActionsProps = ComponentProps<"div">;

export const MessageActions = ({
  className,
  children,
  ...props
}: MessageActionsProps) => (
  <div className={cn("flex items-center gap-1", className)} {...props}>
    {children}
  </div>
);

export type MessageActionProps = ComponentProps<typeof Button> & {
  tooltip?: string;
  label?: string;
};

// An action is an icon-only Button: the `icon-*` sizes come out square from the
// optical box, so nothing here sets a size, padding or glyph size by hand.

export const MessageAction = ({
  tooltip,
  children,
  label,
  variant = "ghost",
  size = "icon-sm",
  className,
  ...props
}: MessageActionProps) => {
  const name = label || tooltip;
  const button = (
    <Button
      aria-label={name}
      className={className}
      size={size}
      type="button"
      variant={variant}
      {...props}
    >
      {children}
    </Button>
  );

  if (tooltip) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>{button}</TooltipTrigger>
          <TooltipContent>
            <p>{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return button;
};

interface MessageBranchContextType {
  currentBranch: number;
  totalBranches: number;
  goToPrevious: () => void;
  goToNext: () => void;
  branches: ReactElement[];
  setBranches: (branches: ReactElement[]) => void;
}

const MessageBranchContext = createContext<MessageBranchContextType | null>(
  null
);

const useMessageBranch = () => {
  const context = useContext(MessageBranchContext);

  if (!context) {
    throw new Error(
      "MessageBranch components must be used within MessageBranch"
    );
  }

  return context;
};

export type MessageBranchProps = HTMLAttributes<HTMLDivElement> & {
  defaultBranch?: number;
  onBranchChange?: (branchIndex: number) => void;
};

export const MessageBranch = ({
  defaultBranch = 0,
  onBranchChange,
  className,
  ...props
}: MessageBranchProps) => {
  const [currentBranch, setCurrentBranch] = useState(defaultBranch);
  const [branches, setBranches] = useState<ReactElement[]>([]);

  const handleBranchChange = useCallback(
    (newBranch: number) => {
      setCurrentBranch(newBranch);
      onBranchChange?.(newBranch);
    },
    [onBranchChange]
  );

  const goToPrevious = useCallback(() => {
    const newBranch =
      currentBranch > 0 ? currentBranch - 1 : branches.length - 1;
    handleBranchChange(newBranch);
  }, [currentBranch, branches.length, handleBranchChange]);

  const goToNext = useCallback(() => {
    const newBranch =
      currentBranch < branches.length - 1 ? currentBranch + 1 : 0;
    handleBranchChange(newBranch);
  }, [currentBranch, branches.length, handleBranchChange]);

  const contextValue = useMemo<MessageBranchContextType>(
    () => ({
      branches,
      currentBranch,
      goToNext,
      goToPrevious,
      setBranches,
      totalBranches: branches.length,
    }),
    [branches, currentBranch, goToNext, goToPrevious]
  );

  return (
    <MessageBranchContext.Provider value={contextValue}>
      <div
        // Vendored change: grid items default to min-width:auto, so a wide child (a code block) pushed the message past its column; min-w-0 lets it shrink.
        className={cn("grid w-full gap-2 [&>*]:min-w-0 [&>div]:pb-0", className)}
        {...props}
      />
    </MessageBranchContext.Provider>
  );
};

export type MessageBranchContentProps = HTMLAttributes<HTMLDivElement>;

export const MessageBranchContent = ({
  children,
  ...props
}: MessageBranchContentProps) => {
  const { currentBranch, setBranches, branches } = useMessageBranch();
  const childrenArray = useMemo(
    () => (Array.isArray(children) ? children : [children]),
    [children]
  );

  useEffect(() => {
    if (branches.length !== childrenArray.length) {
      setBranches(childrenArray);
    }
  }, [childrenArray, branches, setBranches]);

  return childrenArray.map((branch, index) => (
    <div
      className={cn(
        "grid gap-2 overflow-hidden [&>div]:pb-0",
        index === currentBranch ? "block" : "hidden"
      )}
      key={branch.key}
      {...props}
    >
      {branch}
    </div>
  ));
};

export type MessageBranchSelectorProps = ComponentProps<typeof ButtonGroup>;

export const MessageBranchSelector = ({
  className,
  ...props
}: MessageBranchSelectorProps) => {
  const { totalBranches } = useMessageBranch();

  if (totalBranches <= 1) {
    return null;
  }

  return (
    <ButtonGroup
      className={className}
      orientation="horizontal"
      {...props}
    />
  );
};

export type MessageBranchPreviousProps = ComponentProps<typeof Button>;

export const MessageBranchPrevious = ({
  children,
  ...props
}: MessageBranchPreviousProps) => {
  const { goToPrevious, totalBranches } = useMessageBranch();

  return (
    <Button
      aria-label="Previous branch"
      disabled={totalBranches <= 1}
      onClick={goToPrevious}
      size="icon-sm"
      type="button"
      variant="ghost"
      {...props}
    >
      {children ?? <Icon icon={ChevronLeftIcon} size="sm" />}
    </Button>
  );
};

export type MessageBranchNextProps = ComponentProps<typeof Button>;

export const MessageBranchNext = ({
  children,
  ...props
}: MessageBranchNextProps) => {
  const { goToNext, totalBranches } = useMessageBranch();

  return (
    <Button
      aria-label="Next branch"
      disabled={totalBranches <= 1}
      onClick={goToNext}
      size="icon-sm"
      type="button"
      variant="ghost"
      {...props}
    >
      {children ?? <Icon icon={ChevronRightIcon} size="sm" />}
    </Button>
  );
};

export type MessageBranchPageProps = HTMLAttributes<HTMLSpanElement>;

export const MessageBranchPage = ({
  className,
  ...props
}: MessageBranchPageProps) => {
  const { currentBranch, totalBranches } = useMessageBranch();

  // Vendored change: a plain optical label at the branch buttons' size, not a
  // ButtonGroupText with its fill, padding and border overridden away. It
  // announces the new page when a branch button moves it.
  return (
    <span
      aria-live="polite"
      className={cn(
        "optical optical-md inline-flex items-center whitespace-nowrap type-number-sm text-muted-foreground",
        className
      )}
      data-slot="message-branch-page"
      {...props}
    >
      {currentBranch + 1} of {totalBranches}
    </span>
  );
};

export type MessageResponseProps = ComponentProps<typeof Streamdown>;

const streamdownPlugins = { cjk, code, math, mermaid };

/* Vendored change: the reply speaks the system's type, colour and code roles. */
const PLAIN_TAGS = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "ul",
  "ol",
  "li",
  "blockquote",
  "hr",
  "strong",
  "em",
  "th",
  "td",
] as const;

type PlainTag = (typeof PLAIN_TAGS)[number] | "code";

const plain = (tag: PlainTag) => {
  const Plain = (all: HTMLAttributes<HTMLElement> & ExtraProps) => {
    const props: Record<string, unknown> = { ...all };
    delete props.node;
    delete props.className;
    return createElement(tag, props);
  };
  Plain.displayName = `Plain(${tag})`;
  return Plain;
};

const plainComponents: Record<string, ReturnType<typeof plain>> = { inlineCode: plain("code") };
for (const tag of PLAIN_TAGS) plainComponents[tag] = plain(tag);
const streamdownComponents = plainComponents as Components;

const LinkCheck = ({ isOpen, onClose, onConfirm, url }: LinkSafetyModalProps) => (
  <AlertDialog onOpenChange={(open) => (open ? undefined : onClose())} open={isOpen}>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Open this link?</AlertDialogTitle>
        <AlertDialogDescription className="break-all">{url}</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={onConfirm} variant="default">
          Open link
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);

const streamdownLinkSafety = {
  enabled: true,
  renderModal: (props: LinkSafetyModalProps) => <LinkCheck {...props} />,
};

const DiagramError = ({ error, retry }: MermaidErrorComponentProps) => (
  <Alert variant="destructive">
    <Icon icon={TriangleAlertIcon} />
    <AlertTitle>This diagram could not be drawn</AlertTitle>
    <AlertDescription>
      <p className="type-code break-all">{error}</p>
      <Button className="mt-2 w-fit" onClick={retry} size="sm" type="button" variant="secondary">
        Try again
      </Button>
    </AlertDescription>
  </Alert>
);

const streamdownMermaid = { errorComponent: DiagramError };
const streamdownShikiTheme: ComponentProps<typeof Streamdown>["shikiTheme"] = [
  SYSTEM_CODE_THEME,
  SYSTEM_CODE_THEME,
];

// Vendored change: a reply that is streaming but has no text yet shows a
// one-line "Writing" status (the first line's footprint, so the text replaces it
// without a jump), and a streaming reply is `aria-busy` until it settles.
export const MessageResponse = memo(
  ({ className, ...props }: MessageResponseProps) => {
    const waiting =
      props.isAnimating &&
      (props.children == null ||
        (typeof props.children === "string" && props.children.trim() === ""));

    if (waiting) {
      return (
        <p
          aria-busy="true"
          className={cn("type-body text-muted-foreground", className)}
          data-slot="message-response-pending"
          role="status"
        >
          <Shimmer as="span">Writing a reply…</Shimmer>
        </p>
      );
    }

    return (
      <Streamdown
        aria-busy={props.isAnimating || undefined}
        className={cn(
          "prose streamdown-chrome size-full [&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
          className
        )}
        components={streamdownComponents}
        linkSafety={streamdownLinkSafety}
        mermaid={streamdownMermaid}
        plugins={streamdownPlugins}
        shikiTheme={streamdownShikiTheme}
        {...props}
      />
    );
  },
  (prevProps, nextProps) =>
    prevProps.children === nextProps.children &&
    nextProps.isAnimating === prevProps.isAnimating
);

MessageResponse.displayName = "MessageResponse";

export type MessageToolbarProps = ComponentProps<"div">;

export const MessageToolbar = ({
  className,
  children,
  ...props
}: MessageToolbarProps) => (
  <div
    className={cn(
      "mt-4 flex w-full items-center justify-between gap-4",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

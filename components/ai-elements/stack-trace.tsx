"use client";

import { useControllableState } from "@radix-ui/react-use-controllable-state";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { IconSwap } from "@/components/ui/icon-swap";
import { cn } from "@/lib/utils";
import {
  AlertTriangleIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  XIcon,
} from "lucide-react";
import type { ComponentProps } from "react";
import {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const STACK_FRAME_WITH_PARENS_REGEX = /^at\s+(.+?)\s+\((.+):(\d+):(\d+)\)$/;
const STACK_FRAME_WITHOUT_FN_REGEX = /^at\s+(.+):(\d+):(\d+)$/;
const ERROR_TYPE_REGEX = /^(\w+Error|Error):\s*(.*)$/;
const AT_PREFIX_REGEX = /^at\s+/;

interface StackFrame {
  raw: string;
  functionName: string | null;
  filePath: string | null;
  lineNumber: number | null;
  columnNumber: number | null;
  isInternal: boolean;
}

interface ParsedStackTrace {
  errorType: string | null;
  errorMessage: string;
  frames: StackFrame[];
  raw: string;
}

interface StackTraceContextValue {
  trace: ParsedStackTrace;
  raw: string;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onFilePathClick?: (filePath: string, line?: number, column?: number) => void;
}

const StackTraceContext = createContext<StackTraceContextValue | null>(null);

const useStackTrace = () => {
  const context = useContext(StackTraceContext);
  if (!context) {
    throw new Error("StackTrace components must be used within StackTrace");
  }
  return context;
};

const parseStackFrame = (line: string): StackFrame => {
  const trimmed = line.trim();

  const withParensMatch = trimmed.match(STACK_FRAME_WITH_PARENS_REGEX);
  if (withParensMatch) {
    const [, functionName, filePath, lineNum, colNum] = withParensMatch;
    const isInternal =
      filePath.includes("node_modules") ||
      filePath.startsWith("node:") ||
      filePath.includes("internal/");
    return {
      columnNumber: colNum ? Number.parseInt(colNum, 10) : null,
      filePath: filePath ?? null,
      functionName: functionName ?? null,
      isInternal,
      lineNumber: lineNum ? Number.parseInt(lineNum, 10) : null,
      raw: trimmed,
    };
  }

  const withoutFnMatch = trimmed.match(STACK_FRAME_WITHOUT_FN_REGEX);
  if (withoutFnMatch) {
    const [, filePath, lineNum, colNum] = withoutFnMatch;
    const isInternal =
      (filePath?.includes("node_modules") ?? false) ||
      (filePath?.startsWith("node:") ?? false) ||
      (filePath?.includes("internal/") ?? false);
    return {
      columnNumber: colNum ? Number.parseInt(colNum, 10) : null,
      filePath: filePath ?? null,
      functionName: null,
      isInternal,
      lineNumber: lineNum ? Number.parseInt(lineNum, 10) : null,
      raw: trimmed,
    };
  }

  return {
    columnNumber: null,
    filePath: null,
    functionName: null,
    isInternal: trimmed.includes("node_modules") || trimmed.includes("node:"),
    lineNumber: null,
    raw: trimmed,
  };
};

const parseStackTrace = (trace: string): ParsedStackTrace => {
  const lines = trace.split("\n").filter((line) => line.trim());

  if (lines.length === 0) {
    return {
      errorMessage: trace,
      errorType: null,
      frames: [],
      raw: trace,
    };
  }

  const firstLine = lines[0].trim();
  let errorType: string | null = null;
  let errorMessage = firstLine;

  const errorMatch = firstLine.match(ERROR_TYPE_REGEX);
  if (errorMatch) {
    const [, type, msg] = errorMatch;
    errorType = type;
    errorMessage = msg || "";
  }

  const frames = lines
    .slice(1)
    .filter((line) => line.trim().startsWith("at "))
    .map(parseStackFrame);

  return {
    errorMessage,
    errorType,
    frames,
    raw: trace,
  };
};

export type StackTraceProps = ComponentProps<"div"> & {
  trace: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onFilePathClick?: (filePath: string, line?: number, column?: number) => void;
};

export const StackTrace = memo(
  ({
    trace,
    className,
    open,
    defaultOpen = false,
    onOpenChange,
    onFilePathClick,
    children,
    ...props
  }: StackTraceProps) => {
    const [isOpen, setIsOpen] = useControllableState({
      defaultProp: defaultOpen,
      onChange: onOpenChange,
      prop: open,
    });

    const parsedTrace = useMemo(() => parseStackTrace(trace), [trace]);

    const contextValue = useMemo(
      () => ({
        isOpen,
        onFilePathClick,
        raw: trace,
        setIsOpen,
        trace: parsedTrace,
      }),
      [parsedTrace, trace, isOpen, setIsOpen, onFilePathClick]
    );

    return (
      <StackTraceContext.Provider value={contextValue}>
        <div
          className={cn(
            // Vendored change: a stack trace is an ink surface in both themes.
            "type-code not-prose w-full overflow-hidden rounded-xl bg-ink text-ink-foreground",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </StackTraceContext.Provider>
    );
  }
);

export type StackTraceHeaderProps = ComponentProps<typeof CollapsibleTrigger>;

export const StackTraceHeader = memo(
  ({ className, children, ...props }: StackTraceHeaderProps) => {
    const { isOpen, setIsOpen } = useStackTrace();

    return (
      <Collapsible onOpenChange={setIsOpen} open={isOpen}>
        <CollapsibleTrigger asChild {...props}>
          {/* Vendored change: the header holds its own buttons (copy), so it cannot be a <button>; upstream left a bare div that the keyboard could not reach. */}
          <div
            className={cn(
              // The shared disclosure row on the ink surface: one optical size,
              // the warning glyph leading and the chevron trailing.
              "group/disclosure optical optical-md flex w-full cursor-pointer items-center rounded-xl text-start transition-colors duration-fast ease-enter outline-none hover:bg-ink-surface focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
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
          </div>
        </CollapsibleTrigger>
      </Collapsible>
    );
  }
);

export type StackTraceErrorProps = ComponentProps<"div">;

// Vendored change: the type and message wrap, so a narrow header moves the
// message to its own line instead of squeezing it. The glyph stays centred on
// the FIRST line (the optical-row rule), and every gap is the header's `--pad`.
export const StackTraceError = memo(
  ({ className, children, ...props }: StackTraceErrorProps) => (
    <div
      className={cn("flex min-w-0 flex-1 items-start gap-(--pad)", className)}
      {...props}
    >
      <Icon
        className="my-[calc((var(--lh)-var(--icon-size))/2)] shrink-0 text-ink-signal"
        icon={AlertTriangleIcon}
        size="md"
      />
      <div className="flex min-w-0 flex-1 flex-wrap gap-x-(--pad) overflow-hidden">
        {children}
      </div>
    </div>
  )
);

export type StackTraceErrorTypeProps = ComponentProps<"span">;

export const StackTraceErrorType = memo(
  ({ className, children, ...props }: StackTraceErrorTypeProps) => {
    const { trace } = useStackTrace();

    return (
      // Vendored change: dropped `font-semibold` — the root already carries `type-code`, and a role's weight is not a call site's to override.
      <span
        className={cn("shrink-0 text-ink-signal", className)}
        {...props}
      >
        {children ?? trace.errorType}
      </span>
    );
  }
);

export type StackTraceErrorMessageProps = ComponentProps<"span">;

export const StackTraceErrorMessage = memo(
  ({ className, children, ...props }: StackTraceErrorMessageProps) => {
    const { trace } = useStackTrace();

    return (
      <span className={cn("min-w-24 flex-1 truncate text-ink-foreground", className)} {...props}>
        {children ?? trace.errorMessage}
      </span>
    );
  }
);

export type StackTraceActionsProps = ComponentProps<"div">;

const handleActionsClick = (e: React.MouseEvent) => e.stopPropagation();
const handleActionsKeyDown = (e: React.KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.stopPropagation();
  }
};

export const StackTraceActions = memo(
  ({ className, children, ...props }: StackTraceActionsProps) => (
    <div
      className={cn("flex shrink-0 items-center gap-1", className)}
      onClick={handleActionsClick}
      onKeyDown={handleActionsKeyDown}
      role="group"
      {...props}
    >
      {children}
    </div>
  )
);

const COPY_LABELS = {
  idle: "Copy stack trace",
  copied: "Copied",
  failed: "Copy failed, try again",
} as const;

export type StackTraceCopyButtonProps = ComponentProps<typeof Button> & {
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
};

export const StackTraceCopyButton = memo(
  ({
    onCopy,
    onError,
    timeout = 2000,
    className,
    children,
    "aria-label": ariaLabel,
    ...props
  }: StackTraceCopyButtonProps) => {
    const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
    const timeoutRef = useRef<number>(0);
    const { raw } = useStackTrace();

    // Vendored change: a failed copy shows on the button (a cross, "Copy
    // failed, try again") instead of only reaching an optional `onError`.
    const settle = useCallback(
      (next: "copied" | "failed") => {
        setStatus(next);
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = window.setTimeout(() => setStatus("idle"), timeout);
      },
      [timeout]
    );

    const copyToClipboard = useCallback(async () => {
      if (typeof window === "undefined" || !navigator?.clipboard?.writeText) {
        settle("failed");
        onError?.(new Error("Clipboard API not available"));
        return;
      }

      try {
        await navigator.clipboard.writeText(raw);
        settle("copied");
        onCopy?.();
      } catch (error) {
        settle("failed");
        onError?.(error as Error);
      }
    }, [raw, onCopy, onError, settle]);

    useEffect(
      () => () => {
        window.clearTimeout(timeoutRef.current);
      },
      []
    );

    return (
      <Button
        aria-label={ariaLabel ?? COPY_LABELS[status]}
        className={cn(
          "text-ink-muted hover:bg-ink-raised hover:text-ink-foreground",
          className
        )}
        data-status={status}
        onClick={copyToClipboard}
        size="icon-sm"
        variant="ghost"
        {...props}
      >
        {children ?? (
          // `data-optical-icon` gives the swap the icon box, so the button stays square.
          <span className="glyph-sm" data-optical-icon>
            <IconSwap
              active={status}
              icons={{
                idle: <Icon icon={CopyIcon} size="sm" />,
                copied: <Icon className="text-ink-success" icon={CheckIcon} size="sm" />,
                failed: <Icon className="text-ink-signal" icon={XIcon} size="sm" />,
              }}
            />
          </span>
        )}
      </Button>
    );
  }
);

export type StackTraceExpandButtonProps = ComponentProps<"div">;

export const StackTraceExpandButton = memo(
  ({ className, ...props }: StackTraceExpandButtonProps) => {
    const { isOpen } = useStackTrace();

    // The trailing chevron of the disclosure row: `data-optical-icon` gives it
    // the header's icon box and inset, so no size of its own.
    return (
      <div
        className={cn("flex items-center justify-center text-ink-muted", className)}
        data-optical-icon
        {...props}
      >
        <Icon
          className={cn("transition-transform duration-normal ease-enter", isOpen && "rotate-180")}
          icon={ChevronDownIcon}
          size="md"
        />
      </div>
    );
  }
);

export type StackTraceContentProps = ComponentProps<
  typeof CollapsibleContent
> & {
  maxHeight?: number;
};

export const StackTraceContent = memo(
  ({
    className,
    maxHeight = 400,
    children,
    ...props
  }: StackTraceContentProps) => {
    const { isOpen } = useStackTrace();

    return (
      <Collapsible open={isOpen}>
        {/* Vendored change: dropped the vendored fade-on-open/fade-on-close utility pair from the third-party enter/exit animation library — those bypass the motion scale (the foreign-animation guard) and fade the panel in place. */}
        <CollapsibleContent
          className={cn("mx-2 mb-2 overflow-auto rounded-lg bg-ink-surface", className)}
          style={{ maxHeight }}
          {...props}
        >
          {children}
        </CollapsibleContent>
      </Collapsible>
    );
  }
);

export type StackTraceFramesProps = ComponentProps<"div"> & {
  showInternalFrames?: boolean;
};

interface FilePathButtonProps {
  frame: StackFrame;
  onFilePathClick?: (
    filePath: string,
    lineNumber?: number,
    columnNumber?: number
  ) => void;
}

const FilePathButton = memo(
  ({ frame, onFilePathClick }: FilePathButtonProps) => {
    const handleClick = useCallback(() => {
      if (frame.filePath) {
        onFilePathClick?.(
          frame.filePath,
          frame.lineNumber ?? undefined,
          frame.columnNumber ?? undefined
        );
      }
    }, [frame, onFilePathClick]);

    const label = (
      <>
        {frame.filePath}
        {frame.lineNumber !== null && `:${frame.lineNumber}`}
        {frame.columnNumber !== null && `:${frame.columnNumber}`}
      </>
    );

    // Vendored change: with no `onFilePathClick` the path is plain text, not a
    // disabled (dimmed, unreachable) button that looks broken.
    if (!onFilePathClick) {
      return <span>{label}</span>;
    }

    return (
      /* Vendored change: the system Button's `link` variant (no optical box to
         fight); `[font:inherit]` keeps the surrounding identifier role, and on
         the ink surface the hover lifts the path to the ink foreground. */
      <Button
        className="inline cursor-pointer text-start [font:inherit] text-inherit decoration-dotted whitespace-normal hover:text-ink-foreground"
        onClick={handleClick}
        type="button"
        variant="link"
      >
        {label}
      </Button>
    );
  }
);

FilePathButton.displayName = "FilePathButton";

export const StackTraceFrames = memo(
  ({
    className,
    showInternalFrames = true,
    ...props
  }: StackTraceFramesProps) => {
    const { trace, onFilePathClick } = useStackTrace();

    const framesToShow = showInternalFrames
      ? trace.frames
      : trace.frames.filter((f) => !f.isInternal);

    return (
      <div className={cn("space-y-1 p-4", className)} {...props}>
        {framesToShow.map((frame) => (
          <div
            className={cn(
              "type-code",
              frame.isInternal
                ? "text-ink-faint"
                : "text-ink-muted"
            )}
            key={frame.raw}
          >
            <span className="text-ink-faint">at </span>
            {frame.functionName && (
              <span className={frame.isInternal ? "" : "text-ink-foreground"}>
                {frame.functionName}{" "}
              </span>
            )}
            {frame.filePath && (
              <>
                <span className="text-ink-faint">(</span>
                <FilePathButton
                  frame={frame}
                  onFilePathClick={onFilePathClick}
                />
                <span className="text-ink-faint">)</span>
              </>
            )}
            {!(frame.filePath || frame.functionName) && (
              <span>{frame.raw.replace(AT_PREFIX_REGEX, "")}</span>
            )}
          </div>
        ))}
        {framesToShow.length === 0 && (
          <div className="type-small text-ink-muted">No stack frames</div>
        )}
      </div>
    );
  }
);

StackTrace.displayName = "StackTrace";
StackTraceHeader.displayName = "StackTraceHeader";
StackTraceError.displayName = "StackTraceError";
StackTraceErrorType.displayName = "StackTraceErrorType";
StackTraceErrorMessage.displayName = "StackTraceErrorMessage";
StackTraceActions.displayName = "StackTraceActions";
StackTraceCopyButton.displayName = "StackTraceCopyButton";
StackTraceExpandButton.displayName = "StackTraceExpandButton";
StackTraceContent.displayName = "StackTraceContent";
StackTraceFrames.displayName = "StackTraceFrames";

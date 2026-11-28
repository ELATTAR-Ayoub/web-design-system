"use client";

import { AlertDialogConfirm } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IconSwap } from "@/components/ui/icon-swap";
import { cn } from "@/lib/utils";
import { TerminalText } from "@/lib/terminal-text";
import { Spinner } from "@/components/ui/spinner";
import { CheckIcon, CopyIcon, TerminalIcon, Trash2Icon, XIcon } from "lucide-react";
import type { ComponentProps, HTMLAttributes } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

interface TerminalContextType {
  output: string;
  isStreaming: boolean;
  autoScroll: boolean;
  onClear?: () => void;
}

const TerminalContext = createContext<TerminalContextType>({
  autoScroll: true,
  isStreaming: false,
  output: "",
});

export type TerminalHeaderProps = HTMLAttributes<HTMLDivElement>;

export const TerminalHeader = ({
  className,
  children,
  ...props
}: TerminalHeaderProps) => (
  <div
    // A header band on one optical size: the title clears the edge by what it
    // clears the top, and the icon buttons sit as far from the top as the side.
    className={cn("optical optical-sm flex items-center justify-between type-xsmall", className)}
    {...props}
  >
    {children}
  </div>
);

export type TerminalTitleProps = HTMLAttributes<HTMLDivElement>;

export const TerminalTitle = ({
  className,
  children,
  ...props
}: TerminalTitleProps) => (
  <div
    className={cn("flex min-w-0 items-center gap-(--pad) text-ink-muted", className)}
    {...props}
  >
    <Icon icon={TerminalIcon} size="sm" />
    {children ?? "Terminal"}
  </div>
);

export type TerminalStatusProps = HTMLAttributes<HTMLDivElement>;

export const TerminalStatus = ({
  className,
  children,
  ...props
}: TerminalStatusProps) => {
  const { isStreaming } = useContext(TerminalContext);

  if (!isStreaming) {
    return null;
  }

  // Vendored change: with no children the status still says something — a
  // spinner and "Running" — so a streaming terminal always shows it is busy.
  return (
    <div
      className={cn("flex items-center gap-(--pad) text-ink-muted", className)}
      role="status"
      {...props}
    >
      {children ?? (
        <>
          <Spinner aria-hidden />
          Running
        </>
      )}
    </div>
  );
};

export type TerminalActionsProps = HTMLAttributes<HTMLDivElement>;

export const TerminalActions = ({
  className,
  children,
  ...props
}: TerminalActionsProps) => (
  <div className={cn("flex items-center gap-1", className)} {...props}>
    {children}
  </div>
);

const COPY_LABELS = {
  idle: "Copy output",
  copied: "Copied",
  failed: "Copy failed, try again",
} as const;

// A quiet icon button on an ink surface: muted at rest, the raised ink fill
// and the ink foreground on hover.
const INK_ICON_BUTTON =
  "text-ink-muted hover:bg-ink-raised hover:text-ink-foreground aria-expanded:bg-ink-raised aria-expanded:text-ink-foreground";

export type TerminalCopyButtonProps = ComponentProps<typeof Button> & {
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
};

export const TerminalCopyButton = ({
  onCopy,
  onError,
  timeout = 2000,
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}: TerminalCopyButtonProps) => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timeoutRef = useRef<number>(0);
  const { output } = useContext(TerminalContext);

  // Vendored change: a failed copy shows on the button (a cross, "Copy failed,
  // try again") instead of only reaching an optional `onError`.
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
      await navigator.clipboard.writeText(output);
      settle("copied");
      onCopy?.();
    } catch (error) {
      settle("failed");
      onError?.(error as Error);
    }
  }, [output, onCopy, onError, settle]);

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
    },
    []
  );

  return (
    <Button
      aria-label={ariaLabel ?? COPY_LABELS[status]}
      className={cn(INK_ICON_BUTTON, className)}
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
};

export type TerminalClearButtonProps = ComponentProps<typeof Button>;

export const TerminalClearButton = ({
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}: TerminalClearButtonProps) => {
  const { onClear } = useContext(TerminalContext);

  if (!onClear) {
    return null;
  }

  // Vendored change: clearing asks first; the output cannot be brought back.
  return (
    <AlertDialogConfirm
      action="Clear"
      description="The output is removed and cannot be brought back."
      onConfirm={onClear}
      title="Clear the terminal?"
    >
      <Button
        aria-label={ariaLabel ?? "Clear terminal"}
        className={cn(INK_ICON_BUTTON, className)}
        size="icon-sm"
        variant="ghost"
        {...props}
      >
        {children ?? <Icon icon={Trash2Icon} size="sm" />}
      </Button>
    </AlertDialogConfirm>
  );
};

export type TerminalContentProps = HTMLAttributes<HTMLDivElement>;

export const TerminalContent = ({
  className,
  children,
  ...props
}: TerminalContentProps) => {
  const { output, isStreaming, autoScroll } = useContext(TerminalContext);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoScroll && containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [output, autoScroll]);

  return (
    <div
      aria-busy={isStreaming || undefined}
      className={cn("terminal-colors max-h-96 overflow-auto p-5", className)}
      ref={containerRef}
      {...props}
    >
      {children ??
        (!output && !isStreaming ? (
          <p className="type-code text-ink-faint">No output yet</p>
        ) : (
        <pre className="type-code whitespace-pre-wrap break-words">
          {/* Vendored change: output renders through our own TerminalText (lib/terminal-text.tsx) as term-* classes, not an ANSI package with inline colours. */}
          <TerminalText>{output}</TerminalText>
          {isStreaming && (
            <span className="anim-caret ml-0.5 inline-block h-4 w-2 bg-ink-foreground" />
          )}
        </pre>
        ))}
    </div>
  );
};

export type TerminalProps = HTMLAttributes<HTMLDivElement> & {
  output: string;
  isStreaming?: boolean;
  autoScroll?: boolean;
  onClear?: () => void;
};

export const Terminal = ({
  output,
  isStreaming = false,
  autoScroll = true,
  onClear,
  className,
  children,
  ...props
}: TerminalProps) => {
  const contextValue = useMemo(
    () => ({ autoScroll, isStreaming, onClear, output }),
    [autoScroll, isStreaming, onClear, output]
  );

  return (
    <TerminalContext.Provider value={contextValue}>
      <div
        className={cn(
          // Vendored change: a terminal is an ink surface in both themes.
          "flex flex-col overflow-hidden rounded-xl bg-ink text-ink-foreground",
          className
        )}
        {...props}
      >
        {children ?? (
          <>
            <TerminalHeader>
              <TerminalTitle />
              <div className="flex items-center gap-(--pad)">
                <TerminalStatus />
                <TerminalActions>
                  <TerminalCopyButton />
                  {onClear && <TerminalClearButton />}
                </TerminalActions>
              </div>
            </TerminalHeader>
            <TerminalContent />
          </>
        )}
      </div>
    </TerminalContext.Provider>
  );
};

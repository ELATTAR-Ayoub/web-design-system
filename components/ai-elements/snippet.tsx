"use client";

import { Icon } from "@/components/ui/icon";
import { IconSwap } from "@/components/ui/icon-swap";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";
import { CheckIcon, CopyIcon, XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

interface SnippetContextType {
  code: string;
}

const SnippetContext = createContext<SnippetContextType>({
  code: "",
});

export type SnippetProps = ComponentProps<typeof InputGroup> & {
  code: string;
};

export const Snippet = ({
  code,
  className,
  children,
  ...props
}: SnippetProps) => {
  const contextValue = useMemo(() => ({ code }), [code]);

  return (
    <SnippetContext.Provider value={contextValue}>
      <InputGroup className={cn("type-code rounded-xl", className)} {...props}>
        {children}
      </InputGroup>
    </SnippetContext.Provider>
  );
};

export type SnippetAddonProps = ComponentProps<typeof InputGroupAddon>;

export const SnippetAddon = (props: SnippetAddonProps) => (
  <InputGroupAddon {...props} />
);

export type SnippetTextProps = ComponentProps<typeof InputGroupText>;

export const SnippetText = ({ className, ...props }: SnippetTextProps) => (
  <InputGroupText className={className} {...props} />
);

export type SnippetInputProps = Omit<
  ComponentProps<typeof InputGroupInput>,
  "readOnly" | "value"
>;

export const SnippetInput = ({ className, ...props }: SnippetInputProps) => {
  const { code } = useContext(SnippetContext);

  return (
    <InputGroupInput
      className={cn("text-foreground", className)}
      readOnly
      value={code}
      {...props}
    />
  );
};

// Vendored change: Omit the button's DOM `onError` before redefining it — upstream intersected the two, so `onError={(e) => …}` did not type-check.
export type SnippetCopyButtonProps = Omit<ComponentProps<typeof InputGroupButton>, "onError"> & {
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
};

export const SnippetCopyButton = ({
  onCopy,
  onError,
  timeout = 2000,
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}: SnippetCopyButtonProps) => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timeoutRef = useRef<number>(0);
  const { code } = useContext(SnippetContext);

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
      if (status !== "copied") {
        await navigator.clipboard.writeText(code);
        settle("copied");
        onCopy?.();
      }
    } catch (error) {
      settle("failed");
      onError?.(error as Error);
    }
  }, [code, onCopy, onError, settle, status]);

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
    },
    []
  );

  const label = COPY_LABELS[status];

  return (
    <InputGroupButton
      aria-label={ariaLabel ?? label}
      className={className}
      data-status={status}
      onClick={copyToClipboard}
      size="icon-sm"
      title={label}
      {...props}
    >
      {children ?? (
        // `data-optical-icon` gives the swap the icon box, so the button stays square.
        <span className="glyph-sm" data-optical-icon>
          <IconSwap
            active={status}
            icons={{
              idle: <Icon icon={CopyIcon} size="sm" />,
              copied: <Icon icon={CheckIcon} size="sm" tone="success" />,
              failed: <Icon icon={XIcon} size="sm" tone="error" />,
            }}
          />
        </span>
      )}
    </InputGroupButton>
  );
};

const COPY_LABELS = {
  idle: "Copy",
  copied: "Copied",
  failed: "Copy failed, try again",
} as const;

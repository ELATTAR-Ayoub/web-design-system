"use client";

import { CopyStatusIcon } from "@/components/ui/icon-swap";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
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
      <InputGroup className={cn("type-code [--slot-radius:var(--inner-r,var(--radius-xl))]", className)} {...props}>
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
  /** Where the text goes instead of the system clipboard (an embedding host,
   * a docs specimen showing copied / failed). Defaults to the clipboard. */
  write?: (text: string) => Promise<void>;
};

export const SnippetCopyButton = ({
  onCopy,
  onError,
  timeout = 2000,
  write,
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}: SnippetCopyButtonProps) => {
  const { code } = useContext(SnippetContext);

  // Vendored change: a failed copy shows on the button as well as through
  // `onError`, then returns to idle.
  const { status, copy } = useCopyToClipboard({ timeout, onCopy, onError, write });
  const copyToClipboard = useCallback(() => copy(code), [copy, code]);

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
        // The swap is itself the button's optical icon, so the button stays square.
        <CopyStatusIcon status={status} />
      )}
    </InputGroupButton>
  );
};

const COPY_LABELS = {
  idle: "Copy",
  copied: "Copied",
  failed: "Copy failed, try again",
} as const;

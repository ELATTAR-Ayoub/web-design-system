"use client";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ToolUIPart } from "ai";
import type { ComponentProps, ReactNode } from "react";
import { createContext, useContext, useLayoutEffect, useMemo, useRef } from "react";

type ToolUIPartApproval =
  | {
      id: string;
      approved?: never;
      reason?: never;
    }
  | {
      id: string;
      approved: boolean;
      reason?: string;
    }
  | {
      id: string;
      approved: true;
      reason?: string;
    }
  | {
      id: string;
      approved: true;
      reason?: string;
    }
  | {
      id: string;
      approved: false;
      reason?: string;
    }
  | undefined;

interface ConfirmationContextValue {
  approval: ToolUIPartApproval;
  state: ToolUIPart["state"];
}

const ConfirmationContext = createContext<ConfirmationContextValue | null>(
  null
);

const useConfirmation = () => {
  const context = useContext(ConfirmationContext);

  if (!context) {
    throw new Error("Confirmation components must be used within Confirmation");
  }

  return context;
};

export type ConfirmationProps = ComponentProps<typeof Alert> & {
  approval?: ToolUIPartApproval;
  state: ToolUIPart["state"];
};

export const Confirmation = ({
  className,
  approval,
  state,
  variant,
  ...props
}: ConfirmationProps) => {
  const contextValue = useMemo(() => ({ approval, state }), [approval, state]);

  if (!approval || state === "input-streaming" || state === "input-available") {
    return null;
  }

  return (
    <ConfirmationContext.Provider value={contextValue}>
      {/* Vendored change: an approved request reads as done (the success callout) unless the caller picks a variant.
          The Alert's own optical-row grid stacks title and actions; no flex layout merged over it. */}
      <Alert
        // Focus lands here when the answered request's buttons go away (see
        // ConfirmationActions), so it is focusable by script, not by Tab.
        className={cn("outline-none", className)}
        data-state={state}
        tabIndex={-1}
        variant={variant ?? (approval.approved === true ? "success" : "default")}
        {...props}
      />
    </ConfirmationContext.Provider>
  );
};

export type ConfirmationTitleProps = ComponentProps<typeof AlertDescription>;

export const ConfirmationTitle = ({
  className,
  ...props
}: ConfirmationTitleProps) => (
  <AlertDescription className={className} {...props} />
);

export interface ConfirmationRequestProps {
  children?: ReactNode;
}

export const ConfirmationRequest = ({ children }: ConfirmationRequestProps) => {
  const { state } = useConfirmation();

  if (state !== "approval-requested") {
    return null;
  }

  return children;
};

export interface ConfirmationAcceptedProps {
  children?: ReactNode;
}

export const ConfirmationAccepted = ({
  children,
}: ConfirmationAcceptedProps) => {
  const { approval, state } = useConfirmation();

  if (
    !approval?.approved ||
    (state !== "approval-responded" &&
      state !== "output-denied" &&
      state !== "output-available")
  ) {
    return null;
  }

  return children;
};

export interface ConfirmationRejectedProps {
  children?: ReactNode;
}

export const ConfirmationRejected = ({
  children,
}: ConfirmationRejectedProps) => {
  const { approval, state } = useConfirmation();

  if (
    approval?.approved !== false ||
    (state !== "approval-responded" &&
      state !== "output-denied" &&
      state !== "output-available")
  ) {
    return null;
  }

  return children;
};

export type ConfirmationActionsProps = ComponentProps<"div">;

export const ConfirmationActions = ({
  className,
  ...props
}: ConfirmationActionsProps) => {
  const { state } = useConfirmation();
  const ref = useRef<HTMLDivElement>(null);
  // Whether a button in here holds focus (removing a focused node fires no
  // blur, so this still reads true when the buttons go away).
  const focused = useRef(false);

  // Approving or rejecting removes these buttons while one of them has focus.
  // Hand focus to the request itself, which now reads as answered, instead of
  // letting it fall to the page.
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }
    const alert = node.closest<HTMLElement>('[data-slot="alert"]');
    return () => {
      if (focused.current) {
        focused.current = false;
        queueMicrotask(() => {
          if (alert?.isConnected && document.activeElement === document.body) {
            alert.focus();
          }
        });
      }
    };
  }, [state]);

  if (state !== "approval-requested") {
    return null;
  }

  return (
    <div
      onBlur={() => {
        focused.current = false;
      }}
      onFocus={() => {
        focused.current = true;
      }}
      ref={ref}
      // The text column of the Alert's grid (beside a glyph when there is one), buttons at its end.
      className={cn(
        "flex items-center justify-end gap-2 group-has-[>svg]/alert:col-start-2",
        className
      )}
      {...props}
    />
  );
};

export type ConfirmationActionProps = ComponentProps<typeof Button>;

// Vendored change: `h-8 px-3 text-sm` restated a size by hand — the real `sm` size (optical, 32px). Pass `loading` while the response is sent.
export const ConfirmationAction = ({
  size = "sm",
  ...props
}: ConfirmationActionProps) => <Button size={size} type="button" {...props} />;

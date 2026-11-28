"use client";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { DynamicToolUIPart, ToolUIPart } from "ai";
import { AlertCircleIcon, ChevronDownIcon, WrenchIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { isValidElement } from "react";

import { CodeBlock } from "./code-block";

export type ToolProps = ComponentProps<typeof Collapsible>;

export const Tool = ({ className, ...props }: ToolProps) => (
  <Collapsible
    className={cn("group not-prose mb-4 w-full rounded-2xl bg-muted", className)}
    {...props}
  />
);

export type ToolPart = ToolUIPart | DynamicToolUIPart;

export type ToolHeaderProps = {
  title?: string;
  className?: string;
} & (
  | { type: ToolUIPart["type"]; state: ToolUIPart["state"]; toolName?: never }
  | {
      type: DynamicToolUIPart["type"];
      state: DynamicToolUIPart["state"];
      toolName: string;
    }
);

const statusLabels: Record<ToolPart["state"], string> = {
  "approval-requested": "Awaiting Approval",
  "approval-responded": "Responded",
  "input-available": "Running",
  "input-streaming": "Pending",
  "output-available": "Completed",
  "output-denied": "Denied",
  "output-error": "Error",
};

// Vendored change: the state is a status pill with a dot — grey first; green done, amber alert, red harm. There is no info hue, so "responded" is grey.
const statusTones: Record<ToolPart["state"], NonNullable<ComponentProps<typeof Badge>["variant"]>> = {
  "approval-requested": "warning",
  "approval-responded": "secondary",
  "input-available": "secondary",
  "input-streaming": "secondary",
  "output-available": "success",
  "output-denied": "warning",
  "output-error": "destructive",
};

// The status pill: a Badge whose dot is its optical icon. The dot sits in a
// 12px glyph box so the badge spaces it exactly as it would an icon; a running
// tool pulses its dot (the loading state of the header).
export const getStatusBadge = (status: ToolPart["state"]) => (
  <Badge data-state={status} variant={statusTones[status]}>
    <span
      aria-hidden="true"
      className="glyph-xs inline-flex items-center justify-center"
      data-optical-icon=""
    >
      <span
        className={cn(
          "size-1.75 rounded-full bg-current",
          status === "input-available" && "anim-pulse"
        )}
      />
    </span>
    {statusLabels[status]}
  </Badge>
);

// The disclosure row shared by every collapsible header in ai-elements: one
// optical size, a leading glyph, the label, then the chevron. Flush with the
// rounded-2xl card it opens, so it takes the card's radius.
export const ToolHeader = ({
  className,
  title,
  type,
  state,
  toolName,
  ...props
}: ToolHeaderProps) => {
  const derivedName =
    type === "dynamic-tool" ? toolName : type.split("-").slice(1).join("-");

  return (
    <CollapsibleTrigger
      aria-busy={state === "input-streaming" || state === "input-available" || undefined}
      className={cn(
        "group/disclosure optical optical-xl flex w-full items-center rounded-2xl text-start transition-colors duration-fast ease-enter outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40",
        className
      )}
      {...props}
    >
      <Icon icon={WrenchIcon} tone="muted" />
      <span className={cn("min-w-0 truncate", title ? "type-nav" : "type-identifier")}>
        {title ?? derivedName}
      </span>
      <span className="flex min-w-0 flex-1">{getStatusBadge(state)}</span>
      <Icon
        className="transition-transform duration-normal ease-enter group-data-[state=open]/disclosure:rotate-180"
        icon={ChevronDownIcon}
        tone="muted"
      />
    </CollapsibleTrigger>
  );
};

export type ToolContentProps = ComponentProps<typeof CollapsibleContent>;

// Vendored change: dropped the hand-rolled tw-animate enter/exit classes — `CollapsibleContent` already plays `anim-expand`/`anim-collapse` off the measured Radix height.
export const ToolContent = ({ className, ...props }: ToolContentProps) => (
  <CollapsibleContent
    className={cn(
      "space-y-4 px-2 pb-2 text-foreground outline-none",
      className
    )}
    {...props}
  />
);

export type ToolInputProps = ComponentProps<"div"> & {
  input: ToolPart["input"];
};

export const ToolInput = ({ className, input, ...props }: ToolInputProps) => (
  <div className={cn("space-y-2 overflow-hidden", className)} {...props}>
    <h4 className="type-label optical-inline optical-sm text-muted-foreground">Parameters</h4>
    <CodeBlock code={JSON.stringify(input, null, 2)} language="json" />
  </div>
);

export type ToolOutputProps = ComponentProps<"div"> & {
  output: ToolPart["output"];
  errorText: ToolPart["errorText"];
  /** Shown as "Run again" beside a failed call. */
  onRetry?: () => void;
};

export const ToolOutput = ({
  className,
  output,
  errorText,
  onRetry,
  ...props
}: ToolOutputProps) => {
  if (!(output || errorText)) {
    return null;
  }

  let Output = <div>{output as ReactNode}</div>;

  if (typeof output === "object" && !isValidElement(output)) {
    Output = (
      <CodeBlock code={JSON.stringify(output, null, 2)} language="json" />
    );
  } else if (typeof output === "string") {
    Output = <CodeBlock code={output} language="json" />;
  }

  return (
    <div className={cn("space-y-2", className)} {...props}>
      <h4 className="type-label optical-inline optical-sm text-muted-foreground">
        {errorText ? "Error" : "Result"}
      </h4>
      {errorText ? (
        <Alert variant="destructive">
          <Icon icon={AlertCircleIcon} />
          <AlertTitle>The tool call failed</AlertTitle>
          <AlertDescription className="text-destructive-ink">
            <p>{errorText}</p>
            <p>{onRetry ? "Run it again, or change the input first." : "Change the input and ask again."}</p>
          </AlertDescription>
          {onRetry && (
            <AlertAction>
              <Button onClick={onRetry} size="xs" variant="secondary">
                Run again
              </Button>
            </AlertAction>
          )}
        </Alert>
      ) : null}
      {output ? (
        <div className="overflow-x-auto rounded-xl type-small text-foreground [&_table]:w-full">
          {Output}
        </div>
      ) : null}
    </div>
  );
};

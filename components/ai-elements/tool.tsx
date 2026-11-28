"use client";

import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { DynamicToolUIPart, ToolUIPart } from "ai";
import { ChevronDownIcon, WrenchIcon } from "lucide-react";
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

// Vendored change: dropped `rounded-full`/`text-xs` — Badge already ships `rounded-full` and `type-label`, so both were redundant, off-scale overrides.
export const getStatusBadge = (status: ToolPart["state"]) => (
  <Badge className="gap-1.5" data-state={status} variant={statusTones[status]}>
    <span
      aria-hidden="true"
      className={cn("size-1.75 shrink-0 rounded-full bg-current", status === "input-available" && "anim-pulse")}
    />
    {statusLabels[status]}
  </Badge>
);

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
      className={cn(
        "flex w-full items-center justify-between gap-4 rounded-2xl px-4.5 py-3.5 transition-colors duration-fast ease-enter hover:bg-accent",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        <Icon icon={WrenchIcon} tone="muted" />
        <span className={title ? "type-nav" : "type-identifier"}>{title ?? derivedName}</span>
        {getStatusBadge(state)}
      </div>
      <Icon
        className="transition-transform duration-normal ease-enter group-data-[state=open]:rotate-180"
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
    <h4 className="type-label px-2.5 text-muted-foreground">Parameters</h4>
    <CodeBlock code={JSON.stringify(input, null, 2)} language="json" />
  </div>
);

export type ToolOutputProps = ComponentProps<"div"> & {
  output: ToolPart["output"];
  errorText: ToolPart["errorText"];
};

export const ToolOutput = ({
  className,
  output,
  errorText,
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
      <h4 className="type-label px-2.5 text-muted-foreground">
        {errorText ? "Error" : "Result"}
      </h4>
      <div
        className={cn(
          "overflow-x-auto rounded-xl type-small [&_table]:w-full",
          errorText
            ? "bg-destructive/8 px-4.5 py-4 text-destructive-ink"
            : "text-foreground"
        )}
      >
        {errorText && <div>{errorText}</div>}
        {Output}
      </div>
    </div>
  );
};

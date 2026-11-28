"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { Tool } from "ai";
import { BotIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { memo } from "react";

import { CodeBlock } from "./code-block";

export type AgentProps = ComponentProps<"div">;

export const Agent = memo(({ className, ...props }: AgentProps) => (
  <div
    className={cn("not-prose w-full rounded-2xl bg-muted", className)}
    {...props}
  />
));

export type AgentHeaderProps = ComponentProps<"div"> & {
  name: string;
  model?: string;
};

export const AgentHeader = memo(
  ({ className, name, model, ...props }: AgentHeaderProps) => (
    <div
      className={cn("optical optical-xl flex w-full items-center", className)}
      {...props}
    >
      <Icon icon={BotIcon} tone="muted" />
      <span className="type-nav min-w-0 truncate">{name}</span>
      {model && (
        <Badge className="type-identifier" variant="secondary">
          {model}
        </Badge>
      )}
    </div>
  )
);

export type AgentContentProps = ComponentProps<"div">;

export const AgentContent = memo(
  ({ className, ...props }: AgentContentProps) => (
    // Inset by the header's own `--px`, so the body lines up under its glyph.
    <div className={cn("optical-inline optical-xl flex flex-col gap-5 pb-4.5", className)} {...props} />
  )
);

export type AgentInstructionsProps = ComponentProps<"div"> & {
  children: string;
};

export const AgentInstructions = memo(
  ({ className, children, ...props }: AgentInstructionsProps) => (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      <span className="type-label text-muted-foreground">Instructions</span>
      <div className="type-body rounded-lg bg-background px-4 py-3.5 text-muted-foreground">
        <p>{children}</p>
      </div>
    </div>
  )
);

export type AgentToolsProps = ComponentProps<typeof Accordion>;

export const AgentTools = memo(({ className, ...props }: AgentToolsProps) => (
  <div className={cn("flex flex-col gap-2", className)}>
    <span className="type-label text-muted-foreground">Tools</span>
    <Accordion className="gap-1.5" {...props} />
  </div>
));

export type AgentToolProps = ComponentProps<typeof AccordionItem> & {
  tool: Tool;
};

export const AgentTool = memo(
  ({ className, tool, value, ...props }: AgentToolProps) => {
    const schema =
      "jsonSchema" in tool && tool.jsonSchema
        ? tool.jsonSchema
        : tool.inputSchema;

    return (
      <AccordionItem
        className={cn("rounded-lg border-0 bg-background", className)}
        value={value}
        {...props}
      >
        <AccordionTrigger className="rounded-lg">
          {tool.description ?? "No description"}
        </AccordionTrigger>
        <AccordionContent className="px-2 pb-2">
          <CodeBlock code={JSON.stringify(schema, null, 2)} language="json" />
        </AccordionContent>
      </AccordionItem>
    );
  }
);

export type AgentOutputProps = ComponentProps<"div"> & {
  schema: string;
};

export const AgentOutput = memo(
  ({ className, schema, ...props }: AgentOutputProps) => (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      <span className="type-label text-muted-foreground">Output Schema</span>
      <CodeBlock code={schema} language="typescript" />
    </div>
  )
);

Agent.displayName = "Agent";
AgentHeader.displayName = "AgentHeader";
AgentContent.displayName = "AgentContent";
AgentInstructions.displayName = "AgentInstructions";
AgentTools.displayName = "AgentTools";
AgentTool.displayName = "AgentTool";
AgentOutput.displayName = "AgentOutput";

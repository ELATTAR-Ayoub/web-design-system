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

// The three body sections (instructions, tools, output) share one stack: a
// label over its content.
const SECTION = "flex flex-col gap-2";
const SECTION_LABEL = "type-label optical-inline optical-sm text-muted-foreground";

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
    // The card body every ai-elements card shares: 8 in at the sides and the
    // bottom, so the bands it nests take 18 − 8 = 10 (`--inner-r`). The
    // section labels carry the text inset instead.
    <div className={cn("disclosure-body flex flex-col gap-5 [--inner-r:calc(var(--radius-2xl)-var(--spacing)*2)]", className)} {...props} />
  )
);

export type AgentInstructionsProps = ComponentProps<"div"> & {
  children: string;
};

export const AgentInstructions = memo(
  ({ className, children, ...props }: AgentInstructionsProps) => (
    <div className={cn(SECTION, className)} {...props}>
      <span className={SECTION_LABEL}>Instructions</span>
      {/* A text band on the optical-xl rhythm of the 16px body: the same
          space above the words as beside them. */}
      <p className="optical-inline optical-xl rounded-[var(--inner-r,var(--radius-lg))] bg-background py-(--py) type-body text-muted-foreground">
        {children}
      </p>
    </div>
  )
);

export type AgentToolsProps = ComponentProps<typeof Accordion>;

export const AgentTools = memo(({ className, ...props }: AgentToolsProps) => (
  <div className={cn(SECTION, className)}>
    <span className={SECTION_LABEL}>Tools</span>
    <Accordion {...props} />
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
        className={cn("rounded-[var(--inner-r,var(--radius-lg))] bg-background", className)}
        value={value}
        {...props}
      >
        <AccordionTrigger className="rounded-[var(--inner-r,var(--radius-lg))]">
          {tool.description ?? "No description"}
        </AccordionTrigger>
        {/* The accordion's own inset: the schema lines up under the trigger's
            text. That inset (17) is wider than the item's corner (10), so the
            corners share no centre: the code block takes the next step down. */}
        <AccordionContent className="[--inner-r:var(--radius-md)]">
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
    <div className={cn(SECTION, className)} {...props}>
      <span className={SECTION_LABEL}>Output Schema</span>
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

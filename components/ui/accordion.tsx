import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { ChevronDownIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"

function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col gap-1.5", className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("rounded-xl bg-muted", className)}
      {...props}
    />
  )
}

// An `optical-row` at xl (44 on one line, the touch floor): the title may wrap
// and the chevron stays centred on its first line, as far from the end as the
// title is from the top. One chevron, turned when open.
function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger optical-row optical-xl relative flex-1 rounded-xl text-start type-nav text-foreground outline-none transition-colors duration-fast ease-enter hover:bg-accent focus-ring disabled-dim",
          className
        )}
        {...props}
      >
        {children}
        <Icon
          icon={ChevronDownIcon}
          data-slot="accordion-trigger-icon"
          className="pointer-events-none ms-auto! text-muted-foreground transition-transform duration-normal ease-enter group-hover/accordion-trigger:text-foreground group-aria-expanded/accordion-trigger:rotate-180"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden type-small [--unfold-h:var(--radix-accordion-content-height)] data-open:anim-expand data-closed:anim-collapse"
      {...props}
    >
      {/* The trigger's inline inset and its block step (same size, same
          14/20 metrics), so the answer starts under the question's first
          letter and ends as far from the edge. */}
      <div
        className={cn(
          "optical-inline optical-xl pb-(--py) text-muted-foreground prose-links [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

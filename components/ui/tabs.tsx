"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import {
  ActiveIndicator,
  useActiveIndicator,
} from "@/components/ui/active-indicator"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

// `default` is a pill track of optical sm (28) pill triggers. Concentric: the
// track radius is the trigger's (`--py-sm` + half a line) plus the track
// padding, and the travelling thumb takes the trigger's radius exactly.
// `line` is text over a travelling rule: optical lg (40) rectangles.
const tabsListVariants = cva(
  "group/tabs-list relative inline-flex w-fit items-center justify-center type-nav text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col group-data-vertical/tabs:items-stretch",
  {
    variants: {
      variant: {
        default:
          "isolate gap-0.5 bg-muted [--track-pad:--spacing(0.75)] p-(--track-pad) rounded-[calc(var(--py-sm)+var(--lh)/2+var(--track-pad))] group-data-vertical/tabs:w-full",
        line: "gap-1 rounded-none bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const tabsTriggerVariants = cva(
  "relative z-10 optical inline-flex flex-1 items-center justify-center type-nav whitespace-nowrap text-muted-foreground transition-colors duration-normal ease-enter outline-none group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40 aria-invalid:text-destructive-ink [&_svg]:pointer-events-none data-active:bg-transparent data-active:text-foreground",
  {
    variants: {
      variant: {
        // An idle pill gets a faint wash on hover; the thumb is the selection.
        default:
          "optical-sm optical-pill data-[state=inactive]:hover:bg-background/50 data-[state=inactive]:active:bg-background/70",
        line: "optical-lg rounded-md data-[state=inactive]:hover:bg-accent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type TabsVariant = NonNullable<VariantProps<typeof tabsListVariants>["variant"]>

const TabsVariantContext = React.createContext<TabsVariant>("default")

function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  const { containerRef, indicatorRef, arrivalRef } = useActiveIndicator(
    '[data-slot="tabs-trigger"][data-state="active"]',
  )
  const resolved: TabsVariant = variant ?? "default"

  return (
    <TabsPrimitive.List
      ref={containerRef}
      data-slot="tabs-list"
      data-variant={resolved}
      className={cn(tabsListVariants({ variant: resolved }), className)}
      {...props}
    >
      <ActiveIndicator
        indicatorRef={indicatorRef}
        arrivalRef={arrivalRef}
        className={
          resolved === "line"
            ? "absolute rounded-full bg-action-ink group-data-horizontal/tabs:inset-x-0 group-data-horizontal/tabs:bottom-0 group-data-horizontal/tabs:h-0.5 group-data-vertical/tabs:inset-y-0 group-data-vertical/tabs:end-0 group-data-vertical/tabs:w-0.5"
            : "block size-full rounded-[calc(var(--py-sm)+var(--lh)/2)] bg-background shadow-sm"
        }
      />
      <TabsVariantContext.Provider value={resolved}>
        {children}
      </TabsVariantContext.Provider>
    </TabsPrimitive.List>
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const variant = React.useContext(TabsVariantContext)

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(tabsTriggerVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 type-small outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }

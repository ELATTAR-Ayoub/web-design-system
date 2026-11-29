"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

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

// `default` is the system segmented control (`segmented-track`): a 40 track,
// as tall and as round as a default Button or Input, with the triggers inside
// it concentric; the active trigger is the raised segment. `line` is text over
// a rule under the active trigger: 40 tall control-corner boxes.
const tabsListVariants = cva(
  "group/tabs-list relative inline-flex w-fit items-center justify-center type-control text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col group-data-vertical/tabs:items-stretch",
  {
    variants: {
      variant: {
        default:
          "segmented-track control-md isolate gap-0.5 bg-muted group-data-vertical/tabs:w-full",
        line: "gap-1 rounded-none bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const tabsTriggerVariants = cva(
  "relative z-10 optical inline-flex flex-1 items-center justify-center type-control whitespace-nowrap text-muted-foreground transition-colors duration-normal ease-enter group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-ring disabled-dim aria-invalid:text-destructive-ink [&_svg]:pointer-events-none data-active:text-foreground",
  {
    variants: {
      variant: {
        // An idle segment gets a faint wash on hover; the raised segment is
        // the selection.
        default:
          "rounded-(--seg-r) data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=inactive]:hover:bg-background/50 data-[state=inactive]:active:bg-background/70",
        // The rule sits on the edge the list reads along.
        line: "control-md optical-rounded data-[state=inactive]:hover:bg-accent after:pointer-events-none after:absolute after:rounded-full data-[state=active]:after:bg-action-ink group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-0 group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:end-0 group-data-vertical/tabs:after:w-0.5",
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
  const resolved: TabsVariant = variant ?? "default"

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={resolved}
      className={cn(tabsListVariants({ variant: resolved }), className)}
      {...props}
    >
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
      className={cn("flex-1 type-small focus-ring", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }

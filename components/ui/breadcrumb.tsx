import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"

function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={className}
      {...props}
    />
  )
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        // A trail of marks: crumb, chevron, crumb, each one line, a step apart by
        // the optical gap (`optical-mark`), never a hand gap.
        "optical-mark flex-wrap type-small wrap-break-word text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("optical-mark", className)}
      {...props}
    />
  )
}

// A crumb's glyph and label: `optical-mark` sizes a raw svg from glyph-sm,
// sets it on the line and keeps the optical gap to the label.
const CRUMB = "optical-mark glyph-sm"

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(CRUMB, "rounded-sm transition-colors duration-fast ease-enter hover:text-foreground focus-ring", className)}
      {...props}
    />
  )
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn(CRUMB, "text-foreground", className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("optical-mark glyph-sm text-subtle-foreground rtl:*:[svg]:rotate-180", className)}
      {...props}
    >
      {children ?? (
        <Icon icon={ChevronRightIcon} size="sm" />
      )}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    // The glyph hides itself; the words "More" stay readable, so a linear
    // reading of the trail still hears the gap.
    <span
      data-slot="breadcrumb-ellipsis"
      className={cn("optical-mark", className)}
      {...props}
    >
      <Icon icon={MoreHorizontalIcon} />
      <span className="sr-only">More</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}

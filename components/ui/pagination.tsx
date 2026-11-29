import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex items-center gap-0.5", className)}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
  disabled?: boolean
} & Pick<React.ComponentProps<typeof Button>, "size"> &
  React.ComponentProps<"a">

function PaginationLink({
  className,
  isActive,
  disabled,
  size = "icon",
  href,
  onClick,
  ...props
}: PaginationLinkProps) {
  return (
    <Button
      asChild
      variant="ghost"
      size={size}
      className={cn(
        "type-small",
        // Current page: fill, an inset hairline and weight, never fill alone
        // (the hover fill is the same grey).
        isActive &&
          "bg-muted type-nav text-foreground ring-1 ring-inset ring-border hover:bg-muted",
        className
      )}
    >
      <a
        // An <a> without href has no role; keep the inert end announced as a link.
        role={disabled ? "link" : undefined}
        aria-current={isActive ? "page" : undefined}
        aria-disabled={disabled || undefined}
        data-slot="pagination-link"
        data-active={isActive}
        data-disabled={disabled || undefined}
        href={disabled ? undefined : href}
        tabIndex={disabled ? -1 : undefined}
        // No href and no handler: an inert end navigates nowhere, so it
        // needs no client-side preventDefault.
        onClick={disabled ? undefined : onClick}
        {...props}
      />
    </Button>
  )
}

function PaginationPrevious({
  className,
  text = "Previous",
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={className}
      {...props}
    >
      <Icon icon={ChevronLeftIcon} data-icon="inline-start" className="rtl:rotate-180" />
      <span className="hidden sm:block">{text}</span>
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  text = "Next",
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={className}
      {...props}
    >
      <span className="hidden sm:block">{text}</span>
      <Icon icon={ChevronRightIcon} data-icon="inline-end" className="rtl:rotate-180" />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    // The glyph hides itself; "More pages" stays readable (it was hidden
    // along with it).
    <span
      data-slot="pagination-ellipsis"
      className={cn(
        // The same optical lg square as a page link: the row keeps one rhythm.
        "optical optical-lg inline-flex items-center justify-center type-small text-muted-foreground",
        className
      )}
      {...props}
    >
      <Icon icon={MoreHorizontalIcon} />
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}

import * as React from "react"

import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto rounded-lg"
    >
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom border-separate border-spacing-0 type-small text-foreground",
          className
        )}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(className)}
      {...props}
    />
  )
}

function TableBody({
  className,
  loading = false,
  ...props
}: React.ComponentProps<"tbody"> & {
  /** Rows are still arriving: marks the body busy. Pair with `TableLoading`. */
  loading?: boolean
}) {
  return (
    <tbody
      data-slot="table-body"
      aria-busy={loading || undefined}
      className={cn(
        // No row rules: a row is found by the fill its cells take on hover.
        // The fill reaches the container's edge, so its corner is the
        // container's (rounded-lg, flush: inner = outer − 0). Logical, so RTL
        // rounds the right end.
        "[&>tr>td:first-child]:rounded-s-lg [&>tr>td:last-child]:rounded-e-lg",
        // Keyboard focus inside a row lights it like the pointer does. The
        // empty and loading rows are not rows of data: no fill.
        "[&>tr:not([data-placeholder]):hover>td]:bg-muted [&>tr:has(:focus-visible)>td]:bg-muted [&>tr[data-selected]>td]:bg-muted [&>tr:has([aria-expanded=true])>td]:bg-muted",
        // Selected is more than the hover fill (reel 10): the row's label
        // weight (TableRow) and a hairline ring in the action ink around the
        // whole row, drawn by the cells' own transparent borders so nothing
        // moves when it appears.
        "[&>tr[data-selected]>td]:border-y-action-ink [&>tr[data-selected]>td:first-child]:border-s-action-ink [&>tr[data-selected]>td:last-child]:border-e-action-ink",
        className
      )}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "type-nav [&>tr>td]:bg-muted [&>tr>td:first-child]:rounded-s-lg [&>tr>td:last-child]:rounded-e-lg",
        className
      )}
      {...props}
    />
  )
}

// A row is selected when TanStack-style `data-state="selected"` or
// `aria-selected` says so; it then reads in the nav weight as well.
function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  const selected =
    (props as Record<string, unknown>)["data-state"] === "selected" ||
    props["aria-selected"] === true ||
    props["aria-selected"] === "true"

  return (
    <tr
      data-slot="table-row"
      data-selected={selected || undefined}
      className={cn("group/table-row", selected && "type-nav", className)}
      {...props}
    />
  )
}

/* Cells are optical boxes (optical-lg at 14/20: 40 tall on one line), so a
   cell's text clears the side by what it clears the top. The head is set in the
   same 14/20 box and its 12px label sits inside it, so a column's heading and
   its values start on one edge. */
const cellClassName =
  // Every cell carries a transparent hairline (taken out of its padding by
  // optical-bordered), so the selected row's ring costs no layout.
  "optical optical-lg optical-bordered border border-transparent text-start [&:has([role=checkbox])]:pe-0"

function TableHead({
  className,
  children,
  ...props
}: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        cellClassName,
        "align-middle type-small whitespace-nowrap text-muted-foreground",
        className
      )}
      {...props}
    >
      <span className="type-label">{children}</span>
    </th>
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        cellClassName,
        "align-top whitespace-nowrap transition-colors duration-fast ease-enter",
        className
      )}
      {...props}
    />
  )
}

/* The body with nothing in it: one cell across every column, on the touch
   band (optical-xl), saying what is missing and, as a child, the way on. */
function TableEmpty({
  colSpan,
  className,
  children,
  ...props
}: React.ComponentProps<"td"> & {
  /** How many columns the message spans. */
  colSpan: number
}) {
  return (
    <tr data-slot="table-empty" data-placeholder="">
      <td
        colSpan={colSpan}
        className={cn(
          cellClassName,
          "optical-xl text-center whitespace-normal text-muted-foreground",
          className
        )}
        {...props}
      >
        {children}
      </td>
    </tr>
  )
}

// Varied, deterministic widths so the held rows read as data.
const LOADING_WIDTHS = ["w-3/5", "w-2/5", "w-3/4", "w-1/2"] as const

/* Rows on the cells' own footprint (optical-lg, 40) while the data loads, so
   nothing jumps when it lands. Put it in a `<TableBody loading>`. */
function TableLoading({
  rows = 3,
  columns,
  label = "Loading",
}: {
  /** How many rows to hold (default 3). */
  rows?: number
  /** How many columns each row has. */
  columns: number
  /** What is loading, for assistive tech. */
  label?: string
}) {
  return (
    <>
      {Array.from({ length: rows }, (_, row) => (
        <tr key={row} data-slot="table-loading-row" data-placeholder="">
          {Array.from({ length: columns }, (_, column) => (
            <td key={column} className={cellClassName}>
              {row === 0 && column === 0 && <span className="sr-only" role="status">{label}</span>}
              <Skeleton
                as="span"
                className={cn("block h-4", LOADING_WIDTHS[(row + column) % LOADING_WIDTHS.length])}
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 type-xsmall text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  TableEmpty,
  TableLoading,
}

"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import {
  PanelClose,
  PanelHeaderBody,
  PanelText,
  keepOpenForToasts,
  panelBodyClassName,
  panelDescriptionClassName,
  panelFooterClassName,
  panelHeaderClassName,
  panelInsetClassName,
  panelOverlayClassName,
  panelTitleClassName,
} from "@/components/ui/dialog"
import "./sheet.css"

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(panelOverlayClassName, className)}
      {...props}
    />
  )
}

/* The close sits at the top-end corner, which is the panel's rounded corner
   only on some sides: a bottom sheet, and the side sheet whose inner edge is
   the inline end (`start`; `left` in LTR, `right` in RTL). There it keeps the
   panel's concentric radius (2xl − its 12 inset); where that corner is the
   screen's square edge (a top sheet, the other side sheet) there is no curve
   to follow, so it takes the ghost button's own corner. */
const sheetCloseClassName =
  "group-data-[side=top]/sheet-content:rounded-md group-data-[side=end]/sheet-content:rounded-md ltr:group-data-[side=right]/sheet-content:rounded-md rtl:group-data-[side=left]/sheet-content:rounded-md"

/* Where the panel sits. `start` / `end` follow the writing direction (the
   inline edges); `left` / `right` are physical. sheet.css slides each in from
   its own edge. */
const sheetSideClassName = {
  top: "inset-x-0 top-0 h-auto rounded-b-2xl",
  bottom: "inset-x-0 bottom-0 h-auto rounded-t-2xl",
  left: "inset-y-0 left-0 h-full w-3/4 rounded-r-2xl sm:max-w-sm",
  right: "inset-y-0 right-0 h-full w-3/4 rounded-l-2xl sm:max-w-sm",
  start: "inset-y-0 start-0 h-full w-3/4 rounded-e-2xl sm:max-w-sm",
  end: "inset-y-0 end-0 h-full w-3/4 rounded-s-2xl sm:max-w-sm",
} as const

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  onInteractOutside,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: keyof typeof sheetSideClassName
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        // sheet.css keys on this, not data-slot (the sidebar renames the slot).
        data-sheet=""
        data-side={side}
        data-close-button={showCloseButton || undefined}
        className={cn(
          // A body (`SheetBody`) brings its own `--px` inset on every side,
          // so the bands' gap goes; without one, loose children keep it.
          "group/sheet-content fixed z-50 flex flex-col gap-4 overflow-hidden bg-popover text-popover-foreground shadow-lg outline-none has-data-[slot=sheet-body]:gap-0",
          panelInsetClassName,
          sheetSideClassName[side],
          className
        )}
        {...props}
        onInteractOutside={keepOpenForToasts(onInteractOutside)}
      >
        <PanelText>{children}</PanelText>
        {showCloseButton && (
          <PanelClose
            close={SheetPrimitive.Close}
            slot="sheet-close"
            className={sheetCloseClassName}
          />
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({
  className,
  icon,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** A leading glyph, centred on the title's first line. */
  icon?: React.ReactNode
}) {
  return (
    <div
      data-slot="sheet-header"
      className={cn(
        panelHeaderClassName,
        // The end reserve is the close button's inset + box + the inset again.
        "bg-muted group-data-[close-button]/sheet-content:pe-14",
        className
      )}
      {...props}
    >
      <PanelHeaderBody icon={icon}>{children}</PanelHeaderBody>
    </div>
  )
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      className={cn(panelBodyClassName, className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(panelFooterClassName, "mt-auto flex-col bg-muted", className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(panelTitleClassName, className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn(panelDescriptionClassName, className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}

"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { Slot } from "radix-ui"

import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { PanelLeftCloseIcon, PanelLeftIcon } from "lucide-react"

import { Icon } from "@/components/ui/icon"
import { IconSwap } from "@/components/ui/icon-swap"
import {
  ActiveIndicator,
  useActiveIndicator,
} from "@/components/ui/active-indicator"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "var(--width-sidebar)"
const SIDEBAR_WIDTH_MOBILE = "var(--width-sidebar-mobile)"
const SIDEBAR_WIDTH_ICON = "var(--width-sidebar-icon)"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContextProps = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
  /** The shell's fixed top-start slot a pinned `SidebarTrigger` renders into. */
  triggerSlot: HTMLElement | null
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)
  const [triggerSlot, setTriggerSlot] = React.useState<HTMLElement | null>(null)

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open]
  )

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

  // Cmd/Ctrl+B toggles the sidebar, except where the keys already mean
  // something: in a text field or a rich editor (bold), on a held key, with
  // another modifier, or when a handler nearer the target took the event.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.altKey ||
        event.shiftKey ||
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== SIDEBAR_KEYBOARD_SHORTCUT
      )
        return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest("input, textarea, select, [contenteditable]:not([contenteditable=false])"))
      )
        return
      event.preventDefault()
      toggleSidebar()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleSidebar])

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed"

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
      triggerSlot,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar, triggerSlot]
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider>
      <div
        data-slot="sidebar-wrapper"
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "group/sidebar-wrapper flex min-h-svh w-full has-[[data-slot=sidebar][data-variant=inset]]:bg-sidebar",
          // The pinned toggle's geometry (reel 09), from four inputs:
          //  --sidebar-gutter          the 8px a floating or inset sidebar keeps from the shell;
          //  --sidebar-content-gutter  the 8px an inset main keeps from it;
          //  --sidebar-header-py       the content header's optical size (default lg, 40),
          //                            which the toggle centres on: set it on the provider
          //                            when the header band is another optical size;
          //  --sidebar-pin-end         1 when the toggle sits at the inline end: a right
          //                            sidebar in LTR, a left one in RTL (it follows the panel).
          "[--sidebar-gutter:0px] has-[[data-slot=sidebar][data-variant=floating]]:[--sidebar-gutter:--spacing(2)] has-[[data-slot=sidebar][data-variant=inset]]:[--sidebar-gutter:--spacing(2)]",
          "[--sidebar-content-gutter:0px] has-[[data-slot=sidebar][data-variant=inset]]:[--sidebar-content-gutter:--spacing(2)]",
          "[--sidebar-header-py:var(--py-lg)]",
          "[--sidebar-pin-end:0] ltr:has-[[data-sidebar-side=right]]:[--sidebar-pin-end:1] rtl:not-has-[[data-sidebar-side=right]]:[--sidebar-pin-end:1]",
          // Inline, the toggle lands on the rail's icon column: 8px in, plus
          // the gutter.
          "[--sidebar-trigger-inset:calc(var(--sidebar-gutter)+--spacing(2))]",
          // The room the toggle takes from the content's top corner when no
          // sidebar is beside it (collapsed off-canvas, or on a phone): inset +
          // its 32px box + inset, measured from the content's edge; 0 otherwise.
          // `--sidebar-trigger-room` is the inline-start share (callers pad by
          // it), `--sidebar-trigger-room-end` the end share.
          // `SidebarTriggerReserve` does this for a header row.
          "[--sidebar-trigger-need:0px] [--sidebar-reserve:none]",
          "has-[[data-sidebar=trigger][data-pinned]]:has-[[data-slot=sidebar][data-collapsible=offcanvas]]:[--sidebar-trigger-need:calc(2*var(--sidebar-trigger-inset)+--spacing(8)-var(--sidebar-content-gutter))] has-[[data-sidebar=trigger][data-pinned]]:has-[[data-slot=sidebar][data-collapsible=offcanvas]]:[--sidebar-reserve:block]",
          "has-[[data-sidebar=trigger][data-pinned]]:max-md:[--sidebar-trigger-need:calc(2*var(--sidebar-trigger-inset)+--spacing(8)-var(--sidebar-content-gutter))] has-[[data-sidebar=trigger][data-pinned]]:max-md:[--sidebar-reserve:block]",
          "[--sidebar-trigger-room:calc(var(--sidebar-trigger-need)*(1-var(--sidebar-pin-end)))] [--sidebar-trigger-room-end:calc(var(--sidebar-trigger-need)*var(--sidebar-pin-end))]",
          className
        )}
        {...props}
      >
        {/* The shell's fixed top corner on the sidebar's side (reel 09).
            Zero-size and sticky, so it holds the toggle at the same screen
            position in every state, in a full-page shell or an embedded one,
            without taking space: first in the row, or last (`order`) when the
            toggle pins to the inline end. First in the DOM either way, so the
            toggle is the first stop in the tab order, not the last one after
            every link in the sidebar and the page. */}
        <div
          ref={setTriggerSlot}
          data-slot="sidebar-trigger-slot"
          className="sticky top-0 z-20 order-[calc(2*var(--sidebar-pin-end)-1)] size-0 shrink-0 self-start"
        />
        {children}
      </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  )
}

function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  dir,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  // The sheet has no Dialog.Trigger, so remember the opener to restore focus.
  const openerRef = React.useRef<HTMLElement | null>(null)

  // Folded off-canvas, the panel is off screen but still in the DOM: take it
  // out of the tab order and the accessibility tree, and if focus was inside
  // when it folded (Cmd/Ctrl+B from a menu row), hand it to the toggle rather
  // than leave it on something nobody can see.
  const containerRef = React.useRef<HTMLDivElement>(null)
  const offscreen = !isMobile && collapsible === "offcanvas" && state === "collapsed"
  React.useLayoutEffect(() => {
    const container = containerRef.current
    if (!offscreen || !container?.contains(document.activeElement)) return
    container
      .closest("[data-slot=sidebar-wrapper]")
      ?.querySelector<HTMLElement>("[data-sidebar=trigger]")
      ?.focus()
  }, [offscreen])

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        data-side={side}
        data-sidebar-side={side}
        data-variant={variant}
        data-collapsible="none"
        className={cn(
          "flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }

  if (isMobile) {
    return (
      <>
      {/* The sheet portals out of the shell, so this tells the shell which
          side the panel is on (and so where the pinned toggle goes). */}
      <span hidden data-slot="sidebar-anchor" data-sidebar-side={side} />
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          dir={dir}
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          // ! beats SheetContent's side width; tailwind-merge keeps both. The
          // open corners are the floating card's (row radius + row inset).
          className="w-(--sidebar-width)! bg-sidebar p-0 text-sidebar-foreground data-[side=left]:rounded-r-[calc(var(--radius-md)+--spacing(2))] data-[side=right]:rounded-l-[calc(var(--radius-md)+--spacing(2))] [&>button]:hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
          onOpenAutoFocus={() => {
            openerRef.current =
              document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            openerRef.current?.focus()
          }}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
      </>
    )
  }

  return (
    <div
      className="group peer hidden text-sidebar-foreground md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-sidebar-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "relative w-(--sidebar-width) bg-transparent transition-[width] duration-normal ease-move",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
        )}
      />
      <div
        ref={containerRef}
        data-slot="sidebar-container"
        data-side={side}
        inert={offscreen || undefined}
        className={cn(
          "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-normal ease-move data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] md:flex",
          // Adjust the padding for floating and inset variants.
          variant === "floating" || variant === "inset"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          // Concentric with its rows: a row (rounded-md, 8) sits 8 in from the
          // card's edge (the header's and groups' p-2), so the card's corner
          // is 8 + 8 = 16, not the panel 2xl (18 would want 10px rows).
          className="flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-[calc(var(--radius-md)+--spacing(2))]"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

/* The toggle. Pinned by default (reel 09): it renders into the shell's fixed
   top corner on the sidebar's side (top-start for a left sidebar, top-end for
   a right one), so it sits at the same screen position expanded, collapsed and
   off-canvas, and a second click undoes the first without moving the pointer.
   Inline it lands on the rail's icon column (8px in, 16 for a floating or
   inset sidebar); in the block axis it centres on the content header's
   optical band (`--sidebar-header-py`, default lg), not on a fixed offset.
   The sidebar header leaves it room; a content header leaves it room with
   `<SidebarTriggerReserve />` (or pads by `--sidebar-trigger-room`). Callers
   never position or size it. `pinned={false}` renders it in place instead. */
function SidebarTrigger({
  className,
  onClick,
  pinned = true,
  ...props
}: React.ComponentProps<typeof Button> & {
  /** Hold the toggle in the shell's fixed top-start slot (default). `false` renders it in place. */
  pinned?: boolean
}) {
  const { toggleSidebar, state, open, isMobile, openMobile, triggerSlot } = useSidebar()

  const trigger = (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      data-pinned={pinned || undefined}
      variant="ghost"
      size="icon-sm"
      aria-keyshortcuts="Control+B Meta+B"
      className={cn(
        // The slot is zero-size, so a percentage max-width would collapse the
        // button to its padding: remove the cap.
        // Block: the header band's py less the toggle's own, so the two
        // centres share a line. Inline: the inset from the slot's side; pinned
        // to the end, the slot is after the content and the box hangs back.
        pinned &&
          "absolute top-[calc(var(--sidebar-content-gutter)+var(--sidebar-header-py)-var(--py))] start-[calc(var(--sidebar-trigger-inset)-var(--sidebar-pin-end)*(2*var(--sidebar-trigger-inset)+2*var(--py)+var(--lh)))] max-w-none",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      {/* IconSwap is itself the button's optical icon, so it stays square. */}
      {/* A right sidebar's panel glyph faces the other way. */}
      <IconSwap
        className="group-has-[[data-sidebar-side=right]]/sidebar-wrapper:-scale-x-100"
        active={state}
        icons={{
          expanded: <Icon icon={PanelLeftCloseIcon} />,
          collapsed: <Icon icon={PanelLeftIcon} />,
        }}
      />
      <span className="sr-only">
        {(isMobile ? openMobile : open) ? "Collapse sidebar" : "Expand sidebar"}
      </span>
    </Button>
  )

  if (!pinned) return trigger
  // The slot mounts with the provider; until then (the first client pass)
  // there is nowhere to pin to.
  return triggerSlot ? createPortal(trigger, triggerSlot) : null
}

/* Holds the pinned toggle's footprint in a content header row, only while the
   toggle would otherwise sit over that header (the sidebar folded off-canvas,
   or a phone's sheet), and on the toggle's side, start or end, wherever it is
   written in the row. Inside an optical header the text then clears the
   toggle by the header's own gap. */
function SidebarTriggerReserve({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="sidebar-trigger-reserve"
      className={cn(
        "shrink-0 self-stretch [display:var(--sidebar-reserve,none)] order-[calc(2*var(--sidebar-pin-end,0)-1)] w-[max(0px,calc(var(--sidebar-trigger-inset)+--spacing(8)-var(--sidebar-content-gutter)-var(--pad)))]",
        className
      )}
      {...props}
    />
  )
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 move-transition group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:start-1/2 after:w-0.5 hover:after:bg-sidebar-border sm:flex ltr:-translate-x-1/2 rtl:-translate-x-1/2",
        "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-sidebar",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      // Physical margins, like the panel: `side` is a physical side, not a
      // writing-direction one.
      className={cn(
        "relative flex w-full min-w-0 flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-2xl md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      // The row size (optical-md, 32) so it lines up with the menu.
      className={cn("optical-md rounded-md", className)}
      {...props}
    />
  )
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn(
        // The same 8px inset expanded and collapsed, so no icon moves when the
        // rail folds (reel 09). A pinned toggle above gets its slot back: down
        // to its bottom edge (its top + its 32 box: header py + py-md + 1lh)
        // plus 8, inside the sidebar's own surface (less the gutter a floating
        // or inset card already keeps).
        "flex flex-col gap-2 p-2 group-has-[[data-sidebar=trigger][data-pinned]]/sidebar-wrapper:pt-[calc(var(--sidebar-content-gutter)+var(--sidebar-header-py)+var(--py-md)+var(--lh)+--spacing(2)-var(--sidebar-gutter))]",
        className
      )}
      {...props}
    />
  )
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn(
        "mt-auto flex flex-col gap-2 p-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn(
        "mx-2 w-auto bg-transparent group-data-[collapsible=icon]:w-auto!",
        className
      )}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "no-scrollbar flex min-h-0 flex-1 flex-col gap-0 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn(
        // 8px: the rail's icon column in both states, and room for the
        // current item's bar outside its fill (3 edge + 3 bar + 2 gap).
        "relative flex w-full min-w-0 flex-col p-2",
        className
      )}
      {...props}
    />
  )
}

// The row box (optical-md, 32, in the rows' 14/20 metrics) so the label's text
// starts where a row's does; the words are set small. The end keeps one slot
// free for a group action (`optical-reserve-end`).
function SidebarGroupLabel({
  className,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        "optical optical-md optical-reserve-end flex shrink-0 items-center rounded-md type-small text-sidebar-foreground outline-none focus-ring transition-[margin,opacity] duration-normal ease-move group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
        className
      )}
      {...props}
    >
      {asChild ? children : <span className="min-w-0 truncate type-xsmall">{children}</span>}
    </Comp>
  )
}

function SidebarGroupAction({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      variant="ghost"
      size="icon-xs"
      className={cn(
        // In the label's trailing slot: 28 in a 32 row is a 2px inset, so the
        // corner is 8 − 2 = 6 (rounded-sm); the group's 8px inset is outside.
        "absolute end-2.5 top-2.5 rounded-sm group-data-[collapsible=icon]:hidden hit-area md:after:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn(
        "w-full",
        className
      )}
      {...props}
    />
  )
}

function SidebarCollapsibleGroup({
  label,
  toggleLabel,
  action,
  children,
  className,
  defaultOpen = true,
  ...props
}: Omit<React.ComponentProps<typeof Collapsible>, "children"> & {
  label: React.ReactNode
  toggleLabel: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <Collapsible defaultOpen={defaultOpen} {...props}>
      <SidebarGroup className={className}>
        <div className="flex min-w-0 items-center">
          <SidebarGroupLabel className="pe-0">{label}</SidebarGroupLabel>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="xs"
              aria-label={toggleLabel}
              className={cn(
                "group/disclosure min-w-8 flex-1 hover:bg-transparent active:bg-transparent aria-expanded:bg-transparent",
                action && "me-8",
              )}
            >
              <span
                className="h-px w-full rounded-full bg-sidebar-border transition-[height] duration-normal ease-enter group-data-[state=closed]/disclosure:h-1"
                aria-hidden
              />
            </Button>
          </CollapsibleTrigger>
          {action}
        </div>
        <CollapsibleContent>
          <SidebarGroupContent>{children}</SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  )
}

function SidebarMenu({
  className,
  children,
  ...props
}: React.ComponentProps<"ul">) {
  const { containerRef, indicatorRef, arrivalRef } =
    useActiveIndicator<HTMLUListElement>(
      '[data-active="true"]',
      undefined,
      "data-active",
    )

  return (
    <ul
      ref={containerRef}
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("relative flex w-full min-w-0 flex-col gap-1", className)}
      {...props}
    >
      {/* The current item (reel 10): this travelling tint, the nav weight on
          the label and the accent `current-bar` on inline-start, in the
          group's 8px inset. Never beside the scrollbar. */}
      <ActiveIndicator
        indicatorRef={indicatorRef}
        arrivalRef={arrivalRef}
        className="relative block size-full rounded-md bg-sidebar-accent current-bar"
      />
      {children}
    </ul>
  )
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  )
}

// Rows on the optical scale at 14/20: sm 28, default 32, lg 40.
const MENU_BUTTON_SIZE = {
  sm: "xs",
  default: "sm",
  lg: "default",
} as const

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = "ghost",
  size = "default",
  tooltip,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  isActive?: boolean
  variant?: React.ComponentProps<typeof Button>["variant"]
  size?: "sm" | "default" | "lg"
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
}) {
  const { isMobile, state } = useSidebar()

  const button = (
    <Button
      asChild={asChild}
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      aria-current={
        props["aria-current"] ?? (isActive ? "page" : undefined)
      }
      variant={variant}
      size={MENU_BUTTON_SIZE[size]}
      aria-label={
        props["aria-label"] ?? (typeof tooltip === "string" ? tooltip : undefined)
      }
      className={cn(
        // Collapsed, every row is the md square (32) on the rail: the label
        // leaves, the icon keeps its place. An action keeps one slot free at
        // the end (`optical-reserve-end`); a badge, two (2 × 32).
        "peer/menu-button group/menu-button w-full justify-start text-start group-has-data-[sidebar=menu-action]/menu-item:optical-reserve-end group-has-data-[sidebar=menu-badge]/menu-item:pe-16 group-data-[collapsible=icon]:optical-md group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:[&>svg~span]:hidden [&>span:last-child]:truncate",
        // The `.nav-item` ladder: a quiet row in the small role, the current
        // page in the nav role. Picked here, not through a data variant (§5.7).
        variant === "ghost" && (isActive ? "type-nav" : "type-small"),
        variant === "ghost" &&
          "group-data-[collapsible=icon]:hover:bg-transparent group-data-[collapsible=icon]:active:bg-transparent",
        isActive && variant === "ghost" &&
          // Reaches Button after its variant classes; tailwind-merge keeps the last in a group.
          // The travelling indicator under the menu is the fill.
          "text-foreground hover:bg-transparent hover:text-foreground active:bg-transparent",
        className
      )}
      {...props}
    />
  )

  const tooltipApplies = Boolean(tooltip) && state === "collapsed" && !isMobile

  // Don't mount a hidden tooltip: it would swallow the first Escape.
  if (!tooltipApplies) {
    return button
  }

  const content: React.ComponentProps<typeof TooltipContent> =
    typeof tooltip === "string" ? { children: tooltip } : tooltip!

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right" align="center" {...content} />
    </Tooltip>
  )
}

function SidebarMenuAction({
  className,
  showOnHover = false,
  destructive = false,
  ...props
}: React.ComponentProps<typeof Button> & {
  /** Fade in on row hover or focus, on hover-capable pointers only. Ignored for a destructive action. */
  showOnHover?: boolean
  /** Delete, archive, remove: never hidden behind hover (reel 03). Quiet at rest, the destructive ink on hover and focus. */
  destructive?: boolean
}) {
  // Reel 03: a destructive action is never hidden behind hover; it stays
  // visible at low emphasis instead.
  const isDestructive = destructive || props.variant === "destructive"
  const hideAtRest = showOnHover && !isDestructive

  return (
    <Button
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      data-destructive={isDestructive || undefined}
      variant="ghost"
      size="icon-xs"
      className={cn(
        // The row's trailing icon slot: a 28 button in a 32 row sits 2px in
        // from the end and the top, so its corner is 8 − 2 = 6 (rounded-sm).
        "absolute end-0.5 top-1/2 -translate-y-1/2 rounded-sm group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-foreground hit-area md:after:hidden",
        hideAtRest &&
          "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 peer-data-active/menu-button:text-sidebar-accent-foreground aria-expanded:opacity-100 pointer-fine:opacity-0",
        isDestructive &&
          "text-muted-foreground peer-hover/menu-button:text-muted-foreground hover:text-destructive-ink focus-visible:text-destructive-ink",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuBadge({
  className,
  variant = "secondary",
  ...props
}: React.ComponentProps<typeof Badge>) {
  return (
    <Badge
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      variant={variant}
      className={cn(
        // A 22 badge in a 32 row: 5px from the top, so 5px from the end.
        "type-number-sm pointer-events-none absolute end-1.25 top-1/2 -translate-y-1/2 select-none group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean
}) {
  // useId, not Math.random: server and client must agree.
  const id = React.useId()
  const width = React.useMemo(() => {
    let hash = 0
    for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0
    return `${(Math.abs(hash) % 41) + 50}%`
  }, [id])

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      // The default row's footprint (optical-md, 32), icon in the icon slot,
      // so nothing jumps when the real rows arrive.
      aria-hidden
      className={cn("optical optical-md flex items-center rounded-md type-small", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="rounded-sm"
          data-optical-icon=""
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        // 13 + 8 + a row's 11 = 32 = where a parent row's text starts after its
        // icon (2·py + 1lh), so sub labels line up under it; the 8 is the
        // room the current item's bar needs.
        "ms-3.25 flex min-w-0 flex-col gap-0.5 py-1 ps-2 group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn(
        // The current sub item's accent bar, in the list's 8px start padding.
        "group/menu-sub-item relative has-[>[data-active=true]]:current-bar",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  variant = "ghost",
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
  size?: "sm" | "md"
  isActive?: boolean
  variant?: React.ComponentProps<typeof Button>["variant"]
}) {
  return (
    <Button
      asChild
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      aria-current={props["aria-current"] ?? (isActive ? "page" : undefined)}
      variant={variant}
      size={size === "md" ? "sm" : "xs"}
      className={cn(
        "w-full justify-start group-data-[collapsible=icon]:hidden [&>span:last-child]:truncate",
        variant === "ghost" && (isActive ? "type-nav" : "type-small"),
        isActive && variant === "ghost" &&
          // Reaches Button after its variant classes; tailwind-merge keeps the last in a group.
          "bg-sidebar-accent text-foreground hover:bg-sidebar-accent hover:text-foreground",
        className
      )}
      {...(asChild ? (props as React.ComponentProps<"button">) : {})}
    >
      {asChild ? children : <a {...props}>{children}</a>}
    </Button>
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarCollapsibleGroup,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  SidebarTriggerReserve,
  useSidebar,
}

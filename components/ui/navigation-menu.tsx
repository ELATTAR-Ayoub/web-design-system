import * as React from "react"
import { cva } from "class-variance-authority"
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui"
import { ChevronDown } from "lucide-react"

import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  viewport?: boolean
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-1",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      // Not relative: the indicator is measured against the list, not the item.
      data-slot="navigation-menu-item"
      className={className}
      {...props}
    />
  )
}

// An optical-md row (32 at 14/20): the chevron is the trailing optical icon.
const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger optical optical-md press inline-flex w-max items-center justify-center rounded-md type-small whitespace-nowrap text-muted-foreground outline-none select-none hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40 data-[state=open]:bg-accent data-[state=open]:text-foreground"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), className)}
      {...props}
    >
      {children}
      <Icon
        icon={ChevronDown}
        size="sm"
        className="text-muted-foreground transition-transform duration-normal ease-enter group-data-[state=open]/navigation-menu-trigger:rotate-180"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        // 8 inset: a link's corner is 14 − 8 = 6 (rounded-sm), and the
        // current link's bar has 3px of room on each side of it.
        "top-0 left-0 w-full p-2",
        "data-[motion^=from-]:anim-enter data-[motion^=to-]:anim-exit [--enter-y:0px] [--enter-scale:1]",
        "group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-2 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-xl group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow-lg",
        "group-data-[viewport=false]/navigation-menu:data-[state=open]:anim-open group-data-[viewport=false]/navigation-menu:data-[state=closed]:anim-close",
        "md:absolute md:w-auto",
        "group-data-[viewport=false]/navigation-menu:max-w-[calc(100vw-2rem)]",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    // Below lg, centre on the screen; the viewport has no collision handling.
    <div className="absolute top-full left-0 isolate z-50 flex justify-center max-lg:left-1/2 max-lg:w-screen max-lg:-translate-x-1/2">
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "origin-top-center relative mt-2 h-(--radix-navigation-menu-viewport-height) w-full max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-lg md:w-(--radix-navigation-menu-viewport-width) data-[state=open]:anim-open data-[state=closed]:anim-close",
          className
        )}
        {...props}
      />
    </div>
  )
}

function NavigationMenuLink({
  className,
  active,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      active={active}
      className={cn(
        // The current link reads in the nav weight, the rest in small.
        active ? "type-nav" : "type-small",
        // An optical-md row. Current (reel 10): a tint, the nav weight and,
        // in a panel list, a bar on inline-start with a gap on both sides.
        "optical optical-md press relative flex items-center rounded-md text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-active:bg-accent data-active:text-foreground in-data-[slot=navigation-menu-content]:rounded-sm in-data-[slot=navigation-menu-content]:data-active:before:absolute in-data-[slot=navigation-menu-content]:data-active:before:inset-y-1/4 in-data-[slot=navigation-menu-content]:data-active:before:-start-1.25 in-data-[slot=navigation-menu-content]:data-active:before:w-0.5 in-data-[slot=navigation-menu-content]:data-active:before:rounded-full in-data-[slot=navigation-menu-content]:data-active:before:bg-foreground",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn(
        // transform-none!: the enter/exit animation would otherwise pin Radix's inline transform.
        "top-full z-10 flex h-2 items-end justify-center overflow-hidden translate-x-(--radix-navigation-menu-indicator-translate-x) transform-none! data-[state=hidden]:anim-exit data-[state=visible]:anim-enter",
        className
      )}
      {...props}
    >
      <div className="size-2 translate-y-1/2 rotate-45 rounded-tl-sm bg-popover" />
    </NavigationMenuPrimitive.Indicator>
  )
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
}

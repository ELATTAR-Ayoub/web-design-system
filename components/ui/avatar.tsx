import * as React from "react"
import { Avatar as AvatarPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Avatar({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: "default" | "sm" | "lg"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 rounded-full select-none [--initials-text:var(--text-small)] data-[size=lg]:size-10 data-[size=lg]:[--initials-text:var(--text-body)] data-[size=sm]:size-6 data-[size=sm]:[--initials-text:var(--text-xsmall)]",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full rounded-full object-cover",
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted initials text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        // An 8px glyph on the default and lg dots; the sm dot is too small
        // to carry one, so a glyph there is hidden.
        "absolute end-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-action text-action-foreground ring-2 ring-background select-none [--icon-size:--spacing(2)] glyph-fit",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:*:[svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5",
        "group-data-[size=lg]/avatar:size-3",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-muted px-1.5 glyph-md initials [--initials-text:var(--text-small)] text-muted-foreground tabular ring-2 ring-background group-has-data-[size=lg]/avatar-group:h-10 group-has-data-[size=lg]/avatar-group:[--initials-text:var(--text-body)] group-has-data-[size=lg]/avatar-group:min-w-10 group-has-data-[size=lg]/avatar-group:glyph-lg group-has-data-[size=sm]/avatar-group:h-6 group-has-data-[size=sm]/avatar-group:[--initials-text:var(--text-xsmall)] group-has-data-[size=sm]/avatar-group:min-w-6 group-has-data-[size=sm]/avatar-group:px-1 group-has-data-[size=sm]/avatar-group:glyph-xs glyph-fit",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
}

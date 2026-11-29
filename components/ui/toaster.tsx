"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react"

export const TOAST_ICONS = {
  success: CircleCheckIcon,
  info: InfoIcon,
  warning: TriangleAlertIcon,
  error: OctagonXIcon,
  loading: Loader2Icon,
} as const

export type ToastType = keyof typeof TOAST_ICONS | "default"

// Built once: the glyphs fill Sonner's `[data-icon]` slot, which the toast's
// optical row (styles/utilities.css) sizes and insets. The loader turns.
const ICONS = Object.fromEntries(
  Object.entries(TOAST_ICONS).map(([k, Glyph]) => [
    k,
    <Glyph key={k} className={k === "loading" ? "size-full anim-spin" : "size-full"} />,
  ]),
)

const TOAST_OPTIONS: ToasterProps["toastOptions"] = {
  // pointer-events-auto: an open modal sets pointer-events:none on body; keep toast actions pressable.
  classNames: { toast: "cn-toast pointer-events-auto" },
}

const Toaster = ({ ...props }: ToasterProps) => {
  const { resolvedTheme } = useTheme()

  return (
    <Sonner
      // resolvedTheme: follow the theme the document actually wears.
      theme={resolvedTheme === "light" ? "light" : "dark"}
      className="toaster group"
      icons={ICONS}
      toastOptions={TOAST_OPTIONS}
      {...props}
    />
  )
}

export { Toaster }

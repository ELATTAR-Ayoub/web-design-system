import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teaches tailwind-merge our text-* scale so sizes are not mistaken for colours.
const FONT_SIZES = [
  "title",
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "lead",
  "body",
  "small",
  "nav",
  "control",
  "cta",
  "xsmall",
  "label",
  "code",
  "identifier",
  "number-sm",
  "number-base",
  "number-md",
  "number-lg",
  "number-xl",
] as const

// The `.type-*` roles (styles/typeset.css) each set family, size, leading,
// weight and tracking, so two of them on one element is always a conflict:
// the later one wins, as a caller's className should.
const TYPE_ROLES = FONT_SIZES.map((role) => `type-${role}`)

export const twMerge = extendTailwindMerge<"typeset" | "ground" | "mark" | "optical-size" | "optical-shape" | "glyph-size" | "optical-inline" | "rounded-inner">({
  extend: {
    classGroups: {
      "font-size": [{ text: [...FONT_SIZES] }],
      typeset: TYPE_ROLES,
      // Marks from styles/utilities.css. `shadow-sm` / `shadow-lg`
      // and `rounded-*` are stock Tailwind names, so the default groups
      // already merge them.
      mark: ["mark-inferred"],
      // Optical spacing: one size per element, the later one wins. A pill is
      // its own group because it sets the radius, so a caller's `rounded-*`
      // replaces it and the rectangle loses the curve compensation with it.
      "optical-size": ["optical-xs", "optical-sm", "optical-md", "optical-lg", "optical-xl", "optical-2xl", "control-xs", "control-sm", "control-md", "control-lg", "control-xl"],
      "optical-shape": ["optical-pill", "optical-rounded"],
      "rounded-inner": ["rounded-inner"],
      // `optical-inline` sets inline padding, so a later p-*/px-* replaces it.
      "optical-inline": ["optical-inline"],
      "glyph-size": ["glyph-xs", "glyph-sm", "glyph-md", "glyph-lg", "glyph-xl"],
    },
    conflictingClassGroups: {
      rounded: ["optical-shape", "rounded-inner"],
      "rounded-inner": ["rounded"],
      p: ["optical-inline"],
      px: ["optical-inline"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"

export function PressKeyboardDemo() {
  const [pressed, setPressed] = React.useState(false)

  const activateKeys = new Set([" ", "Spacebar", "Enter"])

  return (
    <Button
      type="button"
      variant="outline"
      size="icon-lg"
      aria-label="press, keyboard-driven"
      // press draws no held look of its own; the host styles [data-pressed].
      className="data-pressed:bg-accent"
      data-pressed={pressed || undefined}
      onKeyDown={(event) => {
        if (activateKeys.has(event.key)) setPressed(true)
      }}
      onKeyUp={(event) => {
        if (activateKeys.has(event.key)) setPressed(false)
      }}
      onBlur={() => setPressed(false)}
    >
      <span className="type-label text-muted-foreground">key</span>
    </Button>
  )
}

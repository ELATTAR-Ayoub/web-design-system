"use client"

import * as React from "react"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function ScrimToggleSpecimen() {
  const [scrim, setScrim] = React.useState(true)

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <figure className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element -- a documentation
            specimen of a CSS utility; next/image would add a wrapper that
            changes the thing being demonstrated. */}
        <img
          src="/imgs/sample-photo.jpg"
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        <figcaption
          className={
            scrim
              ? "media-scrim absolute inset-0 flex flex-col justify-end p-6"
              : "absolute inset-0 flex flex-col justify-end p-6 text-ink-foreground"
          }
        >
          <p className="type-h3">Eclipse Vault</p>
          <p className="type-small opacity-90">12 cards · opens in 2 days</p>
        </figcaption>
      </figure>
      <Label className="justify-between gap-3 rounded-lg bg-muted px-4 py-3">
        <span className="type-small text-foreground">Scrim</span>
        <Switch
          checked={scrim}
          onCheckedChange={setScrim}
          aria-label="Toggle the media scrim over the photo"
        />
      </Label>
    </div>
  )
}

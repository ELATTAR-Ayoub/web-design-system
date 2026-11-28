"use client";

import { useState } from "react";
import { FlaskConical } from "lucide-react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Switch } from "@/components/ui/switch";

export function BetaFeaturesSpecimen() {
  const [beta, setBeta] = useState(false);

  return (
    <div className="w-full max-w-sm space-y-4">
      <Field orientation="horizontal" className="rounded-lg bg-muted p-4">
        <span className="min-w-0 flex-1">
          <FieldLabel htmlFor="beta-live">Beta features</FieldLabel>
          <FieldDescription>Turn on work in progress. Some of it will break.</FieldDescription>
        </span>
        <Switch id="beta-live" checked={beta} onCheckedChange={setBeta} />
      </Field>

      {beta && (
        <div className="flex items-center gap-3 rounded-lg bg-muted p-4">
          <Icon icon={FlaskConical} size="sm" tone="muted" />
          <p className="type-small text-muted-foreground">
            Live pull odds preview is now visible on every pack page.
          </p>
        </div>
      )}
    </div>
  );
}

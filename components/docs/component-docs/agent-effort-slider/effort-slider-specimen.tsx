"use client";

import * as React from "react";

import { EffortSlider, isMaxEffort } from "@/components/agent/parts/effort-slider";

export const EFFORTS = ["Low", "Medium", "High", "Max"];

export function EffortSliderSpecimen({
  initial = "Medium",
  efforts = EFFORTS,
  disabled = false,
}: {
  initial?: string;
  efforts?: string[];
  disabled?: boolean;
}) {
  const [level, setLevel] = React.useState(initial);

  return (
    <div className="flex w-64 flex-col gap-3">
      <div className="bg-popover rounded-lg p-3.5">
        <EffortSlider disabled={disabled} efforts={efforts} onValueChange={setLevel} value={level} />
      </div>
      <p className="type-small text-muted-foreground" aria-live="polite">
        {isMaxEffort(efforts, level) ? `${level}: the last level, so a host would arm its sparks.` : `${level}.`}
      </p>
    </div>
  );
}

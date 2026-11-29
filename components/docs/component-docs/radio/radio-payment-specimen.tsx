"use client";

import { useState } from "react";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio";

type Method = {
  value: string;
  title: string;
  desc: string;
  fee: string;
  arrival: string;
};

const METHODS: Method[] = [
  { value: "usdc", title: "USDC", desc: "Network fee applies.", fee: "$1.20", arrival: "Minutes" },
  { value: "bank", title: "Bank transfer", desc: "Standard ACH.", fee: "$0.00", arrival: "1–3 business days" },
  { value: "card", title: "Card refund", desc: "Back to the original card.", fee: "$0.00", arrival: "5–10 business days" },
];

export function PaymentMethodSpecimen() {
  const [value, setValue] = useState("usdc");
  const chosen = METHODS.find((m) => m.value === value)!;

  return (
    <div className="w-full max-w-sm space-y-4">
      <RadioGroup value={value} onValueChange={setValue} className="gap-3">
        {METHODS.map((m) => (
          // An optical row in the title's type: the circle is its first-line marker.
          <Label
            key={m.value}
            htmlFor={`pm-${m.value}`}
            className="optical-row optical-lg glyph-lg type-h4 items-start gap-(--px) cursor-pointer rounded-lg bg-muted transition-colors duration-fast ease-enter hover:bg-accent has-[[data-state=checked]]:ring-[1.5px] has-[[data-state=checked]]:ring-action-ink"
          >
            <RadioGroupItem value={m.value} id={`pm-${m.value}`} data-optical-icon="" />
            <span className="min-w-0 flex-1">
              <span className="type-h4 block text-foreground">{m.title}</span>
              <span className="type-small mt-1 block text-muted-foreground">{m.desc}</span>
            </span>
          </Label>
        ))}
      </RadioGroup>

      <div className="rounded-lg bg-muted p-4">
        <p className="type-small text-muted-foreground">
          Fee <span className="type-number-sm text-foreground">{chosen.fee}</span> · Arrives{" "}
          <span className="text-foreground">{chosen.arrival}</span>
        </p>
      </div>
    </div>
  );
}

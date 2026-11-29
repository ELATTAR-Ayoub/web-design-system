"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";
import { CheckCircle2 } from "lucide-react";

type Status = "idle" | "pending" | "done";

export function SpinnerShowcase() {
  const [status, setStatus] = useState<Status>("idle");

  function requestWithdrawal() {
    setStatus("pending");
    setTimeout(() => setStatus("done"), 1800);
  }

  return (
    <div className="w-full max-w-sm rounded-lg bg-muted p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="type-body text-foreground">Withdraw $480.00</p>
          <p className="type-small text-muted-foreground">To your linked bank account</p>
        </div>
        {status === "idle" && (
          <Button size="sm" onClick={requestWithdrawal}>
            Request
          </Button>
        )}
        {status === "pending" && (
          // The sm Button's own optical box (28): swapping the button for the
          // status moves nothing, and the glyph is the box's icon.
          <span role="status" className="optical optical-sm inline-flex items-center type-small text-muted-foreground">
            <Spinner aria-hidden />
            Requesting&hellip;
          </span>
        )}
        {status === "done" && (
          <span role="status" className="optical optical-sm glyph-sm inline-flex items-center type-small text-success-ink">
            <Icon icon={CheckCircle2} size="sm" tone="success" />
            Requested
          </span>
        )}
      </div>
      {status === "done" && (
        <Button
          variant="ghost"
          size="sm"
          className="mt-3"
          onClick={() => setStatus("idle")}
        >
          Start over
        </Button>
      )}
    </div>
  );
}

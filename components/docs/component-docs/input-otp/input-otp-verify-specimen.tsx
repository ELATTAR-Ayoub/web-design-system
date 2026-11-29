"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";

const VALID_CODE = "408291";

type Status = "entering" | "checking" | "verified" | "rejected";

export function VerifyCodeSpecimen() {
  const [status, setStatus] = useState<Status>("entering");
  const [key, setKey] = useState(0);

  async function handleComplete(value: string) {
    setStatus("checking");
    await new Promise((r) => setTimeout(r, 700));
    setStatus(value === VALID_CODE ? "verified" : "rejected");
  }

  // The destructive ring is per slot; the hidden input carries it for AT.
  const invalid = status === "rejected" || undefined;

  function reset() {
    setStatus("entering");
    setKey((k) => k + 1);
  }

  return (
    <div className="w-full max-w-sm space-y-4 text-center">
      <p className="type-small text-muted-foreground">
        Enter the code sent to your email. Try <span className="type-code">408291</span>.
      </p>
      <InputOTP
        key={key}
        maxLength={6}
        onComplete={handleComplete}
        disabled={status === "checking" || status === "verified"}
        aria-label="Verification code"
        aria-invalid={invalid}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} aria-invalid={invalid} />
          <InputOTPSlot index={1} aria-invalid={invalid} />
          <InputOTPSlot index={2} aria-invalid={invalid} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} aria-invalid={invalid} />
          <InputOTPSlot index={4} aria-invalid={invalid} />
          <InputOTPSlot index={5} aria-invalid={invalid} />
        </InputOTPGroup>
      </InputOTP>

      <div className="min-h-6" role="status">
        {status === "checking" && (
          <p className="type-small optical-mark justify-center text-muted-foreground">
            <Spinner aria-hidden />
            Checking
          </p>
        )}
        {status === "verified" && (
          <p className="type-small optical-mark justify-center text-success-ink">
            <Icon icon={CheckCircle2} size="sm" tone="success" />
            Email verified
          </p>
        )}
        {status === "rejected" && (
          <p className="type-small optical-mark justify-center text-destructive-ink">
            <Icon icon={XCircle} size="sm" tone="error" />
            That code doesn&rsquo;t match.{" "}
            <Button type="button" variant="link" size="xs" onClick={reset}>
              Try again
            </Button>
          </p>
        )}
      </div>
    </div>
  );
}

"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"

import { cn } from "@/lib/utils"
import { MinusIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"

// `aria-invalid` lands on the hidden input, which draws nothing: the slots
// read it from here and wear the invalid ring themselves.
const InputOTPInvalidContext = React.createContext(false)

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true"
  // One hidden input carries the code: with no label wired to it (an id a
  // <label> points at, or an aria name) it still says what it is.
  const unnamed =
    !props["aria-label"] && !props["aria-labelledby"] && !props.id

  return (
    <InputOTPInvalidContext.Provider value={invalid}>
      <OTPInput
        data-slot="input-otp"
        containerClassName={cn(
          "cn-input-otp flex items-center disabled-dim-within",
          containerClassName
        )}
        spellCheck={false}
        aria-label={unnamed ? "One-time code" : undefined}
        className={cn("disabled:cursor-not-allowed", className)}
        {...props}
      />
    </InputOTPInvalidContext.Provider>
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "flex items-center gap-1.5",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const invalid = React.useContext(InputOTPInvalidContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      aria-invalid={invalid || undefined}
      className={cn(
        "relative flex size-10 items-center justify-center rounded-lg control-edge bg-muted type-control text-foreground tabular transition-[background-color,outline-color,box-shadow] duration-fast ease-enter invalid-ring focus-ring-active data-[active=true]:z-10",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px anim-caret bg-foreground" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className="flex items-center px-1 text-subtle-foreground"
      role="separator"
      {...props}
    >
      <Icon icon={MinusIcon} />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }

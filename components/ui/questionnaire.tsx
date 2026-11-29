"use client"

import * as React from "react"
import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire"
import { Info } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { CheckboxMark, checkboxControlClassName } from "@/components/ui/checkbox"
import { Icon } from "@/components/ui/icon"
import { fieldBoxClassName, fieldTextClassName } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioIndicator, radioControlClassName } from "@/components/ui/radio"

function Questionnaire({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Root>) {
  return (
    <QuestionnairePrimitive.Root
      data-slot="questionnaire"
      className={cn("flex w-full min-w-0 flex-col gap-4", className)}
      {...props}
    />
  )
}

function QuestionnaireProgress({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Progress>) {
  return (
    <QuestionnairePrimitive.Progress
      data-slot="questionnaire-progress"
      className={cn(
        "min-h-4 w-fit min-w-[14ch] type-nav text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireItem({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Item>) {
  return (
    <QuestionnairePrimitive.Item
      data-slot="questionnaire-item"
      className={cn(
        "flex min-w-0 flex-col gap-4 border-0 p-0",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireTitle({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Title>) {
  return (
    <QuestionnairePrimitive.Title
      data-slot="questionnaire-title"
      className={cn(
        "type-h5 text-pretty [&:not(:has(~[data-slot=questionnaire-description]))]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireDescription({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Description>) {
  return (
    <QuestionnairePrimitive.Description
      data-slot="questionnaire-description"
      className={cn("type-small text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}

function QuestionnaireChoices({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choices>) {
  return (
    <QuestionnairePrimitive.Choices
      data-slot="questionnaire-choices"
      className={cn(
        "group/questionnaire-choices grid min-w-0 gap-2",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireChoice({
  children,
  className,
  disabled,
  disabledReason,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choice> & {
  disabledReason?: string
}) {
  const reasonId = React.useId()
  const hasReason = Boolean(disabledReason)

  return (
    <QuestionnairePrimitive.Choice
      data-slot="questionnaire-choice"
      disabled={disabled}
      className={cn(
        // An optical-row at xl: 44 on one line (the touch floor), the
        // indicator centred on the label's first line with the same space on
        // every side, the label free to wrap.
        "group/questionnaire-choice optical-row optical-xl relative cursor-pointer rounded-lg bg-muted text-start type-small text-foreground transition-[background-color,box-shadow] duration-fast ease-enter select-none hover:bg-accent focus-ring-within invalid-ring data-checked:ring-[1.5px] data-checked:ring-action-ink",
        "disabled-dim",
        className
      )}
      render={(renderProps, state) => (
        <label
          {...renderProps}
          data-shortcut={state.shortcut ?? undefined}
          data-invalid={state.invalid || undefined}
        >
          <QuestionnairePrimitive.ChoiceInput
            data-slot="questionnaire-choice-input"
            aria-describedby={hasReason ? reasonId : undefined}
            className="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
          />
          <span
            aria-hidden="true"
            data-slot="questionnaire-choice-indicator"
            // The 20px control is the row's marker: its own --icon-size lets
            // optical-row centre it on the first line.
            data-optical-icon=""
            data-invalid={state.invalid || undefined}
            className={cn(
              "pointer-events-none [--icon-size:--spacing(5)] invalid-ring",
              state.type === "radio" ? radioControlClassName : checkboxControlClassName,
              "bg-background",
              state.checked && "bg-action text-action-foreground ring-0"
            )}
          >
            {state.checked ? (
              state.type === "radio" ? <RadioIndicator /> : <CheckboxMark />
            ) : null}
          </span>
          <QuestionnairePrimitive.ChoiceLabel
            data-slot="questionnaire-choice-label"
            className="flex min-w-0 flex-1 flex-col gap-0.5"
          >
            {children}
          </QuestionnairePrimitive.ChoiceLabel>
          <QuestionnaireChoiceShortcut />
          {hasReason ? (
            <>
              <span id={reasonId} className="sr-only">
                {disabledReason}
              </span>
              <Popover>
                {/* A line-tall cell on the label's first line: the 28px glyph
                    button centres in it and overflows it evenly, so it sits on
                    the first line without a negative margin. */}
                <span data-slot="questionnaire-choice-reason" className="ms-auto flex h-(--lh) shrink-0 items-center">
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      disabled={!disabled}
                      aria-hidden={!disabled}
                      tabIndex={disabled ? 0 : -1}
                      // Keep the click from toggling the choice.
                      onClick={(event) => event.stopPropagation()}
                      className={cn(
                        // pointer-events-auto: the disabled choice sets
                        // pointer-events-none on everything inside it. The
                        // circle is the 28 box's own pill; the hit area
                        // reaches 44 on every side.
                        "pointer-events-auto z-20 optical-rounded text-muted-foreground hit-area [--hit-block:--spacing(2)] [--hit-inline:--spacing(2)]",
                        !disabled && "invisible"
                      )}
                    >
                      <Icon icon={Info} size="sm" label="Why is this disabled" />
                    </Button>
                  </PopoverTrigger>
                </span>
                <PopoverContent className="w-64" aria-label="Why this is disabled">
                  <p className="type-small text-popover-foreground">
                    {disabledReason}
                  </p>
                </PopoverContent>
              </Popover>
            </>
          ) : null}
        </label>
      )}
      {...props}
    />
  )
}

function QuestionnaireChoiceDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="questionnaire-choice-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

function QuestionnaireChoiceShortcut({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.ChoiceShortcut>) {
  return (
    <QuestionnairePrimitive.ChoiceShortcut
      data-slot="questionnaire-choice-shortcut"
      className={cn(
        // A 20px key cap on a 20px line: on the first line with no nudge.
        "pointer-events-none ms-auto hidden shrink-0 group-data-[shortcut]/questionnaire-choice:inline-flex",
        className
      )}
      render={(renderProps, state) => (
        <Kbd {...renderProps}>{state.shortcut}</Kbd>
      )}
      {...props}
    />
  )
}

function QuestionnaireInput({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Input>) {
  return (
    <div
      data-slot="questionnaire-input-wrapper"
      className="group/questionnaire-input relative w-full min-w-0"
    >
      <QuestionnairePrimitive.Input
        data-slot="questionnaire-input"
        // The Input's field box; 44 on touch screens, 40 from sm.
        className={cn(
          "optical optical-lg max-sm:optical-xl",
          fieldBoxClassName,
          fieldTextClassName,
          className
        )}
        {...props}
      />
    </div>
  )
}

function QuestionnaireError({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Error>) {
  return (
    <QuestionnairePrimitive.Error
      data-slot="questionnaire-error"
      className={cn("mt-2 type-small text-destructive-ink", className)}
      {...props}
    />
  )
}

function QuestionnaireActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn(
        "grid w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2",
        className
      )}
      {...props}
    />
  )
}

// The action row's buttons: Button looks, 44 on touch screens, each in its
// grid cell (Previous at the start, Skip then Next/Submit at the end).
const QUESTIONNAIRE_ACTION_CELL = {
  previous: "col-start-1 row-start-1 justify-self-start",
  skip: "col-start-2 row-start-1 justify-self-end",
  next: "col-start-3 row-start-1 justify-self-end",
  submit: "col-start-3 row-start-1 justify-self-end",
} as const

type QuestionnaireActionLook = Pick<React.ComponentProps<typeof Button>, "size" | "variant">

function questionnaireActionClassName(
  size: QuestionnaireActionLook["size"],
  variant: QuestionnaireActionLook["variant"],
  cell: keyof typeof QUESTIONNAIRE_ACTION_CELL,
  className?: string
) {
  return cn(
    buttonVariants({ size, variant }),
    "max-sm:optical-xl",
    QUESTIONNAIRE_ACTION_CELL[cell],
    className
  )
}

function QuestionnairePrevious({
  children,
  className,
  size = "default",
  variant = "secondary",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Previous> &
  QuestionnaireActionLook) {
  return (
    <QuestionnairePrimitive.Previous
      data-slot="questionnaire-previous"
      data-size={size}
      data-variant={variant}
      className={questionnaireActionClassName(size, variant, "previous", className)}
      {...props}
    >
      {children ?? "Previous"}
    </QuestionnairePrimitive.Previous>
  )
}

function QuestionnaireSkip({
  children,
  className,
  size = "default",
  variant = "secondary",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Skip> &
  QuestionnaireActionLook) {
  return (
    <QuestionnairePrimitive.Skip
      data-slot="questionnaire-skip"
      data-size={size}
      data-variant={variant}
      className={questionnaireActionClassName(size, variant, "skip", className)}
      {...props}
    >
      {children ?? "Skip"}
    </QuestionnairePrimitive.Skip>
  )
}

function QuestionnaireNext({
  children,
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Next> &
  QuestionnaireActionLook) {
  return (
    <QuestionnairePrimitive.Next
      data-slot="questionnaire-next"
      data-size={size}
      data-variant={variant}
      className={questionnaireActionClassName(size, variant, "next", className)}
      {...props}
    >
      {children ?? "Next"}
    </QuestionnairePrimitive.Next>
  )
}

function QuestionnaireSubmit({
  children,
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Submit> &
  QuestionnaireActionLook) {
  return (
    <QuestionnairePrimitive.Submit
      data-slot="questionnaire-submit"
      data-size={size}
      data-variant={variant}
      className={questionnaireActionClassName(size, variant, "submit", className)}
      {...props}
    >
      {children ?? "Submit"}
    </QuestionnairePrimitive.Submit>
  )
}

export {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
}

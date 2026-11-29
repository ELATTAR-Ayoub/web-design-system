"use client";

import type {
  ChangeEvent,
  ComponentProps,
  FormEvent,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { CircleAlertIcon } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
} from "react";

export interface QuestionValue {
  selectedValues: readonly string[];
  text: string;
}

export interface QuestionResponse {
  selectedValues: readonly string[];
  text?: string;
}

type SelectionMode = "multiple" | "single";

interface QuestionContextValue {
  disabled: boolean;
  /** The prompt's id: the options group is named by it. */
  promptId: string;
  submitting: boolean;
  selectedValues: readonly string[];
  selectionMode: SelectionMode;
  setText: (text: string) => void;
  text: string;
  toggleValue: (value: string) => void;
}

const QuestionContext = createContext<QuestionContextValue | null>(null);

const useQuestion = () => {
  const context = useContext(QuestionContext);

  if (!context) {
    throw new Error("Question components must be used within Question");
  }

  return context;
};

export type QuestionProps = Omit<
  ComponentProps<"form">,
  "defaultValue" | "onSubmit" | "value"
> & {
  defaultValue?: QuestionValue;
  disabled?: boolean;
  onSubmit?: (
    response: QuestionResponse,
    event: FormEvent<HTMLFormElement>
  ) => void | Promise<void>;
  onValueChange?: (value: QuestionValue) => void;
  selectionMode?: SelectionMode;
  value?: QuestionValue;
};

const EMPTY_VALUE: QuestionValue = { selectedValues: [], text: "" };

const getSelectedValues = (
  currentValues: readonly string[],
  optionValue: string,
  selectionMode: SelectionMode
): readonly string[] => {
  const isSelected = currentValues.includes(optionValue);

  if (selectionMode === "single") {
    return isSelected ? [] : [optionValue];
  }

  if (isSelected) {
    return currentValues.filter((item) => item !== optionValue);
  }

  return [...currentValues, optionValue];
};

export const Question = ({
  children,
  className,
  defaultValue = EMPTY_VALUE,
  disabled = false,
  onSubmit,
  onValueChange,
  selectionMode = "single",
  value: controlledValue,
  ...props
}: QuestionProps) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);
  const promptId = useId();
  const value = controlledValue ?? internalValue;

  const setValue = useCallback(
    (nextValue: QuestionValue) => {
      if (controlledValue === undefined) {
        setInternalValue(nextValue);
      }
      onValueChange?.(nextValue);
    },
    [controlledValue, onValueChange]
  );

  const setText = useCallback(
    (text: string) => {
      setValue({ ...value, text });
    },
    [setValue, value]
  );

  const toggleValue = useCallback(
    (optionValue: string) => {
      const selectedValues = getSelectedValues(
        value.selectedValues,
        optionValue,
        selectionMode
      );
      setValue({ ...value, selectedValues });
    },
    [selectionMode, setValue, value]
  );

  const contextValue = useMemo(
    () => ({
      disabled,
      promptId,
      submitting,
      selectedValues: value.selectedValues,
      selectionMode,
      setText,
      text: value.text,
      toggleValue,
    }),
    [disabled, promptId, selectionMode, setText, submitting, toggleValue, value]
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (disabled || submitting) {
        return;
      }

      const text = value.text.trim();
      if (value.selectedValues.length === 0 && text.length === 0) {
        return;
      }

      // Vendored change: an async `onSubmit` shows on the submit button while it runs, and a rejection shows an error instead of vanishing.
      setFailed(false);
      setSubmitting(true);
      try {
        await onSubmit?.(
          {
            selectedValues: value.selectedValues,
            text: text.length > 0 ? text : undefined,
          },
          event
        );
      } catch {
        setFailed(true);
      } finally {
        setSubmitting(false);
      }
    },
    [disabled, onSubmit, submitting, value]
  );

  return (
    <QuestionContext.Provider value={contextValue}>
      <form
        aria-busy={submitting || undefined}
        className={cn("space-y-4 rounded-2xl bg-muted p-5", className)}
        onSubmit={handleSubmit}
        {...props}
      >
        {children}
        {failed && (
          <Alert variant="destructive">
            <Icon icon={CircleAlertIcon} />
            <AlertTitle>Your answer was not sent</AlertTitle>
            <AlertDescription>Nothing was lost. Submit again to retry.</AlertDescription>
          </Alert>
        )}
      </form>
    </QuestionContext.Provider>
  );
};

export type QuestionPromptProps = HTMLAttributes<HTMLParagraphElement>;

export const QuestionPrompt = ({
  className,
  ...props
}: QuestionPromptProps) => {
  const { promptId } = useQuestion();
  return <p className={cn("type-nav", className)} id={promptId} {...props} />;
};

export type QuestionDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export const QuestionDescription = ({
  className,
  ...props
}: QuestionDescriptionProps) => (
  <p className={cn("type-small text-muted-foreground", className)} {...props} />
);

export type QuestionOptionsProps = HTMLAttributes<HTMLDivElement>;

export const QuestionOptions = ({
  className,
  onKeyDown,
  ...props
}: QuestionOptionsProps) => {
  const { promptId, selectionMode } = useQuestion();

  // Vendored change: a single choice is a real radio group. Tab reaches the
  // chosen option (every option while none is chosen); the arrow keys, Home
  // and End move to another option and choose it. Several choices stay a group
  // of checkboxes, each its own tab stop, toggled with Space.
  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || selectionMode !== "single") {
        return;
      }
      const step =
        event.key === "ArrowRight" || event.key === "ArrowDown"
          ? 1
          : event.key === "ArrowLeft" || event.key === "ArrowUp"
            ? -1
            : 0;
      const edge = event.key === "Home" ? "first" : event.key === "End" ? "last" : null;
      if (!(step || edge)) {
        return;
      }
      const radios = [
        ...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)'),
      ];
      if (radios.length === 0) {
        return;
      }
      event.preventDefault();
      const current = radios.indexOf(document.activeElement as HTMLButtonElement);
      const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
      const delta = rtl && (event.key === "ArrowRight" || event.key === "ArrowLeft") ? -step : step;
      const next =
        edge === "first"
          ? radios[0]
          : edge === "last"
            ? radios.at(-1)
            : radios[(current + delta + radios.length) % radios.length];
      next?.focus();
      if (next?.getAttribute("aria-checked") !== "true") {
        next?.click();
      }
    },
    [onKeyDown, selectionMode]
  );

  return (
    <div
      aria-labelledby={props["aria-label"] ? undefined : promptId}
      className={cn("flex flex-wrap gap-2", className)}
      onKeyDown={handleKeyDown}
      role={selectionMode === "single" ? "radiogroup" : "group"}
      {...props}
    />
  );
};

export type QuestionOptionProps = Omit<
  ComponentProps<typeof Button>,
  "value"
> & {
  value: string;
};

export const QuestionOption = ({
  children,
  className,
  disabled,
  onClick,
  value,
  variant,
  ...props
}: QuestionOptionProps) => {
  const question = useQuestion();
  const isSelected = question.selectedValues.includes(value);
  const role = question.selectionMode === "single" ? "radio" : "checkbox";
  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      question.toggleValue(value);
      onClick?.(event);
    },
    [onClick, question, value]
  );

  return (
    <Button
      aria-checked={isSelected}
      // Vendored change: an unchosen option is a filled control on the question's muted surface with the control edge (an option must read as one at 3:1); the chosen one is the primary.
      className={cn(!variant && !isSelected && "control-edge bg-background hover:bg-accent", className)}
      data-state={isSelected ? "on" : "off"}
      disabled={question.disabled || disabled}
      onClick={handleClick}
      role={role}
      // One tab stop for a radio group: the chosen option, or every option
      // while none is chosen.
      tabIndex={
        role === "radio" && question.selectedValues.length > 0 && !isSelected ? -1 : undefined
      }
      type="button"
      variant={variant ?? (isSelected ? "default" : "secondary")}
      {...props}
    >
      {children ?? value}
    </Button>
  );
};

export type QuestionInputProps = Omit<
  ComponentProps<typeof Textarea>,
  "defaultValue" | "value"
>;

export const QuestionInput = ({
  className,
  disabled,
  onChange,
  ...props
}: QuestionInputProps) => {
  const question = useQuestion();
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => {
      question.setText(event.currentTarget.value);
      onChange?.(event);
    },
    [onChange, question]
  );

  return (
    <Textarea
      className={cn("min-h-20", className)}
      disabled={question.disabled || disabled}
      onChange={handleChange}
      value={question.text}
      {...props}
    />
  );
};

export type QuestionActionsProps = HTMLAttributes<HTMLDivElement>;

export const QuestionActions = ({
  className,
  ...props
}: QuestionActionsProps) => (
  <div
    className={cn("flex items-center justify-end gap-2", className)}
    {...props}
  />
);

export type QuestionSubmitProps = ComponentProps<typeof Button> & {
  children?: ReactNode;
};

export const QuestionSubmit = ({
  children = "Submit",
  disabled,
  loading,
  ...props
}: QuestionSubmitProps) => {
  const question = useQuestion();
  const hasResponse =
    question.selectedValues.length > 0 || question.text.trim().length > 0;

  return (
    <Button
      disabled={question.disabled || disabled || !hasResponse}
      loading={loading ?? question.submitting}
      type="submit"
      {...props}
    >
      {children}
    </Button>
  );
};

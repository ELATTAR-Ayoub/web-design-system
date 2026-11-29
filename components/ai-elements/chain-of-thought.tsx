"use client";

import { useControllableState } from "@radix-ui/react-use-controllable-state";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon as SystemIcon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { BrainIcon, ChevronDownIcon, DotIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { createContext, memo, useContext, useMemo } from "react";

interface ChainOfThoughtContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const ChainOfThoughtContext = createContext<ChainOfThoughtContextValue | null>(
  null
);

const useChainOfThought = () => {
  const context = useContext(ChainOfThoughtContext);
  if (!context) {
    throw new Error(
      "ChainOfThought components must be used within ChainOfThought"
    );
  }
  return context;
};

export type ChainOfThoughtProps = ComponentProps<"div"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const ChainOfThought = memo(
  ({
    className,
    open,
    defaultOpen = false,
    onOpenChange,
    children,
    ...props
  }: ChainOfThoughtProps) => {
    const [isOpen, setIsOpen] = useControllableState({
      defaultProp: defaultOpen,
      onChange: onOpenChange,
      prop: open,
    });

    const chainOfThoughtContext = useMemo(
      () => ({ isOpen, setIsOpen }),
      [isOpen, setIsOpen]
    );

    return (
      <ChainOfThoughtContext.Provider value={chainOfThoughtContext}>
        <div className={cn("not-prose w-full space-y-4", className)} {...props}>
          {children}
        </div>
      </ChainOfThoughtContext.Provider>
    );
  }
);

export type ChainOfThoughtHeaderProps = ComponentProps<
  typeof CollapsibleTrigger
>;

export const ChainOfThoughtHeader = memo(
  ({ className, children, ...props }: ChainOfThoughtHeaderProps) => {
    const { isOpen, setIsOpen } = useChainOfThought();

    return (
      <Collapsible onOpenChange={setIsOpen} open={isOpen}>
        <CollapsibleTrigger
          className={cn(
            // The quiet disclosure row shared with reasoning and task.
            "disclosure-row disclosure-row-quiet optical optical-sm rounded-lg type-small",
            className
          )}
          {...props}
        >
          <SystemIcon icon={BrainIcon} tone="inherit" />
          <span className="min-w-0 flex-1 truncate">
            {children ?? "Chain of Thought"}
          </span>
          <SystemIcon data-disclosure-chevron="" icon={ChevronDownIcon} tone="inherit" />
        </CollapsibleTrigger>
      </Collapsible>
    );
  }
);

export type ChainOfThoughtStepProps = ComponentProps<"div"> & {
  icon?: LucideIcon;
  label: ReactNode;
  description?: ReactNode;
  status?: "complete" | "active" | "pending";
};

// Pending is held back further than done; the active step is the one in ink
// and its glyph pulses (the step that is still working).
const stepStatusStyles = {
  active: "text-foreground",
  complete: "text-foreground",
  // Muted, not the graphics-only subtle grey: pending text must still read.
  pending: "text-muted-foreground",
};

// Vendored change: the tw-animate fade/slide-in entrance classes are replaced with the system's shared arrival animation, anim-enter.
// An optical row: the glyph is centred on the label's first line however far
// the description wraps, and sits where the header's glyph sits (same size).
// The rail runs from under the glyph to the end of the step.
export const ChainOfThoughtStep = memo(
  ({
    className,
    icon: StepIcon = DotIcon,
    label,
    description,
    status = "complete",
    children,
    ...props
  }: ChainOfThoughtStepProps) => (
    <div
      aria-current={status === "active" ? "step" : undefined}
      className={cn(
        "anim-enter optical-row optical-sm relative type-small",
        stepStatusStyles[status],
        className
      )}
      data-status={status}
      {...props}
    >
      <SystemIcon
        className={cn(status === "active" && "anim-pulse")}
        icon={StepIcon}
        tone="inherit"
      />
      <span
        aria-hidden="true"
        className="absolute start-[calc(var(--px)+var(--cap)/2-1px)] top-[calc(var(--py)+var(--lh))] bottom-0 w-0.5 rounded-full bg-subtle-foreground/40"
      />
      <div className="min-w-0 flex-1 space-y-2">
        <div>{label}</div>
        {description && (
          <div className="type-small text-muted-foreground">{description}</div>
        )}
        {children}
      </div>
    </div>
  )
);

export type ChainOfThoughtSearchResultsProps = ComponentProps<"div">;

export const ChainOfThoughtSearchResults = memo(
  ({ className, ...props }: ChainOfThoughtSearchResultsProps) => (
    <div
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  )
);

export type ChainOfThoughtSearchResultProps = ComponentProps<typeof Badge>;

// Vendored change: dropped `gap-1 px-2 py-0.5 font-normal text-xs` — every value duplicated Badge's own defaults, and `font-normal`/`text-xs` fought `type-label`'s own weight.
export const ChainOfThoughtSearchResult = memo(
  ({ className, children, ...props }: ChainOfThoughtSearchResultProps) => (
    <Badge className={className} variant="secondary" {...props}>
      {children}
    </Badge>
  )
);

export type ChainOfThoughtContentProps = ComponentProps<
  typeof CollapsibleContent
>;

export const ChainOfThoughtContent = memo(
  ({ className, children, ...props }: ChainOfThoughtContentProps) => {
    const { isOpen } = useChainOfThought();

    return (
      <Collapsible open={isOpen}>
        {/* Vendored change: dropped the hand-rolled tw-animate enter/exit classes — CollapsibleContent already plays anim-expand/anim-collapse off the measured Radix height. */}
        <CollapsibleContent
          className={cn("mt-2 text-foreground", className)}
          {...props}
        >
          {children}
        </CollapsibleContent>
      </Collapsible>
    );
  }
);

export type ChainOfThoughtImageProps = ComponentProps<"div"> & {
  caption?: string;
};

export const ChainOfThoughtImage = memo(
  ({ className, children, caption, ...props }: ChainOfThoughtImageProps) => (
    <div className={cn("mt-2 space-y-2", className)} {...props}>
      {/* Vendored change: the original 22rem cap was an arbitrary bracket value; max-h-88 is the same 22rem expressed on the spacing scale. */}
      {/* The image sits 12 in from the 14px frame, so it takes 14 − 12 = 2 (`concentric`, read with `rounded-inner`). */}
      <div className="concentric relative flex max-h-88 items-center justify-center overflow-hidden rounded-(--outer-r) bg-muted p-3 [--inset:--spacing(3)] [--outer-r:var(--radius-xl)]">
        {children}
      </div>
      {caption && <p className="type-small text-muted-foreground">{caption}</p>}
    </div>
  )
);

ChainOfThought.displayName = "ChainOfThought";
ChainOfThoughtHeader.displayName = "ChainOfThoughtHeader";
ChainOfThoughtStep.displayName = "ChainOfThoughtStep";
ChainOfThoughtSearchResults.displayName = "ChainOfThoughtSearchResults";
ChainOfThoughtSearchResult.displayName = "ChainOfThoughtSearchResult";
ChainOfThoughtContent.displayName = "ChainOfThoughtContent";
ChainOfThoughtImage.displayName = "ChainOfThoughtImage";

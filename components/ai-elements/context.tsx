"use client";

import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { LanguageModelUsage } from "ai";
import type { ComponentProps, ReactNode } from "react";
import { createContext, useContext, useMemo } from "react";
import { getUsage } from "tokenlens";

const PERCENT_MAX = 100;
const ICON_RADIUS = 10;
const ICON_VIEWBOX = 24;
const ICON_CENTER = 12;
const ICON_STROKE_WIDTH = 2;

// Built once, not on every render of every row.
const percentFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  style: "percent",
});
const compactFormat = new Intl.NumberFormat("en-US", { notation: "compact" });
const currencyFormat = new Intl.NumberFormat("en-US", {
  currency: "USD",
  style: "currency",
});

type ModelId = string;

interface ContextSchema {
  usedTokens: number;
  maxTokens: number;
  usage?: LanguageModelUsage;
  modelId?: ModelId;
}

const ContextContext = createContext<ContextSchema | null>(null);

const useContextValue = () => {
  const context = useContext(ContextContext);

  if (!context) {
    throw new Error("Context components must be used within Context");
  }

  return context;
};

// Vendored change: an unknown window (`maxTokens` of 0) reads as 0% used
// instead of NaN, and usage past the window is clamped to 100%.
const usedFraction = (usedTokens: number, maxTokens: number) =>
  maxTokens > 0 ? Math.min(Math.max(usedTokens / maxTokens, 0), 1) : 0;

const costOf = (
  modelId: ModelId | undefined,
  usage: Parameters<typeof getUsage>[0]["usage"]
) =>
  currencyFormat.format(
    (modelId ? getUsage({ modelId, usage }).costUSD?.totalUSD : undefined) ?? 0
  );

export type ContextProps = ComponentProps<typeof HoverCard> & ContextSchema;

export const Context = ({
  usedTokens,
  maxTokens,
  usage,
  modelId,
  ...props
}: ContextProps) => {
  const contextValue = useMemo(
    () => ({ maxTokens, modelId, usage, usedTokens }),
    [maxTokens, modelId, usage, usedTokens]
  );

  return (
    <ContextContext.Provider value={contextValue}>
      <HoverCard closeDelay={0} openDelay={0} {...props} />
    </ContextContext.Provider>
  );
};

// A 20px ring drawn as the trigger's icon: a direct svg child of the optical
// Button, sized by the trigger's `glyph-lg`.
const ContextIcon = () => {
  const { usedTokens, maxTokens } = useContextValue();
  const circumference = 2 * Math.PI * ICON_RADIUS;
  const dashOffset = circumference * (1 - usedFraction(usedTokens, maxTokens));

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${ICON_VIEWBOX} ${ICON_VIEWBOX}`}
    >
      <circle
        cx={ICON_CENTER}
        cy={ICON_CENTER}
        fill="none"
        r={ICON_RADIUS}
        stroke="var(--color-chart-track)"
        strokeWidth={ICON_STROKE_WIDTH}
      />
      <circle
        className="origin-center -rotate-90"
        cx={ICON_CENTER}
        cy={ICON_CENTER}
        fill="none"
        r={ICON_RADIUS}
        stroke="var(--color-action-ink)"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        strokeWidth={ICON_STROKE_WIDTH}
      />
    </svg>
  );
};

export type ContextTriggerProps = ComponentProps<typeof Button>;

export const ContextTrigger = ({
  children,
  className,
  ...props
}: ContextTriggerProps) => {
  const { usedTokens, maxTokens } = useContextValue();
  const renderedPercent = percentFormat.format(
    usedFraction(usedTokens, maxTokens)
  );

  return (
    <HoverCardTrigger asChild>
      {children ?? (
        <Button
          aria-label={`Model context usage: ${renderedPercent} used`}
          className={cn("glyph-lg tabular-nums", className)}
          type="button"
          variant="ghost"
          {...props}
        >
          {renderedPercent}
          <ContextIcon />
        </Button>
      )}
    </HoverCardTrigger>
  );
};

export type ContextContentProps = ComponentProps<typeof HoverCardContent>;

// The card's 8px padding holds three bands whose text is inset optically
// (`optical-md` at the small role); the footer's fill is concentric with the
// card: 14px corners less the 8px padding (`concentric` → `rounded-inner`).
export const ContextContent = ({
  className,
  ...props
}: ContextContentProps) => (
  <HoverCardContent
    className={cn("concentric flex min-w-60 flex-col gap-1 overflow-hidden p-2 [--inset:--spacing(2)] [--outer-r:var(--radius-xl)]", className)}
    {...props}
  />
);

const bandClass = "optical optical-md w-full type-small";

export type ContextContentHeaderProps = ComponentProps<"div">;

export const ContextContentHeader = ({
  children,
  className,
  ...props
}: ContextContentHeaderProps) => {
  const { usedTokens, maxTokens } = useContextValue();
  const fraction = usedFraction(usedTokens, maxTokens);

  return (
    <div className={cn(bandClass, "space-y-2", className)} {...props}>
      {children ?? (
        <>
          <div className="flex items-center justify-between gap-3">
            <p className="type-number-sm">{percentFormat.format(fraction)}</p>
            <p className="type-number-sm text-muted-foreground">
              {compactFormat.format(usedTokens)} /{" "}
              {maxTokens > 0 ? compactFormat.format(maxTokens) : "—"}
            </p>
          </div>
          {/* Vendored change: a thin meter — the card already says the figure in words. */}
          <Progress
            aria-label="Context used"
            className="h-2 bg-muted"
            value={fraction * PERCENT_MAX}
          />
        </>
      )}
    </div>
  );
};

export type ContextContentBodyProps = ComponentProps<"div">;

export const ContextContentBody = ({
  children,
  className,
  ...props
}: ContextContentBodyProps) => (
  <div
    className={cn(bandClass, "flex flex-col gap-y-1.5 empty:hidden", className)}
    {...props}
  >
    {children}
  </div>
);

export type ContextContentFooterProps = ComponentProps<"div">;

export const ContextContentFooter = ({
  children,
  className,
  ...props
}: ContextContentFooterProps) => {
  const { modelId, usage } = useContextValue();
  const totalCost = costOf(modelId, {
    input: usage?.inputTokens ?? 0,
    output: usage?.outputTokens ?? 0,
  });

  return (
    <div
      className={cn(
        bandClass,
        "flex items-center justify-between rounded-inner bg-muted",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <span className="text-muted-foreground">Total cost</span>
          <span className="type-number-sm">{totalCost}</span>
        </>
      )}
    </div>
  );
};

// One usage row: label left, figure and cost right. Shared by the four rows.
const UsageRow = ({
  label,
  tokens,
  costText,
  className,
  ...props
}: ComponentProps<"div"> & {
  label: ReactNode;
  tokens: number;
  costText: string;
}) => (
  <div
    className={cn("type-small flex items-center justify-between gap-3", className)}
    {...props}
  >
    <span className="text-muted-foreground">{label}</span>
    <span className="tabular-nums">
      {compactFormat.format(tokens)}
      <span className="ms-2 text-muted-foreground">• {costText}</span>
    </span>
  </div>
);

export type ContextInputUsageProps = ComponentProps<"div">;

export const ContextInputUsage = ({
  className,
  children,
  ...props
}: ContextInputUsageProps) => {
  const { usage, modelId } = useContextValue();
  const inputTokens = usage?.inputTokens ?? 0;

  if (children) {
    return children;
  }

  if (!inputTokens) {
    return null;
  }

  return (
    <UsageRow
      className={className}
      costText={costOf(modelId, { input: inputTokens, output: 0 })}
      label="Input"
      tokens={inputTokens}
      {...props}
    />
  );
};

export type ContextOutputUsageProps = ComponentProps<"div">;

export const ContextOutputUsage = ({
  className,
  children,
  ...props
}: ContextOutputUsageProps) => {
  const { usage, modelId } = useContextValue();
  const outputTokens = usage?.outputTokens ?? 0;

  if (children) {
    return children;
  }

  if (!outputTokens) {
    return null;
  }

  return (
    <UsageRow
      className={className}
      costText={costOf(modelId, { input: 0, output: outputTokens })}
      label="Output"
      tokens={outputTokens}
      {...props}
    />
  );
};

export type ContextReasoningUsageProps = ComponentProps<"div">;

export const ContextReasoningUsage = ({
  className,
  children,
  ...props
}: ContextReasoningUsageProps) => {
  const { usage, modelId } = useContextValue();
  const reasoningTokens = usage?.reasoningTokens ?? 0;

  if (children) {
    return children;
  }

  if (!reasoningTokens) {
    return null;
  }

  return (
    <UsageRow
      className={className}
      costText={costOf(modelId, { reasoningTokens })}
      label="Reasoning"
      tokens={reasoningTokens}
      {...props}
    />
  );
};

export type ContextCacheUsageProps = ComponentProps<"div">;

export const ContextCacheUsage = ({
  className,
  children,
  ...props
}: ContextCacheUsageProps) => {
  const { usage, modelId } = useContextValue();
  const cacheTokens = usage?.cachedInputTokens ?? 0;

  if (children) {
    return children;
  }

  if (!cacheTokens) {
    return null;
  }

  return (
    <UsageRow
      className={className}
      costText={costOf(modelId, { cacheReads: cacheTokens, input: 0, output: 0 })}
      label="Cache"
      tokens={cacheTokens}
      {...props}
    />
  );
};

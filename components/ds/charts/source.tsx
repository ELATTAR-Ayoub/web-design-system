import { cn } from "@/lib/utils";

/**
 * The line that closes every chart: a `Source` kicker and where the numbers
 * came from (the reading system's `.fig-source`). Muted, 12px, never a rule
 * above it — the gap is the separation.
 */
export function ChartSource({
  children = "Sample data",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      data-slot="chart-source"
      className={cn("flex flex-wrap gap-x-3 gap-y-1 type-xsmall text-muted-foreground", className)}
    >
      <span className="type-label">Source</span>
      <span>{children}</span>
    </p>
  );
}

/** A plot and its source line, stacked on the figure's gap. */
export function ChartFigure({
  children,
  source,
  className,
}: {
  children: React.ReactNode;
  source?: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-slot="chart-figure" className={cn("flex w-full flex-col gap-3", className)}>
      {children}
      <ChartSource>{source}</ChartSource>
    </div>
  );
}

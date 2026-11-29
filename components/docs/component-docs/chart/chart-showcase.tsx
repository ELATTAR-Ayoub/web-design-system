"use client";

import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import { useChartMotion } from "@/components/ds/chart-motion";
import { DAILY_VISITS, DESKTOP_MOBILE_CONFIG, PLOT } from "@/components/ds/charts/data";
import { BadgeDot } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Range = "90d" | "30d" | "7d";
type SeriesKey = keyof typeof DESKTOP_MOBILE_CONFIG;

const REFERENCE_DATE = new Date("2024-06-30");

/* Stable across renders, so toggling a series does not hand Recharts a new
   margin object or tick formatter to diff. */
const MARGIN = { left: 12, right: 12 };
const formatTick = (value: string) =>
  new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const RANGE_DAYS: Record<Range, number> = { "90d": 90, "30d": 30, "7d": 7 };
const SERIES_KEYS = Object.keys(DESKTOP_MOBILE_CONFIG) as SeriesKey[];

export function ChartShowcase() {
  const motion = useChartMotion();
  const [range, setRange] = useState<Range>("90d");
  const [hidden, setHidden] = useState<ReadonlySet<SeriesKey>>(() => new Set());

  const data = useMemo(() => {
    const start = new Date(REFERENCE_DATE);
    start.setDate(start.getDate() - RANGE_DAYS[range]);
    return DAILY_VISITS.filter((item) => new Date(item.date) >= start);
  }, [range]);

  const toggle = (key: SeriesKey) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2" role="group" aria-label="Toggle a series">
          {SERIES_KEYS.map((key) => {
            const entry = DESKTOP_MOBILE_CONFIG[key];
            const off = hidden.has(key);
            return (
              <Button
                key={key}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => toggle(key)}
                aria-pressed={!off}
                className={cn(off ? "text-muted-foreground" : "text-foreground")}
              >
                {/* The series swatch is the button's optical icon: BadgeDot in the series colour. */}
                <BadgeDot style={{ color: off ? "var(--color-muted-foreground)" : entry.color }} />
                {entry.label}
              </Button>
            );
          })}
        </div>
        <Select value={range} onValueChange={(value) => setRange(value as Range)}>
          <SelectTrigger className="w-36" aria-label="Select a range">
            <SelectValue placeholder="Last 3 months" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="90d">Last 3 months</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <ChartContainer
        config={DESKTOP_MOBILE_CONFIG}
        aria-label="Desktop and mobile visitors"
        description="Daily visitors on desktop and mobile. The legend hides a series and the range picker shortens the window."
        className={PLOT}
      >
        <AreaChart data={data} margin={MARGIN}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            minTickGap={32}
            tickFormatter={formatTick}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} {...motion} />
          <Area
            dataKey="mobile"
            type="natural"
            fill="var(--color-chart-2)"
            fillOpacity={0.3}
            stroke="var(--color-chart-2)"
            strokeWidth={2}
            hide={hidden.has("mobile")}
            {...motion}
          />
          <Area
            dataKey="desktop"
            type="natural"
            fill="var(--color-chart-1)"
            fillOpacity={0.3}
            stroke="var(--color-chart-1)"
            strokeWidth={2}
            hide={hidden.has("desktop")}
            {...motion}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}

"use client";

import { cn } from "@/lib/utils";
import { ChartSource } from "./source";

// `chart-4` and `chart-5` are kept so existing stages still type-check; the
// reading system has three greys, so both resolve to chart-3.
type ChartTone = "chart-1" | "chart-2" | "chart-3" | "chart-4" | "chart-5";
export type ConversionStage = { label: string; value: number; tone: ChartTone };
const TONES: Record<ChartTone, string> = { "chart-1": "bg-chart-1", "chart-2": "bg-chart-2", "chart-3": "bg-chart-3", "chart-4": "bg-chart-3", "chart-5": "bg-chart-3" };
// One highlighted stage against the rest: the conversion the headline reports
// in chart-1, the stages before it in chart-3.
const SAMPLE: ConversionStage[] = [{ label: "Signed up", value: 9_420, tone: "chart-3" }, { label: "Created a project", value: 6_180, tone: "chart-3" }, { label: "Invited a teammate", value: 3_940, tone: "chart-3" }, { label: "Activated", value: 3_190, tone: "chart-1" }];
const percentage = (value: number, total: number) => total > 0 ? `${((value / total) * 100).toFixed(1)}%` : "0.0%";
const STRIP_UNITS = 96;
const unitCount = (value: number, total: number) => total > 0 ? Math.max(1, Math.round((value / total) * STRIP_UNITS)) : 1;

export function ConversionFunnelChart({ title = "Conversions", total = 24_815, stages = SAMPLE }: { title?: string; total?: number; stages?: ConversionStage[] }) {
  const conversion = percentage(stages.at(-1)?.value ?? 0, total);
  const stageTotal = stages.reduce((sum, stage) => sum + stage.value, 0);
  return <figure data-slot="conversion-funnel-chart" className="flex w-full flex-col" aria-label={`${title}: ${total.toLocaleString()}, ${conversion} overall conversion`}>
    <figcaption><p className="type-label text-muted-foreground">{title}</p><p className="type-number-lg mt-1 text-foreground">{total.toLocaleString()}</p><p className="type-small mt-1 text-muted-foreground">{conversion} overall conversion</p></figcaption>
    <div className="mt-4 flex h-12 shrink-0 gap-1.5" aria-hidden="true">{stages.map((stage) => <div key={stage.label} className="flex min-w-0 gap-0.5" style={{ flexGrow: stage.value, flexBasis: 0 }}>{Array.from({ length: unitCount(stage.value, stageTotal) }, (_, index) => <span key={index} className={cn("min-w-0 flex-1 rounded-md", TONES[stage.tone])} />)}</div>)}</div>
    <div className="mt-2 flex shrink-0 gap-1.5" aria-hidden="true">{stages.map((stage) => <p key={stage.label} className="type-number-sm min-w-0 text-muted-foreground" style={{ flexGrow: stage.value, flexBasis: 0 }}>{percentage(stage.value, total)}</p>)}</div>
    <div className="mt-4 flex flex-col gap-2">{stages.map((stage) => <div key={stage.label} className="flex items-center gap-2"><span className={cn("size-2.5 shrink-0 rounded-sm", TONES[stage.tone])} aria-hidden="true" /><span className="type-small min-w-0 flex-1 truncate text-muted-foreground">{stage.label}</span><span className="type-number-sm text-foreground">{stage.value.toLocaleString()}</span></div>)}</div>
    <ChartSource className="mt-4" />
  </figure>;
}

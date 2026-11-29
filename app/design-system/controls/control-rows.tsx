"use client";

import * as React from "react";
import { BellIcon, SearchIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Icon } from "@/components/ui/icon";
import { Input, type ControlSize } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

/* Every control of one size, side by side, and what each one measures in the
   browser: height, corner and text. A row passes when every control in it
   has the same three. The control that carries the box is marked with
   `data-probe`, the element that carries the text with `data-probe-text`. */

const SETS = ["Origins", "Tides", "Ember"];

type Row = {
  size: ControlSize;
  label: string;
  height: number;
  /** Toggle, ToggleGroup and Tabs come in sm / default / lg only. */
  toggles: boolean;
  tabs: boolean;
  /** The 28 badge (Badge lg) sits on the xs row. */
  badge: boolean;
};

const ROWS: Row[] = [
  { size: "xs", label: "xs", height: 28, toggles: false, tabs: false, badge: true },
  { size: "sm", label: "sm", height: 32, toggles: true, tabs: false, badge: false },
  { size: "default", label: "default", height: 40, toggles: true, tabs: true, badge: false },
  { size: "lg", label: "lg", height: 44, toggles: true, tabs: false, badge: false },
  { size: "xl", label: "xl", height: 48, toggles: false, tabs: false, badge: false },
];

const ICON_SIZE = {
  xs: "icon-xs",
  sm: "icon-sm",
  default: "icon",
  lg: "icon-lg",
  xl: "icon-xl",
} as const;

type Reading = { name: string; height: number; radius: number; font: string };

function read(probe: HTMLElement): Reading {
  // A probe can name the slot that draws its box (a combobox's input sits
  // inside the input group that is the visible field).
  const boxEl =
    (probe.dataset.probeBox
      ? (probe.closest(`[data-slot="${probe.dataset.probeBox}"]`) as HTMLElement | null)
      : null) ?? probe;
  const box = boxEl.getBoundingClientRect();
  const style = getComputedStyle(boxEl);
  const textEl =
    (probe.querySelector("[data-probe-text]") as HTMLElement | null) ??
    (probe.matches("[data-probe-text]") ? probe : null) ??
    probe;
  const text = getComputedStyle(textEl);
  return {
    name: probe.dataset.probe ?? "?",
    height: Math.round(box.height * 10) / 10,
    radius: Math.round(parseFloat(style.borderTopLeftRadius) * 10) / 10,
    font: `${parseFloat(text.fontSize)}/${parseFloat(text.lineHeight)} · ${text.fontWeight}`,
  };
}

function useReadings(ref: React.RefObject<HTMLElement | null>) {
  const [readings, setReadings] = React.useState<Reading[] | null>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () =>
      setReadings([...el.querySelectorAll<HTMLElement>("[data-probe]")].map(read));
    measure();
    // Fonts settling, the theme switching or the row resizing all change the
    // numbers; each is one read, after layout, of a handful of boxes.
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    for (const probe of el.querySelectorAll("[data-probe]")) observer.observe(probe);
    document.fonts?.ready.then(measure);
    const theme = new MutationObserver(measure);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      observer.disconnect();
      theme.disconnect();
    };
  }, [ref]);
  return readings;
}

function same(values: (string | number)[]) {
  return values.every((v) => v === values[0]);
}

function ControlRow({ row }: { row: Row }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const readings = useReadings(ref);
  const ok =
    readings &&
    readings.length > 0 &&
    same(readings.map((r) => r.height)) &&
    same(readings.map((r) => r.radius)) &&
    same(readings.filter((r) => r.name !== "Badge").map((r) => r.font));

  return (
    <section className="flex flex-col gap-4 rounded-xl bg-muted p-5" aria-label={`${row.label} controls`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="type-h5 text-foreground">
          {row.label} <span className="type-small text-muted-foreground">· {row.height} tall</span>
        </p>
        <Badge variant={ok ? "success" : readings ? "destructive" : "secondary"} dot>
          {ok ? "Matched" : readings ? "Mismatch" : "Measuring"}
        </Badge>
      </div>

      {/* One line, never wrapped: the point is that they line up. It scrolls
          inside itself when the column is narrower than the row. */}
      <div
        ref={ref}
        role="group"
        aria-label={`${row.label} controls side by side`}
        tabIndex={0}
        className="flex flex-nowrap items-center gap-3 overflow-x-auto rounded-lg bg-background p-4 scrollbar-thin focus-ring-inset *:shrink-0"
      >
        <Button size={row.size} data-probe="Button">
          <Icon icon={BellIcon} />
          Notify me
        </Button>
        <Button size={row.size} variant="secondary" data-probe="Secondary">
          Secondary
        </Button>
        <Button size={row.size} variant="outline" data-probe="Outline">
          Outline
        </Button>
        <Button size={ICON_SIZE[row.size]} variant="ghost" aria-label="Alerts" data-probe="Icon">
          <Icon icon={BellIcon} />
        </Button>
        <Input size={row.size} className="w-40" placeholder="Input" aria-label="Input" data-probe="Input" data-probe-text />
        <Select defaultValue="tides">
            <SelectTrigger size={row.size} className="w-40" aria-label="Select" data-probe="Select" data-probe-text>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SETS.map((s) => (
                <SelectItem key={s} value={s.toLowerCase()}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        <NativeSelect size={row.size} aria-label="Native select" data-probe="Native select" data-probe-text>
          {SETS.map((s) => (
            <NativeSelectOption key={s} value={s}>
              {s}
            </NativeSelectOption>
          ))}
        </NativeSelect>
        <InputGroup size={row.size} className="w-48" data-probe="Input group">
          <InputGroupAddon>
            <Icon icon={SearchIcon} />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search" aria-label="Search" data-probe-text />
        </InputGroup>
        <Combobox items={SETS}>
          <ComboboxInput
            size={row.size}
            placeholder="Combobox"
            aria-label="Combobox"
            className="w-48"
            data-probe="Combobox"
            data-probe-box="input-group"
            data-probe-text
          />
          <ComboboxContent>
            <ComboboxEmpty>No matching set.</ComboboxEmpty>
            <ComboboxList>
              {SETS.map((s) => (
                <ComboboxItem key={s} value={s}>
                  {s}
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        {row.toggles && (
          <>
            <Toggle
              size={row.size === "default" ? "default" : (row.size as "sm" | "lg")}
              aria-label="Bold"
              data-probe="Toggle"
            >
              Bold
            </Toggle>
            <ToggleGroup
              type="single"
              size={row.size === "default" ? "default" : (row.size as "sm" | "lg")}
              defaultValue="day"
              aria-label="Range"
              data-probe="Toggle group"
            >
              <ToggleGroupItem value="day" data-probe-text>
                Day
              </ToggleGroupItem>
              <ToggleGroupItem value="week">Week</ToggleGroupItem>
            </ToggleGroup>
          </>
        )}
        {row.tabs && (
          <Tabs defaultValue="all" className="w-fit">
            <TabsList data-probe="Tabs">
              <TabsTrigger value="all" data-probe-text>
                All
              </TabsTrigger>
              <TabsTrigger value="mine">Mine</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
        {row.badge && (
          <Badge size="lg" data-probe="Badge">
            Badge
          </Badge>
        )}
      </div>

      {readings && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Control</TableHead>
              <TableHead className="text-end">Height</TableHead>
              <TableHead className="text-end">Corner</TableHead>
              <TableHead className="text-end">Text</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {readings.map((r, i) => (
              <TableRow key={`${r.name}-${i}`}>
                <TableCell>{r.name}</TableCell>
                <TableCell className="tabular text-end">{r.height}</TableCell>
                <TableCell className="tabular text-end">{r.radius}</TableCell>
                <TableCell className="tabular text-end text-muted-foreground">{r.font}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  );
}

export function ControlRows() {
  return (
    <div className="flex flex-col gap-4">
      {ROWS.map((row) => (
        <ControlRow key={row.size} row={row} />
      ))}
    </div>
  );
}

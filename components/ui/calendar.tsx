"use client"

import * as React from "react"
import {
  DayPicker,
  Nav as DayPickerNav,
  getDefaultClassNames,
  type DayButton,
} from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"

function calendarDayKey(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

// Pure and the same every call: read once, not once per day cell per render.
const DEFAULT_CLASS_NAMES = getDefaultClassNames()

// The day picker's slots, defined once at module scope. Written inline in
// `components` they were new component types on every render, so React
// unmounted and rebuilt the whole month each time the calendar re-rendered.
type DayPickerComponents = NonNullable<React.ComponentProps<typeof DayPicker>["components"]>

const CalendarRoot: DayPickerComponents["Root"] = ({ className, rootRef, ...props }) => (
  <div data-slot="calendar" ref={rootRef} className={className} {...props} />
)

// role="none": a named nav landmark here would duplicate; the buttons carry their own names.
const CalendarNav: DayPickerComponents["Nav"] = (navProps) => (
  <DayPickerNav {...navProps} role="none" aria-label={undefined} />
)

const CalendarChevron: DayPickerComponents["Chevron"] = ({ className, orientation }) => {
  if (orientation === "left") return <Icon icon={ChevronLeftIcon} className={className} />
  if (orientation === "right") return <Icon icon={ChevronRightIcon} className={className} />
  return <Icon icon={ChevronDownIcon} size="sm" className={className} />
}

const CalendarWeekNumber: DayPickerComponents["WeekNumber"] = ({ children, ...props }) => (
  <td {...props}>
    <div className="flex size-(--cell-size) items-center justify-center text-center">
      {children}
    </div>
  </td>
)

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {

  // An icon-only optical md button: a 32px square, the cell size, cornered
  // like a cell (the button's own `disabled-dim` covers the inert end).
  const navButton = cn(
    buttonVariants({ variant: buttonVariant, size: "icon-sm" }),
    "rounded-(--cell-radius) select-none"
  )

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        // Concentric: the corner cells and the nav buttons sit `p-2` in from
        // the calendar's corner, so their radius is its radius minus that.
        // Flush in a popover the corner is the popover's (xl); in a card it is
        // the card's own inner radius.
        "group/calendar rounded-(--calendar-r) bg-background p-2 [--calendar-r:var(--radius-xl)] [--cell-radius:max(0px,calc(var(--calendar-r)-var(--spacing)*2))] [--cell-size:--spacing(8)] in-data-[slot=card-content]:bg-transparent in-data-[slot=card-content]:[--calendar-r:var(--inner-r,var(--radius-xl))] in-data-[slot=popover-content]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      )}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code ?? "en-US", { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", DEFAULT_CLASS_NAMES.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          DEFAULT_CLASS_NAMES.months
        ),
        month: cn("flex w-full flex-col gap-4", DEFAULT_CLASS_NAMES.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between",
          DEFAULT_CLASS_NAMES.nav
        ),
        button_previous: cn(navButton, DEFAULT_CLASS_NAMES.button_previous),
        button_next: cn(navButton, DEFAULT_CLASS_NAMES.button_next),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          DEFAULT_CLASS_NAMES.month_caption
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 type-nav",
          DEFAULT_CLASS_NAMES.dropdowns
        ),
        dropdown_root: cn(
          "relative rounded-(--cell-radius)",
          DEFAULT_CLASS_NAMES.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 bg-popover opacity-0",
          DEFAULT_CLASS_NAMES.dropdown
        ),
        caption_label: cn(
          "select-none",
          captionLayout === "label"
            ? "type-nav"
            : // The dropdown's face: an optical md box (32, the cell), so the
              // chevron sits as far from the edge as from the month name.
              "optical optical-md flex items-center rounded-(--cell-radius) type-nav *:[svg]:text-muted-foreground",
          DEFAULT_CLASS_NAMES.caption_label
        ),
        month_grid: cn("w-full border-collapse", DEFAULT_CLASS_NAMES.month_grid),
        weekdays: cn("flex", DEFAULT_CLASS_NAMES.weekdays),
        weekday: cn(
          "flex-1 rounded-(--cell-radius) type-xsmall text-muted-foreground select-none",
          DEFAULT_CLASS_NAMES.weekday
        ),
        week: cn("mt-1 flex w-full", DEFAULT_CLASS_NAMES.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          DEFAULT_CLASS_NAMES.week_number_header
        ),
        week_number: cn(
          "type-xsmall text-muted-foreground select-none",
          DEFAULT_CLASS_NAMES.week_number
        ),
        day: cn(
          "group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-e-(--cell-radius)",
          props.showWeekNumber
            ? "[&:nth-child(2)[data-selected=true]_button]:rounded-s-(--cell-radius)"
            : "[&:first-child[data-selected=true]_button]:rounded-s-(--cell-radius)",
          DEFAULT_CLASS_NAMES.day
        ),
        range_start: cn(
          "relative isolate z-0 rounded-s-(--cell-radius) bg-muted after:absolute after:inset-y-0 after:end-0 after:w-4 after:bg-muted",
          DEFAULT_CLASS_NAMES.range_start
        ),
        range_middle: cn("rounded-none", DEFAULT_CLASS_NAMES.range_middle),
        range_end: cn(
          "relative isolate z-0 rounded-e-(--cell-radius) bg-muted after:absolute after:inset-y-0 after:start-0 after:w-4 after:bg-muted",
          DEFAULT_CLASS_NAMES.range_end
        ),
        today: cn(
          "rounded-(--cell-radius) bg-muted text-foreground data-[selected=true]:rounded-none",
          DEFAULT_CLASS_NAMES.today
        ),
        outside: cn(
          "text-muted-foreground aria-selected:text-muted-foreground",
          DEFAULT_CLASS_NAMES.outside
        ),
        // The day button dims itself (`disabled-dim`); dimming the cell too
        // would stack to 16%.
        disabled: cn(
          "text-muted-foreground",
          DEFAULT_CLASS_NAMES.disabled
        ),
        hidden: cn("invisible", DEFAULT_CLASS_NAMES.hidden),
        ...classNames,
      }}
      components={{
        Root: CalendarRoot,
        Nav: CalendarNav,
        Chevron: CalendarChevron,
        DayButton: CalendarDayButton,
        WeekNumber: CalendarWeekNumber,
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  // A day is a grid cell, not an icon-and-label shape: its box is the cell
  // (`--cell-size`, square), so it is a plain button rather than an optical one.
  return (
    <button
      ref={ref}
      type="button"
      data-day={calendarDayKey(day.date)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "relative isolate z-10 flex aspect-square w-full min-w-(--cell-size) flex-col items-center justify-center gap-1 rounded-(--cell-radius) border-0 bg-transparent type-small tabular text-foreground transition-colors duration-fast ease-enter select-none hover:bg-accent active:bg-accent focus-ring disabled-dim group-data-[focused=true]/day:z-10 data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-e-(--cell-radius) data-[range-end=true]:bg-action data-[range-end=true]:text-action-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-muted data-[range-middle=true]:text-foreground data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-s-(--cell-radius) data-[range-start=true]:bg-action data-[range-start=true]:text-action-foreground data-[selected-single=true]:bg-action data-[selected-single=true]:text-action-foreground [&>span]:text-muted-foreground",
        DEFAULT_CLASS_NAMES.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }

import { CircleAlert, SearchX, SlidersHorizontal } from "lucide-react";

import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Icon } from "@/components/ui/icon";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Meta, Row, StateCell, StateGrid } from "@/components/ds/kit";

import { meta } from "./meta";

const RARITIES = ["Rare", "Epic", "Legendary", "Mythic"];

// One filter sheet, frozen in a state: the description and the footer are the
// parts that wait on the result count, so they are the parts that change.
function FilterSheetState({
  description,
  notice,
  footer,
}: {
  description: React.ReactNode;
  notice?: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          <Icon icon={SlidersHorizontal} size="sm" tone="inherit" />
          Filters
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filter packs</SheetTitle>
          <SheetDescription asChild>{description}</SheetDescription>
        </SheetHeader>
        <SheetBody className="space-y-6">
          {notice}
          <div>
            <p className="type-small mb-4 text-muted-foreground">Rarity floor</p>
            <div className="space-y-3">
              {RARITIES.map((r) => (
                <Label key={r} className="gap-3 type-small text-muted-foreground">
                  <Checkbox defaultChecked={r === "Mythic"} /> {r}
                </Label>
              ))}
            </div>
          </div>
        </SheetBody>
        <SheetFooter>{footer}</SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export const spec: ComponentDocSpec = {
  name: "sheet",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "Slides in from an edge. The filter panel on the marketplace becomes a sheet below 1200px, and the account panel uses it on every size.",
      render: (
        <Row className="justify-center">
          <div className="flex w-full max-w-md items-center justify-between gap-4">
            <p className="type-small text-muted-foreground">184 packs · sorted by newest</p>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">
                <Icon icon={SlidersHorizontal} size="sm" tone="inherit" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader icon={<Icon icon={SlidersHorizontal} size="lg" tone="subtle" />}>
                <SheetTitle>Filter packs</SheetTitle>
                <SheetDescription>184 packs match your current filters.</SheetDescription>
              </SheetHeader>
              <SheetBody className="space-y-8">
                <div>
                  <p className="type-small mb-4 text-muted-foreground">Price range</p>
                  <Slider
                    defaultValue={[10, 240]}
                    max={500}
                    step={5}
                    thumbLabels={["Minimum price", "Maximum price"]}
                  />
                </div>
                <div>
                  <p className="type-small mb-4 text-muted-foreground">Rarity floor</p>
                  <div className="space-y-3">
                    {["Rare", "Epic", "Legendary", "Mythic"].map((r) => (
                      <Label
                        key={r}
                        className="gap-3 type-small text-muted-foreground"
                      >
                        <Checkbox /> {r}
                      </Label>
                    ))}
                  </div>
                </div>
              </SheetBody>
              <SheetFooter>
                <Button>Apply filters</Button>
                <SheetClose asChild>
                  <Button variant="ghost">Reset and close</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
          </div>
        </Row>
      ),
      source: `<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">Filters</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader icon={<Icon icon={SlidersHorizontal} size="lg" tone="subtle" />}>
      <SheetTitle>Filter packs</SheetTitle>
      <SheetDescription>184 packs match your current filters.</SheetDescription>
    </SheetHeader>
    <SheetBody>{/* the only zone that scrolls */}</SheetBody>
    <SheetFooter>
      <Button>Apply filters</Button>
      <SheetClose asChild>
        <Button variant="ghost">Reset and close</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "Put content in SheetBody, not directly between the header and footer: SheetBody is min-h-0 flex-1 overflow-y-auto, and dropping raw children between the bands means they will not scroll and can push the footer's actions off the bottom of the screen.",
      language: "tsx",
      code: `import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function FilterSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Filters</Button>
      </SheetTrigger>
      <SheetContent side="end">
        <SheetHeader>
          <SheetTitle>Filter packs</SheetTitle>
          <SheetDescription>184 packs match your current filters.</SheetDescription>
        </SheetHeader>
        <SheetBody>{/* long filter controls */}</SheetBody>
        <SheetFooter>
          <Button>Apply filters</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}`,
    },
    {
      kind: "showcase",
      id: "variants",
      title: "Variants",
      description:
        "side controls which edge the sheet slides from: top, bottom, or the logical start and end, which follow the writing direction (start is the left edge in English and the right edge under RTL). The physical left and right are kept for an edge that must not mirror. Side sheets cap at sm:max-w-sm; top and bottom span the full width and size to their content.",
      label: "side",
      render: (
        <Row>
          {(["top", "end", "bottom", "start"] as const).map((side) => {
            const name = side.charAt(0).toUpperCase() + side.slice(1);
            return (
            <Sheet key={side}>
              <SheetTrigger asChild>
                <Button variant="outline">{name}</Button>
              </SheetTrigger>
              <SheetContent side={side}>
                <SheetHeader>
                  <SheetTitle>{name} sheet</SheetTitle>
                  <SheetDescription>side=&quot;{side}&quot;</SheetDescription>
                </SheetHeader>
                <SheetBody>
                  <p className="type-small text-muted-foreground">
                    Content goes here, in SheetBody.
                  </p>
                </SheetBody>
                <SheetFooter>
                  <SheetClose asChild>
                    <Button variant="ghost">Close</Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
            );
          })}
        </Row>
      ),
      source: `<SheetContent side="start">…</SheetContent>
<SheetContent side="end">…</SheetContent>
<SheetContent side="top">…</SheetContent>
<SheetContent side="bottom">…</SheetContent>`,
    },
    {
      kind: "showcase",
      id: "states",
      title: "States",
      description:
        "The filter sheet waits on one thing: the count of packs the filters match. While it recounts, the count is a Skeleton of its own line and Apply carries the loading; when nothing matches, the sheet says so and names the filter to loosen; when the count fails, the filters are kept and the retry is the button already under the reader's thumb. Each trigger opens one of them.",
      label: "Filter packs: counting · no matches · error",
      render: (
        <StateGrid cols={3}>
          <StateCell label="loading" note="Count skeleton, Apply loading">
            <FilterSheetState
              description={
                <p aria-busy="true">
                  <Skeleton as="span" className="w-fit">
                    <span className="invisible">184 packs match your current filters.</span>
                  </Skeleton>
                  <span className="sr-only">Counting matching packs</span>
                </p>
              }
              footer={
                <>
                  <Button loading>Apply filters</Button>
                  <Button variant="ghost" disabled>
                    Reset and close
                  </Button>
                </>
              }
            />
          </StateCell>
          <StateCell label="empty" note="Names the filter to loosen">
            <FilterSheetState
              description={<p>No packs match your current filters.</p>}
              notice={
                <Alert>
                  <Icon icon={SearchX} size="md" tone="inherit" />
                  <AlertTitle>Nothing at Mythic in this price range</AlertTitle>
                  <AlertDescription>Lower the rarity floor or widen the price range.</AlertDescription>
                </Alert>
              }
              footer={
                <>
                  <Button disabled>Apply filters</Button>
                  <Button variant="ghost">Reset filters</Button>
                </>
              }
            />
          </StateCell>
          <StateCell label="error" note="Filters kept, retry in place">
            <FilterSheetState
              description={<p>184 packs matched before this change.</p>}
              notice={
                <Alert variant="destructive">
                  <Icon icon={CircleAlert} size="md" tone="inherit" />
                  <AlertTitle>Couldn&rsquo;t update the count</AlertTitle>
                  <AlertDescription>Your filters are kept. Try again in a moment.</AlertDescription>
                </Alert>
              }
              footer={
                <>
                  <Button>Try again</Button>
                  <SheetClose asChild>
                    <Button variant="ghost">Close</Button>
                  </SheetClose>
                </>
              }
            />
          </StateCell>
        </StateGrid>
      ),
      source: `// loading — the count keeps its line box; Apply carries the wait
<SheetDescription asChild>
  <p aria-busy="true">
    <Skeleton as="span" className="w-fit">
      <span className="invisible">184 packs match your current filters.</span>
    </Skeleton>
    <span className="sr-only">Counting matching packs</span>
  </p>
</SheetDescription>
<SheetFooter>
  <Button loading>Apply filters</Button>
  <Button variant="ghost" disabled>Reset and close</Button>
</SheetFooter>

// empty — say which filter to loosen
<Alert>
  <Icon icon={SearchX} size="md" tone="inherit" />
  <AlertTitle>Nothing at Mythic in this price range</AlertTitle>
  <AlertDescription>Lower the rarity floor or widen the price range.</AlertDescription>
</Alert>

// error — keep the filters, offer the retry
<Alert variant="destructive">
  <Icon icon={CircleAlert} size="md" tone="inherit" />
  <AlertTitle>Couldn't update the count</AlertTitle>
  <AlertDescription>Your filters are kept. Try again in a moment.</AlertDescription>
</Alert>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      blocks: [
        {
          label: "Sheet / SheetTrigger / SheetClose",
          body: (
            <Meta
              items={[
                {
                  k: "Sheet",
                  v: "Forwards every prop to Radix DialogPrimitive.Root (Sheet is built on the same Dialog primitive as Dialog itself, not a distinct Radix package): open, onOpenChange, defaultOpen, modal.",
                },
                { k: "SheetTrigger", v: "Radix DialogPrimitive.Trigger. Pass asChild to use an existing element as the trigger." },
                { k: "SheetClose", v: "Radix DialogPrimitive.Close. asChild lets any element dismiss the sheet on click." },
              ]}
            />
          ),
        },
        {
          label: "SheetContent",
          body: (
            <Meta
              items={[
                { k: "side", v: "\"top\" · \"bottom\" · \"start\" · \"end\" · \"left\" · \"right\". Default: \"right\". start and end are logical (start-0 / end-0, rounded on the inner edge) and mirror under RTL; prefer them to left and right, which stay physical." },
                {
                  k: "showCloseButton",
                  v: "boolean. Default: true. The ✕ is a ghost Button size=\"icon-sm\" (a 32px optical square) pinned top-3 end-3 (the inline end, so it moves to the left under RTL) with a radius concentric to the sheet's corner and a widened ::after hit area. false removes it and the header's end reserve with it.",
                },
                {
                  k: "...props",
                  v: "Every Radix DialogPrimitive.Content prop (onOpenAutoFocus, onEscapeKeyDown, onPointerDownOutside, forceMount, etc.), forwarded directly.",
                },
              ]}
            />
          ),
        },
        {
          label: "SheetHeader / SheetBody / SheetFooter",
          body: (
            <Meta
              items={[
                {
                  k: "SheetHeader",
                  v: "React.ComponentProps<\"div\"> plus icon?: ReactNode. A muted band with no border (the same header Dialog uses): an optical-row at optical-lg, title in type-h4, shrink-0 so it stays put while the body scrolls, and pe-14 reserved at the end for the close button when it is shown. icon is a leading glyph (glyph-lg, 20px) centred on the title's first line and set as far from the edge as from the text, however the title wraps: the Preview's Filters sheet passes one.",
                },
                {
                  k: "SheetBody",
                  v: "React.ComponentProps<\"div\">. min-h-0 flex-1 overflow-y-auto p-(--px): the only zone that scrolls, inset by the header title's optical --px (set on the panel with optical-vars optical-lg at the h4 size), so body text and the title share one edge. min-h-0 is load-bearing: a flex child's default min-height: auto refuses to shrink below its content, so flex-1 overflow-y-auto alone still grows the column and pushes the footer off-screen.",
                },
                {
                  k: "SheetFooter",
                  v: "React.ComponentProps<\"div\">. A muted optical-band pinned to the bottom (mt-auto shrink-0): the same --py on every side and between its buttons, stacked flex-col. No border; pass buttons at their own sizes, no padding.",
                },
              ]}
            />
          ),
        },
        {
          label: "SheetTitle / SheetDescription",
          body: (
            <Meta
              items={[
                { k: "SheetTitle", v: "Radix DialogPrimitive.Title. Required for the same reason as DialogTitle: it supplies aria-labelledby, and is needed even when visually redundant with a heading already on the page." },
                { k: "SheetDescription", v: "Radix DialogPrimitive.Description. Supplies aria-describedby when present." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description:
        "Built on the same Radix DialogPrimitive as Dialog, so it carries the identical modal semantics: a focus trap, restored focus on close, and the trigger/title/description ARIA wiring.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Role", v: "role=\"dialog\" (Radix default) with aria-modal=\"true\"." },
                {
                  k: "Accessible name / description",
                  v: "aria-labelledby / aria-describedby, pointed at SheetTitle and SheetDescription automatically. SheetTitle is required even when a heading elsewhere on the sheet makes it visually redundant.",
                },
                {
                  k: "Focus management",
                  v: "On open, focus moves into the content; it is trapped there while open and returns to the trigger on close: identical to Dialog.",
                },
                {
                  k: "Dismissal",
                  v: "Escape, a click on the overlay, and a click outside the content all close the sheet by default, plus any explicit SheetClose control.",
                },
                {
                  k: "Background inertness",
                  v: "The rest of the page is marked inert to assistive tech while the sheet is open.",
                },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "keyboard",
      title: "Keyboard",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Enter / Space", v: "Activates the trigger, opening the sheet." },
                { k: "Tab / Shift+Tab", v: "Cycles focus among the sheet's own focusable elements only, including anything scrolled out of view inside SheetBody." },
                { k: "Escape", v: "Closes the sheet and returns focus to the trigger." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "responsive",
      title: "Responsive",
      description: "side=\"left\" and side=\"right\" genuinely change width by viewport.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Below the sm breakpoint (640px)", v: "A side sheet (start, end, left or right) is w-3/4: it takes three quarters of the viewport width, so a sliver of the page stays visible behind it." },
                { k: "sm and above", v: "Capped at sm:max-w-sm and no longer tied to a fraction of the viewport." },
                { k: "side=\"top\" / side=\"bottom\"", v: "Always full width (inset-x-0); height is intrinsic to content rather than viewport-relative." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "source",
      title: "Source",
      blocks: [
        { body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} /> },
      ],
    },
  ],
};

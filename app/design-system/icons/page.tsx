import { Heart, PackageOpen, Search, Trash2 } from "lucide-react";

import {
  Code,
  DoDont,
  DsPageHeader,
  DsSection,
  Meta,
  Note,
  PageFootNav,
  Panel,
} from "@/components/ds/kit";
import { CodeBlock } from "@/components/ds/code-block";
import { Button } from "@/components/ui/button";
import {
  Icon,
  ICON_SIZES,
  ICON_TONES,
  type IconSize,
  type IconTone,
} from "@/components/ui/icon";
import { ICON_COUNT, ICON_GROUPS } from "@/lib/ds/icons";

const sizeUse: Record<IconSize, string> = {
  xs: "Inline markers inside badges, the copy button on code.",
  sm: "Beside 14px text. Inside badges, chips and small buttons.",
  md: "The default. Inside standard buttons, rows and inputs.",
  lg: "Navigation items, large buttons, fact tiles.",
  xl: "Empty states and section marks.",
  "2xl": "An empty state's mark.",
  "3xl": "An error page's mark.",
};

/* The tones the reading system uses: grey first, the accent, and the three
   signal hues. A tone the component still accepts but the system no longer
   uses is not shown. */
const TONES: { tone: string; use: string }[] = [
  { tone: "default", use: "Primary text weight." },
  { tone: "muted", use: "Beside body copy. The most common." },
  { tone: "action", use: "The accent: selected, active, the thing you chose." },
  { tone: "success", use: "Done, published, better." },
  { tone: "warning", use: "Alert: held, needs a look." },
  { tone: "error", use: "Harm, failed, destructive." },
  { tone: "inherit", use: "Takes the parent colour. The default inside buttons." },
];
const toneList = TONES.filter(({ tone }) => tone in ICON_TONES) as {
  tone: IconTone;
  use: string;
}[];

const USAGE = `import { Icon } from "@/components/ui/icon"
import { PackageOpen } from "lucide-react"

// Decorative: the text beside it already says "Open", so the glyph is hidden.
<Icon icon={PackageOpen} size="md" tone="inherit" />

// Meaningful: an icon-only control, so it carries a name.
<Icon icon={Heart} size="lg" tone="action" label="Add to favourites" />`;

export default function IconsPage() {
  return (
    <>
      <DsPageHeader
        eyebrow="Foundations"
        title="Icons"
        blurb="Lucide, through one Icon component that fixes the size, the tone and the accessible name of every glyph."
        meta={[
          { k: "Set", v: "Lucide" },
          { k: "Sizes", v: "12 to 40" },
          { k: "Glyphs", v: String(ICON_COUNT) },
        ]}
      />

      <DsSection
        id="component"
        toc="The Icon component"
        title="Every glyph goes through one component"
        description="Lucide is never imported straight into a screen. The component asks for a size, a tone and an accessibility decision on every instance."
      >
        <CodeBlock code={USAGE} language="tsx" />
        <Meta
          className="mt-4"
          items={[
            { k: "icon", v: "A Lucide icon component. Required." },
            { k: "size", v: "xs 12 · sm 14 · md 16 · lg 20 · xl 24 · 2xl 32 · 3xl 40. Default md." },
            { k: "tone", v: "A token colour, or inherit. Default inherit, which is right inside buttons." },
            { k: "label", v: "The accessible name. Give it when the icon carries meaning alone; without it the icon is hidden from assistive tech." },
          ]}
        />
        <Note title="Stroke scales with the box" className="mt-4">
          Lucide is drawn on a 24px grid for a 2px stroke. The component adjusts the stroke with the size, so a 12px icon and a 40px icon carry the same optical weight.
        </Note>
      </DsSection>

      <DsSection
        id="sizes"
        toc="Sizes"
        title="Seven sizes, each paired with a type role"
        description="An icon sits beside text, so each step exists to match one."
      >
        <Panel label="The ladder">
          <div className="flex flex-wrap items-end gap-8">
            {(Object.keys(ICON_SIZES) as IconSize[]).map((s) => (
              <div key={s} className="text-center">
                <div className="grid h-14 place-items-center">
                  <Icon icon={PackageOpen} size={s} tone="muted" />
                </div>
                <p className="type-nav mt-2 text-foreground">{s}</p>
                <p className="type-xsmall mt-1 text-muted-foreground">{ICON_SIZES[s]}px</p>
              </div>
            ))}
          </div>
        </Panel>
        <Meta
          className="mt-4"
          items={(Object.keys(ICON_SIZES) as IconSize[]).map((s) => ({
            k: `${s} · ${ICON_SIZES[s]}px`,
            v: sizeUse[s],
          }))}
        />
      </DsSection>

      <DsSection
        id="tones"
        toc="Tones"
        title="Icons are grey unless they carry a signal"
        description="Every tone is a token. The accent marks the thing you chose; green, amber and red mark a state."
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {toneList.map(({ tone, use }) => (
            <div key={tone} className="flex items-center gap-3 rounded-lg bg-muted px-4 py-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-background">
                <Icon icon={Search} size="lg" tone={tone} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="type-nav text-foreground">{tone}</span>
                <span className="type-small text-muted-foreground">{use}</span>
              </span>
            </div>
          ))}
        </div>
      </DsSection>

      <DsSection
        id="in-context"
        toc="In controls"
        title="Inside a control, an icon takes the control's colour"
        description="With tone inherit, the glyph follows the button through hover, disabled and pressed."
      >
        <Panel label="Pairings">
          <div className="flex flex-wrap gap-3">
            <Button>
              <Icon icon={PackageOpen} size="sm" tone="inherit" />
              Open
            </Button>
            <Button variant="secondary">
              <Icon icon={Heart} size="sm" tone="inherit" />
              Favourite
            </Button>
            <Button variant="ghost">
              <Icon icon={Search} size="sm" tone="inherit" />
              Search
            </Button>
            <Button variant="destructive">
              <Icon icon={Trash2} size="sm" tone="inherit" />
              Remove
            </Button>
            <Button variant="ghost" size="icon" aria-label="Add to favourites">
              <Icon icon={Heart} size="md" tone="inherit" />
            </Button>
          </div>
        </Panel>
      </DsSection>

      <DsSection
        id="set"
        toc="The set"
        title={`${ICON_COUNT} glyphs, each with one meaning`}
        description="The same glyph never means two things. These are the ones the product uses."
      >
        <div className="flex flex-col gap-4">
          {ICON_GROUPS.map((g) => (
            <Panel key={g.id} label={g.title} note={`${g.icons.length} glyphs`}>
              <p className="type-small mb-5 text-muted-foreground">{g.blurb}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {g.icons.map((entry) => (
                  <div key={entry.name} className="flex items-center gap-3 rounded-lg bg-muted p-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-md bg-background">
                      <Icon icon={entry.icon} size="lg" tone="muted" />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="type-nav truncate text-foreground">{entry.name}</span>
                      <span className="type-small text-muted-foreground">{entry.use}</span>
                    </span>
                  </div>
                ))}
              </div>
            </Panel>
          ))}
        </div>
      </DsSection>

      <DsSection id="rules" toc="Do and don't" title="One set, one component, one meaning per glyph">
        <DoDont
          dos={[
            "Render every Lucide glyph through Icon.",
            "Give every icon-only control a label. It becomes the accessible name.",
            "Use tone inherit inside buttons.",
            "Keep one meaning per glyph.",
          ]}
          donts={[
            "Render a Lucide glyph directly in a screen.",
            "Mix icon sets or use emoji as interface.",
            "Label a decorative icon. A screen reader would say it twice.",
            "Use Trash2 or Ban for anything that is not destructive.",
          ]}
        />
        <Note className="mt-4">
          The set is defined in <Code>lib/ds/icons.ts</Code>. A new glyph is added there with its one meaning.
        </Note>
      </DsSection>

      <PageFootNav groupId="foundations" slug="icons" />
    </>
  );
}

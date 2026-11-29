import {
  Code,
  DoDont,
  DsPageHeader,
  DsSection,
  Meta,
  PageFootNav,
  Tile,
} from "@/components/ds/kit";
import { SpacingStep } from "@/components/ds/token-swatch";

import { OpticalSpecimen } from "./optical-specimen";
import { OpticalUtilities } from "./optical-utilities";

const SPACING = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 24];

const LEVELS = [
  { k: "96 · between sections", v: "pt-(--gap-section). Every section of a page starts this far below the last." },
  { k: "20 · between paragraphs", v: "gap-5. Paragraphs, a heading and its body, the parts of a section." },
  { k: "8 · inside a group", v: "gap-2. Rows of a list, tiles of a grid, a label and its value." },
];

const RADII = [
  { name: "sm", px: "6", cls: "rounded-sm", use: "Inline code, a swatch, a small key" },
  { name: "md", px: "8", cls: "rounded-md", use: "Nav items, menu items, icon buttons" },
  { name: "lg", px: "10", cls: "rounded-lg", use: "Rows, inputs, tiles inside a surface" },
  { name: "xl", px: "14", cls: "rounded-xl", use: "Surfaces, callouts, code, the pager" },
  { name: "2xl", px: "18", cls: "rounded-2xl", use: "Figures, dialogs, nodes" },
  { name: "full", px: "", cls: "rounded-full", use: "A disc: an avatar, a dot. A padded pill takes optical-rounded, its real half-height" },
];

export default function SpacingPage() {
  return (
    <>
      <DsPageHeader
        eyebrow="Foundations"
        title="Spacing and layout"
        blurb="A 4px base. Space grows with the level of the group, corners grow with the size of the surface, and the app shell keeps one reading column."
        meta={[
          { k: "Base", v: "4px" },
          { k: "Section", v: "96" },
          { k: "Radius", v: "6 to 18, pills by height" },
          { k: "Column", v: "704" },
        ]}
      />

      <DsSection
        id="scale"
        toc="Spacing scale"
        title="Every gap is a multiple of 4"
        description="The class number is the pixel value divided by four, so gap-5 is 20 and pt-24 is 96."
      >
        <div className="flex flex-col gap-1.5">
          {SPACING.map((step) => (
            <div key={step} className="grid grid-cols-[4.5rem_3.5rem_minmax(0,1fr)] items-center gap-4">
              <span className="type-xsmall text-foreground">space-{step}</span>
              <SpacingStep steps={step} className="text-muted-foreground" />
              <span
                className="anim-grow-x block h-3 rounded-sm bg-action-ink"
                style={{ width: `calc(var(--spacing) * ${step})`, "--enter-stage": step } as React.CSSProperties}
              />
            </div>
          ))}
        </div>
      </DsSection>

      <DsSection
        id="levels"
        toc="Levels"
        title="Space grows with the level of the group"
        description="Groups are made with space and fill, never with lines. The bigger the group, the more room around it."
      >
        <Meta items={LEVELS} />
      </DsSection>

      <DsSection
        id="optical"
        toc="Optical spacing"
        title="Icon and label: one input, equal space on every side"
        description={
          <>
            Every icon-and-label shape takes one decision, its block padding, from{" "}
            <Code>optical-xs</Code> to <Code>optical-xl</Code>. The side padding, the gap, the icon&rsquo;s inset and a
            pill&rsquo;s radius are derived from it, so the space above, beside and between reads the same at any size and
            with the icon on either side. Never add <Code>px-*</Code>, <Code>gap-*</Code> or <Code>h-*</Code> to one: pick
            another size. The read-outs below are measured from the rendered boxes.
          </>
        }
      >
        <OpticalSpecimen />
      </DsSection>

      <DsSection
        id="optical-utilities"
        toc="Optical utilities"
        title="Every icon-and-label shape has one utility"
        description={
          <>
            The whole optical block of <Code>styles/utilities.css</Code>, each drawn once with the class doing the
            work. Pick the shape&rsquo;s utility and a size; never re-type the padding it derives.
          </>
        }
      >
        <OpticalUtilities />
      </DsSection>

      <DsSection
        id="radius"
        toc="Radius"
        title="Corners soften as the surface grows"
        description={
          <>
            One base, <Code>--radius</Code> at 10px, and steps either side of it.
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {RADII.map((r) => (
            <Tile key={r.name} className="items-start">
              <i className={`block size-16 bg-background ring-[1.5px] ring-action-ink ring-inset ${r.cls}`} />
              <span className="type-nav text-foreground">
                {r.name}
                {r.px && <span className="text-muted-foreground"> · {r.px}</span>}
              </span>
              <span className="type-xsmall text-muted-foreground">{r.use}</span>
            </Tile>
          ))}
        </div>
        <Meta
          className="mt-5"
          items={[
            {
              k: "Nested: outer − inset",
              v: "A rounded surface inside another takes the outer radius minus the space between them (and a border): a tile 8 in from an 18 card is 10. The container sets it with concentric (--outer-r, --inset) and the inner surface reads it with rounded-inner.",
            },
            {
              k: "Inset as wide as the corner",
              v: "When the inset is the outer radius or more, the two corners no longer share a curve: skip concentric, which would square the surface, and take the ladder step below the container's (a tile 20 in from a 14 card is lg, 10).",
            },
          ]}
        />
      </DsSection>

      <DsSection
        id="layout"
        toc="Layout"
        title="Views, one reading column, on this page"
        description="The app shell stays on every page. Under 1200px the right column goes. Under 900px the views open as a drawer."
      >
        <div className="grid h-52 grid-cols-[15fr_44fr_15fr] gap-2" aria-hidden>
          <div className="flex min-w-0 flex-col gap-1 rounded-lg bg-muted p-3">
            <b className="type-nav text-foreground">Views</b>
            <span className="type-xsmall text-muted-foreground">240px · sticky</span>
          </div>
          <div className="flex min-w-0 flex-col gap-1 rounded-lg bg-accent p-3">
            <b className="type-nav text-foreground">Reading column</b>
            <span className="type-xsmall text-muted-foreground">max 704px · centred</span>
          </div>
          <div className="flex min-w-0 flex-col gap-1 rounded-lg bg-muted p-3">
            <b className="type-nav text-foreground">On this page</b>
            <span className="type-xsmall text-muted-foreground">240px · sticky</span>
          </div>
        </div>
        <Meta
          className="mt-5"
          items={[
            { k: "--width-prose", v: "44rem, 704px. The reading column: text, figures and tables, about 70 characters a line." },
            { k: "--width-rail", v: "15rem, 240px. The views column and the on-this-page column." },
            { k: "--height-site-header", v: "3.5rem, 56px. The top bar. Anchors land below it through --scroll-offset." },
            { k: "--width-content", v: "1080px. A component page, which carries specimens beside its text." },
          ]}
        />
      </DsSection>

      <DsSection
        id="breakpoints"
        toc="Breakpoints"
        title="Two widths change the shell"
        description="Everything else reflows inside the column."
      >
        <Meta
          items={[
            { k: "1200px and wider", v: "Views, the reading column and on this page, side by side." },
            { k: "Under 1200px", v: "On this page goes. A component page shows its sections as a row of pills instead." },
            { k: "Under 900px", v: "The views close into a drawer, opened from the top bar." },
            { k: "Under 640px", v: "Two-up grids stack and the pager takes one column." },
          ]}
        />
      </DsSection>

      <DsSection id="rules" toc="Do and don't" title="Space and fill, never lines">
        <DoDont
          dos={[
            "Pick every gap from the 4px scale.",
            "Separate sections with 96, paragraphs with 20, rows with 8.",
            "Make a group with a filled surface: bg-muted, a bg-background tile on it.",
            "Ask for a measure by token, never by number.",
          ]}
          donts={[
            "Use a separator, an hr or a row border.",
            "Put a border around a card, a callout or a code block.",
            "Widen the reading column for prose.",
            "Invent an in-between radius.",
          ]}
        />
      </DsSection>

      <PageFootNav groupId="foundations" slug="spacing" />
    </>
  );
}

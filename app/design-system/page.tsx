import {
  Code,
  DoDont,
  DsPageHeader,
  DsSection,
  IndexCard,
  IndexGrid,
} from "@/components/ds/kit";
import { CodeBlock } from "@/components/ds/code-block";
import { FOUNDATION_COPY } from "@/components/ds/foundation-copy";
import { categoryHref, DS_GROUPS } from "@/lib/ds/nav";

const foundations = DS_GROUPS.find((g) => g.id === "foundations")!;
const componentGroups = DS_GROUPS.filter((g) => g.id !== "foundations");

const PRINCIPLES = [
  ["The heading is the takeaway", "A section heading says what the reader should conclude, in one line. The on-this-page label can be shorter."],
  ["One reading column", "Text, figures and tables share a 44rem column, about 70 characters a line."],
  ["Space and fill, never lines", "No separator, no hr, no row rules. Groups are made by gaps and filled surfaces."],
  ["Grey first, colour for signal", "Charts use three greys. Green means done or better, amber means alert, red means harm. Nothing else gets a hue."],
  ["The accent is one role", "Anything that accents uses action, so a theme re-accents by changing three lines."],
  ["Dashed means inferred", "Inferred badges, inferred hand-overs and indirect evidence all use a dashed mark."],
  ["Every figure has a source", "A source line closes every figure: run, stage and what was counted."],
  ["Abbreviations expand on hover", "Write LLM, not the long form in brackets. The full name shows on hover and focus."],
  ["Every grey is readable", "Text greys pass 4.5:1 on the surface they sit on, usually 7:1. The lightest grey is for markers only."],
  ["12px is the floor", "Anything a reader needs is 12px or larger. Labels, axes, badges and tooltips included."],
  ["No mono", "Geist for every label, number and caption. Numbers use tabular figures so columns line up."],
  ["Slow, smooth motion", "420 for state, 700 for data, 1100 for entrances. One ease-out curve. Off under reduced motion."],
];

const HANDOFF = `/* app/globals.css: the entry the shadcn CLI writes into */
@import "tailwindcss";
@import "shadcn/tailwind.css";
@import "../styles/tokens.css";   /* faces, scales, both theme blocks */
@import "../styles/typeset.css";  /* the type roles and .prose */
@import "../styles/motion.css";   /* durations, easing, named animations */
@import "../styles/utilities.css";`;

export default function DesignSystemHome() {
  return (
    <>
      <DsPageHeader
        eyebrow="Elattar Design System"
        title="Reading system"
        blurb="Tokens, type and parts for pages that carry long text, charts and diagrams. Built on Geist and the shadcn neutral scale."
        meta={[
          { k: "Fonts", v: "Geist · Geist Serif" },
          { k: "Colours", v: "shadcn neutral" },
          { k: "Figures", v: "Ink, in both themes" },
          { k: "On this page", v: "Text list" },
        ]}
      />

      <DsSection id="principles" toc="Principles" title="Twelve principles shape every part">
        <ul className="grid gap-3 sm:grid-cols-2">
          {PRINCIPLES.map(([title, body]) => (
            <li key={title} className="flex flex-col gap-1 rounded-xl bg-muted px-4.5 py-4">
              <b className="type-nav text-foreground">{title}</b>
              <span className="type-small text-muted-foreground">{body}</span>
            </li>
          ))}
        </ul>
      </DsSection>

      <DsSection
        id="foundations"
        toc="Foundations"
        title="Six foundations, and everything else inherits them"
        description="Change a token here and every base component and the agent workspace follow."
      >
        <IndexGrid>
          {foundations.categories.map((c) => (
            <IndexCard
              key={c.slug}
              href={categoryHref(foundations, c)}
              title={FOUNDATION_COPY[c.slug]?.title ?? c.title}
              blurb={FOUNDATION_COPY[c.slug]?.blurb ?? c.blurb}
            />
          ))}
        </IndexGrid>
      </DsSection>

      <DsSection
        id="components"
        toc="Components"
        title="The components are built only from these foundations"
        description="Base is the chassis any product can use. Agent is a complete console pointed at a transport you supply. The documentation covers install, the CLI and the registry."
      >
        <IndexGrid>
          {componentGroups.map((group) => (
            <IndexCard
              key={group.id}
              href={group.href}
              title={group.title}
              blurb={`${group.categories.length} pages`}
            />
          ))}
        </IndexGrid>
      </DsSection>

      <DsSection id="rules" toc="Do and don't" title="Takeaway first, colour only for signal">
        <DoDont
          dos={[
            "Lead every section with its takeaway heading.",
            "Put the number first, then the chart, then the source.",
            "Use the three greys in order of importance.",
            "Expand abbreviations on hover.",
            "Keep body text at 16/28 in one column.",
          ]}
          donts={[
            "Use a separator, hr or row border.",
            "Use a hue that means nothing.",
            "Write how-to lines such as telling the reader to scroll.",
            "Put the serif anywhere except the page title.",
            "Use an em dash in any copy.",
          ]}
        />
      </DsSection>

      <DsSection
        id="handoff"
        toc="Hand-off"
        title="Four stylesheets drop into the shadcn globals.css"
        description={
          <>
            Geist and Geist Serif are self-hosted from <Code>public/fonts</Code> by the <Code>@font-face</Code> rules in <Code>styles/tokens.css</Code>, so no font loader is needed in the root layout.
          </>
        }
      >
        <CodeBlock code={HANDOFF} language="css" />
      </DsSection>
    </>
  );
}

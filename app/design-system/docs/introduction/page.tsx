import {
  Code,
  DsPageHeader,
  DsSection,
  Meta,
  PageFootNav,
} from "@/components/ds/kit";

export default function IntroductionPage() {
  return (
    <>
      <DsPageHeader
        eyebrow="Documentation"
        title="Introduction"
        blurb="A token-driven design system for the web, on the reading system: Geist, the shadcn neutral scale, one accent role and three hues that carry a signal."
        meta={[
          { k: "Stack", v: "React 19 · Next.js · Tailwind v4 · Radix" },
          { k: "Delivery", v: "shadcn registry" },
          { k: "Themes", v: "Light and dark" },
        ]}
      />

      <DsSection id="what-it-is" toc="What it is" title="It ships as a shadcn registry, so you install only the files you need">
        <p className="type-body text-muted-foreground">
          Colour, type, spacing, radius and motion come from tokens defined in four files under <Code>styles/</Code>. Nothing else in the system is allowed a literal value, and the guards fail the build when one appears.
        </p>
      </DsSection>

      <DsSection id="three-ideas" toc="The three ideas" title="Three ideas explain the rest">
        <Meta
          items={[
            {
              k: "Grey first, colour for signal",
              v: "Every surface, text and chart grey is a step of the neutral scale. Green means done or better, amber means alert, red means harm. Nothing else gets a hue.",
            },
            {
              k: "One accent role",
              v: "Anything that accents names action. The theme decides what action is, so re-accenting is three lines per theme block, not a sweep through every component.",
            },
            {
              k: "Space and fill, never lines",
              v: "Groups are made with gaps and filled surfaces. No separator, no row rule, no border around a card, a callout or a code block.",
            },
          ]}
        />
      </DsSection>

      <DsSection id="where-things-live" toc="Where things live" title="Four stylesheets hold every value">
        <Meta
          items={[
            { k: "styles/tokens.css", v: "The faces, the scales, the neutral ramp, both theme blocks and the ink surface." },
            { k: "styles/typeset.css", v: "The type roles, Page title to Label, and the .prose flow." },
            { k: "styles/motion.css", v: "Durations, the two curves and the named animations." },
            { k: "styles/utilities.css", v: "The few sanctioned utilities: the dot grid, the dashed mark, the toast, code colours." },
            { k: "app/globals.css", v: "The entry that imports the four files above, in order." },
            { k: "components/ui", v: "The base family: shadcn on Radix, restyled through tokens only." },
            { k: "components/agent", v: "A complete, product-agnostic AI console." },
            { k: "components/docs", v: "This documentation site's own parts. Not a published registry family." },
          ]}
        />
      </DsSection>

      <PageFootNav groupId="docs" slug="introduction" />
    </>
  );
}

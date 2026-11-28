import Link from "next/link";

import {
  Code,
  DsPageHeader,
  DsSection,
  Meta,
  Note,
  Pager,
} from "@/components/ds/kit";
import { CodeBlock } from "@/components/ds/code-block";
import { DS_ROOT } from "@/lib/ds/nav";

const ACCENT_LIGHT = `:root,
.light {
  /* The accent. Change these three to re-accent the whole system. */
  --action: oklch(0.546 0.245 262.881);
  --action-foreground: var(--neutral-50);
  --action-ink: oklch(0.488 0.243 264.376);
}`;

const ACCENT_DARK = `.dark {
  --action: oklch(0.623 0.214 259.815);
  --action-foreground: var(--neutral-50);
  --action-ink: oklch(0.707 0.165 254.624);
}`;

export default function ThemingPage() {
  return (
    <>
      <DsPageHeader
        eyebrow="Documentation"
        title="Theming"
        blurb="A theme is two blocks of semantic tokens pointing into the neutral scale. Re-accenting one is three lines in each."
        meta={[
          { k: "File", v: "styles/tokens.css" },
          { k: "Blocks", v: ":root and .dark" },
          { k: "Accent", v: "action, three tokens" },
        ]}
      />

      <DsSection
        id="accent"
        toc="Re-accent"
        title="Change --action, --action-foreground and --action-ink in each theme block"
        description="Every component that accents names action: the primary button, a checked box, a filled meter, the active on-this-page square. Change the three tokens and all of them follow."
      >
        <div className="flex flex-col gap-3">
          <CodeBlock code={ACCENT_LIGHT} language="css" />
          <CodeBlock code={ACCENT_DARK} language="css" />
        </div>
      </DsSection>

      <DsSection id="roles" toc="The three roles" title="Each of the three has its own job">
        <Meta
          items={[
            { k: "--action", v: "The fill. A primary button, a checked control, a selected pill." },
            { k: "--action-foreground", v: "The label on that fill. It must clear 4.5:1 on --action." },
            { k: "--action-ink", v: "A bare mark or glyph with no label of its own: a meter fill, a link, the indicator square. It must read on --background." },
          ]}
        />
        <Note title="Measure both themes" className="mt-4">
          On light the ink is usually one step darker than the fill; on dark, one step lighter. The{" "}
          <Link href={`${DS_ROOT}/colors`} className="text-action-ink underline underline-offset-4">
            Color page
          </Link>{" "}
          measures each pair live in the theme you are in.
        </Note>
      </DsSection>

      <DsSection
        id="what-stays"
        toc="What stays grey"
        title="Everything else stays on the neutral scale"
        description="Re-accenting changes no surface, no text grey and no chart grey."
      >
        <Meta
          items={[
            { k: "Surfaces and text", v: "background, muted, accent and the two foregrounds keep pointing into the neutral scale." },
            { k: "State hues", v: "success, warning and destructive keep their meaning. Pick an accent that cannot be mistaken for one of them." },
            { k: "Charts", v: "chart-1 to chart-3 stay grey. A hue in a chart marks harm or better, never the brand." },
            {
              k: "Agent and primary",
              v: (
                <>
                  <Code>--primary</Code> and <Code>--agent</Code> alias <Code>--action</Code>, so they follow it.
                </>
              ),
            },
          ]}
        />
      </DsSection>

      <DsSection id="light-dark" toc="Light and dark" title="Dark is a second block, not a filter">
        <p className="type-body text-muted-foreground">
          The <Code>.dark</Code> block repoints each semantic token at a different step of the same scale. The ink surface is shared by both, so figures, tooltips and code read the same in light and dark. The theme follows the system setting until the reader picks one.
        </p>
      </DsSection>

      <Pager
        prev={{ title: "Installation", href: `${DS_ROOT}/docs/installation` }}
        next={{ title: "Color", href: `${DS_ROOT}/colors` }}
      />
    </>
  );
}

import { DsPageHeader, DsSection, PageFootNav } from "@/components/ds/kit";
import { findCategory } from "@/lib/ds/nav";

const { group, category } = findCategory("docs", "changelog");

const ENTRIES = [
  {
    date: "2026-11-29",
    title: "The reading system",
    body: "A new, minimal theme: Geist and Geist Serif, the shadcn neutral scale, one accent role named action, three signal hues and an ink surface for figures. The value ramp, the info hue, glass, glow, bloom and foil are gone, and so are Inter and Geist Mono. The docs follow the reading app shell: views, one reading column, on this page.",
  },
  {
    date: "2026-10-02",
    title: "The agent family is the AgentWorkspace",
    body: "The old console system is removed. The AgentWorkspace, composed from Vercel AI Elements, is the whole agent family, and the registry ships it as the agent-workspace block. Navigation Menu's caret follows the open item again.",
  },
  {
    date: "2026-09-05",
    title: "Documentation and information architecture",
    body: "Root moved to the design-system landing. Added a Documentation section (Introduction, Installation, Theming, Typeset, CLI, Registry, Skills, Changelog). Typeset now renders from one shared catalog component instead of two duplicated role lists.",
  },
  {
    date: "2026-09-05",
    title: "shadcn-compatible registry",
    body: "76 registry items (1 foundation, 67 UI/hooks, 5 blocks) built and validated against the installed shadcn CLI's own schema. Install commands documented on this site are read from the generated registry, never typed by hand.",
  },
];

export default function ChangelogPage() {
  return (
    <>
      <DsPageHeader
        eyebrow={group.title}
        title={category.title}
        blurb={category.blurb}
        contents={category.contents}
      />

      <DsSection id="v0-2-0" toc="0.2.0" title="0.2.0 moves the system onto the reading look">
        <div className="flex flex-col gap-1.5">
          {ENTRIES.map((entry) => (
            <div key={entry.title} className="flex flex-col gap-1 rounded-lg bg-muted px-4.5 py-4">
              <p className="type-xsmall text-muted-foreground">{entry.date}</p>
              <p className="type-h5 text-foreground">{entry.title}</p>
              <p className="type-small text-muted-foreground">{entry.body}</p>
            </div>
          ))}
        </div>
      </DsSection>

      <PageFootNav groupId="docs" slug="changelog" />
    </>
  );
}

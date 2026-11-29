import { CircleAlert, CircleCheck, Info, TriangleAlert, type LucideIcon } from "lucide-react";

import { Meta, Note } from "@/components/ds/kit";
import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

import { meta } from "./meta";

// The same optical row Alert and Note use: the glyph is centred on the FIRST
// line, as far from the edge as from the text, however far the body wraps. The
// size class is the only spacing knob; no hand padding, no icon margin.
function Callout({
  icon,
  tone,
  lead,
  body,
  tint = "bg-muted",
}: {
  icon: LucideIcon;
  tone: "muted" | "success" | "warning" | "error";
  lead: string;
  body: string;
  tint?: string;
}) {
  return (
    <div role="note" className={cn("optical-row optical-xl type-body rounded-xl", tint)}>
      <Icon icon={icon} size="lg" tone={tone} />
      <p className="min-w-0 text-muted-foreground">
        <strong className="text-foreground">{lead}</strong> {body}
      </p>
    </div>
  );
}

function FeedbackSurfaceSpecimen() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Callout icon={Info} tone="muted" lead="Scores move together." body="Adding or removing a theme changes the other scores." />
      <Callout icon={CircleCheck} tone="success" lead="Published." body="The report is live for everyone on the team." />
      <Callout icon={TriangleAlert} tone="warning" lead="Held for review." body="Two figures have no source line yet." />
      <Callout
        icon={CircleAlert}
        tone="error"
        lead="Stopped at budget."
        body="The run ended before the last stage."
        tint="bg-destructive/8"
      />
    </div>
  );
}

export const spec: ComponentDocSpec = {
  name: "feedback-surface",
  omitted: {
    states: "The callout has no interaction of its own; its neutral, success, warning and error tones are the Effect above. A toast's entrance and exit, or an alert's dismiss control, belong to those components and are documented on their pages.",
    keyboard: "The surface is a filled box with no focusable part. Any dismiss or action button inside it carries its own keyboard behaviour.",
    responsive: "The row is a glyph and a fluid body, so the text simply wraps at any width and the glyph stays on the first line. There is no breakpoint rule of its own.",
    api: "There is no component here: it is the class recipe Alert, Toaster and Note compose. The props a reader wants belong to those components.",
  },
  sections: [
    {
      kind: "effect",
      id: "preview",
      title: "Effect",
      description:
        "One recipe in four tones. The fill stays grey for a neutral, good or alert notice; only the icon takes the hue. Harm may add a faint destructive tint. No coloured border, no glow.",
      appliedAs: "optical-row optical-xl · rounded-xl bg-muted",
      render: <FeedbackSurfaceSpecimen />,
      source: `<div role="note" className="optical-row optical-xl type-body rounded-xl bg-muted">
  <Icon icon={Info} size="lg" tone="muted" />
  <p className="min-w-0 text-muted-foreground">
    <strong className="text-foreground">Scores move together.</strong> Adding or removing a theme changes the other scores.
  </p>
</div>`,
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
        "Use a callout for a rule that stays true and changes how to read what follows. Lead with the takeaway in bold. Placed on a muted surface, the callout takes bg-background instead.",
      language: "tsx",
      code: `<div role="note" className="optical-row optical-xl type-body rounded-xl bg-muted">
  <Icon icon={TriangleAlert} size="lg" tone="warning" />
  <p className="min-w-0 text-muted-foreground">
    <strong className="text-foreground">Held for review.</strong> Two figures have no source line yet.
  </p>
</div>`,
    },
    {
      kind: "disclosure",
      id: "classes",
      title: "Classes",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Surface",
                  v: "rounded-xl bg-muted, or bg-background when the callout sits on a muted group. Never a border. The padding comes from the optical size, never from px-* or py-*.",
                },
                {
                  k: "Layout",
                  v: "optical-row optical-xl: a 20px icon (Icon size=\"lg\") centred on the first line of the body, inset from the edge exactly as far as from the text, at any wrap. No icon margin and no grid column width to keep in step.",
                },
                {
                  k: "Text",
                  v: "type-body in text-muted-foreground, with a bold lead in text-foreground.",
                },
                {
                  k: "Tone",
                  v: "On the icon only: text-success-ink, text-warning-ink or text-destructive-ink. Harm may add bg-destructive/8 to the fill. There is no info hue; a neutral notice stays grey.",
                },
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
      blocks: [
        {
          body: (
            <p className="type-body text-muted-foreground">
              Colour is never the only signal. The tone is carried by the icon
              shape and the bold lead as well as the hue, so a reader who
              cannot see the colour still gets the meaning. A static callout is
              role=&quot;note&quot;; one that appears in response to an action
              is announced by its host, role=&quot;status&quot; or
              role=&quot;alert&quot;.
            </p>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "reduced-motion",
      title: "Reduced motion",
      blocks: [
        {
          body: (
            <Note tone="action">
              The surface does not animate. A toast built on it enters with
              anim-enter, which the reduced-motion rule in motion.css shortens
              to an instant change.
            </Note>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "source",
      title: "Source",
      blocks: [
        {
          body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} />,
        },
      ],
    },
  ],
};

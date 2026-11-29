import { Code, Meta, Note, StateCell, StateGrid } from "@/components/ds/kit";
import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { CopyStatusIcon } from "@/components/ui/icon-swap";

import { CopyStatusSpecimen } from "./copy-status-specimen";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "use-copy-to-clipboard",
  omitted: {
    accessibility:
      "The hook renders nothing and so has no name or role; the copy button that uses it owns the announcement, and the Preview shows that button carrying a live label.",
    keyboard:
      "Nothing here is focusable by itself: the hook returns a status and a function, and the button that calls copy is reached and pressed like any other button.",
    responsive:
      "The hook tracks one clipboard write and its outcome, never the viewport, so it behaves the same at every width, zoom level and text-spacing setting.",
  },
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "Three buttons on the same hook. The first writes to the system clipboard; the other two pass write, so one host always accepts and one always refuses. Each returns to idle after two seconds.",
      render: <CopyStatusSpecimen />,
      source: `"use client";

import { Button } from "@/components/ui/button";
import { CopyStatusIcon } from "@/components/ui/icon-swap";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

const LABELS = { idle: "Copy", copied: "Copied", failed: "Copy failed" } as const;

export function CopyButton({ text }: { text: string }) {
  const { status, copy } = useCopyToClipboard();
  return (
    <Button variant="secondary" size="sm" data-status={status} onClick={() => void copy(text)}>
      <CopyStatusIcon status={status} />
      <span aria-live="polite">{LABELS[status]}</span>
    </Button>
  );
}`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
    },
    {
      kind: "showcase",
      id: "states",
      title: "States",
      description:
        "Three statuses, and the copy glyph that draws each. A refused write is a state of its own, never a silent idle.",
      render: (
        <StateGrid cols={3}>
          <StateCell label="Idle" note="Nothing copied yet, or the reset ran.">
            <CopyStatusIcon status="idle" size="md" />
          </StateCell>
          <StateCell label="Copied" note="The write resolved. A check, in the success ink.">
            <CopyStatusIcon status="copied" size="md" />
          </StateCell>
          <StateCell label="Failed" note="The write threw: blocked permission or an insecure origin.">
            <CopyStatusIcon status="failed" size="md" />
          </StateCell>
        </StateGrid>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "A copy button reads status for its glyph and label and calls copy from its handler. Pass write when the text goes somewhere other than the system clipboard: an embedding host, or a test.",
      language: "tsx",
      code: `import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

function CopyRunId({ id }: { id: string }) {
  const { status, copy } = useCopyToClipboard({
    timeout: 1500,
    onError: (error) => report(error),
  });

  return (
    <Button onClick={() => void copy(id)} aria-label={status === "failed" ? "Copy failed, try again" : "Copy run id"}>
      <CopyStatusIcon status={status} />
    </Button>
  );
}`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      blocks: [
        {
          label: "useCopyToClipboard(options?)",
          body: (
            <Meta
              items={[
                { k: "timeout", v: "number, 2000 by default. How long copied or failed shows before the status returns to idle." },
                {
                  k: "write",
                  v: "(text: string) => Promise<void>. Writes somewhere other than navigator.clipboard. A rejected promise lands on failed.",
                },
                { k: "onCopy", v: "() => void. Runs after a write resolves." },
                { k: "onError", v: "(error: Error) => void. Runs after a write throws, with a non-Error value wrapped in one." },
                {
                  k: "returns",
                  v: (
                    <>
                      <Code>{"{ status, copy }"}</Code>. status is <Code>CopyStatus</Code>: idle, copied or failed.
                      copy(text) returns a promise of true when the write resolved and false when it threw.
                    </>
                  ),
                },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "why",
      title: "Why this exists",
      blocks: [
        {
          body: (
            <Note tone="action" title="One timer, one failure state, everywhere">
              Seven copy buttons each kept their own timer before this hook, and most of them reported a
              blocked clipboard as nothing at all. Here a pending reset is cleared before it is re-armed and when
              the component unmounts, and a refused write shows as <Code>failed</Code> instead of a button that
              looks like it worked.
            </Note>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "source",
      title: "Source",
      blocks: [{ body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} /> }],
    },
  ],
};

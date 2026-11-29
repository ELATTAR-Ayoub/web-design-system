"use client";

import { Button } from "@/components/ui/button";
import { CopyStatusIcon } from "@/components/ui/icon-swap";
import { useCopyToClipboard, type CopyStatus } from "@/hooks/use-copy-to-clipboard";

/* Three buttons on one hook. The first writes to the system clipboard (and so
   lands on copied or failed depending on the browser's permission); the other
   two pass `write`, so each lands on its state every time. */

const LABELS: Record<CopyStatus, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Copy failed",
};

const refuse = () => Promise.reject(new Error("Clipboard blocked by the host"));
const accept = () => Promise.resolve();

function CopyButton({
  text,
  write,
  caption,
}: {
  text: string;
  write?: (text: string) => Promise<void>;
  caption: string;
}) {
  const { status, copy } = useCopyToClipboard({ write });
  return (
    <div className="flex flex-col items-center gap-2">
      <Button variant="secondary" size="sm" data-status={status} onClick={() => void copy(text)}>
        <CopyStatusIcon status={status} />
        {/* The label is the live announcement: it changes with the state. */}
        <span aria-live="polite">{LABELS[status]}</span>
      </Button>
      <p className="type-xsmall text-muted-foreground">{caption}</p>
    </div>
  );
}

export function CopyStatusSpecimen() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      <CopyButton text="npx shadcn add @elattar/button" caption="System clipboard" />
      <CopyButton text="RUN-2041" write={accept} caption="A host that accepts" />
      <CopyButton text="RUN-2041" write={refuse} caption="A host that refuses" />
    </div>
  );
}

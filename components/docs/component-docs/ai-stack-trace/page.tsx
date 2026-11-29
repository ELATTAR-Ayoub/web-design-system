import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Code, Meta, Note } from "@/components/ds/kit";

import { meta } from "./meta";
import { StackTraceExamples, StackTracePreview, StackTraceStateGrid } from "./stack-trace-specimen";

export const spec: ComponentDocSpec = {
  name: "ai-stack-trace",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description: "A JavaScript error trace parsed into its type, message and frames. Click a file path to see what onFilePathClick receives.",
      label: "StackTrace",
      render: <StackTracePreview />,
      source: `import {
  StackTrace, StackTraceActions, StackTraceContent, StackTraceCopyButton, StackTraceError,
  StackTraceErrorMessage, StackTraceErrorType, StackTraceExpandButton, StackTraceFrames, StackTraceHeader,
} from "@/components/ai-elements/stack-trace";

<StackTrace defaultOpen trace={error.stack} onFilePathClick={(file, line, column) => open(file, line, column)}>
  <StackTraceHeader>
    <StackTraceError>
      <StackTraceErrorType />
      <StackTraceErrorMessage />
    </StackTraceError>
    <StackTraceActions>
      <StackTraceCopyButton />
      <StackTraceExpandButton />
    </StackTraceActions>
  </StackTraceHeader>
  <StackTraceContent>
    <StackTraceFrames />
  </StackTraceContent>
</StackTrace>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
      notes: (
        <p className="type-small text-muted-foreground">
          Vendored from Vercel AI Elements (Apache-2.0, see components/ai-elements/NOTICE.md) and restyled to the system, not redistributed through the registry. It uses <Code>@radix-ui/react-use-controllable-state</Code> for the open state.
        </p>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "Pass the raw trace text; the component parses it. The first line is read as ErrorType: message (a line that does not look like that is shown whole as the message), and lines starting with at become frames, either at fn (path:line:col) or at path:line:col. A frame inside node_modules, node: or internal/ is marked internal and dimmed. open and onOpenChange control it; defaultOpen starts it open. Without onFilePathClick the file paths are plain text.",
      language: "tsx",
      code: `<StackTrace trace={trace} open={open} onOpenChange={setOpen} onFilePathClick={openInEditor}>
  <StackTraceHeader>
    <StackTraceError>
      <StackTraceErrorType />
      <StackTraceErrorMessage />
    </StackTraceError>
    <StackTraceActions>
      <StackTraceCopyButton />
      <StackTraceExpandButton />
    </StackTraceActions>
  </StackTraceHeader>
  <StackTraceContent maxHeight={320}>
    <StackTraceFrames showInternalFrames={false} />
  </StackTraceContent>
</StackTrace>`,
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description: "Open or closed, with or without frames, and clickable paths or not.",
      blocks: [
        { body: <StackTraceStateGrid /> },
        {
          body: (
            <Note tone="action" title="Every state, classified">
              <p>
                <strong>rest</strong>: an ink card in both themes; the header with the warning glyph, type, message, copy and chevron. <strong>hover</strong>: the header row fills with the raised ink surface; the copy button lifts to the ink foreground on the raised surface (ink Button variant); a clickable file path lifts to the ink foreground. <strong>focus-visible</strong>: the header (a focusable button-role row) shows an inset focus ring, and the copy button and the file-path buttons take their own. <strong>pressed</strong>: the copy Button inherits its press feel; the header has none. <strong>loading</strong>: N/A. A trace is complete text and nothing in it is pending. <strong>success</strong>: the copy button swaps to a check in the ink success colour, named Copied, for <Code>timeout</Code> ms. <strong>error</strong>: the component is itself the display of an error: the glyph and type use the ink signal colour; a failed clipboard write swaps the copy glyph to an X named &quot;Copy failed, try again&quot; and calls <Code>onError</Code>. <strong>disabled</strong>: N/A. With no <Code>onFilePathClick</Code> a path is plain text, not a dimmed button. <strong>empty</strong>: a trace with no frames shows a No stack frames line when opened; an empty string yields no header text.
              </p>
            </Note>
          ),
        },
      ],
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description: "Library frames hidden and a shorter scroll area.",
      label: "Examples",
      render: <StackTraceExamples />,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      description: "Read from components/ai-elements/stack-trace.tsx.",
      blocks: [
        {
          label: "StackTrace",
          body: (
            <Meta
              items={[
                { k: "trace", v: "string, required. The raw trace, parsed once per change." },
                { k: "open?, defaultOpen?, onOpenChange?", v: "boolean, boolean (default false), (open: boolean) => void. Controlled or uncontrolled." },
                { k: "onFilePathClick?", v: "(filePath: string, line?: number, column?: number) => void. Called when a frame's path is clicked." },
                { k: "className?", v: "string, plus any div props." },
              ]}
            />
          ),
        },
        {
          label: "StackTraceHeader, StackTraceError, StackTraceErrorType, StackTraceErrorMessage",
          body: (
            <Meta
              items={[
                { k: "StackTraceHeader", v: "CollapsibleTrigger props; the row that toggles the trace: the shared disclosure row on ink, disclosure-row optical optical-md, rounded-xl, a focusable div with role=button (it holds the copy button). className applies to the row." },
                { k: "StackTraceError", v: "div props; an optical-mark row: the warning glyph sits on the first line, and the type and message wrap onto their own line in a narrow header, spaced by the header's optical gap." },
                { k: "StackTraceErrorType", v: "span props; defaults to the parsed error type (TypeError), in the ink signal colour." },
                { k: "StackTraceErrorMessage", v: "span props; defaults to the parsed message, truncated to one line." },
              ]}
            />
          ),
        },
        {
          label: "StackTraceActions, StackTraceCopyButton, StackTraceExpandButton",
          body: (
            <Meta
              items={[
                { k: "StackTraceActions", v: 'div props; role="group" and it stops clicks and Enter/Space from reaching the header, so pressing copy does not toggle the trace.' },
                { k: "StackTraceCopyButton onCopy?, onError?, timeout?", v: "() => void, (error: Error) => void, number (default 2000). Copies the raw trace." },
                { k: "StackTraceCopyButton aria-label?", v: 'string. Default "Copy stack trace", "Copied" after a copy, "Copy failed, try again" after a failure. A ghost icon-sm Button (32px square) with ink Button variant colours; children replace the glyph swap.' },
                { k: "StackTraceExpandButton", v: "div props; a muted ink chevron that turns 180 degrees with the open state. It is an indicator, not a button: the header is the control." },
              ]}
            />
          ),
        },
        {
          label: "StackTraceContent, StackTraceFrames",
          body: (
            <Meta
              items={[
                { k: "StackTraceContent maxHeight?", v: "number, default 400 (px). The scroll area's height cap." },
                { k: "StackTraceContent …CollapsibleContent props", v: "A rounded-lg well on the raised ink surface, inset 8px from the card (concentric radii), scrolling past maxHeight. Opens with the shared height animation." },
                { k: "StackTraceFrames showInternalFrames?", v: "boolean, default true. False hides node_modules, node: and internal frames." },
                { k: "StackTraceFrames …div props", v: "className and the rest." },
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
      description: "Real buttons for copy and paths; the header is a focusable button-role row.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Accessible names", v: "Copy stack trace (Copied or Copy failed, try again after) is an icon-only Button with an aria-label. With onFilePathClick a file path is a link-variant button named by its text, path:line:column; without it the path is plain text." },
                { k: "Keyboard", v: "The header is a focusable element with the button role (it holds the copy and expand buttons, so it cannot be a <button>): Tab reaches it, Enter or Space toggles the frames, and it reports aria-expanded. Tab then reaches the copy button and, when onFilePathClick is set, each path; keys pressed on those stay theirs." },
                { k: "Target size", v: "The header is a full-width 32px optical-md row and is the pointer target; copy is a 32px icon-sm Button nested in it. File-path buttons are inline text links." },
                { k: "Colour", v: "Error type and glyph in the ink signal colour, function names in the ink foreground, paths muted, library frames faint. Frames are text, so the trace stays readable and selectable." },
                { k: "Motion and reduced motion", v: "The chevron rotates with a transition and the content opens with the shared height animation; the blanket prefers-reduced-motion rule collapses both." },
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
            <Note tone="action">
              A crash has a type, a message and a few frames that matter among many that do not. The AgentWorkspace maps a <Code>stack-trace</Code> tool result to this component in <Code>ToolOutputView</Code> (<Code>components/agent/workspace/workspace-outputs.tsx</Code>): open by default, the copy button toasts, and a Retry button beside it when the host can retry the step; <Code>tool-output.ts</Code> checks that the result carries a trace string. Because it draws the failure itself, the surrounding Tool step stays quiet instead of repeating the error. Vendored changes: the card is an ink surface in both themes; the header is the shared disclosure row and reachable by keyboard; the type and message wrap under an optical-mark glyph; the error type dropped its font weight (the type role owns weight); the copy goes through the shared useCopyToClipboard hook, so a failure shows on the button; a path with no handler is plain text rather than a disabled button; the fade animation classes were removed because the content already animates its height.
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

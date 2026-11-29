import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Code, Meta, Note } from "@/components/ds/kit";

import { CommitExamples, CommitPreview, CommitStateGrid } from "./commit-specimen";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "ai-commit",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description: "A git commit: author, message, short hash and age, with the changed files and their line counts one click away.",
      label: "Commit",
      render: <CommitPreview />,
      source: `import {
  Commit, CommitAuthor, CommitAuthorAvatar, CommitContent, CommitFile, CommitFileAdditions, CommitFileChanges,
  CommitFileDeletions, CommitFileInfo, CommitFilePath, CommitFileStatus, CommitFiles, CommitHash, CommitHeader,
  CommitInfo, CommitMessage, CommitMetadata, CommitSeparator, CommitTimestamp,
} from "@/components/ai-elements/commit";

<Commit defaultOpen>
  <CommitHeader>
    <CommitAuthor><CommitAuthorAvatar initials="AE" /></CommitAuthor>
    <CommitInfo>
      <CommitMessage>Move tax rules out of the invoice builder</CommitMessage>
      <CommitMetadata>
        <CommitHash>9fceb02</CommitHash>
        <CommitSeparator />
        <CommitTimestamp date={new Date(commit.date)} />
      </CommitMetadata>
    </CommitInfo>
  </CommitHeader>
  <CommitContent>
    <CommitFiles>
      <CommitFile>
        <CommitFileInfo>
          <CommitFileStatus status="modified" />
          <CommitFilePath>src/invoices.ts</CommitFilePath>
        </CommitFileInfo>
        <CommitFileChanges>
          <CommitFileAdditions count={14} />
          <CommitFileDeletions count={3} />
        </CommitFileChanges>
      </CommitFile>
    </CommitFiles>
  </CommitContent>
</Commit>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
      notes: (
        <p className="type-small text-muted-foreground">
          Vendored from Vercel AI Elements (Apache-2.0, see components/ai-elements/NOTICE.md) and restyled to the system, not redistributed through the registry.
        </p>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "Commit is a Collapsible: CommitHeader is the trigger and CommitContent the body, so open, defaultOpen and onOpenChange work as on any Collapsible. CommitCopyButton needs the hash to copy and is placed in CommitActions, which keeps its clicks from toggling the commit. CommitTimestamp takes a Date and prints a relative day count (today, 2 days ago); it renders empty on the server and fills in on the client to avoid a hydration mismatch.",
      language: "tsx",
      code: `<Commit defaultOpen>
  <CommitHeader>
    <CommitInfo>
      <CommitMessage>{commit.message}</CommitMessage>
      <CommitMetadata>
        <CommitHash>{commit.hash.slice(0, 7)}</CommitHash>
        <CommitSeparator />
        <CommitTimestamp date={new Date(commit.date)} />
      </CommitMetadata>
    </CommitInfo>
    <CommitActions>
      <CommitCopyButton hash={commit.hash} onCopy={() => toast.success("Copied")} />
    </CommitActions>
  </CommitHeader>
  <CommitContent>…</CommitContent>
</Commit>`,
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description: "Open or closed, with each file's status and counts in the body.",
      blocks: [
        { body: <CommitStateGrid /> },
        {
          body: (
            <Note tone="action" title="Every state, classified">
              <p>
                <strong>rest</strong>: a filled rounded-2xl muted card with no border; the header is avatar, message, hash and age, the copy button and a trailing chevron. <strong>hover</strong>: the header takes the disclosure-row hover fill, and a file row takes the accent fill. <strong>focus-visible</strong>: the header (role=&quot;button&quot;, tabIndex 0) and the copy button each take the 2px focus ring. <strong>open</strong>: the chevron turns and the files unfold on the shared height animation. <strong>pressed</strong>: the copy Button carries the shared press feel. <strong>loading</strong>: N/A: a commit is complete data. <strong>success</strong>: the copy button swaps its glyph to a check in the success tone and its name to &quot;Commit hash copied&quot; for <Code>timeout</Code> ms (default 2000). <strong>error</strong>: a failed or unavailable clipboard swaps the glyph to an alert in the error tone, names the button &quot;Copy failed. Try again&quot; and calls <Code>onError</Code>; file status is not an error state: a deleted file is error-toned text, an added file success, modified warning and renamed muted (A, M, D, R). <strong>disabled</strong>: N/A: nothing on a commit is disabled; copy accepts <Code>disabled</Code> as any Button does. <strong>empty</strong>: with no files, the file list says &quot;No file changes in this commit.&quot;; a zero addition or deletion count renders nothing.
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
      description: "A single added file: only the non-zero count shows.",
      label: "Examples",
      render: <CommitExamples />,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      description: "Read from components/ai-elements/commit.tsx.",
      blocks: [
        {
          label: "Commit, CommitHeader, CommitContent",
          body: (
            <Meta
              items={[
                { k: "Commit", v: "Collapsible props (open, defaultOpen, onOpenChange); className is merged onto a filled rounded-2xl bg-muted card with no border." },
                { k: "CommitHeader", v: "CollapsibleTrigger props; rendered as a div (asChild, role=\"button\", tabIndex 0, Enter and Space toggle) that is the shared disclosure-row at optical-lg (40px on one line), rounded-2xl to match the card it is flush with, with a trailing chevron that turns when open." },
                { k: "CommitContent", v: "CollapsibleContent props; 8px in from the card on three sides (disclosure-body, which also hands its contents the 18 − 8 = 10 corner), no rule; opens with the shared height animation." },
              ]}
            />
          ),
        },
        {
          label: "CommitAuthor, CommitAuthorAvatar, CommitInfo, CommitMessage, CommitMetadata, CommitHash, CommitSeparator, CommitTimestamp",
          body: (
            <Meta
              items={[
                { k: "CommitAuthor", v: "div props." },
                { k: "CommitAuthorAvatar initials", v: "string, required: shown in the Avatar fallback on the page colour (bg-background, so it is not muted on muted); plus Avatar props, sized by Avatar's own size prop." },
                { k: "CommitInfo", v: "div props; the flexible column for message and metadata." },
                { k: "CommitMessage", v: "span props; the type-nav role." },
                { k: "CommitMetadata", v: "div props; the type-small muted row, wrapping, 8px between parts." },
                { k: "CommitHash", v: "span props; the identifier role with a commit glyph before the children." },
                { k: "CommitSeparator", v: 'span props; children default to a bullet.' },
                { k: "CommitTimestamp date", v: "Date, required: also written to dateTime as an ISO string. Children replace the relative text." },
              ]}
            />
          ),
        },
        {
          label: "CommitActions, CommitCopyButton",
          body: (
            <Meta
              items={[
                { k: "CommitActions", v: 'div props; role="group", and it stops click and key events so pressing a button does not toggle the commit.' },
                { k: "CommitCopyButton hash", v: "string, required: what is copied." },
                { k: "onCopy?, onError?, timeout?", v: "() => void, (error: Error) => void, number (default 2000)." },
                { k: "write?", v: "(text: string) => Promise<void>. Where the text goes instead of the system clipboard (an embedding host, a specimen showing copied and failed); a rejection is the failed state. Passed to useCopyToClipboard." },
                { k: "…Button props", v: "A ghost Button size=\"icon\" (a 40px square), data-state idle, copied or error; children replace the glyph. It names itself from its state (\"Copy commit hash\", \"Commit hash copied\", \"Copy failed. Try again\"); a caller's aria-label replaces all three, so leave it off unless you need different words." },
              ]}
            />
          ),
        },
        {
          label: "CommitFiles, CommitFile, CommitFileInfo, CommitFileStatus, CommitFileIcon, CommitFilePath",
          body: (
            <Meta
              items={[
                { k: "CommitFiles, CommitFile, CommitFileInfo", v: "div props. CommitFiles is a rounded-lg bg-background tile inset in the card (concentric: 8px in from the 18px card, 10px corners), with \"No file changes in this commit.\" when it has no children. CommitFile is an optical optical-sm row (28px, rounded-sm, accent hover fill). CommitFileInfo is display: contents, so the status, glyph and path are spaced by the row's own optical box." },
                { k: "CommitFileStatus status", v: '"added" | "modified" | "deleted" | "renamed", required: the letter A, M, D or R in success, warning, destructive ink or muted. Children replace the letter.' },
                { k: "CommitFileIcon", v: "A muted file glyph; Icon-style props pass through." },
                { k: "CommitFilePath", v: "span props; the identifier role, truncated." },
              ]}
            />
          ),
        },
        {
          label: "CommitFileChanges, CommitFileAdditions, CommitFileDeletions",
          body: (
            <Meta
              items={[
                { k: "CommitFileChanges", v: "div props; type-number-sm, non-shrinking, 4px between the counts." },
                { k: "CommitFileAdditions count", v: "number, required: renders nothing at zero or below; otherwise a plus glyph and the count in success ink." },
                { k: "CommitFileDeletions count", v: "number, required: the same with a minus glyph in error ink." },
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
      description: "Text for every fact; the header is a keyboard-reachable toggle.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Structure", v: "CommitTimestamp is a time element with an ISO dateTime. The author avatar shows initials only, so the author's name is not in the accessible text unless you put it in the message or metadata." },
                { k: "Accessible names", v: "CommitCopyButton is icon-only and names itself from its state: Copy commit hash, Commit hash copied, Copy failed. Try again. The file status letters (A, M, D, R) are abbreviations; a page that needs them spoken should pass children with the full word." },
                { k: "Keyboard", v: "The header is a focusable element with the button role (it holds the copy button, so it cannot be a <button>): Tab reaches it, Enter or Space toggles the file list, and it reports aria-expanded. Keys pressed on the copy button inside it stay the copy button's. The copy button is named “Copy commit hash”, then “Commit hash copied”." },
                { k: "Target size", v: "The header is an optical-lg row, 40px on one line and taller when the message wraps, and the whole row is the pointer target; the copy button is a 40px icon Button." },
                { k: "Colour", v: "File status and counts use the -ink roles and also carry a letter or a plus and minus glyph, so colour is never the only cue." },
                { k: "Motion and reduced motion", v: "The body uses the shared expand/collapse height animation and the copy glyph changes on copy; the blanket prefers-reduced-motion rule collapses these." },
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
              A commit the agent made should read like one: who, what, which files and how much. The AgentWorkspace maps a <Code>commit</Code> tool result to this component in <Code>ToolOutputView</Code> (<Code>components/agent/workspace/workspace-outputs.tsx</Code>): it opens by default, shows the seven-character hash, the author&apos;s initials and the relative age, and its copy button copies the full hash and toasts; <Code>tool-output.ts</Code> validates the shape first. Vendored changes: file status and counts use the -ink roles instead of raw hues; the timestamp fills in through a client-only snapshot instead of setting state in an effect, which keeps server and client markup equal; the copy button uses the shared useCopyToClipboard hook, names itself from its state and shows a failure on the button; the header is a keyboard-reachable disclosure-row; the card is a filled surface with no borders, the files an inset tile; and the header and row text use the type roles.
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

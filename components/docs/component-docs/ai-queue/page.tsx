import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Meta, Note } from "@/components/ds/kit";

import { meta } from "./meta";
import { QueueExamples, QueueShowcase, QueueStateGrid } from "./queue-specimen";

const SRC = "components/ai-elements/queue.tsx";

export const spec: ComponentDocSpec = {
  name: "ai-queue",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description: "Messages waiting to be sent while the agent is busy. Every row shows its move, send now and remove actions; remove them all and the queue goes away.",
      label: "Queue",
      render: <QueueShowcase />,
      source: `import {
  Queue, QueueItem, QueueItemAction, QueueItemActions, QueueItemContent, QueueItemIndicator,
  QueueSection, QueueSectionContent, QueueSectionLabel, QueueSectionTrigger,
} from "@/components/ai-elements/queue";
import { AlertDialogConfirm } from "@/components/ui/alert-dialog";

<Queue>
  <QueueSection>
    <QueueSectionTrigger>
      <QueueSectionLabel count={messages.length} label="Queued" />
    </QueueSectionTrigger>
    <QueueSectionContent>
      <ul>
        {messages.map((m) => (
          <QueueItem key={m.id}>
            <div className="flex items-center gap-2">
              <QueueItemIndicator />
              <QueueItemContent>{m.text}</QueueItemContent>
              <QueueItemActions>
                <AlertDialogConfirm action="Remove" onConfirm={() => remove(m.id)} title="Remove this message from the queue?">
                  <QueueItemAction aria-label="Remove from queue">
                    <Icon icon={Trash2Icon} size="xs" tone="inherit" />
                  </QueueItemAction>
                </AlertDialogConfirm>
              </QueueItemActions>
            </div>
          </QueueItem>
        ))}
      </ul>
    </QueueSectionContent>
  </QueueSection>
</Queue>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
      notes: (
        <p className="type-small text-muted-foreground">
          Vendored from Vercel AI Elements (Apache-2.0, see components/ai-elements/NOTICE.md) and restyled to the system — not redistributed through the registry. It composes the system&apos;s own Button, Collapsible and ScrollArea.
        </p>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "Queue is only the frame. Put a QueueSection (a Collapsible) inside it with a trigger holding a QueueSectionLabel, then a ul of QueueItems. Each QueueItem is an li: an indicator, its content, and a QueueItemActions group of QueueItemAction buttons; attachments go in a QueueItemAttachment row below. Every QueueItemAction needs an aria-label, since its only content is a glyph. For a scrolling list use QueueList, which supplies its own ul.",
      language: "tsx",
      code: `import {
  Queue, QueueItem, QueueItemAction, QueueItemActions, QueueItemAttachment, QueueItemContent,
  QueueItemFile, QueueItemIndicator, QueueSection, QueueSectionContent, QueueSectionLabel,
  QueueSectionTrigger, type QueueMessage,
} from "@/components/ai-elements/queue";

function DockedQueue({ queued }: { queued: QueueMessage[] }) {
  if (queued.length === 0) return null;
  return (
    <Queue className="max-h-40 w-full overflow-y-auto">
      <QueueSection>
        <QueueSectionTrigger>
          <QueueSectionLabel count={queued.length} label="Queued" />
        </QueueSectionTrigger>
        <QueueSectionContent>
          <ul>
            {queued.map((m) => (
              <QueueItem key={m.id}>
                <div className="flex items-center gap-2">
                  <QueueItemIndicator />
                  <QueueItemContent>{m.parts.find((p) => p.type === "text")?.text}</QueueItemContent>
                  <QueueItemActions>
                    <QueueItemAction aria-label="Send now" onClick={() => sendNow(m.id)}>…</QueueItemAction>
                  </QueueItemActions>
                </div>
                <QueueItemAttachment>
                  {m.parts.filter((p) => p.type === "file").map((f) => (
                    <QueueItemFile key={f.filename}>{f.filename}</QueueItemFile>
                  ))}
                </QueueItemAttachment>
              </QueueItem>
            ))}
          </ul>
        </QueueSectionContent>
      </QueueSection>
    </Queue>
  );
}`,
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description: "The frame has none of its own; state lives on the section fold, the row and its actions.",
      blocks: [
        { body: <QueueStateGrid /> },
        {
          body: (
            <Note tone="action" title="Every state, classified">
              <p>
                <strong>rest</strong>: rows on the muted frame, foreground text beside an outlined dot, their actions always visible
                (a hover-only control cannot be found by touch or by eye). <strong>hover</strong>: a row fills with the accent; the section
                trigger fills with the accent and its text goes to the foreground. <strong>focus-visible</strong>: the system focus ring on
                the trigger and on each action Button. <strong>pressed</strong>: inherited from Button. <strong>disabled</strong>: a QueueItemAction takes{" "}
                <code className="type-code">disabled</code> (the workspace disables Move up on the first row and Move down on the last).{" "}
                <strong>success</strong>: a completed item fills its dot with the success colour, dims and strikes through via the <code className="type-code">completed</code>{" "}
                prop. <strong>loading</strong> and <strong>error</strong>: N/A — a queued message has no in-flight or failed state; once
                sent it leaves the queue. <strong>empty</strong>: Queue does not draw an empty state; the caller renders nothing when
                nothing is queued, which is what the workspace does.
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
      description: "QueueList with todo-style rows: a completed one and a pending one, inside a scroll area capped at 10rem.",
      label: "Todos",
      render: <QueueExamples />,
      source: `<Queue>
  <QueueList>
    {todos.map((todo) => (
      <QueueItem key={todo.id}>
        <div className="flex items-center gap-2">
          <QueueItemIndicator completed={todo.status === "completed"} />
          <QueueItemContent completed={todo.status === "completed"}>{todo.title}</QueueItemContent>
        </div>
        {todo.description && <QueueItemDescription completed={todo.status === "completed"}>{todo.description}</QueueItemDescription>}
      </QueueItem>
    ))}
  </QueueList>
</Queue>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API Reference",
      description: `Read from ${SRC}.`,
      blocks: [
        {
          label: "Types",
          body: (
            <Meta
              items={[
                { k: "QueueMessagePart", v: "{ type: string; text?: string; url?: string; filename?: string; mediaType?: string }." },
                { k: "QueueMessage", v: "{ id: string; parts: QueueMessagePart[] }." },
                { k: "QueueTodo", v: '{ id: string; title: string; description?: string; status?: "pending" | "completed" }.' },
              ]}
            />
          ),
        },
        { label: "Queue", body: <Meta items={[{ k: "...props", v: "div props. Frame: a filled muted surface, rounded-2xl, 8px padding and an 8px gap; no border, no shadow." }]} /> },
        {
          label: "QueueSection",
          body: (
            <Meta
              items={[
                { k: "defaultOpen?", v: "boolean, default true." },
                { k: "...props", v: "Collapsible props." },
              ]}
            />
          ),
        },
        { label: "QueueSectionTrigger", body: <Meta items={[{ k: "...props", v: "button props, rendered as the CollapsibleTrigger. The shared disclosure row: disclosure-row optical optical-md (32px), rounded-lg (concentric with the frame), type-nav, muted text; hover fills with the accent; the trailing chevron turns half a turn when the section is open." }]} /> },
        {
          label: "QueueSectionLabel",
          body: (
            <Meta
              items={[
                { k: "label", v: "string, required." },
                { k: "count?", v: "number — printed before the label." },
                { k: "icon?", v: "ReactNode — before the text, at the optical gap of the trigger." },
                { k: "...props", v: "span props. The chevron is not part of the label; it sits at the end of the trigger." },
              ]}
            />
          ),
        },
        { label: "QueueSectionContent", body: <Meta items={[{ k: "...props", v: "CollapsibleContent props." }]} /> },
        { label: "QueueList", body: <Meta items={[{ k: "...props", v: "ScrollArea props. Wraps children in a ul capped at max-h-40 with right padding for the scrollbar." }]} /> },
        { label: "QueueItem", body: <Meta items={[{ k: "...props", v: "li props. A list row on optical-row optical-sm: flex column, rounded-lg, type-small; hover fills with the accent." }]} /> },
        {
          label: "QueueItemIndicator",
          body: (
            <Meta
              items={[
                { k: "completed?", v: "boolean, default false — a filled success dot when true, an outlined ring otherwise. A 10px data-optical-icon dot." },
                { k: "...props", v: "span props." },
              ]}
            />
          ),
        },
        {
          label: "QueueItemContent",
          body: (
            <Meta
              items={[
                { k: "completed?", v: "boolean, default false — dim and line-through when true." },
                { k: "...props", v: "span props. Clamped to one line." },
              ]}
            />
          ),
        },
        {
          label: "QueueItemDescription",
          body: (
            <Meta
              items={[
                { k: "completed?", v: "boolean, default false." },
                { k: "...props", v: "div props. Indented (ms-4.5: the 10px dot plus the 8px row gap) to sit under the content." },
              ]}
            />
          ),
        },
        { label: "QueueItemActions", body: <Meta items={[{ k: "...props", v: "div props. A flex gap row for the action buttons." }]} /> },
        { label: "QueueItemAction", body: <Meta items={[{ k: "...props", v: "Button props except variant and size (fixed: ghost, icon-xs, a 28px square). Always visible; pulled back to the line with -my-1, with an after:-inset-1.5 hit area that brings the target to 40px." }]} /> },
        { label: "QueueItemAttachment", body: <Meta items={[{ k: "...props", v: "div props. A wrapping row for the files and images of a message." }]} /> },
        { label: "QueueItemImage", body: <Meta items={[{ k: "...props", v: 'img props. 32px thumbnail; alt defaults to "" (decorative) — pass alt when the image carries meaning.' }]} /> },
        { label: "QueueItemFile", body: <Meta items={[{ k: "children", v: "The file name; truncated at 80px beside a paperclip glyph, in an optical optical-xs chip on the background surface." }, { k: "...props", v: "span props." }]} /> },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Roles and names", v: "Items are real li elements in a ul. The section trigger is a button named by its label (for example \"3 Queued\") with aria-expanded from Radix. A QueueItemAction has only a glyph, so it must be given an aria-label; there is no default." },
                { k: "Keyboard", v: "Tab reaches the section trigger and each enabled action; Enter or Space activates. Disabled actions are skipped." },
                { k: "Visible actions", v: "Actions are always shown, including Remove, so keyboard, touch and sighted users all find the same controls; no opacity reveal is needed." },
                { k: "Target size", v: "Each action is a 28px icon-xs Button whose after: pseudo-element extends the hit area to 40px, pulled back with -my-1 so the row does not grow — the nested-control pattern from RULES." },
                { k: "Motion", v: "Section content folds on anim-expand/anim-collapse; the chevron turn and the row fill use a transition. Both fall under the prefers-reduced-motion rule." },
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
              The AgentWorkspace docks the Queue above the composer in{" "}
              <code className="type-code">components/agent/workspace/run-inline.tsx</code> (RunQueue), holding only queued messages: the
              plan is not repeated there because it already lives in the reply that owns the run. The rows get Move up, Move down, Send
              now and Remove actions when the transport supports them, and the whole Queue renders nothing when empty. Vendored changes:
              the stock Tailwind shadow went (the frame is a filled surface); the invented 100px file-name cap became max-w-20 (80px); the section
              chevron moved to the end of the trigger as on every disclosure row; and QueueItemAction dropped its raw size override for
              the icon-xs Button with a 40px hit area, always visible (RULES section 7).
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

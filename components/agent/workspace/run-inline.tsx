"use client";

import { lazy, Suspense, useRef, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  ChevronDownIcon,
  FileTextIcon,
  ListChecksIcon,
  MinusIcon,
  PauseIcon,
  PencilIcon,
  PlayIcon,
  RotateCcwIcon,
  SendHorizontalIcon,
  Trash2Icon,
  Undo2Icon,
  WorkflowIcon,
  XIcon,
} from "lucide-react";
import { toast } from "sonner";

import { compensationOrder, RUN_STATUS_LABEL } from "@/components/agent/core/run";
import { useReturnFocus } from "@/components/agent/core/use-return-focus";
import type { ActivityEntry, Effect, PlanStep, Run, RunStatus } from "@/components/agent/core/run";
import type { AgentTransport } from "@/components/agent/core/types";
import { queueMessages } from "@/components/agent/workspace/reply-model";
import {
  formatDuration,
  RECORD_CONFIRMATION,
  StepStatusMark,
  WORKFLOW_CANVAS,
  WORKFLOW_PANEL,
} from "@/components/agent/workspace/step-status";
import {
  Confirmation,
  ConfirmationAccepted,
  ConfirmationAction,
  ConfirmationActions,
  ConfirmationRejected,
  ConfirmationRequest,
  ConfirmationTitle,
} from "@/components/ai-elements/confirmation";
import {
  Plan,
  PlanAction,
  PlanContent,
  PlanDescription,
  PlanHeader,
  PlanTitle,
  PlanTrigger,
} from "@/components/ai-elements/plan";
import {
  Queue,
  QueueItem,
  QueueItemAction,
  QueueItemActions,
  QueueItemAttachment,
  QueueItemContent,
  QueueItemFile,
  QueueItemImage,
  QueueItemIndicator,
  QueueSection,
  QueueSectionContent,
  QueueSectionLabel,
  QueueSectionTrigger,
} from "@/components/ai-elements/queue";
import {
  Question,
  QuestionActions,
  QuestionDescription,
  QuestionInput,
  QuestionOption,
  QuestionOptions,
  QuestionPrompt,
  QuestionSubmit,
} from "@/components/ai-elements/question";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Task, TaskContent, TaskItem, TaskTrigger } from "@/components/ai-elements/task";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export type RunInlineProps = {
  transport: AgentTransport;
  run: Run;
  className?: string;
};

/* The workflow view draws on React Flow (@xyflow/react), the heaviest piece of
   the workspace. It loads on the first "View as workflow", not with every
   plan, so a workspace that never opens it never ships it. */
const WorkflowDialog = lazy(() =>
  import("@/components/agent/workspace/workflow-dialog").then((m) => ({ default: m.WorkflowDialog })),
);

/** The dialog while its graph loads: the same footprint, busy, so the panel
 *  opens on the click and the graph fills it without a jump. */
function WorkflowDialogLoading({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent aria-busy="true" className={WORKFLOW_PANEL}>
        <DialogHeader>
          <DialogTitle>Workflow</DialogTitle>
          <DialogDescription>Loading the workflow view…</DialogDescription>
        </DialogHeader>
        <div className={cn(WORKFLOW_CANVAS, "grid place-items-center")}>
          <Spinner />
        </div>
      </DialogContent>
    </Dialog>
  );
}

const HANDOFF_OWNERS = ["Me", "Support team", "On-call engineer"] as const;
const CANCELLABLE: ReadonlySet<RunStatus> = new Set(["running", "paused", "waiting_for_approval", "queued"]);
const ERROR_STATUSES: ReadonlySet<RunStatus> = new Set(["partially_failed", "handoff_required", "cancelled"]);

export function planNotice(timeline: ActivityEntry[] | undefined): { kind: "expired" | "stale"; text: string } | null {
  const last = [...(timeline ?? [])].reverse().find((e) => e.kind === "approval");
  if (last?.reason === "approval_expired") return { kind: "expired", text: last.text };
  if (last?.reason === "approval_stale") return { kind: "stale", text: last.text };
  return null;
}

/** One step of a proposed plan, editable in place. Save, Cancel or Escape
 *  returns focus to the step's Edit button. */
function PlanStepRow({
  step,
  index,
  editing,
  onEdit,
  onSave,
  onCancel,
}: {
  step: PlanStep;
  index: number;
  editing: boolean;
  onEdit: () => void;
  onSave: (draft: string) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState(step.title);
  const editRef = useReturnFocus(editing);

  return (
    <li className="flex items-start gap-3">
      <span className="w-5 shrink-0 py-1 text-end type-number-sm text-muted-foreground">{index + 1}</span>
      {editing ? (
        <form
          className="flex min-w-0 flex-1 items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            onSave(draft);
          }}
        >
          <Input
            aria-label={`Title of step ${index + 1}`}
            autoFocus
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && onCancel()}
            value={draft}
          />
          <Button size="sm" type="submit">
            Save
          </Button>
          <Button onClick={onCancel} size="sm" type="button" variant="ghost">
            Cancel
          </Button>
        </form>
      ) : (
        <>
          <div className="min-w-0 flex-1 py-1">
            <p className="type-small">{step.title}</p>
            {step.detail && <p className="type-small text-muted-foreground">{step.detail}</p>}
          </div>
          <Button
            aria-label={`Edit step ${index + 1}`}
            onClick={() => {
              setDraft(step.title);
              onEdit();
            }}
            ref={editRef}
            size="icon-xs"
            variant="ghost"
          >
            <Icon icon={PencilIcon} size="sm" tone="inherit" />
          </Button>
        </>
      )}
    </li>
  );
}

function ProposedPlan({ transport, run, className }: RunInlineProps) {
  // Local until the plan runs; reset by keying on the version.
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<string | null>(null);
  const [workflowOpen, setWorkflowOpen] = useState(false);
  // Mounted from the first open on, so the dialog keeps its exit animation.
  const [workflowMounted, setWorkflowMounted] = useState(false);
  if (workflowOpen && !workflowMounted) setWorkflowMounted(true);

  const plan: PlanStep[] = run.plan.map((s) => (edits[s.id] ? { ...s, title: edits[s.id] } : s));
  const edited = plan.some((s, i) => s.title !== run.plan[i].title);
  const streaming = run.plan.length === 0;
  const notice = planNotice(transport.runState?.timeline);
  const canApprove = Boolean(transport.approvePlan);

  const setTitle = (id: string, title: string) => {
    setEdits((prev) => ({ ...prev, [id]: title }));
    toast.success("Step updated. Run the plan to use it.");
  };
  const save = (id: string, draft: string) => {
    const title = draft.trim();
    if (title && title !== run.plan.find((s) => s.id === id)?.title) setTitle(id, title);
    setEditing(null);
  };

  return (
    <Plan className={className} defaultOpen isStreaming={streaming}>
      <PlanHeader>
        <div className="flex min-w-0 flex-col gap-1">
          {/* The title's role on the row, so the glyph centres on its line. */}
          <div className="optical-mark type-h5">
            <Icon icon={FileTextIcon} size="md" tone="muted" />
            <PlanTitle>{run.goal}</PlanTitle>
          </div>
          <PlanDescription>
            {streaming
              ? "Drafting the plan…"
              : `${plan.length} ${plan.length === 1 ? "step" : "steps"}${run.version > 1 ? ` · Plan v${run.version}` : ""}`}
          </PlanDescription>
        </div>
        <PlanAction className="flex items-center gap-1">
          <Button
            aria-label="View as workflow"
            disabled={plan.length === 0}
            onClick={() => setWorkflowOpen(true)}
            size="icon"
            variant="ghost"
          >
            <Icon icon={WorkflowIcon} size="sm" tone="inherit" />
          </Button>
          <PlanTrigger />
        </PlanAction>
      </PlanHeader>
      <PlanContent>
        <div className="flex flex-col gap-3">
          {notice && (
            <Confirmation
              approval={{ id: `plan-${run.version}`, approved: false, reason: notice.text }}
              className={RECORD_CONFIRMATION}
              state="output-denied"
            >
              <ConfirmationTitle>
                <ConfirmationRejected>
                  <span className="optical-mark">
                    <Icon icon={XIcon} size="sm" tone="error" />
                    <span>{notice.text}</span>
                  </span>
                </ConfirmationRejected>
              </ConfirmationTitle>
            </Confirmation>
          )}
          <ol className="flex flex-col gap-2">
            {plan.map((step, i) => (
              <PlanStepRow
                editing={editing === step.id}
                index={i}
                key={step.id}
                onCancel={() => setEditing(null)}
                onEdit={() => setEditing(step.id)}
                onSave={(draft) => save(step.id, draft)}
                step={step}
              />
            ))}
          </ol>
          {!streaming && canApprove && (
            <Confirmation approval={{ id: `plan-${run.version}` }} state="approval-requested">
              <ConfirmationTitle>
                <ConfirmationRequest>{`Approve plan v${run.version} to start the run.`}</ConfirmationRequest>
              </ConfirmationTitle>
              <ConfirmationActions>
                <ConfirmationAction
                  onClick={() => {
                    transport.approvePlan?.(run.version, edited ? plan : undefined);
                    toast.success(`Running plan v${run.version}`);
                  }}
                >
                  <Icon icon={PlayIcon} size="sm" tone="inherit" />
                  Run plan
                </ConfirmationAction>
              </ConfirmationActions>
            </Confirmation>
          )}
        </div>
      </PlanContent>
      {workflowMounted ? (
        <Suspense fallback={<WorkflowDialogLoading onOpenChange={setWorkflowOpen} open={workflowOpen} />}>
          <WorkflowDialog
            onEditStep={setTitle}
            onOpenChange={setWorkflowOpen}
            open={workflowOpen}
            run={{ ...run, plan }}
          />
        </Suspense>
      ) : null}
    </Plan>
  );
}

type Answer = "verified" | "skipped";

function StepRow({
  transport,
  run,
  step,
  effects,
  answer,
  onAnswer,
  askFirst,
}: {
  transport: AgentTransport;
  run: Run;
  step: PlanStep;
  effects: Effect[];
  answer?: Answer;
  onAnswer: (id: string, answer: Answer) => void;
  askFirst: boolean;
}) {
  const unsettled = step.status === "running" || step.status === "pending";
  const asks = askFirst && step.confidence === "low" && unsettled && (step.status === "running" || run.status === "waiting_for_approval");
  const canVerify = Boolean(transport.verifyStep);
  const canSkip = Boolean(transport.skipStep);
  const failedEffects = effects.filter((e) => e.status === "failed");

  return (
    <TaskItem className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="optical-mark min-w-0 flex-1 type-small">
          <StepStatusMark status={step.status} />
          {step.status === "running" ? (
            <Shimmer as="span">{step.title}</Shimmer>
          ) : (
            <span className={step.status === "pending" || step.status === "skipped" ? "text-muted-foreground" : "text-foreground"}>
              {step.title}
            </span>
          )}
        </span>
        {step.ms !== undefined && <span className="type-small text-muted-foreground">{formatDuration(step.ms)}</span>}
        {step.status === "failed" && transport.retryStep && (
          <Button
            onClick={() => {
              transport.retryStep?.(step.id);
              toast.success(`Retrying "${step.title}"`);
            }}
            size="sm"
            variant="outline"
          >
            <Icon icon={RotateCcwIcon} size="sm" tone="inherit" />
            Retry
          </Button>
        )}
      </div>
      {(asks || answer) && (canVerify || canSkip || answer) && (
        <Confirmation
          approval={
            answer
              ? { id: step.id, approved: answer === "verified" }
              : { id: step.id }
          }
          className={answer ? RECORD_CONFIRMATION : undefined}
          state={answer ? "approval-responded" : "approval-requested"}
        >
          <ConfirmationTitle>
            <ConfirmationRequest>This step is low confidence. Verify it before it goes ahead, or skip it.</ConfirmationRequest>
            <ConfirmationAccepted>
              <span className="optical-mark">
                <Icon icon={CheckIcon} size="sm" tone="success" />
                <span>Verified</span>
              </span>
            </ConfirmationAccepted>
            <ConfirmationRejected>
              <span className="optical-mark">
                <Icon icon={MinusIcon} size="sm" tone="muted" />
                <span>Skipped</span>
              </span>
            </ConfirmationRejected>
          </ConfirmationTitle>
          <ConfirmationActions>
            {canSkip && (
              <ConfirmationAction
                onClick={() => {
                  transport.skipStep?.(step.id);
                  onAnswer(step.id, "skipped");
                  toast.success(`Skipped "${step.title}"`);
                }}
                variant="outline"
              >
                Skip
              </ConfirmationAction>
            )}
            {canVerify && (
              <ConfirmationAction
                onClick={() => {
                  transport.verifyStep?.(step.id);
                  onAnswer(step.id, "verified");
                  toast.success(`Verified "${step.title}"`);
                }}
              >
                Verify
              </ConfirmationAction>
            )}
          </ConfirmationActions>
        </Confirmation>
      )}
      {failedEffects.map((effect) => (
        <div className="flex items-center gap-2 ps-6" key={effect.id}>
          <span className="min-w-0 flex-1 type-small text-destructive-ink">
            {effect.description}
            {effect.error ? `: ${effect.error}` : ""}
          </span>
          {transport.retryEffect && (
            <Button
              aria-label={`Retry: ${effect.description}`}
              onClick={() => {
                transport.retryEffect?.(effect.id);
                toast.success(`Retrying "${effect.description}"`);
              }}
              size="sm"
              variant="outline"
            >
              <Icon icon={RotateCcwIcon} size="sm" tone="inherit" />
              Retry
            </Button>
          )}
        </div>
      ))}
    </TaskItem>
  );
}

function RunTask({ transport, run, className }: RunInlineProps) {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const caps = transport.capabilities;
  const done = run.plan.filter((s) => s.status === "done").length;
  const canPause = Boolean(caps.pause && transport.pause) && run.status === "running";
  const canResume = Boolean(caps.pause && transport.resume) && run.status === "paused";
  const canCancel = Boolean(transport.cancel) && CANCELLABLE.has(run.status);
  const { reverse, irreversible } = compensationOrder(run);
  const askingId = run.plan.find((s) => s.confidence === "low" && (s.status === "running" || s.status === "pending"))?.id;
  const canUndo = run.status === "completed" && reverse.length > 0 && Boolean(caps.compensation && transport.compensate);

  return (
    <Task className={cn("flex flex-col gap-3", className)} defaultOpen>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <TaskTrigger className="min-w-0 flex-1" title={`${run.goal} · ${done} of ${run.plan.length}`}>
          <Button type="button" variant="ghost" size="sm" className="w-full justify-start text-foreground">
            <Icon icon={ListChecksIcon} size="sm" tone="inherit" />
            <span className="min-w-0 truncate">{`${run.goal} · ${done} of ${run.plan.length}`}</span>
            <Icon className="transition-transform duration-normal ease-enter group-data-[state=open]:rotate-180" icon={ChevronDownIcon} size="sm" tone="inherit" />
          </Button>
        </TaskTrigger>
        <div className="flex items-center gap-2">
          {canPause && (
            <Button
              onClick={() => {
                transport.pause?.();
                toast.success("Pausing after this step");
              }}
              size="sm"
              variant="outline"
            >
              <Icon icon={PauseIcon} size="sm" tone="inherit" />
              Pause
            </Button>
          )}
          {canResume && (
            <Button
              onClick={() => {
                void transport.resume?.();
                toast.success("Resuming");
              }}
              size="sm"
            >
              <Icon icon={PlayIcon} size="sm" tone="inherit" />
              Resume
            </Button>
          )}
          {canCancel && (
            <Button
              onClick={() => {
                transport.cancel?.();
                toast.success("Cancelling the run");
              }}
              size="sm"
              variant="ghost"
            >
              <Icon icon={XIcon} size="sm" tone="inherit" />
              Cancel
            </Button>
          )}
        </div>
      </div>
      <p aria-live="polite" className="type-small text-muted-foreground" role="status">
        {RUN_STATUS_LABEL[run.status]}
      </p>
      <TaskContent>
        {run.plan.map((step) => (
          <StepRow
            answer={answers[step.id]}
            askFirst={step.id === askingId}
            effects={run.effects.filter((e) => e.stepId === step.id)}
            key={step.id}
            onAnswer={(id, a) => setAnswers((prev) => ({ ...prev, [id]: a }))}
            run={run}
            step={step}
            transport={transport}
          />
        ))}
      </TaskContent>
      {(canUndo || (run.status === "completed" && irreversible.length > 0)) && (
        <div className="flex flex-col gap-2">
          {canUndo && (
            <div className="flex items-center gap-3">
              <Button
                onClick={() => {
                  transport.compensate?.();
                  toast.success("Undoing changes");
                }}
                variant="outline"
              >
                <Icon icon={Undo2Icon} size="sm" tone="inherit" />
                Undo changes
              </Button>
              <span className="type-small text-muted-foreground">
                {`${reverse.length} ${reverse.length === 1 ? "change" : "changes"} can be undone`}
              </span>
            </div>
          )}
          {irreversible.length > 0 && (
            <p className="type-small text-muted-foreground">
              {`Can't be undone: ${irreversible.map((e) => e.description).join(", ")}`}
            </p>
          )}
        </div>
      )}
    </Task>
  );
}

function HandoffForm({ transport, run }: { transport: AgentTransport; run: Run }) {
  const [sent, setSent] = useState(false);
  const handed = run.handoff?.owner || run.handoff?.note || sent;
  const canHandoff = Boolean(transport.capabilities.handoff && transport.handoff);

  const showForm = !handed && canHandoff;
  if (!showForm && !run.handoff) return null;

  return (
    <div className="flex flex-col gap-3">
      {showForm && (
        <Question
          onSubmit={({ selectedValues, text }) => {
            transport.handoff?.(text?.trim() || undefined, selectedValues[0]);
            setSent(true);
            toast.success(selectedValues[0] ? `Handed off to ${selectedValues[0]}` : "Handed off");
          }}
          selectionMode="single"
        >
          <div className="flex flex-col gap-1">
            <QuestionPrompt>Who should take this over?</QuestionPrompt>
            <QuestionDescription>Choose an owner and leave a note for them.</QuestionDescription>
          </div>
          <QuestionOptions aria-label="Owner">
            {HANDOFF_OWNERS.map((owner) => (
              <QuestionOption key={owner} value={owner}>
                {owner}
              </QuestionOption>
            ))}
          </QuestionOptions>
          <QuestionInput aria-label="Note for the owner" placeholder="What should they know?" />
          <QuestionActions>
            <QuestionSubmit>Hand off</QuestionSubmit>
          </QuestionActions>
        </Question>
      )}
      {run.handoff && <HandoffSummary handoff={run.handoff} />}
    </div>
  );
}

function HandoffSummary({ handoff }: { handoff: NonNullable<Run["handoff"]> }) {
  const lists: [string, string[]][] = [
    ["Done", handoff.done],
    ["Failed", handoff.failed],
    ["Unknown", handoff.unknown],
  ];
  return (
    <section aria-label="Handoff summary" className="flex flex-col gap-2 rounded-xl bg-muted p-4">
      <p className="type-small text-foreground">{handoff.goal}</p>
      {lists
        .filter(([, items]) => items.length > 0)
        .map(([label, items]) => (
          <p className="type-small text-muted-foreground" key={label}>
            <span className="text-foreground">{label}:</span> {items.join(", ")}
          </p>
        ))}
      {handoff.owner && (
        <p className="type-small text-muted-foreground">
          <span className="text-foreground">Owner:</span> {handoff.owner}
        </p>
      )}
      {handoff.note && (
        <p className="type-small text-muted-foreground">
          <span className="text-foreground">Note:</span> {handoff.note}
        </p>
      )}
    </section>
  );
}

function RunErrorNotice({ error }: { error: NonNullable<Run["error"]> }) {
  return (
    <Alert variant="destructive">
      <AlertTitle>{error.what}</AlertTitle>
      <AlertDescription>
        <p>{error.why}</p>
        <p>{error.next}</p>
      </AlertDescription>
    </Alert>
  );
}

export function RunInline({ transport, run, className }: RunInlineProps) {
  const proposed = run.status === "proposed";
  const needsHandoff = run.status === "handoff_required" || Boolean(run.error?.fatal && run.handoff === undefined && transport.handoff);

  return (
    <div className={cn("flex flex-col gap-3", className)} data-run-status={run.status}>
      {proposed ? (
        <ProposedPlan key={run.version} run={run} transport={transport} />
      ) : (
        <>
          <Confirmation
            approval={{ id: `plan-${run.version}`, approved: true }}
            className={RECORD_CONFIRMATION}
            state="approval-responded"
          >
            <ConfirmationTitle>
              <ConfirmationAccepted>
                <span className="optical-mark">
                  <Icon icon={CheckIcon} size="sm" tone="success" />
                  <span>{`Plan v${run.version} approved`}</span>
                </span>
              </ConfirmationAccepted>
            </ConfirmationTitle>
          </Confirmation>
          <RunTask run={run} transport={transport} />
        </>
      )}
      {/* The reducer keeps the last error after recovery; show it only while it still applies. */}
      {run.error && ERROR_STATUSES.has(run.status) && <RunErrorNotice error={run.error} />}
      {(needsHandoff || run.handoff) && <HandoffForm run={run} transport={transport} />}
    </div>
  );
}

export function RunQueue({ transport, run, className }: RunInlineProps) {
  const queued = transport.capabilities.queue ? queueMessages(run.queue) : [];
  // One confirm for the whole queue (not one dialog per row), and it knows
  // where focus goes once the row it removed is gone.
  const [removing, setRemoving] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const opener = useRef<string | null>(null);
  const focusNext = useRef<string | null>(null);
  if (queued.length === 0) return null;

  const ids = queued.map((m) => m.id);
  const move = (index: number, by: -1 | 1) => {
    const to = index + by;
    if (to < 0 || to >= ids.length) return;
    const next = [...ids];
    [next[index], next[to]] = [next[to], next[index]];
    transport.reorderQueue?.(next);
  };
  const confirmRemove = () => {
    if (!removing) return;
    const at = ids.indexOf(removing);
    focusNext.current = ids[at + 1] ?? ids[at - 1] ?? null;
    transport.dequeue?.(removing);
    toast.success("Removed from the queue");
  };
  /* After a remove: the next message's Remove (the previous one at the end),
     or the message field once the queue is empty. After a cancel: the Remove
     that opened the dialog. */
  const restoreFocus = (event: Event) => {
    event.preventDefault();
    const list = listRef.current;
    const want = focusNext.current ?? opener.current;
    focusNext.current = null;
    opener.current = null;
    const target = Array.from(list?.querySelectorAll<HTMLElement>("[data-queue-remove]") ?? []).find(
      (el) => el.dataset.queueRemove === want,
    );
    const field = list?.closest<HTMLElement>("[data-slot=workspace-composer]")?.querySelector<HTMLElement>("textarea");
    (target ?? field)?.focus();
  };
  // Reordering, sending and removing change the queue: QueueItemAction is
  // always visible, never hover-only (reel 03). An edge move is
  // `aria-disabled`, not `disabled`, so focus stays on it after the item
  // reaches the top or the bottom.

  return (
    <Queue className={cn("max-h-40 w-full overflow-y-auto", className)}>
      <QueueSection>
        <QueueSectionTrigger>
          <QueueSectionLabel count={queued.length} label="Queued" />
        </QueueSectionTrigger>
        <QueueSectionContent>
          <ul ref={listRef}>
            {queued.map((message, i) => {
              const text = message.parts.find((p) => p.type === "text")?.text ?? "";
              const files = message.parts.filter((p) => p.type === "file");
              return (
                <QueueItem key={message.id}>
                  <div className="flex items-center gap-2">
                    <QueueItemIndicator />
                    <QueueItemContent>{text}</QueueItemContent>
                    <QueueItemActions>
                      {transport.reorderQueue && (
                        <>
                          <QueueItemAction
                            aria-disabled={i === 0 || undefined}
                            aria-label="Move up"
                            onClick={() => move(i, -1)}
                          >
                            <Icon icon={ArrowUpIcon} size="xs" tone="inherit" />
                          </QueueItemAction>
                          <QueueItemAction
                            aria-disabled={i === queued.length - 1 || undefined}
                            aria-label="Move down"
                            onClick={() => move(i, 1)}
                          >
                            <Icon icon={ArrowDownIcon} size="xs" tone="inherit" />
                          </QueueItemAction>
                        </>
                      )}
                      {transport.sendQueuedNow && (
                        <QueueItemAction
                          aria-label="Send now"
                          onClick={() => {
                            transport.sendQueuedNow?.(message.id);
                            toast.success("Sent now");
                          }}
                        >
                          <Icon icon={SendHorizontalIcon} size="xs" tone="inherit" />
                        </QueueItemAction>
                      )}
                      {transport.dequeue && (
                        <QueueItemAction
                          aria-label="Remove from queue"
                          data-queue-remove={message.id}
                          onClick={() => {
                            opener.current = message.id;
                            setRemoving(message.id);
                          }}
                        >
                          <Icon icon={Trash2Icon} size="xs" tone="inherit" />
                        </QueueItemAction>
                      )}
                    </QueueItemActions>
                  </div>
                  {files.length > 0 && (
                    <QueueItemAttachment>
                      {files.map((f, n) =>
                        f.mediaType?.startsWith("image/") && f.url ? (
                          <QueueItemImage alt={f.filename ?? "Attached image"} key={n} src={f.url} />
                        ) : (
                          <QueueItemFile key={n}>{f.filename ?? "Attachment"}</QueueItemFile>
                        ),
                      )}
                    </QueueItemAttachment>
                  )}
                </QueueItem>
              );
            })}
          </ul>
        </QueueSectionContent>
      </QueueSection>
      {transport.dequeue && (
        <AlertDialog open={removing !== null} onOpenChange={(open) => !open && setRemoving(null)}>
          <AlertDialogContent onCloseAutoFocus={restoreFocus}>
            <AlertDialogHeader>
              <AlertDialogTitle>Remove this message from the queue?</AlertDialogTitle>
              <AlertDialogDescription>It will not be sent.</AlertDialogDescription>
            </AlertDialogHeader>
            <TooltipProvider>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={confirmRemove}>Remove</AlertDialogAction>
              </AlertDialogFooter>
            </TooltipProvider>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </Queue>
  );
}

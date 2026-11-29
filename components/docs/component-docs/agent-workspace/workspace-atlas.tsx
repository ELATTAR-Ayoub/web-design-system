"use client";

import { CubeAvatar as AgentAvatar } from "@/components/agent/avatar/cube-avatar";
import { AGENT_STATES, AGENT_STATE_LABEL, type AgentState } from "@/components/agent/core/states";
import { RUN_STATUS_LABEL, type RunStatus, type StepStatus } from "@/components/agent/core/run";
import type { ConversationSummary } from "@/components/agent/core/conversations";
import { STEP_STATUS_LABEL, StepStatusMark } from "@/components/agent/workspace/step-status";
import { WorkspaceHistory } from "@/components/agent/workspace/workspace-history";
import { DsSection, StateCell, StateGrid } from "@/components/ds/kit";
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar";

const RUN_STATUSES: RunStatus[] = [
  "proposed", "queued", "running", "paused", "waiting_for_approval",
  "partially_failed", "cancelling", "cancelled", "compensating",
  "compensated", "handoff_required", "completed",
];

const RUN_TO_STEP: Record<RunStatus, StepStatus> = {
  proposed: "pending",
  queued: "pending",
  running: "running",
  paused: "pending",
  waiting_for_approval: "pending",
  partially_failed: "failed",
  cancelling: "running",
  cancelled: "skipped",
  compensating: "running",
  compensated: "done",
  handoff_required: "failed",
  completed: "done",
};

export function RunStatusAtlas() {
  return (
    <StateGrid cols={4}>
      {RUN_STATUSES.map((status) => (
        <StateCell key={status} label={RUN_STATUS_LABEL[status]} note={status}>
          <p className="optical-mark type-small text-muted-foreground">
            <StepStatusMark status={RUN_TO_STEP[status]} decorative />
            {STEP_STATUS_LABEL[RUN_TO_STEP[status]]}
          </p>
        </StateCell>
      ))}
    </StateGrid>
  );
}

export function AvatarStateAtlas() {
  return (
    <StateGrid cols={6}>
      {AGENT_STATES.map((state: AgentState) => (
        <StateCell key={state} label={AGENT_STATE_LABEL[state]} note={state}>
          <AgentAvatar state={state} size="sm" />
        </StateCell>
      ))}
    </StateGrid>
  );
}

// A fixed clock, so the groups render the same on the server and the client.
const NOW = Date.parse("2026-03-12T12:00:00Z");
const HISTORY: ConversationSummary[] = [
  { id: "q1", title: "Q1 revenue review", updatedAt: "2026-03-12T09:10:00Z" },
  { id: "inv", title: "Overdue invoices", updatedAt: "2026-03-11T16:40:00Z" },
  { id: "ret", title: "Retention cohort, March", updatedAt: "2026-03-08T11:00:00Z" },
];
const noop = () => {};

// The real history panel in a static sidebar (collapsible="none"), so each
// state renders without a transport or a viewport-sized shell.
function HistoryCell({ items, loading = false }: { items: ConversationSummary[]; loading?: boolean }) {
  return (
    <SidebarProvider className="min-h-0 w-full">
      <Sidebar collapsible="none" className="h-auto w-full rounded-xl">
        <WorkspaceHistory activeId="q1" items={items} loading={loading} now={NOW} onNew={noop} onOpen={noop} />
      </Sidebar>
    </SidebarProvider>
  );
}

export function HistoryStateAtlas() {
  return (
    <StateGrid cols={3}>
      <StateCell label="loading" note="conversations.loading · skeleton rows at the rows' footprint, aria-busy">
        <HistoryCell items={[]} loading />
      </StateCell>
      <StateCell label="empty" note="no conversations yet">
        <HistoryCell items={[]} />
      </StateCell>
      <StateCell label="rest" note="grouped by age, the open one current">
        <HistoryCell items={HISTORY} />
      </StateCell>
    </StateGrid>
  );
}

export function WorkspaceAtlas() {
  return (
    <div className="flex flex-col">
      <DsSection
        id="atlas-run-status"
        title="Every run status maps to one step mark"
        description="All 12 RunStatus values: RUN_STATUS_LABEL beside the StepStatusMark a step wears in the workspace, mapped for display only."
      >
        <RunStatusAtlas />
      </DsSection>
      <DsSection
        id="atlas-avatar-states"
        title="The avatar draws all 26 agent states"
        description="All 26 AgentState values: AgentAvatar and AGENT_STATE_LABEL."
      >
        <AvatarStateAtlas />
      </DsSection>
      <DsSection
        id="atlas-history"
        title="History loads, sits empty or groups by age"
        description="WorkspaceHistory loading (conversations.loading), empty and grouped: the real panel the workspace puts in its Sidebar."
      >
        <HistoryStateAtlas />
      </DsSection>
    </div>
  );
}

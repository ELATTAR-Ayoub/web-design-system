"use client";

import { useState } from "react";

import { CubeAvatar as AgentAvatar } from "@/components/agent/avatar/cube-avatar";
import { AGENT_STATES, AGENT_STATE_LABEL, type AgentState } from "@/components/agent/core/states";
import { StateCell, StateGrid } from "@/components/ds/kit";
import { Button } from "@/components/ui/button";

export function AvatarMatrix({ accent }: { accent?: string }) {
  return (
    <StateGrid cols={5}>
      {AGENT_STATES.map((state) => (
        <StateCell key={state} label={AGENT_STATE_LABEL[state]}>
          <AgentAvatar state={state} size="lg" accent={accent} />
        </StateCell>
      ))}
    </StateGrid>
  );
}

export function AvatarPlayground() {
  const [state, setState] = useState<AgentState>("thinking");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-5 rounded-lg bg-muted p-6">
        <AgentAvatar state={state} size="xl" />
        <p className="type-body text-foreground" role="status">
          {AGENT_STATE_LABEL[state]}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {AGENT_STATES.map((s) => (
          <Button key={s} size="sm" variant={s === state ? "default" : "outline"} onClick={() => setState(s)}>
            {s}
          </Button>
        ))}
      </div>
    </div>
  );
}

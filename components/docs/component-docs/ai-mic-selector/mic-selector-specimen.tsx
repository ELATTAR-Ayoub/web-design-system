"use client";

import * as React from "react";
import { MicIcon } from "lucide-react";

import {
  MicSelector,
  MicSelectorContent,
  MicSelectorEmpty,
  MicSelectorInput,
  MicSelectorItem,
  MicSelectorLabel,
  MicSelectorList,
  MicSelectorTrigger,
  MicSelectorValue,
} from "@/components/ai-elements/mic-selector";
import { Icon } from "@/components/ui/icon";

/** `ready` follows the browser's own device lookup; the other two pin the
 *  list in that state, so the docs can show it whatever the reader's devices. */
type ListState = "ready" | "loading" | "error";

const noop = () => {};

function DeviceList({ list = "ready" }: { list?: ListState }) {
  return (
    <>
      <MicSelectorInput />
      <MicSelectorEmpty />
      <MicSelectorList
        loading={list === "loading" ? true : undefined}
        error={list === "error" ? true : undefined}
        onRetry={list === "error" ? noop : undefined}
      >
        {(devices) =>
          devices.map((device) => (
            <MicSelectorItem key={device.deviceId} value={device.deviceId}>
              <MicSelectorLabel device={device} />
            </MicSelectorItem>
          ))
        }
      </MicSelectorList>
    </>
  );
}

export function MicSelectorSpecimen({ list = "ready" }: { list?: ListState }) {
  const [value, setValue] = React.useState<string | undefined>();
  return (
    <MicSelector onValueChange={setValue} value={value}>
      <MicSelectorTrigger className="w-72 justify-between">
        <MicSelectorValue />
      </MicSelectorTrigger>
      <MicSelectorContent>
        <DeviceList list={list} />
      </MicSelectorContent>
    </MicSelector>
  );
}

export function MicSelectorCompactSpecimen() {
  const [value, setValue] = React.useState<string | undefined>();
  return (
    <div className="flex items-center">
      <Icon icon={MicIcon} size="md" tone="muted" label="Microphone" />
      <MicSelector onValueChange={setValue} value={value}>
        <MicSelectorTrigger aria-label="Choose microphone" size="sm" type="button" variant="ghost" />
        <MicSelectorContent popoverOptions={{ align: "start", side: "bottom" }}>
          <DeviceList />
        </MicSelectorContent>
      </MicSelector>
    </div>
  );
}

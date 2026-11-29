"use client";

import * as React from "react";

import { SpeechInput, type SpeechInputState } from "@/components/ai-elements/speech-input";

const FIXED_TRANSCRIPT = "Remind me to send the invoice on Friday.";

export function SpeechInputSpecimen({
  disabled = false,
  compact = false,
  preferMediaRecorder = false,
  state,
}: {
  disabled?: boolean;
  compact?: boolean;
  preferMediaRecorder?: boolean;
  /** Pin the button in one state (listening, processing, error), whatever the browser allows. */
  state?: SpeechInputState;
}) {
  const [text, setText] = React.useState("");
  const [listening, setListening] = React.useState(false);

  return (
    <div className="flex flex-col items-start gap-3">
      <SpeechInput
        disabled={disabled}
        onAudioRecorded={async () => FIXED_TRANSCRIPT}
        onListeningChange={setListening}
        onTranscriptionChange={(next) => setText((prev) => (prev ? `${prev} ${next}` : next))}
        preferMediaRecorder={preferMediaRecorder}
        state={state}
        {...(compact ? { size: "icon-sm" as const } : {})}
      />
      <p className="type-small text-muted-foreground" aria-live="polite">
        {state
          ? `Pinned: ${state}.`
          : `${listening ? "Listening." : "Not listening."} ${text ? `Heard: ${text}` : "Nothing heard yet."}`}
      </p>
    </div>
  );
}

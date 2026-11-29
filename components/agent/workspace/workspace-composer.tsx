"use client";

import * as React from "react";
import { GaugeIcon, GlobeIcon, ListCollapseIcon, SquareSlashIcon } from "lucide-react";
import { toast } from "sonner";

import {
  AttachmentHoverCard,
  AttachmentHoverCardContent,
  AttachmentHoverCardTrigger,
  Attachment,
  AttachmentInfo,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
  getAttachmentLabel,
  getMediaCategory,
} from "@/components/ai-elements/attachments";
import {
  Context,
  ContextCacheUsage,
  ContextContent,
  ContextContentBody,
  ContextContentFooter,
  ContextContentHeader,
  ContextInputUsage,
  ContextOutputUsage,
  ContextReasoningUsage,
  ContextTrigger,
} from "@/components/ai-elements/context";
import {
  MicSelector,
  MicSelectorContent,
  MicSelectorEmpty,
  MicSelectorInput,
  MicSelectorItem,
  MicSelectorLabel,
  MicSelectorList,
  MicSelectorTrigger,
} from "@/components/ai-elements/mic-selector";
import {
  ModelSelector,
  ModelSelectorContent,
  ModelSelectorEmpty,
  ModelSelectorGroup,
  ModelSelectorInput,
  ModelSelectorItem,
  ModelSelectorList,
  ModelSelectorLogo,
  ModelSelectorName,
  ModelSelectorTrigger,
} from "@/components/ai-elements/model-selector";
import {
  PromptInput,
  PromptInputActionAddAttachments,
  PromptInputActionMenu,
  PromptInputActionMenuContent,
  PromptInputActionMenuItem,
  PromptInputActionMenuTrigger,
  PromptInputBody,
  PromptInputButton,
  PromptInputCommand,
  PromptInputCommandEmpty,
  PromptInputCommandGroup,
  PromptInputCommandInput,
  PromptInputCommandItem,
  PromptInputCommandList,
  PromptInputFooter,
  PromptInputHeader,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  usePromptInputAttachments,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { SpeechInput } from "@/components/ai-elements/speech-input";
import { Transcription, TranscriptionSegment } from "@/components/ai-elements/transcription";
import { Icon } from "@/components/ui/icon";
import {
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Spinner } from "@/components/ui/spinner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MAX_FILE_BYTES, readAttachment, serialiseAttachments } from "@/components/agent/core/attachments";
import type { AgentCommand, Attachment as AgentAttachment, AgentTransport, PromptSource, SendOptions } from "@/components/agent/core/types";
import { EffortSlider, isMaxEffort } from "@/components/agent/parts/effort-slider";
import { SparkField, type SparkFieldHandle } from "@/components/agent/parts/spark-field";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

import { contextProps } from "./reply-model";

export type VoiceState = "idle" | "listening" | "thinking" | "speaking";

export type WorkspaceComposerProps = {
  transport: AgentTransport;
  value: string;
  onValueChange: (value: string) => void;
  onSubmit: (text: string, options: SendOptions) => void;
  onStop: () => void;
  status: "ready" | "submitted" | "streaming" | "error";
  models?: { id: string; name: string; provider?: string }[];
  model?: string;
  onModelChange?: (id: string) => void;
  webSearch: boolean;
  onWebSearchChange: (on: boolean) => void;
  sources?: PromptSource[];
  commands?: AgentCommand[];
  efforts?: string[];
  effort?: string;
  onEffortChange?: (effort: string) => void;
  dock?: React.ReactNode;
  onVoiceStateChange?: (state: VoiceState) => void;
  disabled?: boolean;
  disabledReason?: string;
  className?: string;
};

const COMPACT_BELOW = 448;

const SUMMARISE_AT = 0.9;

const subscribeNever = () => () => {};
const canRecognise = () =>
  typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
const canRecord = () => typeof window !== "undefined" && "MediaRecorder" in window && "mediaDevices" in navigator;

const isBusy = (status: WorkspaceComposerProps["status"]) => status === "submitted" || status === "streaming";

async function toAttachment(part: PromptInputMessage["files"][number]): Promise<AgentAttachment> {
  const name = part.filename ?? "attachment";
  const type = part.mediaType ?? "";
  let file: File;
  try {
    const blob = await (await fetch(part.url)).blob();
    file = new File([blob], name, { type: type || blob.type });
  } catch {
    file = new File([], name, { type });
  }
  return readAttachment(file);
}

function ComposerAttachment({
  attachment,
  onRemove,
}: {
  attachment: ReturnType<typeof usePromptInputAttachments>["files"][number];
  onRemove: (id: string) => void;
}) {
  const handleRemove = React.useCallback(() => onRemove(attachment.id), [onRemove, attachment.id]);
  const category = getMediaCategory(attachment);
  const label = getAttachmentLabel(attachment);

  return (
    <AttachmentHoverCard>
      <AttachmentHoverCardTrigger asChild>
        {/* The remove control is the chip's trailing icon, always visible: a
            destructive action is never hidden behind hover (reel 03). */}
        <Attachment data={attachment} onRemove={handleRemove}>
          <AttachmentPreview />
          <AttachmentInfo />
          <AttachmentRemove />
        </Attachment>
      </AttachmentHoverCardTrigger>
      <AttachmentHoverCardContent>
        <div className="flex flex-col gap-3">
          {category === "image" && attachment.type === "file" && attachment.url ? (
            // Concentric: the card is 14 with an 8 inset, so the well is 6.
            <div className="flex max-h-96 w-80 items-center justify-center overflow-hidden rounded-sm bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={label}
                className="max-h-full max-w-full object-contain"
                height={384}
                src={attachment.url}
                width={320}
              />
            </div>
          ) : null}
          <div className="flex flex-col gap-1">
            <p className="type-nav">{label}</p>
            {attachment.mediaType ? (
              <p className="type-identifier text-muted-foreground">{attachment.mediaType}</p>
            ) : null}
          </div>
        </div>
      </AttachmentHoverCardContent>
    </AttachmentHoverCard>
  );
}

function ComposerAttachments() {
  const attachments = usePromptInputAttachments();
  if (attachments.files.length === 0) return null;
  return (
    <Attachments variant="inline">
      {attachments.files.map((file) => (
        <ComposerAttachment key={file.id} attachment={file} onRemove={attachments.remove} />
      ))}
    </Attachments>
  );
}

const sourceChip = (s: PromptSource) => ({
  type: "source-document" as const,
  id: s.id,
  sourceId: s.id,
  title: s.label,
  filename: s.description,
  mediaType: "text/plain",
});

function paletteTrigger(previous: string, next: string, caret: number): "@" | "/" | null {
  if (next.length !== previous.length + 1 || caret < 1) return null;
  const typed = next[caret - 1];
  if (typed !== "@" && typed !== "/") return null;
  return caret === 1 || /\s/.test(next[caret - 2]) ? typed : null;
}

function ComposerSubmit({
  status,
  onStop,
  hasText,
  disabled,
}: {
  status: WorkspaceComposerProps["status"];
  onStop: () => void;
  hasText: boolean;
  disabled?: boolean;
}) {
  const attachments = usePromptInputAttachments();
  const busy = isBusy(status);
  const empty = !hasText && attachments.files.length === 0;
  return <PromptInputSubmit disabled={busy ? false : disabled || empty} onStop={onStop} status={status} />;
}

export function WorkspaceComposer({
  transport,
  value,
  onValueChange,
  onSubmit,
  onStop,
  status,
  models,
  model,
  onModelChange,
  webSearch,
  onWebSearchChange,
  sources,
  commands,
  efforts,
  effort,
  onEffortChange,
  dock,
  onVoiceStateChange,
  disabled,
  disabledReason,
  className,
}: WorkspaceComposerProps) {
  const { capabilities, usage, summarise } = transport;
  const showModels = Boolean(models?.length && capabilities.models);
  const selectedModel = models?.find((m) => m.id === model) ?? models?.[0];
  const [modelOpen, setModelOpen] = React.useState(false);
  const [micId, setMicId] = React.useState<string | undefined>();
  const [summarising, setSummarising] = React.useState(false);

  const recording = Boolean(transport.transcribe);
  const dictation = React.useSyncExternalStore(subscribeNever, recording ? canRecord : canRecognise, () => false);
  const valueRef = React.useRef(value);
  const [listening, setListening] = React.useState(false);
  const [dictated, setDictated] = React.useState(false);
  const [thinking, setThinking] = React.useState(false);
  const [transcribing, setTranscribing] = React.useState(false);
  const [segments, setSegments] = React.useState<{ text: string; startSecond: number; endSecond: number }[]>([]);

  React.useEffect(() => {
    valueRef.current = value;
  }, [value]);

  const handleListeningChange = React.useCallback((next: boolean) => {
    setListening(next);
    if (next) setSegments([]);
  }, []);

  if (dictated && !value.trim()) setDictated(false);

  // Thinking lasts until the send settles; adjusting state during render is the supported idiom.
  const [prevStatus, setPrevStatus] = React.useState(status);
  if (prevStatus !== status) {
    setPrevStatus(status);
    if (isBusy(prevStatus) && status === "ready" && thinking) setThinking(false);
  }

  const voiceState: VoiceState = listening ? "listening" : thinking || transcribing ? "thinking" : "idle";
  const reported = React.useRef<VoiceState>("idle");
  const onVoiceStateChangeRef = React.useRef(onVoiceStateChange);
  React.useEffect(() => {
    onVoiceStateChangeRef.current = onVoiceStateChange;
  });
  React.useEffect(() => {
    if (reported.current === voiceState) return;
    reported.current = voiceState;
    onVoiceStateChangeRef.current?.(voiceState);
  }, [voiceState]);
  // Leaving while the voice is active must not strand the header's orb.
  React.useEffect(
    () => () => {
      if (reported.current !== "idle") {
        reported.current = "idle";
        onVoiceStateChangeRef.current?.("idle");
      }
    },
    [],
  );

  const handleTranscription = React.useCallback(
    (text: string) => {
      const chunk = text.trim();
      if (!chunk) return;
      const current = valueRef.current;
      const next = current && !/\s$/.test(current) ? `${current} ${chunk}` : `${current}${chunk}`;
      valueRef.current = next;
      onValueChange(next);
      setDictated(true);
      setSegments((prev) => [...prev, { text: chunk, startSecond: prev.length, endSecond: prev.length + 1 }]);
    },
    [onValueChange],
  );

  const transcribe = transport.transcribe;
  const handleAudio = React.useCallback(
    async (audio: Blob) => {
      if (!transcribe) return "";
      setTranscribing(true);
      try {
        return await transcribe(audio);
      } catch {
        toast.error("Could not transcribe that recording. Try again.");
        return "";
      } finally {
        setTranscribing(false);
      }
    },
    [transcribe],
  );

  const showSources = Boolean(capabilities.sources && sources?.length);
  const [chosen, setChosen] = React.useState<PromptSource[]>([]);
  const [palette, setPalette] = React.useState<"@" | "/" | null>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const insertAt = React.useRef<number | null>(null);
  const skills = (commands ?? []).filter((c) => c.group === "skill");

  const closePalette = () => setPalette(null);

  const addSource = (source: PromptSource) => {
    setChosen((prev) => (prev.some((s) => s.id === source.id) ? prev : [...prev, source]));
    closePalette();
  };
  const removeSource = (id: string) => setChosen((prev) => prev.filter((s) => s.id !== id));
  const toggleSource = (source: PromptSource, on: boolean) =>
    setChosen((prev) => (on ? (prev.some((s) => s.id === source.id) ? prev : [...prev, source]) : prev.filter((s) => s.id !== source.id)));

  const runCommand = React.useCallback((command: AgentCommand) => {
    setPalette(null);
    if (command.run) {
      command.run();
      return;
    }
    const insert = command.directive ?? `/${command.id}`;
    const current = valueRef.current;
    const at = Math.min(insertAt.current ?? current.length, current.length);
    const head = current.slice(0, at);
    const tail = current.slice(at);
    const next = `${head}${head && !/\s$/.test(head) ? " " : ""}${insert} ${tail.replace(/^\s+/, "")}`;
    valueRef.current = next;
    onValueChange(next);
  }, [onValueChange]);

  const handleTextChange = React.useCallback((event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const next = event.currentTarget.value;
    const caret = event.currentTarget.selectionStart ?? next.length;
    const trigger = paletteTrigger(valueRef.current, next, caret);
    if ((trigger === "@" && showSources) || (trigger === "/" && commands?.length)) {
      const without = next.slice(0, caret - 1) + next.slice(caret);
      valueRef.current = without;
      onValueChange(without);
      insertAt.current = caret - 1;
      setPalette(trigger);
      return;
    }
    valueRef.current = next;
    onValueChange(next);
    sparks.current?.bump();
  }, [showSources, commands?.length, onValueChange]);

  const showEffort = Boolean(efforts?.length && onEffortChange);
  const [effortOpen, setEffortOpen] = React.useState(false);
  const maxed = showEffort && isMaxEffort(efforts ?? [], effort);
  const reduce = usePrefersReducedMotion();
  const [focused, setFocused] = React.useState(false);
  const sparks = React.useRef<SparkFieldHandle>(null);
  const sparking = maxed && focused && !reduce;

  /* Measured, not a media query; a layout effect so the first frame is right. */
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [compact, setCompact] = React.useState(false);
  React.useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === "undefined") return undefined;
    const measure = () => {
      const width = root.getBoundingClientRect().width;
      setCompact(width > 0 && width < COMPACT_BELOW);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  const handleSubmit = async (message: PromptInputMessage) => {
    const text = message.text.trim();
    if (!text && message.files.length === 0) return;
    const read = message.files.length ? await Promise.all(message.files.map(toAttachment)) : [];
    const payload = read.length ? serialiseAttachments(text, read) : { text, attachments: [] as AgentAttachment[] };
    const options: SendOptions = {
      ...(payload.attachments.length ? { attachments: payload.attachments } : {}),
      ...(payload.text !== text ? { wireText: payload.text } : {}),
      ...(showModels && selectedModel ? { model: selectedModel.id } : {}),
      ...(webSearch ? { webSearch: true } : {}),
      ...(showSources && chosen.length ? { sources: chosen.map((s) => s.id) } : {}),
    };
    valueRef.current = "";
    setChosen([]);
    if (dictated) {
      setDictated(false);
      setThinking(true);
    }
    onValueChange("");
    onSubmit(text, options);
  };

  const handleSummarise = async () => {
    if (!summarise || summarising) return;
    setSummarising(true);
    try {
      await summarise();
      toast.success("Conversation summarised");
    } catch {
      toast.error("Could not summarise the conversation. Try again.");
    } finally {
      setSummarising(false);
    }
  };

  const usedFraction = usage && usage.maxTokens > 0 ? usage.usedTokens / usage.maxTokens : 0;
  const offerSummarise = Boolean(summarise) && usedFraction >= SUMMARISE_AT;

  const showFiles = capabilities.attachments !== "none";
  const plusMenu =
    showFiles || showSources || skills.length ? (
      <PromptInputActionMenu>
        <PromptInputActionMenuTrigger aria-label="Add files, sources or skills" disabled={disabled} />
        <PromptInputActionMenuContent className="w-64">
          {showFiles ? <PromptInputActionAddAttachments /> : null}
          {showSources ? (
            <>
              {showFiles ? <DropdownMenuSeparator /> : null}
              <DropdownMenuLabel>Sources</DropdownMenuLabel>
              {sources?.map((source) => (
                <DropdownMenuCheckboxItem
                  checked={chosen.some((c) => c.id === source.id)}
                  key={source.id}
                  onCheckedChange={(on) => toggleSource(source, on === true)}
                  // Several sources can be picked in one visit: keep the panel open.
                  onSelect={(event) => event.preventDefault()}
                >
                  {source.icon ? <Icon icon={source.icon} size="md" tone="inherit" /> : null}
                  {source.label}
                </DropdownMenuCheckboxItem>
              ))}
            </>
          ) : null}
          {skills.length ? (
            <>
              {showFiles || showSources ? <DropdownMenuSeparator /> : null}
              <DropdownMenuLabel>Skills</DropdownMenuLabel>
              {skills.map((skill) => (
                <PromptInputActionMenuItem key={skill.id} onSelect={() => runCommand(skill)}>
                  <Icon icon={skill.icon ?? SquareSlashIcon} size="md" tone="inherit" />
                  {skill.label}
                </PromptInputActionMenuItem>
              ))}
            </>
          ) : null}
        </PromptInputActionMenuContent>
      </PromptInputActionMenu>
    ) : null;

  const dictationControl = dictation ? (
    <div className="flex shrink-0 items-center" data-slot="composer-dictation">
      <SpeechInput
        className="shrink-0"
        deviceId={recording ? micId : undefined}
        disabled={disabled}
        onAudioRecorded={recording ? handleAudio : undefined}
        onListeningChange={handleListeningChange}
        onTranscriptionChange={handleTranscription}
        preferMediaRecorder={recording}
        size="icon-sm"
        // Inside the form, a bare button would submit the message.
        type="button"
        variant="ghost"
      />
      {recording ? (
        <MicSelector onValueChange={setMicId} value={micId}>
          <MicSelectorTrigger aria-label="Choose microphone" size="icon-sm" type="button" variant="ghost" />
          <MicSelectorContent popoverOptions={{ align: "end", side: "top" }}>
            <MicSelectorInput />
            <MicSelectorEmpty />
            <MicSelectorList>
              {(devices) =>
                devices.map((device) => (
                  <MicSelectorItem key={device.deviceId} value={device.deviceId}>
                    <MicSelectorLabel device={device} />
                  </MicSelectorItem>
                ))
              }
            </MicSelectorList>
          </MicSelectorContent>
        </MicSelector>
      ) : null}
    </div>
  ) : null;

  const secondary = (
    <div className="flex min-w-0 items-center gap-1" data-slot="composer-options">
      <PromptInputButton
        aria-label="Search the web"
        aria-pressed={webSearch}
        onClick={() => onWebSearchChange(!webSearch)}
        tooltip="Search the web for this message"
        type="button"
        variant={webSearch ? "default" : "ghost"}
      >
        <Icon icon={GlobeIcon} size="md" />
        <span className="hidden @sm/composer:inline">Search</span>
      </PromptInputButton>

      {showModels && selectedModel ? (
        <ModelSelector onOpenChange={setModelOpen} open={modelOpen}>
          <ModelSelectorTrigger asChild>
            <PromptInputButton type="button">
              {selectedModel.provider ? <ModelSelectorLogo provider={selectedModel.provider} /> : null}
              <ModelSelectorName className="max-w-20 truncate @sm/composer:max-w-40">{selectedModel.name}</ModelSelectorName>
            </PromptInputButton>
          </ModelSelectorTrigger>
          <ModelSelectorContent title="Choose a model">
            <ModelSelectorInput placeholder="Search models..." />
            <ModelSelectorList>
              <ModelSelectorEmpty>No models found.</ModelSelectorEmpty>
              {Array.from(new Set(models?.map((m) => m.provider ?? "Models"))).map((provider) => (
                <ModelSelectorGroup heading={provider} key={provider}>
                  {models
                    ?.filter((m) => (m.provider ?? "Models") === provider)
                    .map((m) => (
                      <ModelSelectorItem
                        key={m.id}
                        onSelect={() => {
                          onModelChange?.(m.id);
                          setModelOpen(false);
                        }}
                        value={`${m.name} ${m.id}`}
                      >
                        {m.provider ? <ModelSelectorLogo provider={m.provider} /> : null}
                        <ModelSelectorName>{m.name}</ModelSelectorName>
                      </ModelSelectorItem>
                    ))}
                </ModelSelectorGroup>
              ))}
            </ModelSelectorList>
          </ModelSelectorContent>
        </ModelSelector>
      ) : null}

      {showEffort && effort ? (
        <Popover onOpenChange={setEffortOpen} open={effortOpen}>
          <PopoverTrigger asChild>
            <PromptInputButton
              aria-label={`Choose effort, ${effort}`}
              className={cn(maxed && "text-agent hover:text-agent")}
              disabled={disabled}
              type="button"
            >
              <Icon icon={GaugeIcon} size="md" tone="inherit" />
              <span className="hidden @sm/composer:inline">{effort}</span>
            </PromptInputButton>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            aria-label="Effort"
            className="w-64"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              textareaRef.current?.focus();
            }}
            side="top"
          >
            <EffortSlider
              efforts={efforts ?? []}
              onEscape={() => setEffortOpen(false)}
              onValueChange={(level) => onEffortChange?.(level)}
              value={effort}
            />
          </PopoverContent>
        </Popover>
      ) : null}
    </div>
  );

  const meters =
    offerSummarise || usage ? (
      <div className="flex shrink-0 items-center gap-1" data-slot="composer-meters">
        {offerSummarise ? (
          <PromptInputButton
            aria-label="Summarise"
            aria-busy={summarising || undefined}
            disabled={summarising || status !== "ready"}
            onClick={handleSummarise}
            tooltip="Condense this conversation to free up context"
            type="button"
          >
            {summarising ? <Spinner aria-hidden data-optical-icon="" /> : <Icon icon={ListCollapseIcon} size="md" />}
            <span className="hidden @sm/composer:inline">Summarise</span>
          </PromptInputButton>
        ) : null}
        {usage ? (
          <Context {...contextProps(usage)}>
            <ContextTrigger className="[&>span]:hidden @sm/composer:[&>span]:inline" size="sm" />
            <ContextContent>
              <ContextContentHeader />
              <ContextContentBody>
                <ContextInputUsage />
                <ContextOutputUsage />
                <ContextReasoningUsage />
                <ContextCacheUsage />
              </ContextContentBody>
              <ContextContentFooter />
            </ContextContent>
          </Context>
        ) : null}
      </div>
    ) : null;

  return (
    <TooltipProvider>
      <div
        data-slot="workspace-composer"
        data-compact={compact ? "" : undefined}
        ref={rootRef}
        // `--composer-r`: the field's corner. Standalone it is 18 (2xl); nested
        // in a rounded frame it is the frame's inner radius (`--inner-r`, set
        // by the frame as its corner less the inset), so it stays concentric.
        // AgentWorkspace's frame sets none on purpose: its 16 inset is about
        // its 18 corner, and the field keeps 18 (decided; see agent-workspace).
        className={cn(
          "@container/composer flex w-full flex-col [--composer-r:var(--inner-r,var(--radius-2xl))]",
          className,
        )}
      >
        {dock ? (
          <div
            data-slot="workspace-composer-dock"
            // The dock spans the composer's straight top edge: inset by the
            // field's corner on each side, so its sides meet the field where
            // the curve ends. Its own bottom is square, tucked on top.
            className="px-(--composer-r) *:rounded-b-none"
          >
            {dock}
          </div>
        ) : null}

        <Popover onOpenChange={(open) => (open ? undefined : closePalette())} open={palette !== null}>
          <PopoverAnchor asChild>
            <div>
              <PromptInput
                // The field's corner is `--composer-r`. Its buttons take theirs from
                // `--slot-radius` (field corner − inset), so the slot radius must be
                // the same value, or every button is drawn for the input group's
                // default 10 corner.
                className="[&_[data-slot=input-group]]:isolate [&_[data-slot=input-group]]:rounded-(--composer-r) [&_[data-slot=input-group]]:[--slot-radius:var(--composer-r)]"
                globalDrop
                multiple
                maxFileSize={MAX_FILE_BYTES}
                onError={(error) => toast.error(error.message)}
                onSubmit={handleSubmit}
              >
                <SparkField active={sparking} ref={sparks} />
                <PromptInputHeader>
                  <ComposerAttachments />
                  {showSources && chosen.length > 0 ? (
                    <Attachments aria-label="Sources" variant="inline">
                      {chosen.map((source) => (
                        <Attachment data={sourceChip(source)} key={source.id} onRemove={() => removeSource(source.id)}>
                          <AttachmentPreview />
                          <AttachmentInfo />
                          <AttachmentRemove label={`Remove ${source.label}`} />
                        </Attachment>
                      ))}
                    </Attachments>
                  ) : null}
                  {listening && segments.length > 0 ? (
                    <Transcription
                      aria-live="polite"
                      className="w-full"
                      currentTime={segments.length - 0.5}
                      segments={segments}
                    >
                      {(segment, index) => (
                        <TranscriptionSegment
                          key={`${segment.startSecond}-${segment.endSecond}`}
                          index={index}
                          segment={segment}
                        />
                      )}
                    </Transcription>
                  ) : null}
                  {transcribing ? (
                    <Shimmer as="p" className="type-small text-muted-foreground">
                      Transcribing…
                    </Shimmer>
                  ) : null}
                </PromptInputHeader>

                <PromptInputBody>
                  <PromptInputTextarea
                    aria-label="Message"
                    disabled={disabled}
                    onBlur={() => setFocused(false)}
                    onChange={handleTextChange}
                    onFocus={() => setFocused(true)}
                    ref={textareaRef}
                    placeholder={disabled && disabledReason ? disabledReason : "Message the agent…"}
                    value={value}
                  />
                </PromptInputBody>

                <PromptInputFooter>
                  <PromptInputTools className="min-w-0 flex-1 flex-wrap gap-y-1">
                    {plusMenu}
                    {compact ? null : secondary}
                  </PromptInputTools>

                  <div className="ms-auto flex shrink-0 items-center gap-1">
                    {compact ? null : meters}
                    {dictationControl}
                    <ComposerSubmit disabled={disabled} hasText={value.trim().length > 0} onStop={onStop} status={status} />
                  </div>
                </PromptInputFooter>
              </PromptInput>
            </div>
          </PopoverAnchor>
          <PopoverContent
            align="start"
            aria-label={palette === "@" ? "Sources" : "Commands"}
            className="p-0"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              textareaRef.current?.focus();
            }}
            side="top"
          >
            <PromptInputCommand>
              <PromptInputCommandInput
                aria-label={palette === "@" ? "Search sources" : "Search commands"}
                placeholder={palette === "@" ? "Add a source…" : "Run a command…"}
              />
              <PromptInputCommandList>
                <PromptInputCommandEmpty>{palette === "@" ? "No sources found." : "No commands found."}</PromptInputCommandEmpty>
                {palette === "@" ? (
                  <PromptInputCommandGroup heading="Sources">
                    {sources
                      ?.filter((s) => !chosen.some((c) => c.id === s.id))
                      .map((source) => (
                        <PromptInputCommandItem
                          key={source.id}
                          onSelect={() => addSource(source)}
                          value={`${source.label} ${source.description ?? ""}`}
                        >
                          {source.icon ? <Icon icon={source.icon} size="md" tone="inherit" /> : null}
                          <span className="flex min-w-0 flex-col">
                            <span className="type-nav truncate">{source.label}</span>
                            {source.description ? (
                              <span className="type-small truncate text-muted-foreground">{source.description}</span>
                            ) : null}
                          </span>
                        </PromptInputCommandItem>
                      ))}
                  </PromptInputCommandGroup>
                ) : (
                  <PromptInputCommandGroup heading="Commands">
                    {commands?.map((command) => (
                      <PromptInputCommandItem
                        key={command.id}
                        onSelect={() => runCommand(command)}
                        value={`${command.label} ${command.hint ?? ""}`}
                      >
                        <Icon icon={command.icon ?? SquareSlashIcon} size="md" tone="inherit" />
                        <span className="flex min-w-0 flex-col">
                          <span className="type-nav truncate">
                          {command.group === "skill" || command.label.startsWith("/") ? command.label : `/${command.label}`}
                          </span>
                          {command.hint ? (
                            <span className="type-small truncate text-muted-foreground">{command.hint}</span>
                          ) : null}
                        </span>
                      </PromptInputCommandItem>
                    ))}
                  </PromptInputCommandGroup>
                )}
              </PromptInputCommandList>
            </PromptInputCommand>
          </PopoverContent>
        </Popover>

        {compact ? (
          <div className="mt-2 flex items-center gap-1 px-1" data-slot="composer-below">
            {secondary}
            <div className="ms-auto">{meters}</div>
          </div>
        ) : null}
      </div>
    </TooltipProvider>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";
import { MicIcon, SquareIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onstart: ((this: SpeechRecognition, ev: Event) => void) | null;
  onend: ((this: SpeechRecognition, ev: Event) => void) | null;
  onresult:
    | ((this: SpeechRecognition, ev: SpeechRecognitionEvent) => void)
    | null;
  onerror:
    | ((this: SpeechRecognition, ev: SpeechRecognitionErrorEvent) => void)
    | null;
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
  isFinal: boolean;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

type SpeechInputMode = "speech-recognition" | "media-recorder" | "none";

export type SpeechInputProps = ComponentProps<typeof Button> & {
  onTranscriptionChange?: (text: string) => void;
  onAudioRecorded?: (audioBlob: Blob) => Promise<string>;
  lang?: string;
  // Vendored change: an input device for the MediaRecorder path, so a microphone picker (MicSelector) can take effect.
  deviceId?: string;
  // Vendored change: reports every listening start/stop on both paths, because the button's listening state is otherwise private to this component.
  onListeningChange?: (listening: boolean) => void;
  // Vendored change: record and hand the audio to `onAudioRecorded` even where SpeechRecognition exists.
  preferMediaRecorder?: boolean;
  // Vendored change: a failure (microphone blocked, recognition error, transcription throwing) used to be swallowed. It now marks the button invalid, names the next step in its label, and is reported here so the caller can show it.
  onError?: (message: string) => void;
  // Vendored change: show one state regardless of the browser (a docs specimen, a host driving its own recorder). Unset, the button follows its own recognition / recording state.
  state?: SpeechInputState;
};

export type SpeechInputState = "idle" | "listening" | "processing" | "error";

const ERROR_MESSAGES = {
  microphone: "Microphone unavailable. Allow microphone access, then try again.",
  recognition: "Dictation stopped with an error. Try again.",
  transcription: "Couldn't transcribe the recording. Try again.",
} as const;

type SpeechInputError = keyof typeof ERROR_MESSAGES;

const detectSpeechInputMode = (preferMediaRecorder?: boolean): SpeechInputMode => {
  if (typeof window === "undefined") {
    return "none";
  }

  if (preferMediaRecorder && "MediaRecorder" in window && "mediaDevices" in navigator) {
    return "media-recorder";
  }

  if ("SpeechRecognition" in window || "webkitSpeechRecognition" in window) {
    return "speech-recognition";
  }

  if ("MediaRecorder" in window && "mediaDevices" in navigator) {
    return "media-recorder";
  }

  return "none";
};

export const SpeechInput = ({
  className,
  onTranscriptionChange,
  onAudioRecorded,
  lang = "en-US",
  deviceId,
  onListeningChange,
  preferMediaRecorder,
  onError,
  state,
  variant = "default",
  ...props
}: SpeechInputProps) => {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<SpeechInputError | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mode] = useState<SpeechInputMode>(() =>
    detectSpeechInputMode(preferMediaRecorder)
  );
  const [isRecognitionReady, setIsRecognitionReady] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const onTranscriptionChangeRef = useRef<
    SpeechInputProps["onTranscriptionChange"]
  >(onTranscriptionChange);
  const onAudioRecordedRef =
    useRef<SpeechInputProps["onAudioRecorded"]>(onAudioRecorded);
  const deviceIdRef = useRef(deviceId);
  const onListeningChangeRef = useRef(onListeningChange);
  const onErrorRef = useRef(onError);
  const lastListeningRef = useRef(false);

  // Vendored change: these were plain assignments in the render body, which is reading/writing a ref during render (react-hooks/refs).
  useEffect(() => {
    onTranscriptionChangeRef.current = onTranscriptionChange;
    onAudioRecordedRef.current = onAudioRecorded;
    deviceIdRef.current = deviceId;
    onListeningChangeRef.current = onListeningChange;
    onErrorRef.current = onError;
  });

  const fail = useCallback((kind: SpeechInputError) => {
    setIsListening(false);
    setError(kind);
    onErrorRef.current?.(ERROR_MESSAGES[kind]);
  }, []);

  // Vendored change: report the listening flag upward (only on a real change).
  useEffect(() => {
    if (lastListeningRef.current === isListening) {
      return;
    }
    lastListeningRef.current = isListening;
    onListeningChangeRef.current?.(isListening);
  }, [isListening]);

  useEffect(() => {
    if (mode !== "speech-recognition") {
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const speechRecognition = new SpeechRecognition();

    speechRecognition.continuous = true;
    speechRecognition.interimResults = true;
    speechRecognition.lang = lang;

    const handleStart = () => {
      setIsListening(true);
    };

    const handleEnd = () => {
      setIsListening(false);
    };

    const handleResult = (event: Event) => {
      const speechEvent = event as SpeechRecognitionEvent;
      let finalTranscript = "";

      for (
        let i = speechEvent.resultIndex;
        i < speechEvent.results.length;
        i += 1
      ) {
        const result = speechEvent.results[i];
        if (result.isFinal) {
          finalTranscript += result[0]?.transcript ?? "";
        }
      }

      if (finalTranscript) {
        onTranscriptionChangeRef.current?.(finalTranscript);
      }
    };

    const handleError = (event: Event) => {
      const code = (event as SpeechRecognitionErrorEvent).error;
      // "aborted" and "no-speech" are a normal stop, not a failure.
      if (code === "aborted" || code === "no-speech") {
        setIsListening(false);
        return;
      }
      fail(
        code === "not-allowed" || code === "audio-capture"
          ? "microphone"
          : "recognition"
      );
    };

    speechRecognition.addEventListener("start", handleStart);
    speechRecognition.addEventListener("end", handleEnd);
    speechRecognition.addEventListener("result", handleResult);
    speechRecognition.addEventListener("error", handleError);

    recognitionRef.current = speechRecognition;
    // Vendored change: setState was called synchronously in the same tick as the effect body (react-hooks/set-state-in-effect).
    queueMicrotask(() => setIsRecognitionReady(true));

    return () => {
      speechRecognition.removeEventListener("start", handleStart);
      speechRecognition.removeEventListener("end", handleEnd);
      speechRecognition.removeEventListener("result", handleResult);
      speechRecognition.removeEventListener("error", handleError);
      speechRecognition.stop();
      recognitionRef.current = null;
      setIsRecognitionReady(false);
    };
  }, [mode, lang, fail]);

  useEffect(
    () => () => {
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
      }
      if (streamRef.current) {
        for (const track of streamRef.current.getTracks()) {
          track.stop();
        }
      }
    },
    []
  );

  const startMediaRecorder = useCallback(async () => {
    if (!onAudioRecordedRef.current) {
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: deviceIdRef.current
          ? { deviceId: { exact: deviceIdRef.current } }
          : true,
      });
      streamRef.current = stream;
      const mediaRecorder = new MediaRecorder(stream);
      audioChunksRef.current = [];

      const handleDataAvailable = (event: BlobEvent) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      const handleStop = async () => {
        for (const track of stream.getTracks()) {
          track.stop();
        }
        streamRef.current = null;

        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });

        if (audioBlob.size > 0 && onAudioRecordedRef.current) {
          setIsProcessing(true);
          try {
            const transcript = await onAudioRecordedRef.current(audioBlob);
            if (transcript) {
              onTranscriptionChangeRef.current?.(transcript);
            }
          } catch {
            fail("transcription");
          } finally {
            setIsProcessing(false);
          }
        }
      };

      const handleError = () => {
        fail("microphone");
        for (const track of stream.getTracks()) {
          track.stop();
        }
        streamRef.current = null;
      };

      mediaRecorder.addEventListener("dataavailable", handleDataAvailable);
      mediaRecorder.addEventListener("stop", handleStop);
      mediaRecorder.addEventListener("error", handleError);

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsListening(true);
    } catch {
      fail("microphone");
    }
  }, [fail]);

  const stopMediaRecorder = useCallback(() => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
    }
    setIsListening(false);
  }, []);

  const toggleListening = useCallback(() => {
    setError(null);
    if (mode === "speech-recognition" && recognitionRef.current) {
      if (isListening) {
        recognitionRef.current.stop();
      } else {
        recognitionRef.current.start();
      }
    } else if (mode === "media-recorder") {
      if (isListening) {
        stopMediaRecorder();
      } else {
        startMediaRecorder();
      }
    }
  }, [mode, isListening, startMediaRecorder, stopMediaRecorder]);

  // A forced `state` wins over the live one; an error forced without a live
  // failure reads as the most common one (the microphone is blocked).
  const shown: SpeechInputState =
    state ??
    (isProcessing ? "processing" : isListening ? "listening" : error ? "error" : "idle");
  const errorKind: SpeechInputError | null =
    shown === "error" ? (error ?? "microphone") : null;

  const isDisabled =
    shown === "processing" ||
    (state === undefined &&
      (mode === "none" ||
        (mode === "speech-recognition" && !isRecognitionReady) ||
        (mode === "media-recorder" && !onAudioRecorded)));

  const label =
    shown === "processing"
      ? "Transcribing"
      : shown === "listening"
        ? "Stop dictation"
        : errorKind
          ? `Start dictation. ${ERROR_MESSAGES[errorKind]}`
          : mode === "none" && state === undefined
            ? "Dictation isn't available in this browser"
            : "Start dictation";

  // Vendored change: upstream pinged three rings around the button while
  // listening, inside a wrapper that only existed to hold them; both are gone.
  // Swapped hand-rolled bg-primary / bg-destructive and hover opacity overrides
  // for the button's own `variant`.
  return (
    <Button
      aria-busy={shown === "processing" || undefined}
      aria-invalid={errorKind ? true : undefined}
      aria-label={label}
      // Vendored change: no aria-pressed — the label already names the next action, and a pressed state on a label that changes reads twice.
      className={className}
      data-state={shown}
      disabled={isDisabled}
      onClick={toggleListening}
      // Vendored change: standalone main action is 40px; a consumer may pass size="icon-sm" inside a toolbar.
      size="icon"
      title={errorKind ? ERROR_MESSAGES[errorKind] : undefined}
      {...props}
      // Vendored change: a caller's `variant` styles the button at rest only.
      variant={shown === "listening" ? "destructive" : variant}
    >
      {/* The spinner is the icon while transcribing: `data-optical-icon` keeps the button square. */}
      {shown === "processing" && <Spinner aria-hidden data-optical-icon="" />}
      {shown === "listening" && <Icon icon={SquareIcon} size="md" />}
      {(shown === "idle" || shown === "error") && <Icon icon={MicIcon} size="md" />}
    </Button>
  );
};

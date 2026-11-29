"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type CopyStatus = "idle" | "copied" | "failed";

/**
 * Copies text and reports what happened, so every copy button shows the same
 * three states: idle, copied, and failed (the clipboard can be blocked by
 * permissions or an insecure origin). The status returns to idle after
 * `timeout`, and a pending reset is cleared before it is re-armed or when the
 * component unmounts.
 */
export function useCopyToClipboard({
  timeout = 2000,
  onCopy,
  onError,
  write,
}: {
  timeout?: number;
  /** Writes the text somewhere other than the system clipboard (a test, an
   * embedding host). Defaults to `navigator.clipboard.writeText`. */
  write?: (text: string) => Promise<void>;
  onCopy?: () => void;
  onError?: (error: Error) => void;
} = {}) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const settle = useCallback(
    (next: CopyStatus) => {
      clearTimeout(timer.current);
      setStatus(next);
      timer.current = setTimeout(() => setStatus("idle"), timeout);
    },
    [timeout],
  );

  const copy = useCallback(
    async (text: string) => {
      try {
        if (write) {
          await write(text);
        } else {
          if (typeof window === "undefined" || !navigator.clipboard?.writeText) {
            throw new Error("Clipboard API not available");
          }
          await navigator.clipboard.writeText(text);
        }
        settle("copied");
        onCopy?.();
        return true;
      } catch (error) {
        settle("failed");
        onError?.(error instanceof Error ? error : new Error(String(error)));
        return false;
      }
    },
    [settle, onCopy, onError, write],
  );

  return { status, copy };
}

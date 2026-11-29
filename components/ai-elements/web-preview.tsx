"use client";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { CircleAlertIcon, ChevronDownIcon, GlobeIcon, TerminalIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export interface WebPreviewContextValue {
  url: string;
  setUrl: (url: string) => void;
  consoleOpen: boolean;
  setConsoleOpen: (open: boolean) => void;
}

const WebPreviewContext = createContext<WebPreviewContextValue | null>(null);

const useWebPreview = () => {
  const context = useContext(WebPreviewContext);
  if (!context) {
    throw new Error("WebPreview components must be used within a WebPreview");
  }
  return context;
};

export type WebPreviewProps = ComponentProps<"div"> & {
  defaultUrl?: string;
  onUrlChange?: (url: string) => void;
  // Vendored change: seeds the console's open state, which lives here in the root's context — upstream offered no way to start with it open.
  defaultConsoleOpen?: boolean;
};

export const WebPreview = ({
  className,
  children,
  defaultUrl = "",
  defaultConsoleOpen = false,
  onUrlChange,
  ...props
}: WebPreviewProps) => {
  const [url, setUrl] = useState(defaultUrl);
  const [consoleOpen, setConsoleOpen] = useState(defaultConsoleOpen);

  const handleUrlChange = useCallback(
    (newUrl: string) => {
      setUrl(newUrl);
      onUrlChange?.(newUrl);
    },
    [onUrlChange]
  );

  const contextValue = useMemo<WebPreviewContextValue>(
    () => ({
      consoleOpen,
      setConsoleOpen,
      setUrl: handleUrlChange,
      url,
    }),
    [consoleOpen, handleUrlChange, url]
  );

  return (
    <WebPreviewContext.Provider value={contextValue}>
      <div
        className={cn(
          // 8 in from the 18px card: the bar's controls, the frame and the
          // console all take 18 − 8 = 10 (`--inner-r`).
          "flex size-full flex-col gap-2 rounded-2xl bg-muted p-2 [--inner-r:calc(var(--radius-2xl)-var(--spacing)*2)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </WebPreviewContext.Provider>
  );
};

export type WebPreviewNavigationProps = ComponentProps<"div">;

export const WebPreviewNavigation = ({
  className,
  children,
  ...props
}: WebPreviewNavigationProps) => (
  <div
    className={cn("flex items-center gap-1", className)}
    {...props}
  >
    {children}
  </div>
);

export type WebPreviewNavigationButtonProps = ComponentProps<typeof Button> & {
  tooltip?: string;
};

/** Vendored change: the upstream `h-8 w-8 p-0` override is the real `icon-sm` size: an optical 32px square. */
export const WebPreviewNavigationButton = ({
  className,
  onClick,
  disabled,
  tooltip,
  children,
  ...props
}: WebPreviewNavigationButtonProps) => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          // An icon-only control is named by its tooltip; a text label names
          // itself (a caller's own `aria-label` still wins, below).
          aria-label={typeof children === "string" ? undefined : tooltip}
          disabled={disabled}
          onClick={onClick}
          // At the card's 8px inset, so concentric with it (10), like the URL field.
          className={cn("rounded-[var(--inner-r,var(--radius-md))]", className)}
          size="icon-sm"
          variant="ghost"
          {...props}
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>{tooltip}</p>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

export type WebPreviewUrlProps = ComponentProps<typeof Input>;

export const WebPreviewUrl = ({
  value,
  onChange,
  onKeyDown,
  ...props
}: WebPreviewUrlProps) => {
  const { url, setUrl } = useWebPreview();
  const [prevUrl, setPrevUrl] = useState(url);
  const [inputValue, setInputValue] = useState(url);

  if (url !== prevUrl) {
    setPrevUrl(url);
    setInputValue(url);
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
    onChange?.(event);
  };

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter") {
        const target = event.target as HTMLInputElement;
        setUrl(target.value);
      }
      onKeyDown?.(event);
    },
    [setUrl, onKeyDown]
  );

  return (
    <Input
      className="flex-1 rounded-[var(--inner-r,var(--radius-lg))] bg-background"
      onChange={onChange ?? handleChange}
      onKeyDown={handleKeyDown}
      placeholder="Enter URL..."
      value={value ?? inputValue}
      {...props}
    />
  );
};

// Vendored change: Omit the iframe's own `loading` ("eager" | "lazy") before redefining it — upstream intersected the two, so a JSX loading view did not type-check.
export type WebPreviewBodyProps = Omit<ComponentProps<"iframe">, "loading"> & {
  /** Your own loading view, rendered as given (you decide when). Without it the body shows a spinner until the page loads. */
  loading?: ReactNode;
  /** Vendored change: an iframe cannot report a failed load itself, so the caller says so; the body then shows what went wrong and a Reload. */
  error?: ReactNode;
  /** Called by the error state's Reload, after the frame is reloaded. */
  onRetry?: () => void;
};

// Overlays cover the frame instead of replacing it, so no state moves the layout.
const bodyOverlay = "absolute inset-0 grid place-items-center bg-background p-6";

export const WebPreviewBody = ({
  className,
  loading,
  error,
  onRetry,
  onLoad,
  src,
  ...props
}: WebPreviewBodyProps) => {
  const { url } = useWebPreview();
  const frameSrc = (src ?? url) || undefined;
  const [loadedSrc, setLoadedSrc] = useState<string | undefined>();
  const [reloads, setReloads] = useState(0);
  const waiting = frameSrc !== undefined && loadedSrc !== frameSrc && !error;
  const state = error ? "error" : frameSrc === undefined ? "empty" : waiting ? "loading" : "ready";

  const handleLoad = useCallback(
    (event: React.SyntheticEvent<HTMLIFrameElement>) => {
      setLoadedSrc(frameSrc);
      onLoad?.(event);
    },
    [frameSrc, onLoad]
  );

  const handleRetry = useCallback(() => {
    setLoadedSrc(undefined);
    setReloads((count) => count + 1);
    onRetry?.();
  }, [onRetry]);

  return (
    <div
      aria-busy={waiting || undefined}
      className="relative flex-1 overflow-hidden rounded-[var(--inner-r,var(--radius-lg))] bg-background"
      data-state={state}
    >
      <iframe
        className={cn("size-full", className)}
        key={reloads}
        onLoad={handleLoad}
        // oxlint-disable-next-line eslint-plugin-react(iframe-missing-sandbox)
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
        src={frameSrc}
        title="Preview"
        {...props}
      />
      {loading !== undefined
        ? loading
        : waiting && (
            <div className={bodyOverlay}>
              <Spinner aria-label="Loading preview" />
            </div>
          )}
      {state === "empty" && (
        <div className={cn(bodyOverlay, "type-small text-muted-foreground")}>
          <p className="optical-row optical-md">
            <Icon icon={GlobeIcon} tone="muted" />
            Enter a URL above to preview it here.
          </p>
        </div>
      )}
      {error && (
        <div className={bodyOverlay}>
          <Alert className="max-w-sm" variant="destructive">
            <Icon icon={CircleAlertIcon} />
            <AlertTitle>The preview did not load</AlertTitle>
            <AlertDescription>
              {error === true ? "Check the address, then reload." : error}
            </AlertDescription>
            <AlertAction>
              <Button onClick={handleRetry} variant="outline">
                Reload
              </Button>
            </AlertAction>
          </Alert>
        </div>
      )}
    </div>
  );
};

export type WebPreviewConsoleProps = ComponentProps<"div"> & {
  logs?: {
    level: "log" | "warn" | "error";
    message: string;
    timestamp: Date;
  }[];
};

export const WebPreviewConsole = ({
  className,
  logs = [],
  children,
  ...props
}: WebPreviewConsoleProps) => {
  const { consoleOpen, setConsoleOpen } = useWebPreview();

  return (
    <Collapsible
      className={cn(// Vendored change: the console is an ink surface in both themes.
        "overflow-hidden rounded-[var(--inner-r,var(--radius-lg))] bg-ink text-ink-foreground type-code", className)}
      onOpenChange={setConsoleOpen}
      open={consoleOpen}
      {...props}
    >
      {/* The shared disclosure row, on ink: same radius as the console it fills, square at the seam when open. */}
      <CollapsibleTrigger className="disclosure-row disclosure-row-inset optical optical-md rounded-[var(--inner-r,var(--radius-lg))] text-ink-foreground hover:bg-ink-surface data-[state=open]:rounded-b-none">
        <Icon className="text-ink-muted" icon={TerminalIcon} />
        <span className="min-w-0 flex-1 truncate type-nav">Console</span>
        <Icon className="text-ink-muted" data-disclosure-chevron="" icon={ChevronDownIcon} />
      </CollapsibleTrigger>
      <CollapsibleContent className="optical-inline optical-md pb-(--px)">
        <div className="max-h-48 space-y-1 overflow-y-auto">
          {logs.length === 0 ? (
            <p className="text-ink-muted">No console output</p>
          ) : (
            logs.map((log) => (
              <div
                className={cn(
                  "type-code",
                  log.level === "error" && "text-ink-signal",
                  log.level === "warn" && "text-ink-warning",
                  log.level === "log" && "text-ink-foreground"
                )}
                key={`${log.timestamp.getTime()}-${log.level}-${log.message}`}
              >
                <span className="text-ink-faint">
                  {log.timestamp.toLocaleTimeString()}
                </span>{" "}
                {log.message}
              </div>
            ))
          )}
          {children}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

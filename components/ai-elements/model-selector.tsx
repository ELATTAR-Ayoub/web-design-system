import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

export type ModelSelectorProps = ComponentProps<typeof Dialog>;

export const ModelSelector = (props: ModelSelectorProps) => (
  <Dialog {...props} />
);

export type ModelSelectorTriggerProps = ComponentProps<typeof DialogTrigger>;

export const ModelSelectorTrigger = (props: ModelSelectorTriggerProps) => (
  <DialogTrigger {...props} />
);

export type ModelSelectorContentProps = ComponentProps<typeof DialogContent> & {
  title?: ReactNode;
};

export const ModelSelectorContent = ({
  className,
  children,
  title = "Model Selector",
  // Vendored change: a search dialog has no corner ✕ — it sat on top of the search field.
  showCloseButton = false,
  ...props
}: ModelSelectorContentProps) => (
  <DialogContent
    aria-describedby={undefined}
    showCloseButton={showCloseButton}
    className={cn(
      "border-none! p-0 outline-none!",
      className
    )}
    {...props}
  >
    <DialogTitle className="sr-only">{title}</DialogTitle>
    <Command>{children}</Command>
  </DialogContent>
);

export type ModelSelectorDialogProps = ComponentProps<typeof CommandDialog>;

export const ModelSelectorDialog = (props: ModelSelectorDialogProps) => (
  <CommandDialog {...props} />
);

export type ModelSelectorInputProps = ComponentProps<typeof CommandInput>;

// The search field keeps CommandInput's own height: no padding override.
export const ModelSelectorInput = (props: ModelSelectorInputProps) => (
  <CommandInput {...props} />
);

export type ModelSelectorListProps = ComponentProps<typeof CommandList> & {
  /** The model list is still loading: skeleton rows the height of real ones. */
  loading?: boolean;
  /** Loading failed: shown in place of the list, with `onRetry` as the way out. */
  error?: ReactNode;
  onRetry?: () => void;
};

// Vendored change: optional loading and error states. Loading keeps the list's
// footprint with item-height skeleton rows; an error says what happened and
// offers a retry, so the dialog never sits empty with no way forward.
export const ModelSelectorList = ({
  loading = false,
  error,
  onRetry,
  children,
  ...props
}: ModelSelectorListProps) => {
  if (error) {
    return (
      <CommandList {...props}>
        <div
          className="flex flex-col items-center gap-3 py-6 text-center type-small text-muted-foreground"
          data-slot="model-selector-error"
          role="alert"
        >
          <p className="text-destructive-ink">{error}</p>
          {onRetry && (
            <Button onClick={onRetry} size="sm" type="button" variant="secondary">
              Try again
            </Button>
          )}
        </div>
      </CommandList>
    );
  }

  if (loading) {
    return (
      <CommandList aria-busy {...props}>
        <div className="flex flex-col gap-1 p-2" data-slot="model-selector-loading">
          <span className="sr-only">Loading models</span>
          {SKELETON_ROWS.map((row) => (
            <Skeleton className="min-h-(--size-target-min) rounded-md" key={row} />
          ))}
        </div>
      </CommandList>
    );
  }

  return <CommandList {...props}>{children}</CommandList>;
};

const SKELETON_ROWS = ["a", "b", "c", "d"] as const;

export type ModelSelectorEmptyProps = ComponentProps<typeof CommandEmpty>;

export const ModelSelectorEmpty = ({
  children = "No models match that search.",
  ...props
}: ModelSelectorEmptyProps) => <CommandEmpty {...props}>{children}</CommandEmpty>;

export type ModelSelectorGroupProps = ComponentProps<typeof CommandGroup>;

export const ModelSelectorGroup = (props: ModelSelectorGroupProps) => (
  <CommandGroup {...props} />
);

export type ModelSelectorItemProps = ComponentProps<typeof CommandItem>;

export const ModelSelectorItem = (props: ModelSelectorItemProps) => (
  <CommandItem {...props} />
);

export type ModelSelectorShortcutProps = ComponentProps<typeof CommandShortcut>;

export const ModelSelectorShortcut = (props: ModelSelectorShortcutProps) => (
  <CommandShortcut {...props} />
);

export type ModelSelectorSeparatorProps = ComponentProps<
  typeof CommandSeparator
>;

export const ModelSelectorSeparator = (props: ModelSelectorSeparatorProps) => (
  <CommandSeparator {...props} />
);

export type ModelSelectorLogoProps = Omit<
  ComponentProps<"span">,
  "children"
> & {
  src?: string;
  provider:
    | "moonshotai-cn"
    | "lucidquery"
    | "moonshotai"
    | "zai-coding-plan"
    | "alibaba"
    | "xai"
    | "vultr"
    | "nvidia"
    | "upstage"
    | "groq"
    | "github-copilot"
    | "mistral"
    | "vercel"
    | "nebius"
    | "deepseek"
    | "alibaba-cn"
    | "google-vertex-anthropic"
    | "venice"
    | "chutes"
    | "cortecs"
    | "github-models"
    | "togetherai"
    | "azure"
    | "baseten"
    | "huggingface"
    | "opencode"
    | "fastrouter"
    | "google"
    | "google-vertex"
    | "cloudflare-workers-ai"
    | "inception"
    | "wandb"
    | "openai"
    | "zhipuai-coding-plan"
    | "perplexity"
    | "openrouter"
    | "zenmux"
    | "v0"
    | "iflowcn"
    | "synthetic"
    | "deepinfra"
    | "zhipuai"
    | "submodel"
    | "zai"
    | "inference"
    | "requesty"
    | "morph"
    | "lmstudio"
    | "anthropic"
    | "aihubmix"
    | "fireworks-ai"
    | "modelscope"
    | "llama"
    | "scaleway"
    | "amazon-bedrock"
    | "cerebras"
    // oxlint-disable-next-line typescript-eslint(ban-types) -- intentional pattern for autocomplete-friendly string union
    | (string & {});
};

// Vendored change: no remote logo fetch; a token-styled monogram unless the caller passes src, which is never colour-inverted.
export const ModelSelectorLogo = ({
  provider,
  src,
  className,
  ...props
}: ModelSelectorLogoProps) =>
  src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...(props as ComponentProps<"img">)}
      alt={`${provider} logo`}
      className={cn("size-5 shrink-0 rounded-full object-contain", className)}
      data-optical-icon
      data-slot="model-selector-logo"
      height={20}
      src={src}
      width={20}
    />
  ) : (
    <span
      {...props}
      aria-hidden="true"
      className={cn(
        "type-label inline-grid size-5 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground",
        className
      )}
      data-optical-icon
      data-provider={provider}
      data-slot="model-selector-logo"
    >
      {provider.slice(0, 1).toUpperCase()}
    </span>
  );

export type ModelSelectorLogoGroupProps = ComponentProps<"div">;

// Vendored change: logos are matched by `data-slot` (a monogram is a span, not an img) and separated by a background outline rather than a dark-mode fill.
export const ModelSelectorLogoGroup = ({
  className,
  ...props
}: ModelSelectorLogoGroupProps) => (
  <div
    className={cn(
      "flex shrink-0 items-center -space-x-1.5 [&>[data-slot=model-selector-logo]]:outline-2 [&>[data-slot=model-selector-logo]]:outline-background",
      className
    )}
    {...props}
  />
);

export type ModelSelectorNameProps = ComponentProps<"span">;

export const ModelSelectorName = ({
  className,
  ...props
}: ModelSelectorNameProps) => (
  <span className={cn("min-w-0 flex-1 truncate text-start", className)} {...props} />
);

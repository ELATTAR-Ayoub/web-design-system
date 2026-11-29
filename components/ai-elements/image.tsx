import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { Experimental_GeneratedImage } from "ai";
import { CircleAlertIcon } from "lucide-react";
import type { ReactNode } from "react";

// Vendored change: the image data is optional while it is still generating
// (`loading`) or when generation failed (`error`), so one component holds the
// whole lifecycle without a layout jump.
export type ImageProps = Partial<Experimental_GeneratedImage> & {
  className?: string;
  alt?: string;
  /** Still generating: a skeleton holds the image's square footprint. */
  loading?: boolean;
  /** Generation failed: what went wrong, shown with a next step. `true` uses the default wording. */
  error?: ReactNode;
  /** Offered as "Try again" beside the error. */
  onRetry?: () => void;
};

export const Image = ({
  base64,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  uint8Array: _uint8Array,
  mediaType,
  loading = false,
  error,
  onRetry,
  ...props
}: ImageProps) => {
  if (loading) {
    return (
      <div
        aria-busy="true"
        className={cn("relative aspect-square w-full max-w-full", props.className)}
        data-slot="image-loading"
        role="status"
      >
        <Skeleton className="size-full rounded-[var(--inner-r,var(--radius-xl))]" />
        <span className="sr-only">Generating image</span>
      </div>
    );
  }

  if (error || !base64) {
    if (!error) {
      return null;
    }
    return (
      <Alert className={props.className} data-slot="image-error" variant="destructive">
        <Icon icon={CircleAlertIcon} />
        <AlertTitle>{error === true ? "The image couldn't be generated" : error}</AlertTitle>
        <AlertDescription>
          {onRetry ? "Try again, or adjust the prompt." : "Adjust the prompt and generate it again."}
        </AlertDescription>
        {onRetry ? (
          <AlertAction>
            <Button onClick={onRetry} type="button" variant="outline">
              Try again
            </Button>
          </AlertAction>
        ) : null}
      </Alert>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      alt={props.alt}
      className={cn("h-auto max-w-full overflow-hidden rounded-[var(--inner-r,var(--radius-xl))]", props.className)}
      data-slot="image"
      src={`data:${mediaType};base64,${base64}`}
    />
  );
};

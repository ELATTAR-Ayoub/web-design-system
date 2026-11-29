"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type { ComponentProps } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

export type InlineCitationProps = ComponentProps<"span">;

export const InlineCitation = ({
  className,
  ...props
}: InlineCitationProps) => (
  <span
    className={cn("group inline", className)}
    {...props}
  />
);

export type InlineCitationTextProps = ComponentProps<"span">;

export const InlineCitationText = ({
  className,
  ...props
}: InlineCitationTextProps) => (
  <span
    className={cn("rounded-sm transition-colors duration-fast ease-enter group-hover:bg-accent", className)}
    {...props}
  />
);

export type InlineCitationCardProps = ComponentProps<typeof HoverCard>;

export const InlineCitationCard = (props: InlineCitationCardProps) => (
  <HoverCard closeDelay={0} openDelay={0} {...props} />
);

export type InlineCitationCardTriggerProps = ComponentProps<typeof Badge> & {
  sources: string[];
};

/** Vendored change: upstream called `new URL()` bare, so one malformed source threw and took the whole reply down; a URL that does not parse shows as itself. */
const hostOf = (url: string) => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

export const InlineCitationCardTrigger = ({
  sources,
  className,
  ...props
}: InlineCitationCardTriggerProps) => (
  <HoverCardTrigger asChild>
    {/* Vendored change: focusable by default — a hover card the keyboard cannot reach hides its sources from keyboard users. */}
    <Badge
      // The pill is the Badge's own; only the states a trigger needs are added: hover, and held while its card is open.
      className={cn("ms-1 cursor-default hover:bg-accent hover:text-foreground data-[state=open]:bg-accent data-[state=open]:text-foreground", className)}
      tabIndex={0}
      variant="secondary"
      {...props}
    >
      {sources[0] ? (
        <>
          {hostOf(sources[0])}{" "}
          {sources.length > 1 && `+${sources.length - 1}`}
        </>
      ) : (
        "unknown"
      )}
    </Badge>
  </HoverCardTrigger>
);

export type InlineCitationCardBodyProps = ComponentProps<"div">;

export const InlineCitationCardBody = ({
  className,
  ...props
}: InlineCitationCardBodyProps) => (
  <HoverCardContent className={cn("relative w-80 p-0", className)} {...props} />
);

const CarouselApiContext = createContext<CarouselApi | undefined>(undefined);

const useCarouselApi = () => {
  const context = useContext(CarouselApiContext);
  return context;
};

const noSubscribe = () => () => {};

/** Vendored change: Prev/Next disable at the ends of the carousel instead of silently doing nothing. Read from the carousel API without an effect. */
const useCanScroll = (direction: "prev" | "next") => {
  const api = useCarouselApi();
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!api) {
        return noSubscribe();
      }
      api.on("select", onChange).on("reInit", onChange);
      return () => {
        api.off("select", onChange).off("reInit", onChange);
      };
    },
    [api]
  );
  return useSyncExternalStore(
    subscribe,
    () => (api ? (direction === "prev" ? api.canScrollPrev() : api.canScrollNext()) : true),
    () => true
  );
};

export type InlineCitationCarouselProps = ComponentProps<typeof Carousel>;

export const InlineCitationCarousel = ({
  className,
  children,
  ...props
}: InlineCitationCarouselProps) => {
  const [api, setApi] = useState<CarouselApi>();

  return (
    <CarouselApiContext.Provider value={api}>
      <Carousel className={cn("w-full", className)} setApi={setApi} {...props}>
        {children}
      </Carousel>
    </CarouselApiContext.Provider>
  );
};

export type InlineCitationCarouselContentProps = ComponentProps<"div">;

export const InlineCitationCarouselContent = (
  props: InlineCitationCarouselContentProps
) => <CarouselContent {...props} />;

export type InlineCitationCarouselItemProps = ComponentProps<"div">;

export const InlineCitationCarouselItem = ({
  className,
  ...props
}: InlineCitationCarouselItemProps) => (
  <CarouselItem
    // A text band on the panel's own optical-xl rhythm; the start padding
    // adds the carousel's slide gutter (ps-4, taken back by its -ms-4).
    className={cn(
      "optical-row optical-xl w-full flex-col gap-y-2 ps-[calc(--spacing(4)+var(--px))]",
      className
    )}
    {...props}
  />
);

export type InlineCitationCarouselHeaderProps = ComponentProps<"div">;

export const InlineCitationCarouselHeader = ({
  className,
  ...props
}: InlineCitationCarouselHeaderProps) => (
  <div
    className={cn(
      // An even band (6 on every side and between the buttons), concentric
      // with the 8px icon buttons inside: 14 (xl) − 6 = 8.
      "optical-band optical-md flex items-center justify-between rounded-xl bg-muted",
      className
    )}
    {...props}
  />
);

export type InlineCitationCarouselIndexProps = ComponentProps<"div">;

export const InlineCitationCarouselIndex = ({
  children,
  className,
  ...props
}: InlineCitationCarouselIndexProps) => {
  const api = useCarouselApi();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const syncState = useCallback(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
  }, [api]);

  useEffect(() => {
    if (!api) {
      return;
    }

    // Vendored change: deferred to a microtask so setState is not called synchronously in the effect body (react-hooks/set-state-in-effect).
    queueMicrotask(syncState);

    api.on("select", syncState);

    return () => {
      api.off("select", syncState);
    };
  }, [api, syncState]);

  return (
    <div
      className={cn(
        "optical-inline optical-md flex flex-1 items-center justify-end type-number-sm text-muted-foreground",
        className
      )}
      {...props}
    >
      {children ?? `${current}/${count}`}
    </div>
  );
};

export type InlineCitationCarouselPrevProps = ComponentProps<"button">;

export const InlineCitationCarouselPrev = ({
  className,
  ...props
}: InlineCitationCarouselPrevProps) => {
  const api = useCarouselApi();

  const canPrev = useCanScroll("prev");

  const handleClick = useCallback(() => {
    if (api) {
      api.scrollPrev();
    }
  }, [api]);

  // Vendored change: the raw `<button>` had no hit target at all beyond its 16px icon — replaced with `Button` so it has a real interactive target.
  return (
    <Button
      aria-label="Previous source"
      className={cn("shrink-0", className)}
      disabled={!canPrev}
      onClick={handleClick}
      size="icon-sm"
      type="button"
      variant="ghost"
      {...props}
    >
      <Icon icon={ArrowLeftIcon} tone="muted" />
    </Button>
  );
};

export type InlineCitationCarouselNextProps = ComponentProps<"button">;

export const InlineCitationCarouselNext = ({
  className,
  ...props
}: InlineCitationCarouselNextProps) => {
  const api = useCarouselApi();

  const canNext = useCanScroll("next");

  const handleClick = useCallback(() => {
    if (api) {
      api.scrollNext();
    }
  }, [api]);

  // Vendored change: same as InlineCitationCarouselPrev — a real Button target instead of a bare icon-sized `<button>`.
  return (
    <Button
      aria-label="Next source"
      className={cn("shrink-0", className)}
      disabled={!canNext}
      onClick={handleClick}
      size="icon-sm"
      type="button"
      variant="ghost"
      {...props}
    >
      <Icon icon={ArrowRightIcon} tone="muted" />
    </Button>
  );
};

export type InlineCitationSourceProps = ComponentProps<"div"> & {
  title?: string;
  url?: string;
  description?: string;
};

export const InlineCitationSource = ({
  title,
  url,
  description,
  className,
  children,
  ...props
}: InlineCitationSourceProps) => (
  <div className={cn("space-y-1", className)} {...props}>
    {title && <h4 className="truncate type-nav">{title}</h4>}
    {url && (
      <p className="truncate break-all type-identifier text-muted-foreground">{url}</p>
    )}
    {description && (
      <p className="line-clamp-3 type-small text-muted-foreground">
        {description}
      </p>
    )}
    {children}
  </div>
);

export type InlineCitationQuoteProps = ComponentProps<"blockquote">;

export const InlineCitationQuote = ({
  children,
  className,
  ...props
}: InlineCitationQuoteProps) => (
  <blockquote
    className={cn(
      // The optical-lg rhythm without a flex row, so inline children keep flowing.
      "optical-inline optical-lg rounded-lg bg-muted py-(--py) type-small text-muted-foreground italic",
      className
    )}
    {...props}
  >
    {children}
  </blockquote>
);

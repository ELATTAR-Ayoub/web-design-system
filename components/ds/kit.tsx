import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info, TriangleAlert, X } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { siblings, type DsGroup } from "@/lib/ds/nav";

/* The documentation kit, on the reading system: space and fill, never lines.
   Groups are gaps and filled surfaces (`bg-muted`, a `bg-background` tile on
   it). No border separates one area from another.

   Nested fills are concentric: a tile inside a `rounded-xl` (14) surface with
   `p-1.5` (6) takes 14 − 6 = 8, `rounded-md`. Icon-and-text pieces sit on the
   optical utilities (styles/utilities.css), never hand padding.

   Light by design: nothing here imports the syntax highlighter. Code samples
   (`CodeBlock`, `CommandBlock`) live in `@/components/ds/code-block`. */

/** The inset a tile keeps inside a specimen surface, and the radius that keeps
 *  the two corners concentric (outer `rounded-xl` − `p-1.5` = `rounded-md`). */
const SURFACE = "rounded-xl bg-muted p-1.5";
const TILE = "rounded-md bg-background";

/** A filled card that sits on the page, concentric with nothing: an index
 *  card, a do/don't list, a foundation tile. One padding for all of them. */
const CARD = "rounded-xl bg-muted p-5";

/** A card link's arrow leans the way it goes on hover and on keyboard focus. */
const ARROW_ON =
  "transition-transform duration-normal ease-enter group-hover:translate-x-0.75 group-focus-visible:translate-x-0.75";
const ARROW_BACK =
  "transition-transform duration-normal ease-enter group-hover:-translate-x-0.75 group-focus-visible:-translate-x-0.75";

export type PageFact = { k: string; v: React.ReactNode };

/** The page header: an optional label, the serif page title (the only serif on
 *  the page), a muted lead and a row of facts. `contents` is accepted for older
 *  call sites and not drawn: the on-this-page list already names the sections. */
export function DsPageHeader({
  eyebrow,
  title,
  blurb,
  meta,
}: {
  eyebrow?: string;
  title: string;
  blurb: React.ReactNode;
  contents?: string[];
  meta?: PageFact[];
}) {
  return (
    <header className="flex flex-col gap-5 pb-4">
      {eyebrow && <p className="type-label text-muted-foreground">{eyebrow}</p>}
      <h1 className="type-title text-foreground">{title}</h1>
      <p className="type-lead text-muted-foreground">{blurb}</p>
      {meta && meta.length > 0 && <PageMeta items={meta} />}
    </header>
  );
}

/** The `meta` row under a page title: label over value, wrapping. */
export function PageMeta({ items, className }: { items: PageFact[]; className?: string }) {
  return (
    <dl className={cn("flex flex-wrap gap-x-7 gap-y-2 pt-2", className)}>
      {items.map(({ k, v }) => (
        <div key={k} className="flex flex-col gap-0.5">
          <dt className="type-label text-muted-foreground">{k}</dt>
          <dd className="type-small text-foreground">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A section: 96px above it, a heading that states the takeaway, an optional
 *  muted line under it. `toc` is the shorter label the on-this-page list shows. */
export function DsSection({
  id,
  title,
  description,
  toc,
  children,
  className,
}: {
  id: string;
  title: string;
  description?: React.ReactNode;
  toc?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-toc={toc ?? title}
      className={cn("flex min-w-0 flex-col gap-5 pt-(--gap-section)", className)}
    >
      <div className="flex flex-col gap-3">
        <h2 className="type-h3 text-foreground">{title}</h2>
        {description && <p className="type-body text-muted-foreground">{description}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** A specimen: a muted surface with an optional label row, holding a
 *  background tile the specimen sits on. */
export function Panel({
  label,
  note,
  children,
  className,
  bodyClassName,
  flush = false,
}: {
  label?: string;
  note?: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  flush?: boolean;
}) {
  return (
    <div className={cn("min-w-0", SURFACE, className)}>
      {(label || note) && (
        <div className="optical optical-lg type-label flex flex-wrap items-baseline justify-between gap-y-1">
          {label && <span className="type-label text-muted-foreground">{label}</span>}
          {note && <span className="type-xsmall text-muted-foreground">{note}</span>}
        </div>
      )}
      <div
        className={cn(
          "min-w-0 overflow-hidden",
          TILE,
          flush ? "" : "p-4 sm:p-6",
          bodyClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function Row({
  children,
  className,
  align = "center",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "center" | "start" | "end" | "baseline";
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap gap-4",
        {
          center: "items-center",
          start: "items-start",
          end: "items-end",
          baseline: "items-baseline",
        }[align],
        className,
      )}
    >
      {children}
    </div>
  );
}

export function StateGrid({
  children,
  cols = 4,
  className,
}: {
  children: React.ReactNode;
  cols?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}) {
  // Columns follow the room the grid actually has, so a cell never drops below ~170px.
  return (
    <div className="@container">
      <div
        className={cn(
          "grid gap-2",
          {
            2: "grid-cols-1 @sm:grid-cols-2",
            3: "grid-cols-1 @sm:grid-cols-2 @2xl:grid-cols-3",
            4: "grid-cols-1 @sm:grid-cols-2 @3xl:grid-cols-4",
            5: "grid-cols-1 @sm:grid-cols-2 @2xl:grid-cols-3 @4xl:grid-cols-5",
            6: "grid-cols-1 @sm:grid-cols-2 @2xl:grid-cols-3 @5xl:grid-cols-6",
          }[cols],
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** A state drawn at rest, for a specimen that cannot be hovered, focused or
 *  pressed on the page. `focus` is the system ring (`focus-ring`: 2px solid
 *  ring, 2px out); `outline-solid` is part of it, because a control's own
 *  `outline-none` would otherwise blank the outline style. `hover` is the
 *  accent fill and foreground ink every quiet control takes (ghost, outline,
 *  secondary, menu row, field, chip); `active` is the same fill held, since
 *  nothing shrinks on press. Use a string on an element that is not the
 *  cell's direct child. */
export const FORCED = {
  hover: "bg-accent text-foreground",
  focus: "outline-2 outline-solid outline-offset-2 outline-ring",
  active: "bg-accent text-foreground",
} as const;

export type ForcedState = keyof typeof FORCED;

/** `FORCED`, applied by a cell to its specimen (the tile's direct children). */
const FORCED_CHILD: Record<ForcedState, string> = {
  hover: "*:bg-accent *:text-foreground",
  focus: "*:outline-2 *:outline-solid *:outline-offset-2 *:outline-ring",
  active: "*:bg-accent *:text-foreground",
};

export function StateCell({
  label,
  note,
  children,
  className,
  forced,
  flush = false,
}: {
  label: string;
  note?: string;
  children: React.ReactNode;
  className?: string;
  /** Draw this state on the specimen at rest (see `FORCED`). */
  forced?: ForcedState;
  /** No inset in the tile: the specimen is itself the surface (a right-click
   *  target, a canvas) and takes the tile's corner (`rounded-[inherit]`). */
  flush?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-3 pb-4", SURFACE, className)}>
      <div
        data-forced={forced}
        className={cn(
          "flex min-h-20 items-center justify-center",
          TILE,
          flush ? "" : "p-4",
          forced && FORCED_CHILD[forced],
        )}
      >
        {children}
      </div>
      <div className="flex flex-col gap-1 px-2 text-center">
        <p className="type-label text-muted-foreground">{label}</p>
        {note && <p className="type-small text-muted-foreground">{note}</p>}
      </div>
    </div>
  );
}

/** A list of facts: each row a filled tile, the name over or beside its value. */
export function Meta({
  items,
  className,
}: {
  items: PageFact[];
  className?: string;
}) {
  return (
    // Container query, not viewport: Meta can sit in a narrow column.
    <dl className={cn("@container/meta flex flex-col gap-1.5", className)}>
      {items.map(({ k, v }) => (
        <div
          key={k}
          // One optical band (xl on 14px text): the inset beside the name
          // reads as the space above it.
          className="optical optical-xl type-small grid gap-1 rounded-lg bg-muted @sm/meta:grid-cols-[minmax(0,13rem)_1fr] @sm/meta:gap-4"
        >
          <dt className="type-nav wrap-anywhere text-foreground">{k}</dt>
          <dd className="type-small wrap-break-word text-muted-foreground">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** An abbreviation: dotted underline, the full name on hover and on focus. */
export function Abbr({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <abbr
          tabIndex={0}
          aria-label={title}
          className="cursor-help rounded-sm underline decoration-muted-foreground decoration-dotted underline-offset-4 focus-ring"
        >
          {children}
        </abbr>
      </TooltipTrigger>
      <TooltipContent>{title}</TooltipContent>
    </Tooltip>
  );
}

/** Inline code on the system's `inline-code` box. The fill is held back to a
 *  6% foreground tint (not `--muted`) because kit code sits on muted rows
 *  (Meta, Note, DoDont) as often as on the page. */
export function Code({ children }: { children: React.ReactNode }) {
  return (
    // wrap-anywhere keeps long file paths inside narrow screens.
    <code className="inline-code type-code bg-foreground/6 wrap-anywhere text-foreground">
      {children}
    </code>
  );
}

function DoDontList({ title, items, icon, tone }: {
  title: string;
  items: string[];
  icon: typeof Check;
  tone: "success" | "error";
}) {
  return (
    <div className={cn("flex flex-col gap-2.5", CARD)}>
      <p className="type-nav text-foreground">{title}</p>
      <ul className="flex flex-col gap-1.5">
        {items.map((d) => (
          <li key={d} className="optical-mark type-small text-muted-foreground">
            <Icon icon={icon} size="sm" tone={tone} />
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DoDont({
  dos,
  donts,
}: {
  dos: string[];
  donts: string[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <DoDontList title="Do" items={dos} icon={Check} tone="success" />
      <DoDontList title="Don’t" items={donts} icon={X} tone="error" />
    </div>
  );
}

/** A callout: a rule that stays true and changes how to read what is near it.
 *  Filled, never bordered; the tone shows on the icon only. */
export function Note({
  tone = "action",
  title,
  children,
  className,
}: {
  tone?: "action" | "value" | "error";
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const danger = tone === "error";
  return (
    <div
      role="note"
      // An optical row: the glyph centres on the first line, as far from the
      // edge as from the text, however many lines follow.
      className={cn(
        "optical-row optical-xl type-small rounded-xl bg-muted text-muted-foreground",
        className,
      )}
    >
      <Icon icon={danger ? TriangleAlert : Info} size="md" tone={danger ? "error" : "muted"} />
      <div className="min-w-0">
        {title && <p className="type-nav mb-1 text-foreground">{title}</p>}
        {children}
      </div>
    </div>
  );
}

export function IndexGrid({ children }: { children: React.ReactNode }) {
  // Two up in the reading column, three up in the wider component column.
  return (
    <div className="@container">
      <div className="grid gap-3 @lg:grid-cols-2 @3xl:grid-cols-3">{children}</div>
    </div>
  );
}

export function IndexCard({
  href,
  title,
  blurb,
  contents,
}: {
  href: string;
  title: string;
  blurb: string;
  contents?: string[];
}) {
  return (
    <Link
      href={href}
      className={cn(CARD, "group flex flex-col gap-2 transition-colors duration-fast ease-enter hover:bg-accent focus-ring")}
    >
      <div className="optical-mark type-h5 justify-between">
        <h3 className="text-foreground">{title}</h3>
        <Icon
          icon={ArrowRight}
          size="md"
          tone="muted"
          className={ARROW_ON}
        />
      </div>
      <p className="type-small grow text-muted-foreground">{blurb}</p>
      {contents && contents.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {contents.map((c) => (
            <li
              key={c}
              className="type-xsmall optical optical-xs optical-rounded bg-background text-muted-foreground"
            >
              {c}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}

/** One optical box: the arrow sits as far from the edge as from the text. */
const PAGER_LINK =
  "group optical optical-xl type-small flex min-w-0 items-center rounded-xl bg-muted transition-colors duration-fast ease-enter hover:bg-accent focus-ring";

/** Previous and next page: two filled cards, no rule above them. */
export function Pager({
  prev,
  next,
}: {
  prev: { title: string; href: string } | null;
  next: { title: string; href: string } | null;
}) {
  if (!prev && !next) return null;
  return (
    <nav aria-label="Pages" className="grid gap-3 pt-(--gap-section) sm:grid-cols-2">
      {prev ? (
        <Link
          href={prev.href}
          className={cn(PAGER_LINK, "justify-start")}
        >
          <Icon
            icon={ArrowLeft}
            size="md"
            tone="muted"
            className={ARROW_BACK}
          />
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="type-label text-muted-foreground">Previous</span>
            <span className="type-h5 truncate text-foreground">{prev.title}</span>
          </span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next ? (
        <Link
          href={next.href}
          className={cn(PAGER_LINK, "justify-end text-end sm:col-start-2")}
        >
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="type-label text-muted-foreground">Next</span>
            <span className="type-h5 truncate text-foreground">{next.title}</span>
          </span>
          <Icon
            icon={ArrowRight}
            size="md"
            tone="muted"
            className={ARROW_ON}
          />
        </Link>
      ) : null}
    </nav>
  );
}

export function PageFootNav({
  groupId,
  slug,
}: {
  groupId: DsGroup["id"];
  slug: string;
}) {
  const { prev, next } = siblings(groupId, slug);
  return <Pager prev={prev} next={next} />;
}

/** Specimens side by side: one column until the container has room for two
 *  (`@2xl`), three for `cols={3}` from `@4xl`. */
export function PanelGrid({
  children,
  cols = 2,
  className,
}: {
  children: React.ReactNode;
  cols?: 2 | 3;
  className?: string;
}) {
  return (
    // The wrapper is the container: a grid cannot query its own width.
    <div className="@container">
      <div
        className={cn(
          "grid gap-4 @2xl:grid-cols-2",
          cols === 3 && "@4xl:grid-cols-3",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** A foundation page's filled tile (a swatch group, a curve, a type sample, a
 *  radius): a card on the page, its parts stacked. Replaces `DOC_TILE`. */
export function Tile({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn(CARD, "flex flex-col gap-3", className)}>{children}</div>;
}

/** The thing a context-menu specimen is opened on. It fills its tile (use it
 *  in a `flush` StateCell or Panel) and takes the tile's corner, so it is
 *  concentric by construction. Focusable: the context-menu key or
 *  Shift+F10 opens the menu from the keyboard. Pass it as the child of
 *  `ContextMenuTrigger asChild`. */
export function MenuStateTarget({
  children = "Right-click",
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      tabIndex={0}
      aria-keyshortcuts="Shift+F10"
      {...props}
      className={cn(
        "flex min-h-20 w-full cursor-context-menu items-center justify-center rounded-[inherit] type-small text-muted-foreground transition-colors duration-fast ease-enter hover:bg-accent data-[state=open]:bg-accent focus-ring-inset",
        className,
      )}
    >
      {children}
    </div>
  );
}

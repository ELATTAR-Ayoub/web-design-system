import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info, TriangleAlert, X } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { CodeBlock, type CopyFn } from "@/components/ds/code-block";

import { cn } from "@/lib/utils";
import { siblings, type DsGroup } from "@/lib/ds/nav";

/* The documentation kit, on the reading system: space and fill, never lines.
   Groups are gaps and filled surfaces (`bg-muted`, a `bg-background` tile on
   it). No border separates one area from another.

   Nested fills are concentric: a tile inside a `rounded-xl` (14) surface with
   `p-1.5` (6) takes 14 − 6 = 8, `rounded-md`. Icon-and-text pieces sit on the
   optical utilities (styles/utilities.css), never hand padding. */

/** The inset a tile keeps inside a specimen surface, and the radius that keeps
 *  the two corners concentric (outer `rounded-xl` − `p-1.5` = `rounded-md`). */
const SURFACE = "rounded-xl bg-muted p-1.5";
const TILE = "rounded-md bg-background";

/** A glyph beside text that may wrap, inside a tile that already has its
 *  padding: the glyph centres on the FIRST line. `optical-row` without the box
 *  (see the `optical-mark` utility request). Put the text's type role on the
 *  row so the glyph reads the right line height. */
const MARK_ROW =
  "flex items-start gap-2.5 [&>svg]:my-[calc((var(--lh)-var(--icon-size))/2)]";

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

export function StateCell({
  label,
  note,
  children,
  className,
}: {
  label: string;
  note?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3 pb-4", SURFACE, className)}>
      <div className={cn("flex min-h-20 items-center justify-center p-4", TILE)}>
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
          className="grid gap-1 rounded-lg bg-muted px-4.5 py-3.5 @sm/meta:grid-cols-[minmax(0,13rem)_1fr] @sm/meta:gap-4"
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
          className="cursor-help rounded-sm underline decoration-muted-foreground decoration-dotted underline-offset-4"
        >
          {children}
        </abbr>
      </TooltipTrigger>
      <TooltipContent>{title}</TooltipContent>
    </Tooltip>
  );
}

/** Inline code. A held-back fill that reads on the page and on a muted tile. */
export function Code({ children }: { children: React.ReactNode }) {
  return (
    // wrap-anywhere keeps long file paths inside narrow screens.
    <code className="type-code rounded-sm bg-foreground/6 px-1.5 py-0.5 wrap-anywhere text-foreground">
      {children}
    </code>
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
      <div className="flex flex-col gap-2.5 rounded-xl bg-muted p-4.5">
        <p className="type-nav text-foreground">Do</p>
        <ul className="flex flex-col gap-1.5">
          {dos.map((d) => (
            <li key={d} className={cn(MARK_ROW, "type-small text-muted-foreground")}>
              <Icon icon={Check} size="sm" tone="success" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-2.5 rounded-xl bg-muted p-4.5">
        <p className="type-nav text-foreground">Don&rsquo;t</p>
        <ul className="flex flex-col gap-1.5">
          {donts.map((d) => (
            <li key={d} className={cn(MARK_ROW, "type-small text-muted-foreground")}>
              <Icon icon={X} size="sm" tone="error" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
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
      className="group flex flex-col gap-2 rounded-xl bg-muted p-5 outline-none transition-colors duration-fast ease-enter hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className={cn(MARK_ROW, "type-h5 justify-between")}>
        <h3 className="text-foreground">{title}</h3>
        <Icon
          icon={ArrowRight}
          size="md"
          tone="muted"
          className="transition-transform duration-normal ease-enter group-hover:translate-x-0.75 group-focus-visible:translate-x-0.75"
        />
      </div>
      <p className="type-small grow text-muted-foreground">{blurb}</p>
      {contents && contents.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {contents.map((c) => (
            <li
              key={c}
              className="type-xsmall optical optical-xs optical-pill bg-background text-muted-foreground"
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
  "group optical optical-xl type-small flex min-w-0 items-center rounded-xl bg-muted outline-none transition-colors duration-fast ease-enter hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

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
            className="transition-transform duration-normal ease-enter group-hover:-translate-x-0.75"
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
          className={cn(PAGER_LINK, "justify-end text-right sm:col-start-2")}
        >
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="type-label text-muted-foreground">Next</span>
            <span className="type-h5 truncate text-foreground">{next.title}</span>
          </span>
          <Icon
            icon={ArrowRight}
            size="md"
            tone="muted"
            className="transition-transform duration-normal ease-enter group-hover:translate-x-0.75"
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

export function CommandBlock({
  command,
  className,
  copy,
}: {
  command: string;
  className?: string;
  copy?: CopyFn;
}) {
  return <CodeBlock code={command} language="bash" copy={copy} className={className} />;
}

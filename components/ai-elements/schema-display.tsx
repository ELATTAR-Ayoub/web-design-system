"use client";

import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  BracesIcon,
  BracketsIcon,
  ChevronDownIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import type { ComponentProps, HTMLAttributes, ReactNode } from "react";
import { createContext, useContext, useMemo } from "react";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface SchemaParameter {
  name: string;
  type: string;
  required?: boolean;
  description?: string;
  location?: "path" | "query" | "header";
}

interface SchemaProperty {
  name: string;
  type: string;
  required?: boolean;
  description?: string;
  properties?: SchemaProperty[];
  items?: SchemaProperty;
}

interface SchemaDisplayContextType {
  method: HttpMethod;
  path: string;
  description?: string;
  parameters?: SchemaParameter[];
  requestBody?: SchemaProperty[];
  responseBody?: SchemaProperty[];
}

const SchemaDisplayContext = createContext<SchemaDisplayContextType>({
  method: "GET",
  path: "",
});

// Vendored change: mapped the vendor's per-method palette classes onto the system's semantic Badge variants.
const methodVariants: Record<
  HttpMethod,
  "destructive" | "secondary"
> = {
  // Vendored change: grey first — a method is not a state. Only DELETE, which harms, carries a hue.
  DELETE: "destructive",
  GET: "secondary",
  PATCH: "secondary",
  POST: "secondary",
  PUT: "secondary",
};

// The ai-elements disclosure row (same recipe as tool, reasoning, file tree):
// leading icon, label, trailing chevron, all spaced by the optical box.
const disclosureRow =
  "disclosure-row optical optical-md outline-none focus-visible:ring-2 focus-visible:ring-ring";

// The white well a section's rows sit in: 8px in from the 18px card, so 10px
// (`rounded-lg`); rows 4px in from that take 6px (`rounded-sm`).
const sectionWell = "flex flex-col rounded-lg bg-background py-1";

export type SchemaDisplayHeaderProps = HTMLAttributes<HTMLDivElement>;

export const SchemaDisplayHeader = ({
  className,
  children,
  ...props
}: SchemaDisplayHeaderProps) => (
  <div
    className={cn("optical optical-lg flex min-w-0 items-center", className)}
    {...props}
  >
    {children}
  </div>
);

export type SchemaDisplayMethodProps = ComponentProps<typeof Badge>;

export const SchemaDisplayMethod = ({
  className,
  children,
  ...props
}: SchemaDisplayMethodProps) => {
  const { method } = useContext(SchemaDisplayContext);

  return (
    <Badge
      className={className}
      variant={methodVariants[method]}
      {...props}
    >
      {children ?? method}
    </Badge>
  );
};

export type SchemaDisplayPathProps = HTMLAttributes<HTMLSpanElement>;

export const SchemaDisplayPath = ({
  className,
  children,
  ...props
}: SchemaDisplayPathProps) => {
  const { path } = useContext(SchemaDisplayContext);

  // Vendored change: a path parameter is set apart in the muted grey, not a colour (there is no info hue).
  const highlightedPath = path.replaceAll(
    /\{([^}]+)\}/g,
    '<span class="text-muted-foreground">{$1}</span>'
  );

  // Vendored change: upstream fed `children` (a ReactNode) into `__html`, which our React types reject — children now render as nodes.
  if (children != null) {
    return (
      <span className={cn("type-identifier min-w-0 truncate", className)} {...props}>
        {children}
      </span>
    );
  }

  return (
    <span
      className={cn("type-identifier min-w-0 truncate", className)}
      // oxlint-disable-next-line eslint-plugin-react(no-danger)
      dangerouslySetInnerHTML={{ __html: highlightedPath }}
      {...props}
    />
  );
};

export type SchemaDisplayDescriptionProps =
  HTMLAttributes<HTMLParagraphElement>;

// The band under the header: the same inline inset as the header, so the text
// lines up with the method pill above it.
export const SchemaDisplayDescription = ({
  className,
  children,
  ...props
}: SchemaDisplayDescriptionProps) => {
  const { description } = useContext(SchemaDisplayContext);

  return (
    <p
      className={cn(
        "type-body optical-inline optical-lg pb-3.5 text-muted-foreground",
        className
      )}
      {...props}
    >
      {children ?? description}
    </p>
  );
};

export type SchemaDisplayContentProps = HTMLAttributes<HTMLDivElement>;

export const SchemaDisplayContent = ({
  className,
  children,
  ...props
}: SchemaDisplayContentProps) => (
  <div className={cn("flex flex-col gap-1 px-2 pb-2", className)} {...props}>
    {children}
  </div>
);

export type SchemaDisplayParameterProps = HTMLAttributes<HTMLDivElement> &
  SchemaParameter;

export const SchemaDisplayParameter = ({
  name,
  type,
  required,
  description,
  location,
  className,
  ...props
}: SchemaDisplayParameterProps) => (
  <div className={cn("optical-row optical-sm flex-col", className)} {...props}>
    <div className="flex flex-wrap items-center gap-2">
      <span className="type-identifier">{name}</span>
      <Badge variant="secondary">{type}</Badge>
      {location && <Badge variant="secondary">{location}</Badge>}
      {required && <Badge variant="destructive">required</Badge>}
    </div>
    {description && (
      <p className="mt-1 type-small text-muted-foreground">{description}</p>
    )}
  </div>
);

// One collapsible section (Parameters / Request Body / Response). The three
// were the same 25 lines with a different label.
const SchemaSection = ({
  icon,
  label,
  count,
  empty,
  className,
  children,
  ...props
}: ComponentProps<typeof Collapsible> & {
  icon: LucideIcon;
  label: string;
  count?: number;
  empty: string;
}) => {
  const isEmpty = children == null || (Array.isArray(children) && children.length === 0);

  return (
    <Collapsible className={className} defaultOpen {...props}>
      <CollapsibleTrigger className={cn(disclosureRow, "rounded-lg")}>
        <Icon icon={icon} tone="muted" />
        <span className="type-nav min-w-0 flex-1 truncate">{label}</span>
        {count !== undefined && <Badge variant="outline">{count}</Badge>}
        <Icon data-disclosure-chevron="" icon={ChevronDownIcon} tone="muted" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className={sectionWell}>
          {isEmpty ? (
            <p className="optical-row optical-sm type-small text-muted-foreground">
              {empty}
            </p>
          ) : (
            children
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export type SchemaDisplayParametersProps = ComponentProps<typeof Collapsible>;

export const SchemaDisplayParameters = ({
  children,
  ...props
}: SchemaDisplayParametersProps) => {
  const { parameters } = useContext(SchemaDisplayContext);

  return (
    <SchemaSection
      count={parameters?.length}
      empty="No parameters."
      icon={SlidersHorizontalIcon}
      label="Parameters"
      {...props}
    >
      {children ??
        parameters?.map((param) => (
          <SchemaDisplayParameter key={param.name} {...param} />
        ))}
    </SchemaSection>
  );
};

export type SchemaDisplayPropertyProps = HTMLAttributes<HTMLDivElement> &
  SchemaProperty & {
    depth?: number;
  };

const PropertyLabel = ({
  name,
  type,
  required,
}: Pick<SchemaProperty, "name" | "type" | "required">) => (
  <span className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
    <span className="type-identifier">{name}</span>
    <Badge variant="secondary">{type}</Badge>
    {required && <Badge variant="destructive">required</Badge>}
  </span>
);

// Vendored change: nesting is indentation on the nested list (`ps-4` per
// level), not a computed `paddingLeft` on each row, so every row keeps the
// optical box and the glyphs of one level share an axis.
export const SchemaDisplayProperty = ({
  name,
  type,
  required,
  description,
  properties,
  items,
  depth = 0,
  className,
  ...props
}: SchemaDisplayPropertyProps) => {
  const hasChildren = properties || items;

  if (hasChildren) {
    return (
      <Collapsible defaultOpen={depth < 2}>
        <CollapsibleTrigger
          className={cn(disclosureRow, "optical-sm rounded-sm", className)}
        >
          <Icon icon={items ? BracketsIcon : BracesIcon} size="sm" tone="muted" />
          <PropertyLabel name={name} required={required} type={type} />
          <Icon data-disclosure-chevron="" icon={ChevronDownIcon} size="sm" tone="muted" />
        </CollapsibleTrigger>
        {description && (
          <p className="type-small optical-inline optical-sm pb-2 text-muted-foreground">
            {description}
          </p>
        )}
        <CollapsibleContent>
          <div className="flex flex-col ps-4">
            {properties?.map((prop) => (
              <SchemaDisplayProperty
                key={prop.name}
                {...prop}
                depth={depth + 1}
              />
            ))}
            {items && (
              <SchemaDisplayProperty
                {...items}
                depth={depth + 1}
                name={`${name}[]`}
              />
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  }

  return (
    <div className={cn("optical-row optical-sm glyph-sm flex-wrap", className)} {...props}>
      {/* Holds the glyph slot so a leaf's name sits on its branch siblings' axis. */}
      <span aria-hidden data-optical-icon />
      <PropertyLabel name={name} required={required} type={type} />
      {description && (
        <p className="basis-full type-small text-muted-foreground">{description}</p>
      )}
    </div>
  );
};

export type SchemaDisplayRequestProps = ComponentProps<typeof Collapsible>;

export const SchemaDisplayRequest = ({
  children,
  ...props
}: SchemaDisplayRequestProps) => {
  const { requestBody } = useContext(SchemaDisplayContext);

  return (
    <SchemaSection
      empty="No request body."
      icon={ArrowUpRightIcon}
      label="Request Body"
      {...props}
    >
      {children ??
        requestBody?.map((prop) => (
          <SchemaDisplayProperty key={prop.name} {...prop} depth={0} />
        ))}
    </SchemaSection>
  );
};

export type SchemaDisplayResponseProps = ComponentProps<typeof Collapsible>;

export const SchemaDisplayResponse = ({
  children,
  ...props
}: SchemaDisplayResponseProps) => {
  const { responseBody } = useContext(SchemaDisplayContext);

  return (
    <SchemaSection
      empty="No response body."
      icon={ArrowDownLeftIcon}
      label="Response"
      {...props}
    >
      {children ??
        responseBody?.map((prop) => (
          <SchemaDisplayProperty key={prop.name} {...prop} depth={0} />
        ))}
    </SchemaSection>
  );
};

export type SchemaDisplayProps = HTMLAttributes<HTMLDivElement> & {
  method: HttpMethod;
  path: string;
  description?: string;
  parameters?: SchemaParameter[];
  requestBody?: SchemaProperty[];
  responseBody?: SchemaProperty[];
  /** The schema is still being fetched: rows hold their footprint as skeletons. */
  loading?: boolean;
};

const SchemaSkeleton = () => (
  <div className={sectionWell} data-slot="schema-display-skeleton">
    {[0, 1, 2].map((row) => (
      <div className="optical-row optical-sm items-center" key={row}>
        <Skeleton as="span" className="h-5 w-20 rounded-sm" />
        <Skeleton as="span" className="h-5.5 w-14 rounded-full" />
      </div>
    ))}
  </div>
);

export const SchemaDisplay = ({
  method,
  path,
  description,
  parameters,
  requestBody,
  responseBody,
  loading = false,
  className,
  children,
  ...props
}: SchemaDisplayProps) => {
  const contextValue = useMemo(
    () => ({
      description,
      method,
      parameters,
      path,
      requestBody,
      responseBody,
    }),
    [description, method, parameters, path, requestBody, responseBody]
  );

  let body: ReactNode = (
    <>
      {parameters && parameters.length > 0 && <SchemaDisplayParameters />}
      {requestBody && requestBody.length > 0 && <SchemaDisplayRequest />}
      {responseBody && responseBody.length > 0 && <SchemaDisplayResponse />}
    </>
  );
  if (loading) {
    body = <SchemaSkeleton />;
  }

  return (
    <SchemaDisplayContext.Provider value={contextValue}>
      <div
        aria-busy={loading || undefined}
        className={cn(
          "overflow-hidden rounded-2xl bg-muted",
          className
        )}
        {...props}
      >
        {children ?? (
          <>
            <SchemaDisplayHeader>
              <SchemaDisplayMethod />
              <SchemaDisplayPath />
            </SchemaDisplayHeader>
            {description && <SchemaDisplayDescription />}
            <SchemaDisplayContent>{body}</SchemaDisplayContent>
          </>
        )}
      </div>
    </SchemaDisplayContext.Provider>
  );
};

export type SchemaDisplayBodyProps = HTMLAttributes<HTMLDivElement>;

export const SchemaDisplayBody = ({
  className,
  children,
  ...props
}: SchemaDisplayBodyProps) => (
  <div className={cn("flex flex-col gap-1", className)} {...props}>
    {children}
  </div>
);

export type SchemaDisplayExampleProps = HTMLAttributes<HTMLPreElement>;

// 8px in from the 18px card: 10px corners (`rounded-lg`).
export const SchemaDisplayExample = ({
  className,
  children,
  ...props
}: SchemaDisplayExampleProps) => (
  <pre
    className={cn(
      "type-code mx-2 mb-2 overflow-auto rounded-lg bg-ink p-5 text-ink-foreground",
      className
    )}
    {...props}
  >
    {children}
  </pre>
);

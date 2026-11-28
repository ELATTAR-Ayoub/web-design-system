"use client";

import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { ChevronRightIcon } from "lucide-react";
import type { ComponentProps, HTMLAttributes } from "react";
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

export type SchemaDisplayHeaderProps = HTMLAttributes<HTMLDivElement>;

export const SchemaDisplayHeader = ({
  className,
  children,
  ...props
}: SchemaDisplayHeaderProps) => (
  <div
    className={cn("flex items-center gap-3 px-4.5 py-3.5", className)}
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

  // Vendored change: the embedded `text-blue-*` palette class in this HTML string is grey — there is no info hue; a path parameter is set apart in the muted grey, not a colour.
  const highlightedPath = path.replaceAll(
    /\{([^}]+)\}/g,
    '<span class="text-muted-foreground">{$1}</span>'
  );

  // Vendored change: upstream fed `children` (a ReactNode) into `__html`, which our React types reject — children now render as nodes.
  if (children != null) {
    return (
      <span className={cn("type-identifier", className)} {...props}>
        {children}
      </span>
    );
  }

  return (
    <span
      className={cn("type-identifier", className)}
      // oxlint-disable-next-line eslint-plugin-react(no-danger)
      dangerouslySetInnerHTML={{ __html: highlightedPath }}
      {...props}
    />
  );
};

export type SchemaDisplayDescriptionProps =
  HTMLAttributes<HTMLParagraphElement>;

export const SchemaDisplayDescription = ({
  className,
  children,
  ...props
}: SchemaDisplayDescriptionProps) => {
  const { description } = useContext(SchemaDisplayContext);

  return (
    <p
      className={cn(
        "type-body px-4.5 pb-3.5 text-muted-foreground",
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
  <div className={cn("px-4 py-3 pl-10", className)} {...props}>
    <div className="flex items-center gap-2">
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

export type SchemaDisplayParametersProps = ComponentProps<typeof Collapsible>;

export const SchemaDisplayParameters = ({
  className,
  children,
  ...props
}: SchemaDisplayParametersProps) => {
  const { parameters } = useContext(SchemaDisplayContext);

  return (
    <Collapsible className={cn(className)} defaultOpen {...props}>
      <CollapsibleTrigger className="group flex min-h-(--size-target-min) w-full items-center gap-2 rounded-lg px-2.5 py-2.5 text-left transition-colors duration-fast ease-enter hover:bg-accent">
        <Icon
          className="shrink-0 transition-transform duration-normal ease-enter group-data-[state=open]:rotate-90"
          icon={ChevronRightIcon}
          size="sm"
          tone="muted"
        />
        <span className="type-nav">Parameters</span>
        <Badge className="ml-auto" variant="outline">
          {parameters?.length}
        </Badge>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-0.5 rounded-xl bg-background py-1">
          {children ??
            parameters?.map((param) => (
              <SchemaDisplayParameter key={param.name} {...param} />
            ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export type SchemaDisplayPropertyProps = HTMLAttributes<HTMLDivElement> &
  SchemaProperty & {
    depth?: number;
  };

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
  // Vendored change: the vendor computed a raw pixel `paddingLeft` per nesting depth (`40 + depth * 16`).
  const paddingLeft = `calc(var(--spacing) * ${10 + depth * 4})`;

  if (hasChildren) {
    return (
      <Collapsible defaultOpen={depth < 2}>
        <CollapsibleTrigger
          className={cn(
            "group flex min-h-(--size-target-min) w-full items-center gap-2 rounded-lg py-3 text-left transition-colors duration-fast ease-enter hover:bg-accent",
            className
          )}
          style={{ paddingLeft }}
        >
          <Icon
            className="shrink-0 transition-transform duration-normal ease-enter group-data-[state=open]:rotate-90"
            icon={ChevronRightIcon}
            size="sm"
            tone="muted"
          />
          <span className="type-identifier">{name}</span>
          <Badge variant="secondary">{type}</Badge>
          {required && <Badge variant="destructive">required</Badge>}
        </CollapsibleTrigger>
        {description && (
          <p
            className="type-small pb-2 text-muted-foreground"
            style={{ paddingLeft: `calc(var(--spacing) * ${10 + depth * 4 + 6})` }}
          >
            {description}
          </p>
        )}
        <CollapsibleContent>
          <div className="flex flex-col">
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
    <div
      className={cn("py-3 pr-4", className)}
      style={{ paddingLeft }}
      {...props}
    >
      <div className="flex items-center gap-2">
        <span className="size-4" />
        <span className="type-identifier">{name}</span>
        <Badge variant="secondary">{type}</Badge>
        {required && <Badge variant="destructive">required</Badge>}
      </div>
      {description && (
        <p className="mt-1 type-small pl-6 text-muted-foreground">{description}</p>
      )}
    </div>
  );
};

export type SchemaDisplayRequestProps = ComponentProps<typeof Collapsible>;

export const SchemaDisplayRequest = ({
  className,
  children,
  ...props
}: SchemaDisplayRequestProps) => {
  const { requestBody } = useContext(SchemaDisplayContext);

  return (
    <Collapsible className={cn(className)} defaultOpen {...props}>
      <CollapsibleTrigger className="group flex min-h-(--size-target-min) w-full items-center gap-2 rounded-lg px-2.5 py-2.5 text-left transition-colors duration-fast ease-enter hover:bg-accent">
        <Icon
          className="shrink-0 transition-transform duration-normal ease-enter group-data-[state=open]:rotate-90"
          icon={ChevronRightIcon}
          size="sm"
          tone="muted"
        />
        <span className="type-nav">Request Body</span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col rounded-xl bg-background py-1">
          {children ??
            requestBody?.map((prop) => (
              <SchemaDisplayProperty key={prop.name} {...prop} depth={0} />
            ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export type SchemaDisplayResponseProps = ComponentProps<typeof Collapsible>;

export const SchemaDisplayResponse = ({
  className,
  children,
  ...props
}: SchemaDisplayResponseProps) => {
  const { responseBody } = useContext(SchemaDisplayContext);

  return (
    <Collapsible className={cn(className)} defaultOpen {...props}>
      <CollapsibleTrigger className="group flex min-h-(--size-target-min) w-full items-center gap-2 rounded-lg px-2.5 py-2.5 text-left transition-colors duration-fast ease-enter hover:bg-accent">
        <Icon
          className="shrink-0 transition-transform duration-normal ease-enter group-data-[state=open]:rotate-90"
          icon={ChevronRightIcon}
          size="sm"
          tone="muted"
        />
        <span className="type-nav">Response</span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col rounded-xl bg-background py-1">
          {children ??
            responseBody?.map((prop) => (
              <SchemaDisplayProperty key={prop.name} {...prop} depth={0} />
            ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export type SchemaDisplayProps = HTMLAttributes<HTMLDivElement> & {
  method: HttpMethod;
  path: string;
  description?: string;
  parameters?: SchemaParameter[];
  requestBody?: SchemaProperty[];
  responseBody?: SchemaProperty[];
};

export const SchemaDisplay = ({
  method,
  path,
  description,
  parameters,
  requestBody,
  responseBody,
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

  return (
    <SchemaDisplayContext.Provider value={contextValue}>
      <div
        className={cn(
          "overflow-hidden rounded-2xl bg-muted",
          className
        )}
        {...props}
      >
        {children ?? (
          <>
            <SchemaDisplayHeader>
              <div className="flex items-center gap-3">
                <SchemaDisplayMethod />
                <SchemaDisplayPath />
              </div>
            </SchemaDisplayHeader>
            {description && <SchemaDisplayDescription />}
            <SchemaDisplayContent>
              {parameters && parameters.length > 0 && (
                <SchemaDisplayParameters />
              )}
              {requestBody && requestBody.length > 0 && (
                <SchemaDisplayRequest />
              )}
              {responseBody && responseBody.length > 0 && (
                <SchemaDisplayResponse />
              )}
            </SchemaDisplayContent>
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

export const SchemaDisplayExample = ({
  className,
  children,
  ...props
}: SchemaDisplayExampleProps) => (
  <pre
    className={cn(
      "type-code mx-2 mb-2 overflow-auto rounded-xl bg-ink p-5 text-ink-foreground",
      className
    )}
    {...props}
  >
    {children}
  </pre>
);

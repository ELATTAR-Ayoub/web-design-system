"use client";

import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { ArrowRightIcon, PackageIcon } from "lucide-react";
import type { HTMLAttributes } from "react";
import { Children, createContext, useContext, useMemo } from "react";

type ChangeType = "major" | "minor" | "patch" | "added" | "removed";

interface PackageInfoContextType {
  name: string;
  currentVersion?: string;
  newVersion?: string;
  changeType?: ChangeType;
}

const PackageInfoContext = createContext<PackageInfoContextType>({
  name: "",
});

export type PackageInfoHeaderProps = HTMLAttributes<HTMLDivElement>;

export const PackageInfoHeader = ({
  className,
  children,
  ...props
}: PackageInfoHeaderProps) => (
  <div
    className={cn("flex flex-wrap items-center justify-between gap-2", className)}
    {...props}
  >
    {children}
  </div>
);

export type PackageInfoNameProps = HTMLAttributes<HTMLDivElement>;

export const PackageInfoName = ({
  className,
  children,
  ...props
}: PackageInfoNameProps) => {
  const { name } = useContext(PackageInfoContext);

  return (
    <div className={cn("flex min-w-0 items-center gap-2", className)} {...props}>
      <Icon icon={PackageIcon} size="sm" tone="muted" />
      <span className="type-identifier min-w-0 truncate">{children ?? name}</span>
    </div>
  );
};

// Vendored change: replaced the vendor's hardcoded palette classes with the system's semantic Badge variants, keeping the same severity mapping.
const changeTypeVariants: Record<
  ChangeType,
  "destructive" | "warning" | "success" | "secondary"
> = {
  // There is no info hue: an added package is the grey badge.
  added: "secondary",
  major: "destructive",
  minor: "warning",
  patch: "success",
  removed: "secondary",
};


export type PackageInfoChangeTypeProps = HTMLAttributes<HTMLDivElement>;

export const PackageInfoChangeType = ({
  className,
  children,
  ...props
}: PackageInfoChangeTypeProps) => {
  const { changeType } = useContext(PackageInfoContext);

  if (!changeType) {
    return null;
  }

  return (
    // A status pill: the state dot is the pill's optical icon.
    <Badge
      className={className}
      data-state={changeType}
      variant={changeTypeVariants[changeType]}
      {...props}
    >
      <span
        aria-hidden
        className="glyph-xs inline-flex items-center justify-center"
        data-optical-icon
      >
        <span className="size-1.75 rounded-full bg-current" />
      </span>
      {children ?? changeType.charAt(0).toUpperCase() + changeType.slice(1)}
    </Badge>
  );
};

export type PackageInfoVersionProps = HTMLAttributes<HTMLDivElement>;

export const PackageInfoVersion = ({
  className,
  children,
  ...props
}: PackageInfoVersionProps) => {
  const { currentVersion, newVersion } = useContext(PackageInfoContext);

  if (!(currentVersion || newVersion)) {
    return null;
  }

  return (
    <div
      className={cn(
        "type-identifier mt-2 flex items-center gap-2 text-muted-foreground",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          {currentVersion && <span>{currentVersion}</span>}
          {currentVersion && newVersion && (
            <Icon icon={ArrowRightIcon} size="xs" tone="inherit" />
          )}
          {newVersion && (
            <span className="text-foreground">{newVersion}</span>
          )}
        </>
      )}
    </div>
  );
};

export type PackageInfoProps = HTMLAttributes<HTMLDivElement> & {
  name: string;
  currentVersion?: string;
  newVersion?: string;
  changeType?: ChangeType;
};

export const PackageInfo = ({
  name,
  currentVersion,
  newVersion,
  changeType,
  className,
  children,
  ...props
}: PackageInfoProps) => {
  const contextValue = useMemo(
    () => ({ changeType, currentVersion, name, newVersion }),
    [changeType, currentVersion, name, newVersion]
  );

  return (
    <PackageInfoContext.Provider value={contextValue}>
      {/* The card's inset is optical (lg at 14/20): the same space above the
          name as beside it, whatever type each child sets. */}
      <div
        className={cn("optical-row optical-lg flex-col rounded-2xl bg-muted type-small", className)}
        {...props}
      >
        {children ?? (
          <>
            <PackageInfoHeader>
              <PackageInfoName />
              {changeType && <PackageInfoChangeType />}
            </PackageInfoHeader>
            {(currentVersion || newVersion) && <PackageInfoVersion />}
          </>
        )}
      </div>
    </PackageInfoContext.Provider>
  );
};

export type PackageInfoDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export const PackageInfoDescription = ({
  className,
  children,
  ...props
}: PackageInfoDescriptionProps) => (
  <p className={cn("type-body mt-2 text-muted-foreground", className)} {...props}>
    {children}
  </p>
);

export type PackageInfoContentProps = HTMLAttributes<HTMLDivElement>;

// Nested 10px inside the 18px card: 8px corners (`rounded-md`).
export const PackageInfoContent = ({
  className,
  children,
  ...props
}: PackageInfoContentProps) => (
  <div
    className={cn("optical-row optical-md mt-3 flex-col rounded-md bg-background", className)}
    {...props}
  >
    {children}
  </div>
);

export type PackageInfoDependenciesProps = HTMLAttributes<HTMLDivElement>;

export const PackageInfoDependencies = ({
  className,
  children,
  ...props
}: PackageInfoDependenciesProps) => (
  <div className={cn("w-full space-y-2", className)} {...props}>
    {/* Vendored change: upstream's hand-rolled `font-medium`/`tracking-wide`/uppercase is the system's label role. */}
    <span className="type-label text-muted-foreground">Dependencies</span>
    <div className="space-y-1">
      {Children.count(children) === 0 ? (
        <p className="type-small text-muted-foreground">No dependencies.</p>
      ) : (
        children
      )}
    </div>
  </div>
);

export type PackageInfoDependencyProps = HTMLAttributes<HTMLDivElement> & {
  name: string;
  version?: string;
};

export const PackageInfoDependency = ({
  name,
  version,
  className,
  children,
  ...props
}: PackageInfoDependencyProps) => (
  <div
    className={cn("type-small flex items-center justify-between", className)}
    {...props}
  >
    {children ?? (
      <>
        <span className="type-identifier text-muted-foreground">{name}</span>
        {version && <span className="type-identifier">{version}</span>}
      </>
    )}
  </div>
);

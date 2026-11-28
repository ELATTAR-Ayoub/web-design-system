"use client";

import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon, type IconTone } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2Icon,
  ChevronDownIcon,
  LoaderCircleIcon,
  CircleIcon,
  XCircleIcon,
} from "lucide-react";
import type { ComponentProps, HTMLAttributes, ReactNode } from "react";
import { createContext, useContext, useMemo } from "react";

type TestStatus = "passed" | "failed" | "skipped" | "running";

interface TestResultsSummary {
  passed: number;
  failed: number;
  skipped: number;
  total: number;
  duration?: number;
}

interface TestResultsContextType {
  summary?: TestResultsSummary;
}

const TestResultsContext = createContext<TestResultsContextType>({});

const formatDuration = (ms: number) => {
  if (ms < 1000) {
    return `${ms}ms`;
  }
  return `${(ms / 1000).toFixed(2)}s`;
};

export type TestResultsHeaderProps = HTMLAttributes<HTMLDivElement>;

// A one-line band of pills: the optical box puts the same space beside the
// pills as above them.
export const TestResultsHeader = ({
  className,
  children,
  ...props
}: TestResultsHeaderProps) => (
  <div
    className={cn(
      "optical optical-sm flex flex-wrap items-center justify-between",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export type TestResultsDurationProps = HTMLAttributes<HTMLSpanElement>;

export const TestResultsDuration = ({
  className,
  children,
  ...props
}: TestResultsDurationProps) => {
  const { summary } = useContext(TestResultsContext);

  if (!summary?.duration) {
    return null;
  }

  return (
    <span className={cn("type-small text-muted-foreground", className)} {...props}>
      {children ?? formatDuration(summary.duration)}
    </span>
  );
};

export type TestResultsSummaryProps = HTMLAttributes<HTMLDivElement>;

export const TestResultsSummary = ({
  className,
  children,
  ...props
}: TestResultsSummaryProps) => {
  const { summary } = useContext(TestResultsContext);

  if (!summary) {
    return null;
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)} {...props}>
      {children ?? (
        <>
          <Badge variant="success">
            <Icon icon={CheckCircle2Icon} size="xs" tone="inherit" />
            {summary.passed} passed
          </Badge>
          {summary.failed > 0 && (
            <Badge variant="destructive">
              <Icon icon={XCircleIcon} size="xs" tone="inherit" />
              {summary.failed} failed
            </Badge>
          )}
          {summary.skipped > 0 && (
            <Badge variant="warning">
              <Icon icon={CircleIcon} size="xs" tone="inherit" />
              {summary.skipped} skipped
            </Badge>
          )}
        </>
      )}
    </div>
  );
};

export type TestResultsProps = HTMLAttributes<HTMLDivElement> & {
  summary?: TestResultsSummary;
  /** The run is still going: the header keeps its footprint as a skeleton. */
  loading?: boolean;
};

// Vendored change: `loading` shows a header-sized skeleton under `aria-busy`,
// and an empty run (total 0) says so with a next step instead of "0 passed".
export const TestResults = ({
  summary,
  loading = false,
  className,
  children,
  ...props
}: TestResultsProps) => {
  const contextValue = useMemo(() => ({ summary }), [summary]);

  let fallback: ReactNode = null;
  if (loading && !summary) {
    fallback = (
      <TestResultsHeader data-slot="test-results-skeleton">
        <Skeleton as="span" className="h-5.5 w-24 rounded-full bg-accent" />
        <Skeleton as="span" className="h-4 w-12 rounded-sm bg-accent" />
      </TestResultsHeader>
    );
  } else if (summary?.total === 0) {
    fallback = (
      <TestResultsHeader>
        <span className="type-small text-muted-foreground">
          No tests ran. Check the test filter or the file pattern.
        </span>
      </TestResultsHeader>
    );
  } else if (summary) {
    fallback = (
      <TestResultsHeader>
        <TestResultsSummary />
        <TestResultsDuration />
      </TestResultsHeader>
    );
  }

  return (
    <TestResultsContext.Provider value={contextValue}>
      <div
        aria-busy={loading || undefined}
        className={cn("flex flex-col gap-2 rounded-2xl bg-muted p-2", className)}
        {...props}
      >
        {children ?? fallback}
      </div>
    </TestResultsContext.Provider>
  );
};

export type TestResultsProgressProps = HTMLAttributes<HTMLDivElement>;

export const TestResultsProgress = ({
  className,
  children,
  ...props
}: TestResultsProgressProps) => {
  const { summary } = useContext(TestResultsContext);

  if (!summary) {
    return null;
  }

  // An empty run has no ratio: 0%, not NaN.
  const passedPercent = summary.total ? (summary.passed / summary.total) * 100 : 0;
  const failedPercent = summary.total ? (summary.failed / summary.total) * 100 : 0;

  return (
    <div className={cn("space-y-2", className)} {...props}>
      {children ?? (
        <>
          <div className="flex h-2.5 overflow-hidden rounded-full bg-chart-track">
            <div
              className="anim-grow-x bg-success transition-[width] duration-slow ease-enter"
              style={{ width: `${passedPercent}%` }}
            />
            <div
              className="anim-grow-x bg-destructive transition-[width] duration-slow ease-enter"
              style={{ width: `${failedPercent}%` }}
            />
          </div>
          <div className="type-small flex justify-between text-muted-foreground">
            <span>
              {summary.passed}/{summary.total} tests passed
            </span>
            <span className="type-number-sm">{passedPercent.toFixed(0)}%</span>
          </div>
        </>
      )}
    </div>
  );
};

export type TestResultsContentProps = HTMLAttributes<HTMLDivElement>;

// The card already pads by 8px, so suites sit 8px in and take the concentric
// radius: 18 − 8 = 10 (`rounded-lg`).
export const TestResultsContent = ({
  className,
  children,
  ...props
}: TestResultsContentProps) => (
  <div className={cn("flex flex-col gap-2", className)} {...props}>
    {children}
  </div>
);

interface TestSuiteContextType {
  name: string;
  status: TestStatus;
}

const TestSuiteContext = createContext<TestSuiteContextType>({
  name: "",
  status: "passed",
});

const STATUS_TONE: Record<TestStatus, IconTone> = {
  failed: "error",
  passed: "success",
  running: "action",
  skipped: "warning",
};

// Vendored change: `running` swaps the vendor's pulsing `CircleDotIcon` (`animate-pulse`) for `LoaderCircleIcon` + `anim-spin`.
const STATUS_ICON: Record<TestStatus, LucideIcon> = {
  failed: XCircleIcon,
  passed: CheckCircle2Icon,
  running: LoaderCircleIcon,
  skipped: CircleIcon,
};

const STATUS_TEXT_CLASS: Record<TestStatus, string> = {
  failed: "text-destructive-ink",
  passed: "text-success-ink",
  running: "text-action-ink",
  // Vendored change: a skipped test is not an alert — grey.
  skipped: "text-muted-foreground",
};

const StatusIcon = ({
  status,
  className,
}: {
  status: TestStatus;
  className?: string;
}) => (
  <Icon
    className={cn(status === "running" && "anim-spin", className)}
    icon={STATUS_ICON[status]}
    size="md"
    tone={STATUS_TONE[status]}
  />
);

export type TestSuiteProps = ComponentProps<typeof Collapsible> & {
  name: string;
  status: TestStatus;
};

export const TestSuite = ({
  name,
  status,
  className,
  children,
  ...props
}: TestSuiteProps) => {
  const contextValue = useMemo(() => ({ name, status }), [name, status]);

  return (
    <TestSuiteContext.Provider value={contextValue}>
      <Collapsible className={cn("rounded-lg bg-background", className)} {...props}>
        {children}
      </Collapsible>
    </TestSuiteContext.Provider>
  );
};

// The ai-elements disclosure row (same recipe as tool, reasoning, file tree):
// leading icon, label, trailing chevron, all spaced by the optical box.
const disclosureRow =
  "group/disclosure optical optical-md flex w-full items-center rounded-xl text-start transition-colors duration-fast ease-enter outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";
const disclosureChevron =
  "transition-transform duration-normal ease-enter group-data-[state=open]/disclosure:rotate-180";

export type TestSuiteNameProps = ComponentProps<typeof CollapsibleTrigger>;

export const TestSuiteName = ({
  className,
  children,
  ...props
}: TestSuiteNameProps) => {
  const { name, status } = useContext(TestSuiteContext);

  return (
    <CollapsibleTrigger
      className={cn(disclosureRow, "rounded-lg", className)}
      {...props}
    >
      <StatusIcon status={status} />
      <span className="type-nav min-w-0 flex-1 truncate">{children ?? name}</span>
      <Icon className={disclosureChevron} icon={ChevronDownIcon} tone="muted" />
    </CollapsibleTrigger>
  );
};

export type TestSuiteStatsProps = HTMLAttributes<HTMLDivElement> & {
  passed?: number;
  failed?: number;
  skipped?: number;
};

export const TestSuiteStats = ({
  passed = 0,
  failed = 0,
  skipped = 0,
  className,
  children,
  ...props
}: TestSuiteStatsProps) => (
  <div
    className={cn("type-small ml-auto flex items-center gap-2", className)}
    {...props}
  >
    {children ?? (
      <>
        {passed > 0 && (
          <span className={STATUS_TEXT_CLASS.passed}>{passed} passed</span>
        )}
        {failed > 0 && (
          <span className={STATUS_TEXT_CLASS.failed}>{failed} failed</span>
        )}
        {skipped > 0 && (
          <span className={STATUS_TEXT_CLASS.skipped}>{skipped} skipped</span>
        )}
      </>
    )}
  </div>
);

export type TestSuiteContentProps = ComponentProps<typeof CollapsibleContent>;

export const TestSuiteContent = ({
  className,
  children,
  ...props
}: TestSuiteContentProps) => (
  <CollapsibleContent className={cn("px-2 pb-2", className)} {...props}>
    <div className="flex flex-col gap-0.5">{children}</div>
  </CollapsibleContent>
);

interface TestContextType {
  name: string;
  status: TestStatus;
  duration?: number;
}

const TestContext = createContext<TestContextType>({
  name: "",
  status: "passed",
});

export type TestNameProps = HTMLAttributes<HTMLSpanElement>;

export const TestName = ({ className, children, ...props }: TestNameProps) => {
  const { name } = useContext(TestContext);

  return (
    <span className={cn("flex-1", className)} {...props}>
      {children ?? name}
    </span>
  );
};

export type TestDurationProps = HTMLAttributes<HTMLSpanElement>;

export const TestDuration = ({
  className,
  children,
  ...props
}: TestDurationProps) => {
  const { duration } = useContext(TestContext);

  if (duration === undefined) {
    return null;
  }

  return (
    <span
      className={cn("type-small ml-auto text-muted-foreground", className)}
      {...props}
    >
      {children ?? `${duration}ms`}
    </span>
  );
};

export type TestStatusProps = HTMLAttributes<HTMLSpanElement>;

export const TestStatus = ({
  className,
  children,
  ...props
}: TestStatusProps) => {
  const { status } = useContext(TestContext);

  return (
    <span
      className={cn("inline-flex items-center justify-center", STATUS_TEXT_CLASS[status], className)}
      data-optical-icon
      {...props}
    >
      {children ?? <StatusIcon status={status} />}
    </span>
  );
};

export type TestProps = HTMLAttributes<HTMLDivElement> & {
  name: string;
  status: TestStatus;
  duration?: number;
};

export const Test = ({
  name,
  status,
  duration,
  className,
  children,
  ...props
}: TestProps) => {
  const contextValue = useMemo(
    () => ({ duration, name, status }),
    [duration, name, status]
  );

  return (
    <TestContext.Provider value={contextValue}>
      <div
        className={cn("optical-row optical-sm flex-wrap rounded-sm type-small", className)}
        data-state={status}
        {...props}
      >
        {children ?? (
          <>
            <TestStatus />
            <TestName />
            {duration !== undefined && <TestDuration />}
          </>
        )}
      </div>
    </TestContext.Provider>
  );
};

export type TestErrorProps = HTMLAttributes<HTMLDivElement>;

export const TestError = ({
  className,
  children,
  ...props
}: TestErrorProps) => (
  <div
    className={cn("optical-row optical-md mt-2 basis-full flex-col rounded-md bg-destructive/8", className)}
    {...props}
  >
    {children}
  </div>
);

export type TestErrorMessageProps = HTMLAttributes<HTMLParagraphElement>;

export const TestErrorMessage = ({
  className,
  children,
  ...props
}: TestErrorMessageProps) => (
  <p className={cn("type-small text-destructive-ink", className)} {...props}>
    {children}
  </p>
);

export type TestErrorStackProps = HTMLAttributes<HTMLPreElement>;

export const TestErrorStack = ({
  className,
  children,
  ...props
}: TestErrorStackProps) => (
  <pre className={cn("mt-2 overflow-auto rounded-lg bg-ink p-4 type-code text-ink-foreground", className)} {...props}>
    {children}
  </pre>
);

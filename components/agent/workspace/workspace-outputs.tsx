"use client";

import * as React from "react";
import {
  DownloadIcon,
  ExternalLinkIcon,
  FileIcon,
  MinusIcon,
  PencilIcon,
  PlusIcon,
  RotateCcwIcon,
  Volume2Icon,
  SquareIcon,
} from "lucide-react";
import { toast } from "sonner";
// The language table only (no engine, no themes): this module just names languages.
import { bundledLanguages, type BundledLanguage } from "shiki/langs";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { CopyStatusIcon, IconSwap, INK_COPY_TONES } from "@/components/ui/icon-swap";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

import {
  Artifact,
  ArtifactAction,
  ArtifactActions,
  ArtifactContent,
  ArtifactDescription,
  ArtifactHeader,
  ArtifactTitle,
} from "@/components/ai-elements/artifact";
import {
  Attachment,
  AttachmentInfo,
  AttachmentPreview,
  Attachments,
  type AttachmentData,
} from "@/components/ai-elements/attachments";
import { CodeBlock } from "@/components/ai-elements/code-block";
import {
  Commit,
  CommitActions,
  CommitAuthor,
  CommitAuthorAvatar,
  CommitContent,
  CommitCopyButton,
  CommitFile,
  CommitFileAdditions,
  CommitFileChanges,
  CommitFileDeletions,
  CommitFileIcon,
  CommitFileInfo,
  CommitFilePath,
  CommitFileStatus,
  CommitFiles,
  CommitHash,
  CommitHeader,
  CommitInfo,
  CommitMessage,
  CommitMetadata,
  CommitSeparator,
  CommitTimestamp,
} from "@/components/ai-elements/commit";
import {
  EnvironmentVariable,
  EnvironmentVariableCopyButton,
  EnvironmentVariableGroup,
  EnvironmentVariableName,
  EnvironmentVariableRequired,
  EnvironmentVariableValue,
  EnvironmentVariables,
  EnvironmentVariablesContent,
  EnvironmentVariablesHeader,
  EnvironmentVariablesTitle,
  EnvironmentVariablesToggle,
} from "@/components/ai-elements/environment-variables";
import {
  FileTree,
  FileTreeFile,
  FileTreeFolder,
  FileTreeIcon,
  FileTreeName,
} from "@/components/ai-elements/file-tree";
import { Image } from "@/components/ai-elements/image";
import {
  JSXPreview,
  JSXPreviewContent,
  JSXPreviewError,
} from "@/components/ai-elements/jsx-preview";
import {
  PackageInfo,
  PackageInfoChangeType,
  PackageInfoContent,
  PackageInfoDependencies,
  PackageInfoDependency,
  PackageInfoDescription,
  PackageInfoHeader,
  PackageInfoName,
  PackageInfoVersion,
} from "@/components/ai-elements/package-info";
import {
  Sandbox,
  SandboxContent,
  SandboxHeader,
  SandboxTabContent,
  SandboxTabs,
  SandboxTabsBar,
  SandboxTabsList,
  SandboxTabsTrigger,
} from "@/components/ai-elements/sandbox";
import { SchemaDisplay } from "@/components/ai-elements/schema-display";
import {
  StackTrace,
  StackTraceActions,
  StackTraceContent,
  StackTraceCopyButton,
  StackTraceError,
  StackTraceErrorMessage,
  StackTraceErrorType,
  StackTraceExpandButton,
  StackTraceFrames,
  StackTraceHeader,
} from "@/components/ai-elements/stack-trace";
import { Terminal } from "@/components/ai-elements/terminal";
import {
  Test,
  TestError,
  TestErrorMessage,
  TestErrorStack,
  TestResults,
  TestResultsContent,
  TestResultsDuration,
  TestResultsHeader,
  TestResultsSummary,
  TestSuite,
  TestSuiteContent,
  TestSuiteName,
} from "@/components/ai-elements/test-results";
import {
  WebPreview,
  WebPreviewBody,
  WebPreviewConsole,
  WebPreviewNavigation,
  WebPreviewNavigationButton,
  WebPreviewUrl,
} from "@/components/ai-elements/web-preview";

import type { Attachment as AgentAttachment } from "@/components/agent/core/types";
import { generatedImage } from "./reply-model";
import { fileTree, isWebUrl, type FileNode, type ToolOutput } from "./tool-output";
import type { ToolState } from "./reply-model";

export function codeLanguage(language: string | undefined): BundledLanguage {
  const name = (language ?? "").toLowerCase();
  return (name in bundledLanguages ? name : "text") as BundledLanguage;
}

export const copyFailed = () => toast.error("Couldn't copy. Your browser blocked clipboard access.");

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] ?? "?").slice(0, 2)).toUpperCase();
}

function download(filename: string, text: string, mime = "text/plain") {
  const url = URL.createObjectURL(new Blob([text], { type: mime }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export type ToolOutputViewProps = {
  output: ToolOutput;
  running: boolean;
  state: ToolState;
  onRetry?: () => void;
  className?: string;
};

export function ToolOutputView({ output, running, state, onRetry, className }: ToolOutputViewProps) {
  switch (output.kind) {
    case "terminal": {
      const prompt = `\u001b[36m$\u001b[0m ${output.command}`;
      const exit = output.exitCode ? `\n\u001b[31mexit ${output.exitCode}\u001b[0m` : "";
      return <Terminal className={className} isStreaming={running} output={`${prompt}\n${output.output}${exit}`} />;
    }

    case "test-results":
      return (
        <TestResults className={className} summary={output.summary}>
          <TestResultsHeader>
            <TestResultsSummary />
            <TestResultsDuration />
          </TestResultsHeader>
          <TestResultsContent>
            {output.suites.map((suite) => (
              <TestSuite defaultOpen={suite.status === "failed"} key={suite.name} name={suite.name} status={suite.status}>
                <TestSuiteName />
                <TestSuiteContent>
                  {suite.tests.map((test) => (
                    <Test duration={test.duration} key={test.name} name={test.name} status={test.status}>
                      {test.error ? (
                        <TestError>
                          <TestErrorMessage>{test.error.message}</TestErrorMessage>
                          {test.error.stack ? <TestErrorStack>{test.error.stack}</TestErrorStack> : null}
                        </TestError>
                      ) : null}
                    </Test>
                  ))}
                </TestSuiteContent>
              </TestSuite>
            ))}
          </TestResultsContent>
        </TestResults>
      );

    case "stack-trace":
      return (
        <div className={cn("flex flex-col gap-2", className)}>
          <StackTrace defaultOpen trace={output.trace}>
            <StackTraceHeader>
              <StackTraceError>
                <StackTraceErrorType />
                <StackTraceErrorMessage />
              </StackTraceError>
              <StackTraceActions>
                <StackTraceCopyButton onCopy={() => toast.success("Stack trace copied")} onError={copyFailed} />
                <StackTraceExpandButton />
              </StackTraceActions>
            </StackTraceHeader>
            <StackTraceContent>
              <StackTraceFrames />
            </StackTraceContent>
          </StackTrace>
          {onRetry ? (
            <Button className="self-start" onClick={onRetry} variant="outline">
              <Icon icon={RotateCcwIcon} size="md" tone="inherit" />
              Retry
            </Button>
          ) : null}
        </div>
      );

    case "file-tree":
      return <FileTreeOutput className={className} files={output.files} />;

    case "commit":
      return (
        <Commit className={className} defaultOpen>
          <CommitHeader>
            <CommitAuthor>
              <CommitAuthorAvatar initials={initials(output.author)} />
            </CommitAuthor>
            <CommitInfo>
              <CommitMessage>{output.message}</CommitMessage>
              <CommitMetadata>
                <CommitHash>{output.hash.slice(0, 7)}</CommitHash>
                <CommitSeparator />
                <CommitTimestamp date={new Date(output.date)} />
              </CommitMetadata>
            </CommitInfo>
            <CommitActions>
              <CommitCopyButton hash={output.hash} onCopy={() => toast.success("Commit hash copied")} onError={copyFailed} />
            </CommitActions>
          </CommitHeader>
          <CommitContent>
            <CommitFiles>
              {output.files.map((file) => (
                <CommitFile key={file.path}>
                  <CommitFileInfo>
                    <CommitFileStatus status={file.status} />
                    <CommitFileIcon />
                    <CommitFilePath>{file.path}</CommitFilePath>
                  </CommitFileInfo>
                  <CommitFileChanges>
                    <CommitFileAdditions count={file.additions} />
                    <CommitFileDeletions count={file.deletions} />
                  </CommitFileChanges>
                </CommitFile>
              ))}
            </CommitFiles>
          </CommitContent>
        </Commit>
      );

    case "package-info":
      return (
        <PackageInfo
          changeType={output.changeType}
          className={className}
          currentVersion={output.currentVersion}
          name={output.name}
          newVersion={output.newVersion}
        >
          <PackageInfoHeader>
            <PackageInfoName />
            <PackageInfoChangeType />
          </PackageInfoHeader>
          <PackageInfoVersion />
          {output.description ? <PackageInfoDescription>{output.description}</PackageInfoDescription> : null}
          {output.dependencies?.length ? (
            <PackageInfoContent>
              <PackageInfoDependencies>
                {output.dependencies.map((dep) => (
                  <PackageInfoDependency key={dep.name} name={dep.name} version={dep.version} />
                ))}
              </PackageInfoDependencies>
            </PackageInfoContent>
          ) : null}
        </PackageInfo>
      );

    case "environment-variables":
      return (
        <EnvironmentVariables className={className} defaultShowValues={false}>
          <EnvironmentVariablesHeader>
            <EnvironmentVariablesTitle />
            <EnvironmentVariablesToggle />
          </EnvironmentVariablesHeader>
          <EnvironmentVariablesContent>
            {output.variables.map((variable) => (
              <EnvironmentVariable key={variable.name} name={variable.name} value={variable.value}>
                <EnvironmentVariableGroup>
                  <EnvironmentVariableName />
                  {variable.required ? <EnvironmentVariableRequired /> : null}
                </EnvironmentVariableGroup>
                <EnvironmentVariableGroup>
                  <EnvironmentVariableValue />
                  <EnvironmentVariableCopyButton
                    copyFormat="export"
                    onCopy={() => toast.success(`${variable.name} copied`)}
                    onError={copyFailed}
                  />
                </EnvironmentVariableGroup>
              </EnvironmentVariable>
            ))}
          </EnvironmentVariablesContent>
        </EnvironmentVariables>
      );

    case "schema-display":
      return (
        <SchemaDisplay
          className={className}
          description={output.description}
          method={output.method}
          parameters={output.parameters}
          path={output.path}
          requestBody={output.requestBody}
          responseBody={output.responseBody}
        />
      );

    case "sandbox":
      return <SandboxOutput className={className} output={output} state={state} />;

    case "artifact":
      return (
        <Artifact className={className}>
          <ArtifactHeader>
            <div>
              <ArtifactTitle>{output.title}</ArtifactTitle>
              {output.description ? <ArtifactDescription>{output.description}</ArtifactDescription> : null}
            </div>
            <ArtifactActions>
              <ArtifactCopyAction text={output.content} />
              <ArtifactAction
                icon={DownloadIcon}
                label="Download"
                onClick={() => {
                  download(output.title, output.content);
                  toast.success(`Downloaded ${output.title}`);
                }}
                tooltip="Download file"
              />
            </ArtifactActions>
          </ArtifactHeader>
          <ArtifactContent className="p-0">
            {/* Flush in the content well (inset 0), so it takes the well's
                own corner: concentric by construction. */}
            <CodeBlock
              className="rounded-[inherit]"
              code={output.content}
              language={codeLanguage(output.language)}
              showLineNumbers
            />
          </ArtifactContent>
        </Artifact>
      );

    case "web-preview":
      return (
        <WebPreview className={className ?? "h-96"} defaultUrl={output.url}>
          <WebPreviewNavigation>
            <WebPreviewUrl />
            <WebPreviewNavigationButton
              onClick={() => {
                if (isWebUrl(output.url)) window.open(output.url, "_blank", "noopener,noreferrer");
              }}
              tooltip="Open in new tab"
            >
              <Icon icon={ExternalLinkIcon} size="md" tone="inherit" />
            </WebPreviewNavigationButton>
          </WebPreviewNavigation>
          <WebPreviewBody />
          <WebPreviewConsole logs={(output.logs ?? []).map((l) => ({ level: l.level, message: l.message, timestamp: new Date(l.at) }))} />
        </WebPreview>
      );

    case "jsx-preview":
      return (
        // `concentric`: an 18 card with an 8 inset hands its nested error
        // alert (which reads `rounded-inner`) 18 − 8 = 10; the rendered JSX
        // keeps a 16 inset.
        <JSXPreview
          className={
            className ??
            "concentric flex flex-col gap-2 rounded-2xl bg-muted p-2 [--inset:--spacing(2)] [--outer-r:var(--radius-2xl)]"
          }
          isStreaming={running}
          jsx={output.jsx}
        >
          <JSXPreviewContent className="p-2" />
          <JSXPreviewError />
        </JSXPreview>
      );

    case "search":
    case "image":
      return null;
  }
}

const SANDBOX_COPY = {
  code: { idle: "Copy code", copied: "Code copied", failed: "Copy failed, try again", toast: "Code copied" },
  output: { idle: "Copy output", copied: "Output copied", failed: "Copy failed, try again", toast: "Output copied" },
} as const;

/** A sandbox: code and output tabs, and one copy action in the tab bar for
 *  the tab on show, so nothing floats over the code. */
function SandboxOutput({
  output,
  state,
  className,
}: {
  output: Extract<ToolOutput, { kind: "sandbox" }>;
  state: ToolState;
  className?: string;
}) {
  const [tab, setTab] = React.useState<"code" | "output">("output");
  const words = SANDBOX_COPY[tab];
  const { status, copy } = useCopyToClipboard({ onCopy: () => toast.success(words.toast), onError: copyFailed });
  const text = tab === "code" ? output.code : output.output;
  return (
    <Sandbox className={className}>
      <SandboxHeader state={state} title={output.title ?? `${output.language} sandbox`} />
      <SandboxContent>
        <SandboxTabs onValueChange={(v) => setTab(v === "code" ? "code" : "output")} value={tab}>
          <SandboxTabsBar>
            <SandboxTabsList>
              <SandboxTabsTrigger value="code">Code</SandboxTabsTrigger>
              <SandboxTabsTrigger value="output">Output</SandboxTabsTrigger>
            </SandboxTabsList>
            <Button
              aria-label={words[status]}
              className="ink-icon-button"
              onClick={() => void copy(text)}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <CopyStatusIcon status={status} tones={INK_COPY_TONES} />
            </Button>
          </SandboxTabsBar>
          <SandboxTabContent value="code">
            <CodeBlock code={output.code} language={codeLanguage(output.language)} />
          </SandboxTabContent>
          <SandboxTabContent value="output">
            <CodeBlock code={output.output || " "} language={codeLanguage("log")} />
          </SandboxTabContent>
        </SandboxTabs>
      </SandboxContent>
    </Sandbox>
  );
}

function folderPaths(list: FileNode[], into = new Set<string>()): Set<string> {
  for (const n of list) {
    if (n.type === "folder") {
      into.add(n.path);
      folderPaths(n.children, into);
    }
  }
  return into;
}

function FileTreeOutput({ files, className }: { files: Extract<ToolOutput, { kind: "file-tree" }>["files"]; className?: string }) {
  const nodes = React.useMemo(() => fileTree(files), [files]);
  const folders = React.useMemo(() => folderPaths(nodes), [nodes]);
  return (
    <FileTree className={className} defaultExpanded={folders}>
      {nodes.map((node) => (
        <FileTreeNode key={node.path} node={node} />
      ))}
    </FileTree>
  );
}

const FILE_CHANGE = {
  added: { glyph: PlusIcon, tone: "success", label: "Added" },
  modified: { glyph: PencilIcon, tone: "action", label: "Modified" },
  deleted: { glyph: MinusIcon, tone: "error", label: "Deleted" },
} as const;

function FileTreeNode({ node }: { node: FileNode }) {
  if (node.type === "folder") {
    return (
      <FileTreeFolder name={node.name} path={node.path}>
        {node.children.map((child) => (
          <FileTreeNode key={child.path} node={child} />
        ))}
      </FileTreeFolder>
    );
  }
  const { glyph, tone, label } = FILE_CHANGE[node.change];
  return (
    <FileTreeFile name={node.name} path={node.path}>
      {/* The folder chevron's slot, empty: an optical icon box, so the file
          glyph lines up with a folder's at any row size. */}
      <span aria-hidden data-optical-icon="" />
      <FileTreeIcon>
        <Icon icon={FileIcon} size="sm" tone="muted" />
      </FileTreeIcon>
      <FileTreeName>{node.name}</FileTreeName>
      <span className="optical optical-xs ms-auto inline-flex items-center type-xsmall text-muted-foreground">
        <Icon icon={glyph} size="xs" tone={tone} />
        {label}
      </span>
    </FileTreeFile>
  );
}

const toData = (a: AgentAttachment): AttachmentData => ({
  id: a.id,
  type: "file",
  url: a.url ?? "",
  mediaType: a.mime,
  filename: a.name,
});

export function ProducedFiles({ attachments, className }: { attachments: AgentAttachment[]; className?: string }) {
  const images: { id: string; alt: string; props: NonNullable<ReturnType<typeof generatedImage>> }[] = [];
  const files: AgentAttachment[] = [];
  for (const a of attachments) {
    const image = a.kind === "image" ? generatedImage(a) : null;
    if (image) images.push({ id: a.id, alt: a.name, props: image });
    else files.push(a);
  }
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {images.map((image) => (
        <Image alt={image.alt} key={image.id} {...image.props} />
      ))}
      {files.length ? (
        <Attachments variant="list">
          {files.map((file) => (
            <Attachment data={toData(file)} key={file.id}>
              <AttachmentPreview />
              <AttachmentInfo showMediaType />
            </Attachment>
          ))}
        </Attachments>
      ) : null}
    </div>
  );
}

const copiedToast = () => toast.success("Copied to clipboard");

/** Copy `text` with the system's copy states (idle, copied, failed) and toasts. */
export function useCopy(text: string) {
  const { status, copy } = useCopyToClipboard({ onCopy: copiedToast, onError: copyFailed });
  const run = React.useCallback(() => copy(text), [copy, text]);
  return { copied: status === "copied", failed: status === "failed", copy: run };
}

/** The system copy glyph (`CopyStatusIcon`) for the reply's own copy actions. */
export function CopyGlyph({ copied, failed = false }: { copied: boolean; failed?: boolean }) {
  return <CopyStatusIcon status={failed ? "failed" : copied ? "copied" : "idle"} />;
}

/** The artifact's copy action, on the system's copy states (idle, copied, failed). */
function ArtifactCopyAction({ text }: { text: string }) {
  const { copied, failed, copy } = useCopy(text);
  return (
    <ArtifactAction
      label={failed ? "Copy failed" : copied ? "Copied" : "Copy"}
      onClick={() => void copy()}
      tooltip="Copy to clipboard"
    >
      <CopyGlyph copied={copied} failed={failed} />
    </ArtifactAction>
  );
}

export type ReadAloud = {
  open: boolean;
  loading: boolean;
  url: string | null;
  toggle: () => void;
};

export function useReadAloud(text: string, speak?: (text: string) => Promise<string>): ReadAloud | null {
  const [state, setState] = React.useState<{ open: boolean; loading: boolean; url: string | null }>({
    open: false,
    loading: false,
    url: null,
  });
  const token = React.useRef(0);

  const toggle = React.useCallback(() => {
    if (!speak) return;
    const mine = ++token.current;
    if (state.open || state.loading) {
      setState((s) => ({ ...s, open: false, loading: false }));
      return;
    }
    setState({ open: false, loading: true, url: null });
    speak(text).then(
      (url) => {
        if (token.current === mine) setState({ open: true, loading: false, url });
      },
      () => {
        if (token.current !== mine) return;
        setState({ open: false, loading: false, url: null });
        toast.error("Couldn't read this aloud. Try again in a moment.");
      },
    );
  }, [speak, text, state.open, state.loading]);

  if (!speak) return null;
  return { ...state, toggle };
}

export function ReadAloudGlyph({ active }: { active: boolean }) {
  return (
    <IconSwap
      className="glyph-sm"
      active={active ? "stop" : "play"}
      icons={{
        play: <Icon icon={Volume2Icon} size="sm" tone="inherit" aria-hidden />,
        stop: <Icon icon={SquareIcon} size="sm" tone="inherit" aria-hidden />,
      }}
    />
  );
}

"use client";

import { toast } from "sonner";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx";
import markdown from "react-syntax-highlighter/dist/esm/languages/prism/markdown";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import sql from "react-syntax-highlighter/dist/esm/languages/prism/sql";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";

import { Button } from "@/components/ui/button";
import { CopyStatusIcon, INK_COPY_TONES } from "@/components/ui/icon-swap";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { cn } from "@/lib/utils";

SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("css", css);
SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("markdown", markdown);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("sql", sql);
SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("typescript", typescript);

const LANGUAGE_ALIASES: Record<string, string> = {
  bash: "bash",
  css: "css",
  js: "javascript",
  javascript: "javascript",
  json: "json",
  jsx: "jsx",
  md: "markdown",
  markdown: "markdown",
  py: "python",
  python: "python",
  sh: "bash",
  shell: "bash",
  sql: "sql",
  ts: "typescript",
  tsx: "tsx",
  typescript: "typescript",
};

export const STYLED_PRISM_TOKEN_CLASSES = [
  "keyword",
  "atrule",
  "important",
  "decorator",
  "string",
  "attr-value",
  "url",
  "cdata",
  "plain-text",
  "comment",
  "prolog",
  "doctype",
  "function",
  "number",
  "boolean",
  "constant",
  "regex",
  "unit", // CSS: the "px" in "768px"
  "color", // CSS: a literal colour keyword, e.g. "red"
  "punctuation",
  "operator",
  "entity",
  "class-name",
  "builtin",
  "tag",
  "selector",
  "maybe-class-name", // Prism's own heuristic guess at a type identifier
  "property",
  "parameter",
  "variable",
  "attr-name",
  "imports", // the binding an `import … from` names
] as const;

/** Writes the code somewhere other than the system clipboard (a test, an
 *  embedding host). Passed to `useCopyToClipboard` as its `write`. */
export type CopyFn = (text: string) => Promise<void>;

const copiedToast = () => toast("Copied to clipboard");
const failedToast = () =>
  toast("Couldn't copy the code", {
    description: "Your browser blocked clipboard access. Select the text and copy it instead.",
  });

const COPY_LABEL = { idle: "Copy code", copied: "Copied", failed: "Copy failed" } as const;
const COPY_TEXT = { idle: "Copy", copied: "Copied", failed: "Failed" } as const;

function CopyButton({ code, write }: { code: string; write?: CopyFn }) {
  const { status, copy } = useCopyToClipboard({ timeout: 1600, write, onCopy: copiedToast, onError: failedToast });

  return (
    <Button
      type="button"
      variant="ghost"
      size="xs"
      onClick={() => void copy(code)}
      aria-label={COPY_LABEL[status]}
      // Size is the Button's (xs: 28 tall, optical); the ink colours are the
      // system's quiet ink button; the corner is the block's `--inner-r`.
      className="ink-icon-button rounded-inner"
    >
      {/* An optical icon: it takes the Button's glyph slot. */}
      <CopyStatusIcon status={status} tones={INK_COPY_TONES} />
      {COPY_TEXT[status]}
    </Button>
  );
}

/** A code sample: an ink instrument in both themes, greys only, the copy
 *  button floating at its top right. No border, no header rule.
 *
 *  The block is `concentric`: its corner is `--outer-r` (xl by default) and
 *  the copy button sits `--inset` (6) inside it, so the button's corner is
 *  outer − 6. A caller that rounds the block differently restates the radius
 *  (PreviewCode: `[--outer-r:var(--radius-md)]`) and the button follows. */
export function CodeBlock({
  code,
  language,
  copy,
  className,
}: {
  code: string;
  language?: string;
  /** Replaces the clipboard write; see `CopyFn`. */
  copy?: CopyFn;
  className?: string;
}) {
  const normalized = language ? LANGUAGE_ALIASES[language.toLowerCase()] : undefined;

  return (
    <div
      data-language={normalized}
      className={cn(
        "concentric relative min-w-0 rounded-(--outer-r) bg-ink text-ink-foreground [--inset:--spacing(1.5)] [--outer-r:var(--radius-xl)]",
        className,
      )}
    >
      {normalized ? (
        /* `useInlineStyles={false}`: a token carries only its Prism class, so
           its colour comes from `.code-highlight` in `styles/utilities.css`,
           the greys on ink, in both themes. */
        <SyntaxHighlighter
          language={normalized}
          useInlineStyles={false}
          className="code-highlight scrollbar-thin type-code m-0 overflow-x-auto p-5 pe-24"
          codeTagProps={{ className: "type-code" }}
        >
          {code}
        </SyntaxHighlighter>
      ) : (
        <pre className="scrollbar-thin m-0 overflow-x-auto p-5 pe-24">
          <code className="type-code text-ink-foreground">{code}</code>
        </pre>
      )}
      {/* 6 from the block's corner, the `--inset` stated on the root (which
          does not inherit, so the offset is written again here). */}
      <div className="absolute end-1.5 top-1.5">
        <CopyButton code={code} write={copy} />
      </div>
    </div>
  );
}

/** An install or CLI command: a one-line bash `CodeBlock` with its copy button.
 *  Lives here, beside the highlighter, so the light docs kit (kit.tsx) never
 *  pulls react-syntax-highlighter in; import it from this module. */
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

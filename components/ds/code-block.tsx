"use client";

import { CheckIcon, CopyIcon, XIcon } from "lucide-react";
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
import { Icon } from "@/components/ui/icon";
import { IconSwap } from "@/components/ui/icon-swap";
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

/** @deprecated No longer used: the block copies through the system's
 *  `useCopyToClipboard` (navigator.clipboard). Kept so imports keep compiling. */
export type CopyFn = (text: string) => Promise<void>;

const copiedToast = () => toast("Copied to clipboard");
const failedToast = () =>
  toast("Couldn't copy the code", {
    description: "Your browser blocked clipboard access. Select the text and copy it instead.",
  });

function CopyButton({ code }: { code: string }) {
  const { status, copy } = useCopyToClipboard({ timeout: 1600, onCopy: copiedToast, onError: failedToast });
  const copied = status === "copied";

  return (
    <Button
      type="button"
      variant="ghost"
      size="xs"
      onClick={() => void copy(code)}
      aria-label={copied ? "Copied" : "Copy code"}
      // Size is the Button's (xs: 28 tall, optical); the ink colours are the
      // system's quiet ink button.
      className="ink-icon-button focus-visible:ring-offset-ink"
    >
      {/* IconSwap is itself an optical icon: it takes the Button's glyph slot. */}
      <IconSwap
        className="glyph-sm"
        active={status}
        icons={{
          idle: <Icon icon={CopyIcon} size="sm" tone="inherit" />,
          copied: <Icon icon={CheckIcon} size="sm" tone="inherit" />,
          failed: <Icon icon={XIcon} size="sm" tone="inherit" />,
        }}
      />
      {copied ? "Copied" : "Copy"}
    </Button>
  );
}

/** A code sample: an ink instrument in both themes, greys only, the copy
 *  button floating at its top right. No border, no header rule. */
export function CodeBlock({
  code,
  language,
  className,
}: {
  code: string;
  language?: string;
  /** @deprecated Ignored; see `CopyFn`. */
  copy?: CopyFn;
  className?: string;
}) {
  const normalized = language ? LANGUAGE_ALIASES[language.toLowerCase()] : undefined;

  return (
    <div
      data-language={normalized}
      className={cn("group relative min-w-0 rounded-xl bg-ink text-ink-foreground", className)}
    >
      {normalized ? (
        /* `useInlineStyles={false}`: a token carries only its Prism class, so
           its colour comes from `.code-highlight` in `styles/utilities.css`,
           the greys on ink, in both themes. */
        <SyntaxHighlighter
          language={normalized}
          useInlineStyles={false}
          className="code-highlight scrollbar-thin type-code m-0 overflow-x-auto p-5 pr-24"
          codeTagProps={{ className: "type-code" }}
        >
          {code}
        </SyntaxHighlighter>
      ) : (
        <pre className="scrollbar-thin m-0 overflow-x-auto p-5 pr-24">
          <code className="type-code text-ink-foreground">{code}</code>
        </pre>
      )}
      {/* Inset 6 inside the 14 corner, so the button's 8 corner is concentric. */}
      <div className="absolute top-1.5 right-1.5">
        <CopyButton code={code} />
      </div>
    </div>
  );
}

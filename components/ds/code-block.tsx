"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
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

export type CopyFn = (text: string) => Promise<void>;

const defaultCopy: CopyFn = (text) => navigator.clipboard.writeText(text);

function CopyButton({ code, copy = defaultCopy }: { code: string; copy?: CopyFn }) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    copy(code)
      .then(() => {
        setCopied(true);
        toast("Copied to clipboard");
        window.setTimeout(() => setCopied(false), 1600);
      })
      .catch(() => {
        toast("Couldn't copy the code", {
          description: "Your browser blocked clipboard access. Select the text and copy it instead.",
        });
      });
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="xs"
      onClick={onCopy}
      aria-label={copied ? "Copied" : "Copy code"}
      // Size is the Button's (xs: 28 tall, optical); only the ink colours are local.
      className="bg-ink-raised text-ink-foreground hover:bg-ink-raised hover:text-ink-foreground hover:brightness-125 focus-visible:ring-offset-ink"
    >
      {/* A wrapper, not an svg: `data-optical-icon` puts it on the icon math. */}
      <span data-optical-icon="" className="glyph-sm inline-grid place-items-center">
        <IconSwap
          active={copied ? "copied" : "idle"}
          icons={{
            idle: <Icon icon={CopyIcon} size="sm" tone="inherit" />,
            copied: <Icon icon={CheckIcon} size="sm" tone="inherit" />,
          }}
        />
      </span>
      {copied ? "Copied" : "Copy"}
    </Button>
  );
}

/** A code sample: an ink instrument in both themes, greys only, the copy
 *  button floating at its top right. No border, no header rule. */
export function CodeBlock({
  code,
  language,
  copy,
  className,
}: {
  code: string;
  language?: string;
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
        <CopyButton code={code} copy={copy} />
      </div>
    </div>
  );
}

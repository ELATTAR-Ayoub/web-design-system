"use client";

import { Button } from "@/components/ui/button";
import { CopyStatusIcon, INK_COPY_TONES } from "@/components/ui/icon-swap";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { cn } from "@/lib/utils";
import type { ComponentProps, CSSProperties, HTMLAttributes } from "react";
import {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type {
  BundledLanguage,
  BundledTheme,
  HighlighterGeneric,
  ThemedToken,
} from "shiki";

// oxlint-disable-next-line eslint(no-bitwise)
const isItalic = (fontStyle: number | undefined) => fontStyle && fontStyle & 1;
// oxlint-disable-next-line eslint(no-bitwise)
const isBold = (fontStyle: number | undefined) => fontStyle && fontStyle & 2;
const isUnderline = (fontStyle: number | undefined) =>
  // oxlint-disable-next-line eslint(no-bitwise)
  fontStyle && fontStyle & 4;

interface KeyedToken {
  token: ThemedToken;
  key: string;
}
interface KeyedLine {
  tokens: KeyedToken[];
  key: string;
}

const addKeysToTokens = (lines: ThemedToken[][]): KeyedLine[] =>
  lines.map((line, lineIdx) => ({
    key: `line-${lineIdx}`,
    tokens: line.map((token, tokenIdx) => ({
      key: `line-${lineIdx}-${tokenIdx}`,
      token,
    })),
  }));

const TokenSpan = ({ token }: { token: ThemedToken }) => (
  // Vendored change: one CSS-variables theme instead of upstream's GitHub light/dark pair, so `token.color` is already a `var(--shiki-token-*)` on the system's --code-* roles and follows the theme by itself.
  <span
    style={
      {
        backgroundColor: token.bgColor,
        color: token.color,
        fontStyle: isItalic(token.fontStyle) ? "italic" : undefined,
        fontWeight: isBold(token.fontStyle) ? "bold" : undefined,
        textDecoration: isUnderline(token.fontStyle) ? "underline" : undefined,
        ...token.htmlStyle,
      } as CSSProperties
    }
  >
    {token.content}
  </span>
);

const LINE_NUMBER_CLASSES = cn(
  "block",
  "before:content-[counter(line)]",
  "before:inline-block",
  "before:[counter-increment:line]",
  "before:w-8",
  "before:me-4",
  "before:text-end",
  "before:text-ink-faint",
  "before:select-none"
);

const LineSpan = ({
  keyedLine,
  showLineNumbers,
}: {
  keyedLine: KeyedLine;
  showLineNumbers: boolean;
}) => (
  <span className={showLineNumbers ? LINE_NUMBER_CLASSES : "block"}>
    {keyedLine.tokens.length === 0
      ? "\n"
      : keyedLine.tokens.map(({ token, key }) => (
          <TokenSpan key={key} token={token} />
        ))}
  </span>
);

type CodeBlockProps = HTMLAttributes<HTMLDivElement> & {
  code: string;
  language: BundledLanguage;
  showLineNumbers?: boolean;
};

interface TokenizedCode {
  tokens: ThemedToken[][];
  fg: string;
  bg: string;
}

interface CodeBlockContextType {
  code: string;
}

const CodeBlockContext = createContext<CodeBlockContextType>({
  code: "",
});

interface LoadedHighlighter {
  highlighter: HighlighterGeneric<BundledLanguage, BundledTheme>;
  theme: (typeof import("@/lib/code-theme"))["SYSTEM_CODE_THEME"];
}

const highlighterCache = new Map<string, Promise<LoadedHighlighter>>();

const tokensCache = new Map<string, TokenizedCode>();

const subscribers = new Map<string, Set<(result: TokenizedCode) => void>>();

const getTokensCacheKey = (code: string, language: BundledLanguage) => {
  const start = code.slice(0, 100);
  const end = code.length > 100 ? code.slice(-100) : "";
  return `${language}:${code.length}:${start}:${end}`;
};

// Vendored change: shiki (and the theme built with it) is imported on the first
// highlight, in its own chunk, so a component that only imports this file (a
// tool card, an agent card, a sandbox) does not pull the highlighter into its
// bundle. The raw text is on screen meanwhile.
const getHighlighter = (language: BundledLanguage): Promise<LoadedHighlighter> => {
  const cached = highlighterCache.get(language);
  if (cached) {
    return cached;
  }

  const highlighterPromise = Promise.all([
    import("shiki"),
    import("@/lib/code-theme"),
  ]).then(async ([{ createHighlighter }, { SYSTEM_CODE_THEME }]) => ({
    highlighter: await createHighlighter({
      langs: [language],
      themes: [SYSTEM_CODE_THEME],
    }),
    theme: SYSTEM_CODE_THEME,
  }));

  highlighterCache.set(language, highlighterPromise);
  return highlighterPromise;
};

const createRawTokens = (code: string): TokenizedCode => ({
  bg: "transparent",
  fg: "inherit",
  tokens: code.split("\n").map((line) =>
    line === ""
      ? []
      : [
          {
            color: "inherit",
            content: line,
          } as ThemedToken,
        ]
  ),
});

export const highlightCode = (
  code: string,
  language: BundledLanguage,
  // oxlint-disable-next-line eslint-plugin-promise(prefer-await-to-callbacks)
  callback?: (result: TokenizedCode) => void
): TokenizedCode | null => {
  const tokensCacheKey = getTokensCacheKey(code, language);

  // Vendored change: a caller that asked for a callback gets the cached result through it too.
  const cached = tokensCache.get(tokensCacheKey);
  if (cached) {
    callback?.(cached);
    return cached;
  }

  if (callback) {
    if (!subscribers.has(tokensCacheKey)) {
      subscribers.set(tokensCacheKey, new Set());
    }
    subscribers.get(tokensCacheKey)?.add(callback);
  }

  getHighlighter(language)
    // oxlint-disable-next-line eslint-plugin-promise(prefer-await-to-then)
    .then(({ highlighter, theme }) => {
      const availableLangs = highlighter.getLoadedLanguages();
      const langToUse = availableLangs.includes(language) ? language : "text";

      const result = highlighter.codeToTokens(code, {
        lang: langToUse,
        theme,
      });

      const tokenized: TokenizedCode = {
        bg: result.bg ?? "transparent",
        fg: result.fg ?? "inherit",
        tokens: result.tokens,
      };

      tokensCache.set(tokensCacheKey, tokenized);

      const subs = subscribers.get(tokensCacheKey);
      if (subs) {
        for (const sub of subs) {
          sub(tokenized);
        }
        subscribers.delete(tokensCacheKey);
      }
    })
    // oxlint-disable-next-line eslint-plugin-promise(prefer-await-to-then), eslint-plugin-promise(prefer-await-to-callbacks)
    .catch((error) => {
      console.error("Failed to highlight code:", error);
      subscribers.delete(tokensCacheKey);
    });

  return null;
};

const CodeBlockBody = memo(
  ({
    tokenized,
    showLineNumbers,
    className,
  }: {
    tokenized: TokenizedCode;
    showLineNumbers: boolean;
    className?: string;
  }) => {
    const preStyle = useMemo(
      () => ({
        backgroundColor: tokenized.bg,
        color: tokenized.fg,
      }),
      [tokenized.bg, tokenized.fg]
    );

    const keyedLines = useMemo(
      () => addKeysToTokens(tokenized.tokens),
      [tokenized.tokens]
    );

    return (
      <pre
        className={cn(
          "m-0 p-5",
          className
        )}
        style={preStyle}
      >
        <code
          className={cn(
            "type-code",
            showLineNumbers && "[counter-increment:line_0] [counter-reset:line]"
          )}
        >
          {keyedLines.map((keyedLine) => (
            <LineSpan
              key={keyedLine.key}
              keyedLine={keyedLine}
              showLineNumbers={showLineNumbers}
            />
          ))}
        </code>
      </pre>
    );
  },
  (prevProps, nextProps) =>
    prevProps.tokenized === nextProps.tokenized &&
    prevProps.showLineNumbers === nextProps.showLineNumbers &&
    prevProps.className === nextProps.className
);

CodeBlockBody.displayName = "CodeBlockBody";

export const CodeBlockContainer = ({
  className,
  language,
  style,
  ...props
}: HTMLAttributes<HTMLDivElement> & { language: string }) => (
  <div
    className={cn(
      // Its own corner is 14 (xl); nested in a card it takes the card's
      // concentric radius, which the card hands down as `--inner-r`
      // (`rounded-inner`).
      "group relative w-full overflow-hidden rounded-inner bg-ink text-ink-foreground",
      className
    )}
    data-language={language}
    style={{
      containIntrinsicSize: "auto 200px",
      contentVisibility: "auto",
      ...style,
    }}
    {...props}
  />
);

export const CodeBlockHeader = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    // A header band: block and inline padding from one optical size, so the
    // filename clears the edge by what it clears the top, and the header's
    // icon buttons sit the same distance from the top and the side.
    className={cn(
      "optical optical-sm flex items-center justify-between type-xsmall text-ink-muted",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export const CodeBlockTitle = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex min-w-0 items-center gap-(--pad)", className)} {...props}>
    {children}
  </div>
);

export const CodeBlockFilename = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn("min-w-0 truncate type-identifier", className)} {...props}>
    {children}
  </span>
);

export const CodeBlockActions = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex shrink-0 items-center gap-1", className)}
    {...props}
  >
    {children}
  </div>
);

const subscribeNever = () => () => {};

export const CodeBlockContent = ({
  code,
  language,
  showLineNumbers = false,
}: {
  code: string;
  language: BundledLanguage;
  showLineNumbers?: boolean;
}) => {
  const rawTokens = useMemo(() => createRawTokens(code), [code]);

  // Vendored change: the server and the hydrating render both paint the raw
  // text, and colour comes after (a cached highlight on the very next render,
  // otherwise when the highlighter lands). `typeof window` in render was not
  // enough: a client whose cache already held the block hydrated it coloured
  // over the server's plain markup. Mounted after hydration (a client-side
  // navigation) the store reads true at once, so a cached block never flashes.
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  const syncTokens = useMemo(
    () => (hydrated ? highlightCode(code, language) : null) ?? rawTokens,
    [hydrated, code, language, rawTokens]
  );

  const [asyncTokens, setAsyncTokens] = useState<TokenizedCode | null>(null);
  // Vendored change: this used to be a ref (`asyncKeyRef`) read and written during render to detect a `code`/`language` change — `react-hooks/refs` rejects a ref read during render outright.
  const [asyncKey, setAsyncKey] = useState({ code, language });

  if (asyncKey.code !== code || asyncKey.language !== language) {
    setAsyncKey({ code, language });
    setAsyncTokens(null);
  }

  useEffect(() => {
    let cancelled = false;

    highlightCode(code, language, (result) => {
      if (!cancelled) {
        setAsyncTokens(result);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [code, language]);

  const tokenized = asyncTokens ?? syncTokens;
  // The raw text is the loading state: same lines, same footprint, coloured in
  // place when the highlighter lands. If it never lands the raw text stays.
  const highlighting = tokenized === rawTokens;

  return (
    <div
      aria-busy={highlighting || undefined}
      className="relative overflow-auto"
      data-highlighted={highlighting ? undefined : ""}
    >
      <CodeBlockBody showLineNumbers={showLineNumbers} tokenized={tokenized} />
    </div>
  );
};

export const CodeBlock = ({
  code,
  language,
  showLineNumbers = false,
  className,
  children,
  ...props
}: CodeBlockProps) => {
  const contextValue = useMemo(() => ({ code }), [code]);

  return (
    <CodeBlockContext.Provider value={contextValue}>
      <CodeBlockContainer className={className} language={language} {...props}>
        {children}
        <CodeBlockContent
          code={code}
          language={language}
          showLineNumbers={showLineNumbers}
        />
      </CodeBlockContainer>
    </CodeBlockContext.Provider>
  );
};

export type CodeBlockCopyButtonProps = ComponentProps<typeof Button> & {
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
  /** Where the text goes instead of the system clipboard (an embedding host,
   * a docs specimen showing copied / failed). Defaults to the clipboard. */
  write?: (text: string) => Promise<void>;
};

export const CodeBlockCopyButton = ({
  onCopy,
  onError,
  timeout = 2000,
  write,
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}: CodeBlockCopyButtonProps) => {
  const { code } = useContext(CodeBlockContext);
  // Vendored change: a failed copy shows on the button (a cross, "Copy failed,
  // try again") instead of only reaching an optional `onError`.
  const { status, copy } = useCopyToClipboard({ timeout, onCopy, onError, write });
  const copyCode = useCallback(() => copy(code), [copy, code]);

  return (
    <Button
      aria-label={ariaLabel ?? COPY_LABELS[status]}
      className={className}
      data-status={status}
      onClick={copyCode}
      size="icon-sm"
      variant="ink"
      {...props}
    >
      {children ?? (
        // The swap is itself the button's optical icon, so the button stays square.
        <CopyStatusIcon status={status} tones={INK_COPY_TONES} />
      )}
    </Button>
  );
};

const COPY_LABELS = {
  idle: "Copy code",
  copied: "Copied",
  failed: "Copy failed, try again",
} as const;

export type CodeBlockLanguageSelectorProps = ComponentProps<typeof Select>;

export const CodeBlockLanguageSelector = (
  props: CodeBlockLanguageSelectorProps
) => <Select {...props} />;

export type CodeBlockLanguageSelectorTriggerProps = ComponentProps<
  typeof SelectTrigger
>;

export const CodeBlockLanguageSelectorTrigger = ({
  className,
  ...props
}: CodeBlockLanguageSelectorTriggerProps) => (
  <SelectTrigger
    // Size and padding are the trigger's own `sm`; only the ink colours change.
    className={cn(
      "type-xsmall bg-ink-surface text-ink-foreground hover:bg-ink-raised data-placeholder:text-ink-muted",
      className
    )}
    size="sm"
    {...props}
  />
);

export type CodeBlockLanguageSelectorValueProps = ComponentProps<
  typeof SelectValue
>;

export const CodeBlockLanguageSelectorValue = (
  props: CodeBlockLanguageSelectorValueProps
) => <SelectValue {...props} />;

export type CodeBlockLanguageSelectorContentProps = ComponentProps<
  typeof SelectContent
>;

export const CodeBlockLanguageSelectorContent = ({
  align = "end",
  ...props
}: CodeBlockLanguageSelectorContentProps) => (
  <SelectContent align={align} {...props} />
);

export type CodeBlockLanguageSelectorItemProps = ComponentProps<
  typeof SelectItem
>;

export const CodeBlockLanguageSelectorItem = (
  props: CodeBlockLanguageSelectorItemProps
) => <SelectItem {...props} />;

import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Code, Meta, Note } from "@/components/ds/kit";

import { CodeBlockExamples, CodeBlockPreview, CodeBlockStateGrid } from "./code-block-specimen";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "ai-code-block",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description: "A syntax-highlighted block on the ink surface, with a filename and a copy button. Code sits on ink in both themes, in greys: keywords and calls brightest, strings and values one step down, comments faintest.",
      label: "CodeBlock",
      render: <CodeBlockPreview />,
      source: `import {
  CodeBlock, CodeBlockActions, CodeBlockCopyButton, CodeBlockFilename, CodeBlockHeader, CodeBlockTitle,
} from "@/components/ai-elements/code-block";

<CodeBlock code={source} language="typescript">
  <CodeBlockHeader>
    <CodeBlockTitle>
      <CodeBlockFilename>price.ts</CodeBlockFilename>
    </CodeBlockTitle>
    <CodeBlockActions>
      <CodeBlockCopyButton />
    </CodeBlockActions>
  </CodeBlockHeader>
</CodeBlock>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
      notes: (
        <p className="type-small text-muted-foreground">
          Vendored from Vercel AI Elements (Apache-2.0, see components/ai-elements/NOTICE.md) and restyled to the system, not redistributed through the registry. It highlights with <Code>shiki</Code> through <Code>lib/code-theme.ts</Code>, and its colour aliases are declared in <Code>styles/tokens.css</Code>.
        </p>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "CodeBlock takes the code and a Shiki language name. Children (header, title, actions) render above the code, and CodeBlockCopyButton copies the same code string through context. showLineNumbers adds a CSS-counter gutter that is not selectable. Highlighting runs after the first paint: the block shows the code uncoloured immediately, then recolours when Shiki has loaded the grammar, and a result already cached for the same code and language is applied straight away.",
      language: "tsx",
      code: `import { CodeBlock, CodeBlockCopyButton } from "@/components/ai-elements/code-block";

<CodeBlock code={output.code} language="tsx" showLineNumbers>
  {/* Corner placement is layout; the button keeps its own icon-sm size. */}
  <CodeBlockCopyButton className="absolute top-2 end-2" onCopy={() => toast.success("Copied")} />
</CodeBlock>`,
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description: "The block itself is static; its states are the highlighting phase and the copy button.",
      blocks: [
        { body: <CodeBlockStateGrid /> },
        {
          body: (
            <Note tone="action" title="Every state, classified">
              <p>
                <strong>rest</strong>: highlighted code on a rounded-xl ink block, no border. <strong>hover</strong>: the copy button takes the ink-icon-button hover (the raised ink fill, glyph to full ink); the language trigger steps to the raised ink fill. <strong>focus-visible</strong>, <strong>pressed</strong> and <strong>disabled</strong>: inherited from the ghost icon Button and from Select; the code area has none. <strong>loading</strong>: the first paint is the raw, uncoloured code (ink foreground, same lines, same footprint) with <Code>aria-busy</Code> on the body, and it recolours in place when Shiki settles; the block is never blank and never jumps. <strong>success</strong>: the copy button swaps to a check in the ink success tone and its name to &quot;Copied&quot; for <Code>timeout</Code> ms. <strong>error</strong>: if the clipboard is unavailable or refuses, the button swaps to a cross in the ink signal tone, its name becomes &quot;Copy failed, try again&quot; and <Code>onError</Code> is called; if Shiki fails to load a grammar the failure is logged and the block stays on the uncoloured text. An unknown language falls back to plain text. <strong>empty</strong>: an empty string renders one blank line.
              </p>
            </Note>
          ),
        },
      ],
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description: "A language selector in the header drives the code and the grammar together.",
      label: "Examples",
      render: <CodeBlockExamples />,
    },
    {
      kind: "disclosure",
      id: "theme",
      title: "Highlighting and the code roles",
      description: "One Shiki theme, on the system's eight --code-* roles.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "One theme", v: 'lib/code-theme.ts builds a single Shiki CSS-variables theme, "elattar-code", with the prefix --shiki-. A token\'s colour is the string var(--shiki-token-keyword) rather than a baked-in hex, so one theme serves light and dark and there is no theme-pair switching.' },
                { k: "Aliases", v: "styles/tokens.css declares the --shiki-* variables on :root, each pointing at a --code-* role: keyword is --code-keyword, string and link --code-string, comment --code-comment, function --code-function, constant --code-number, punctuation --code-punctuation, parameter --code-variable. Inserted, deleted and changed lines use the success, error and warning inks; the ANSI names match the terminal's mapping." },
                { k: "The roles", v: "Code sits on the ink surface in both themes, in greys: keyword, function and type are --ink-fg; punctuation, string, number and variable are --ink-muted; comment is --ink-faint. No hue carries meaning, so the block reads the same in light and dark and the same as the code block in the agent family." },
                { k: "Cached results", v: "highlightCode now calls the callback even when the result was already cached. Highlighting settles in a microtask, so it is usually done before the component's effect subscribes; the earlier behaviour returned the cache without calling back, and the block stayed on its uncoloured first paint for good." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      description: "Read from components/ai-elements/code-block.tsx.",
      blocks: [
        {
          label: "CodeBlock",
          body: (
            <Meta
              items={[
                { k: "code", v: "string, required." },
                { k: "language", v: "Shiki BundledLanguage, required: also written to data-language on the container." },
                { k: "showLineNumbers?", v: "boolean, default false." },
                { k: "children?", v: "ReactNode: rendered above the code (header, floating copy button)." },
                { k: "className?", v: "string, plus any div props; merged onto the container." },
              ]}
            />
          ),
        },
        {
          label: "CodeBlockContainer, CodeBlockContent",
          body: (
            <Meta
              items={[
                { k: "CodeBlockContainer language", v: "string, required, plus div props. The rounded-xl ink shell (bg-ink, text-ink-foreground, no border); content-visibility auto, so off-screen blocks skip layout." },
                { k: "CodeBlockContent code, language, showLineNumbers?", v: "The scrollable highlighted body (a pre with p-5), for composing without CodeBlock. aria-busy while the raw text is showing; data-highlighted once coloured." },
              ]}
            />
          ),
        },
        {
          label: "CodeBlockHeader, CodeBlockTitle, CodeBlockFilename, CodeBlockActions",
          body: (
            <Meta
              items={[
                { k: "CodeBlockHeader", v: "div props; an optical optical-sm band (type-xsmall, ink-muted, justify-between): the filename clears the side by what it clears the top, and the header's icon buttons sit the same distance from the top and the side." },
                { k: "CodeBlockTitle", v: "div props; groups the filename or the language selector, with the header's optical gap between them." },
                { k: "CodeBlockFilename", v: "span props; the identifier type role." },
                { k: "CodeBlockActions", v: "div props; groups the buttons in a row, 4px apart. No negative margins: each button is its own optical square." },
              ]}
            />
          ),
        },
        {
          label: "CodeBlockCopyButton",
          body: (
            <Meta
              items={[
                { k: "onCopy?", v: "() => void." },
                { k: "onError?", v: "(error: Error) => void: no Clipboard API or the write failed." },
                { k: "timeout?", v: "number, default 2000." },
                { k: "write?", v: "(text: string) => Promise<void>. Where the text goes instead of the system clipboard (an embedding host, a specimen showing copied and failed); a rejection is the failed state. Passed to useCopyToClipboard." },
                { k: "aria-label?", v: 'string, default "Copy code", then "Copied" after a copy or "Copy failed, try again" after a failure. data-status carries idle, copied or failed.' },
                { k: "…Button props", v: "A ghost Button size=\"icon-sm\" (a 32px square) with ink-icon-button colours; children replace the glyph. Copies the code passed to the enclosing CodeBlock through useCopyToClipboard; the glyph is an IconSwap, itself the button's optical icon." },
              ]}
            />
          ),
        },
        {
          label: "CodeBlockLanguageSelector parts",
          body: (
            <Meta
              items={[
                { k: "CodeBlockLanguageSelector", v: "Select props (value, onValueChange, …)." },
                { k: "…Trigger", v: "SelectTrigger props; the trigger's own size=\"sm\" (its padding untouched), type-xsmall on the ink surface fill with a raised-ink hover." },
                { k: "…Value, …Content, …Item", v: "SelectValue, SelectContent (align defaults to end) and SelectItem props." },
              ]}
            />
          ),
        },
        {
          label: "highlightCode",
          body: (
            <Meta
              items={[
                { k: "highlightCode(code, language, callback?)", v: "Returns the cached tokens or null. When a callback is given it is called with the result as soon as it exists: immediately if cached, otherwise when Shiki settles. Exported for tests and for hosts that pre-warm a block." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description: "Real text in a pre, with a named copy button.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Structure", v: "The code is real text in pre and code, so it is selectable, searchable and read in order. Highlight colours are decoration; nothing depends on them." },
                { k: "Accessible names", v: 'The copy button is icon-only with an aria-label ("Copy code", then "Copied" or "Copy failed, try again"). The language selector trigger has no visible label of its own: give it an aria-label.' },
                { k: "Keyboard", v: "Tab reaches the copy button and the selector; Enter or Space activates, and the selector follows Radix Select. A long line scrolls inside the block, which is reachable by pointer; there is no tabindex on the scroll area." },
                { k: "Target size", v: "The copy button is icon-sm, a 32px square, the toolbar rung RULES allows beside other small controls in a header band. A caller can pass size=\"icon\" (40px) for a lone copy button." },
                { k: "Contrast", v: "Token colours are the ink greys (--ink-fg, --ink-muted, --ink-faint), tuned for text contrast on the ink surface, which is the same in both themes." },
                { k: "Motion and reduced motion", v: "The only motion is the copy glyph swap (idle, copied, failed), which the blanket prefers-reduced-motion rule collapses." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "why",
      title: "Why this exists",
      blocks: [
        {
          body: (
            <Note tone="action">
              Anything an agent shows as code needs highlighting that follows the theme and a way to copy it. The AgentWorkspace uses this component for sandbox code and output tabs, and for file content with line numbers (<Code>components/agent/workspace/workspace-outputs.tsx</Code>, with a corner copy button that toasts), and Tool uses it to print parameters and results as JSON (<Code>ai-tool</Code>). Vendored changes: upstream&apos;s GitHub light and dark theme pair became the one CSS-variables theme described above, so there is no dark-mode override class; the cached-result callback fix; the line-number gutter and the type roles use the system&apos;s code role; the block sits on the ink surface with grey code roles; the copy button uses the shared useCopyToClipboard hook and an IconSwap (a check in the ink success tone, a cross in the ink signal tone on a failure, so a failed copy shows on the button instead of only reaching onError); and a ref read during render became the sanctioned state-reset pattern.
            </Note>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "source",
      title: "Source",
      blocks: [{ body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} /> }],
    },
  ],
};

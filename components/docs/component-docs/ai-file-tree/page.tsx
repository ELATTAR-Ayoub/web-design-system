import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Meta, Note } from "@/components/ds/kit";

import { FileTreeExamples, FileTreePreview, FileTreeStateGrid } from "./file-tree-specimen";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "ai-file-tree",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description: "A project tree. Fold a folder with its chevron, select a file or folder by clicking its name; the note shows the selected path.",
      label: "FileTree",
      render: <FileTreePreview />,
      source: `import { FileTree, FileTreeFile, FileTreeFolder } from "@/components/ai-elements/file-tree";

<FileTree defaultExpanded={new Set(["src"])} selectedPath={selected} onSelect={setSelected}>
  <FileTreeFolder name="src" path="src">
    <FileTreeFile name="index.ts" path="src/index.ts" />
  </FileTreeFolder>
  <FileTreeFile name="package.json" path="package.json" />
</FileTree>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
      notes: (
        <p className="type-small text-muted-foreground">
          Vendored from Vercel AI Elements (Apache-2.0, see components/ai-elements/NOTICE.md) and restyled to the system — not redistributed through the registry.
        </p>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "You build the tree by nesting: a FileTreeFolder holds folders and files, and each needs a unique path (the key for expansion and selection) and a name (the label). Expansion is a Set of folder paths — uncontrolled with defaultExpanded, or controlled with expanded and onExpandedChange. Selection is controlled by selectedPath and reported by onSelect for both files and folders. Give a FileTreeFile children to draw your own row from FileTreeIcon, FileTreeName and FileTreeActions; the row's optical box spaces them, so no spacer is needed. Pass loading while the listing is fetched and emptyMessage for a tree with nothing in it.",
      language: "tsx",
      code: `const [selected, setSelected] = useState<string>();
const [expanded, setExpanded] = useState(new Set(["src"]));

<FileTree
  expanded={expanded}
  onExpandedChange={setExpanded}
  selectedPath={selected}
  onSelect={setSelected}
>
  {nodes.map((node) => <Node key={node.path} node={node} />)}
</FileTree>`,
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description: "A folder is collapsed or expanded; any row can be selected; the whole tree can be loading or empty.",
      blocks: [
        { body: <FileTreeStateGrid /> },
        {
          body: (
            <Note tone="action" title="Every state, classified">
              <p>
                <strong>rest</strong>: on a filled rounded-2xl muted surface, folder rows with a folder glyph and a trailing chevron, file rows with a file glyph; every row is an optical-xl disclosure row, 44px tall. <strong>hover</strong>: the row takes the disclosure-row hover fill and its text steps from muted to foreground. <strong>focus-visible</strong>: each treeitem is focusable and its visible row draws the 2px focus ring. <strong>pressed</strong>: the chevron carries the shared press feel. <strong>selected</strong>: the row lifts onto the page colour (bg-background, shadow-sm), its name goes to type-nav in the foreground, and the treeitem carries <code className="type-code">aria-selected</code>. <strong>expanded</strong>: the chevron turns 180 degrees, the glyph becomes an open folder and the children appear indented (no rule). <strong>loading</strong>: <code className="type-code">loading</code> draws three skeleton rows at the real row footprint (glyph square and a name bar) with <code className="type-code">aria-busy</code> on the tree, so the listing lands without a jump. <strong>empty</strong>: a tree with no children draws <code className="type-code">emptyMessage</code> (default &quot;No files yet. Files the agent creates will appear here.&quot;) in a row of the same size. <strong>success</strong>, <strong>error</strong>: N/A — the tree renders what it is given; a failed listing is the host&apos;s message, passed as <code className="type-code">emptyMessage</code> or drawn beside the tree. <strong>disabled</strong>: N/A — there is no disabled prop; a row that must not be chosen is left out or drawn with your own children.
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
      description: "A row composed by hand, with a trailing action that does not select the row.",
      label: "Examples",
      render: <FileTreeExamples />,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API Reference",
      description: "Read from components/ai-elements/file-tree.tsx.",
      blocks: [
        {
          label: "FileTree",
          body: (
            <Meta
              items={[
                { k: "expanded?", v: "Set<string> — controlled set of expanded folder paths." },
                { k: "defaultExpanded?", v: "Set<string> — initial set when uncontrolled; default empty." },
                { k: "onExpandedChange?", v: "(expanded: Set<string>) => void — called with a new Set on every toggle." },
                { k: "selectedPath?", v: "string — the selected file or folder path." },
                { k: "onSelect?", v: "(path: string) => void — a click on a row (outside the chevron), or Enter or Space on a focused row, file or folder." },
                { k: "loading?", v: "boolean, default false — the listing is still loading: three skeleton rows hold the row footprint and the tree is aria-busy." },
                { k: "emptyMessage?", v: 'ReactNode, default "No files yet. Files the agent creates will appear here." — shown in a row when the tree has no children.' },
                { k: "className?", v: 'string, plus div props except onSelect. The root is role="tree", type-small (file names are names, not code), a filled rounded-2xl bg-muted surface with 8px inside, so rows take 10px corners.' },
              ]}
            />
          ),
        },
        {
          label: "FileTreeFolder",
          body: (
            <Meta
              items={[
                { k: "path", v: "string, required — unique key for expansion and selection." },
                { k: "name", v: "string, required — the label." },
                { k: "children?", v: "ReactNode — nested folders and files, shown when expanded." },
                { k: "…div props", v: "On the treeitem wrapper." },
              ]}
            />
          ),
        },
        {
          label: "FileTreeFile",
          body: (
            <Meta
              items={[
                { k: "path", v: "string, required." },
                { k: "name", v: "string, required." },
                { k: "icon?", v: "ReactNode — replaces the default file glyph in the default row." },
                { k: "children?", v: "ReactNode — replaces the whole default row (icon, name). Compose FileTreeIcon, FileTreeName and FileTreeActions; the row's optical box spaces them, so add no spacer." },
                { k: "…div props", v: "On the treeitem row." },
              ]}
            />
          ),
        },
        {
          label: "FileTreeIcon, FileTreeName, FileTreeActions",
          body: (
            <Meta
              items={[
                { k: "FileTreeIcon", v: "span props; the row's glyph slot, marked data-optical-icon, so a custom icon of any size sits on the same axis as the stock ones." },
                { k: "FileTreeName", v: "span props; truncates long names." },
                { k: "FileTreeActions", v: 'div props; role="group", pushed to the end of the row, and it stops clicks and key presses so an action does not select the row.' },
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
      description: "The WAI-ARIA tree pattern: treeitems with selection, folders with aria-expanded and a role=\"group\" of children, and arrow-key navigation.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Roles", v: 'The root is role="tree" (aria-busy while loading); every folder wrapper and file row is role="treeitem" with aria-selected; a folder carries aria-expanded and wraps its children in role="group", so a screen reader announces the level and the open or closed state.' },
                { k: "Accessible names", v: "A file row's name is its text; a folder row is named by its folder name (aria-label), not by everything inside it. The chevron is named “Expand <name>” / “Collapse <name>”. The chevron is tabIndex -1 — the row owns the keys." },
                { k: "Keyboard", v: "Every treeitem is focusable (tabIndex 0). Up / Down / Home / End move between visible rows; Right opens a folder or steps into its first child; Left closes it or steps out to the parent; Enter and Space select the focused row." },
                { k: "Target size", v: "Every row is an optical-xl box, 44px on one line. The chevron keeps a 14px glyph on the icon axis and gets back a 42px hit area through an after: pseudo-element (after:-inset-3.5), with no margin tricks." },
                { k: "Motion and reduced motion", v: "The chevron rotation uses a transition and a folder's children use the shared expand/collapse height animation; the blanket prefers-reduced-motion rule collapses both." },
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
              When an agent touches files, the useful answer is a tree with each change marked. The AgentWorkspace maps a <code className="type-code">file-tree</code> tool result to this component in <code className="type-code">ToolOutputView</code> (<code className="type-code">components/agent/workspace/workspace-outputs.tsx</code>): the flat path list is turned into nested nodes by <code className="type-code">tool-output.ts</code>, every folder starts expanded, and each file row is composed by hand (spacer, glyph, name) with an Added, Modified or Deleted marker at the end in a success, info or error ink. Vendored changes: the WAI-ARIA tree pattern (aria-expanded, role=&quot;group&quot;, arrow, Home and End keys), which upstream only named; the treeitem role requires <code className="type-code">aria-selected</code>, so both row types carry it; a folder row selects on click and only the chevron toggles; every row is one optical-xl disclosure row at the 44px floor; file names are sans on a filled surface; and <code className="type-code">loading</code> and <code className="type-code">emptyMessage</code> give the tree its loading and empty states.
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

"use client";

import * as React from "react";

import {
  FileTree,
  FileTreeActions,
  FileTreeFile,
  FileTreeFolder,
  FileTreeIcon,
  FileTreeName,
} from "@/components/ai-elements/file-tree";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Panel, StateCell, StateGrid } from "@/components/ds/kit";
import { FileIcon, PlusIcon } from "lucide-react";

function Nodes() {
  return (
    <>
      <FileTreeFolder name="src" path="src">
        <FileTreeFolder name="components" path="src/components">
          <FileTreeFile name="invoice.tsx" path="src/components/invoice.tsx" />
          <FileTreeFile name="totals.tsx" path="src/components/totals.tsx" />
        </FileTreeFolder>
        <FileTreeFile name="index.ts" path="src/index.ts" />
      </FileTreeFolder>
      <FileTreeFile name="package.json" path="package.json" />
    </>
  );
}

export function FileTreePreview() {
  const [selected, setSelected] = React.useState<string | undefined>("src/index.ts");
  return (
    <Panel label="FileTree" note={selected ?? "nothing selected"}>
      <FileTree defaultExpanded={new Set(["src", "src/components"])} onSelect={setSelected} selectedPath={selected}>
        <Nodes />
      </FileTree>
    </Panel>
  );
}

export function FileTreeStateGrid() {
  return (
    <StateGrid cols={3}>
      <StateCell label="collapsed" note="closed folder glyph, chevron down">
        <div className="w-full">
          <FileTree>
            <Nodes />
          </FileTree>
        </div>
      </StateCell>
      <StateCell label="expanded" note="open folder glyph, chevron turned up">
        <div className="w-full">
          <FileTree defaultExpanded={new Set(["src"])}>
            <Nodes />
          </FileTree>
        </div>
      </StateCell>
      <StateCell label="selected" note="lifted onto the page colour, name in type-nav">
        <div className="w-full">
          <FileTree defaultExpanded={new Set(["src"])} selectedPath="src/index.ts">
            <Nodes />
          </FileTree>
        </div>
      </StateCell>
      <StateCell label="loading" note="skeleton rows at the row footprint · aria-busy">
        <div className="w-full">
          <FileTree loading />
        </div>
      </StateCell>
      <StateCell label="empty" note="the default emptyMessage">
        <div className="w-full">
          <FileTree />
        </div>
      </StateCell>
      <StateCell label="empty, custom" note="emptyMessage from the host">
        <div className="w-full">
          <FileTree emptyMessage="This run changed no files." />
        </div>
      </StateCell>
    </StateGrid>
  );
}

export function FileTreeExamples() {
  return (
    <Panel label="Row actions and custom icon" note="actions do not select the row">
      <FileTree defaultExpanded={new Set(["docs"])}>
        <FileTreeFolder name="docs" path="docs">
          <FileTreeFile name="notes.md" path="docs/notes.md">
            <FileTreeIcon>
              <Icon icon={FileIcon} size="sm" tone="muted" />
            </FileTreeIcon>
            <FileTreeName>notes.md</FileTreeName>
            <FileTreeActions>
              <Button aria-label="Add a note to notes.md" size="icon-xs" variant="ghost">
                <Icon icon={PlusIcon} size="sm" tone="muted" />
              </Button>
            </FileTreeActions>
          </FileTreeFile>
        </FileTreeFolder>
      </FileTree>
    </Panel>
  );
}

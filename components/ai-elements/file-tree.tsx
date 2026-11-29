"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  ChevronDownIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
} from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import {
  Children,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface FileTreeContextType {
  expandedPaths: Set<string>;
  togglePath: (path: string) => void;
  selectedPath?: string;
  onSelect?: (path: string) => void;
}

// oxlint-disable-next-line eslint(no-empty-function)
const noop = () => {};

const FileTreeContext = createContext<FileTreeContextType>({
  // oxlint-disable-next-line eslint-plugin-unicorn(no-new-builtin)
  expandedPaths: new Set(),
  togglePath: noop,
});

/* Vendored change: implements the WAI-ARIA tree pattern (aria-expanded, role="group", arrow/Home/End keys), which upstream only named. */
const ROW = '[role="treeitem"]';

const parentRow = (row: HTMLElement) =>
  row.parentElement?.closest<HTMLElement>(ROW) ?? null;

const moveInTree = (event: React.KeyboardEvent<HTMLElement>) => {
  const rows = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(ROW));
  const at = rows.indexOf(document.activeElement as HTMLElement);
  if (at === -1) return;
  const to =
    event.key === "ArrowDown" ? at + 1
    : event.key === "ArrowUp" ? at - 1
    : event.key === "Home" ? 0
    : event.key === "End" ? rows.length - 1
    : null;
  if (to === null) return;
  event.preventDefault();
  rows[Math.max(0, Math.min(rows.length - 1, to))]?.focus();
};

// One tab stop for the whole tree (the tree pattern): the row that last had
// focus keeps tabIndex 0 and every other row drops to -1, so Tab leaves the
// tree and Shift+Tab comes back to where you were. Runs on focus only, never
// per row per render.
const roveInTree = (event: React.FocusEvent<HTMLElement>) => {
  const row = (event.target as HTMLElement).closest<HTMLElement>(ROW);
  if (!row) return;
  for (const each of event.currentTarget.querySelectorAll<HTMLElement>(ROW)) {
    each.tabIndex = each === row ? 0 : -1;
  }
};

// One row for files and folders: an optical box at the 44px touch floor
// (xl on 14/20 text), the glyph first, the name filling, a folder's chevron
// last. The tree pads by 8px inside its 18px corners, so rows take 10px.
const rowClass = (selected: boolean) =>
  cn(
    "disclosure-row optical optical-xl glyph-sm cursor-pointer rounded-lg text-muted-foreground hover:text-foreground",
    selected && "bg-background text-foreground type-nav shadow-sm hover:bg-background"
  );

// The treeitem takes focus; its visible row draws the ring.
const treeitemFocus =
  "outline-none [&:focus-visible>[data-slot=file-tree-row]]:ring-2 [&:focus-visible>[data-slot=file-tree-row]]:ring-ring";

export type FileTreeProps = Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> & {
  expanded?: Set<string>;
  defaultExpanded?: Set<string>;
  selectedPath?: string;
  onSelect?: (path: string) => void;
  onExpandedChange?: (expanded: Set<string>) => void;
  /** The listing is still loading: rows hold their footprint as skeletons. */
  loading?: boolean;
  /** Shown when the tree has no entries. */
  emptyMessage?: ReactNode;
};

export const FileTree = ({
  expanded: controlledExpanded,
  defaultExpanded = new Set(),
  selectedPath,
  onSelect,
  onExpandedChange,
  loading = false,
  emptyMessage = "No files yet. Files the agent creates will appear here.",
  className,
  children,
  ...props
}: FileTreeProps) => {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const expandedPaths = controlledExpanded ?? internalExpanded;

  const togglePath = useCallback(
    (path: string) => {
      const newExpanded = new Set(expandedPaths);
      if (newExpanded.has(path)) {
        newExpanded.delete(path);
      } else {
        newExpanded.add(path);
      }
      setInternalExpanded(newExpanded);
      onExpandedChange?.(newExpanded);
    },
    [expandedPaths, onExpandedChange]
  );

  const contextValue = useMemo(
    () => ({ expandedPaths, onSelect, selectedPath, togglePath }),
    [expandedPaths, onSelect, selectedPath, togglePath]
  );

  let body: ReactNode = children;
  if (loading) {
    body = [0, 1, 2].map((row) => (
      <div className="optical optical-xl glyph-sm flex items-center" key={row}>
        <Skeleton as="span" className="rounded-sm" data-optical-icon />
        <Skeleton as="span" className="h-3.5 w-32 rounded-sm" />
      </div>
    ));
  } else if (Children.count(children) === 0) {
    body = (
      <p className="optical-row optical-xl text-muted-foreground">{emptyMessage}</p>
    );
  }

  return (
    <FileTreeContext.Provider value={contextValue}>
      <div
        aria-busy={loading || undefined}
        className={cn(
          // Vendored change: file names are names, not code — sans, on a filled surface.
          "type-small rounded-2xl bg-muted",
          className
        )}
        onFocus={roveInTree}
        onKeyDown={moveInTree}
        role="tree"
        {...props}
      >
        <div className="p-2">{body}</div>
      </div>
    </FileTreeContext.Provider>
  );
};

export type FileTreeIconProps = HTMLAttributes<HTMLSpanElement>;

// The glyph slot of a row: an optical icon, so a custom icon of any size sits
// on the same axis as the stock ones.
export const FileTreeIcon = ({
  className,
  children,
  ...props
}: FileTreeIconProps) => (
  <span
    className={cn("inline-flex items-center justify-center", className)}
    data-optical-icon
    {...props}
  >
    {children}
  </span>
);

export type FileTreeNameProps = HTMLAttributes<HTMLSpanElement>;

export const FileTreeName = ({
  className,
  children,
  ...props
}: FileTreeNameProps) => (
  <span className={cn("min-w-0 flex-1 truncate", className)} {...props}>
    {children}
  </span>
);

interface FileTreeFolderContextType {
  path: string;
  name: string;
  isExpanded: boolean;
}

const FileTreeFolderContext = createContext<FileTreeFolderContextType>({
  isExpanded: false,
  name: "",
  path: "",
});

const stopPropagation = (e: React.SyntheticEvent) => e.stopPropagation();

export type FileTreeFolderProps = HTMLAttributes<HTMLDivElement> & {
  path: string;
  name: string;
};

export const FileTreeFolder = ({
  path,
  name,
  className,
  children,
  ...props
}: FileTreeFolderProps) => {
  const { expandedPaths, togglePath, selectedPath, onSelect } =
    useContext(FileTreeContext);
  const isExpanded = expandedPaths.has(path);
  const isSelected = selectedPath === path;

  const handleOpenChange = useCallback(() => {
    togglePath(path);
  }, [togglePath, path]);

  const handleSelect = useCallback(() => {
    onSelect?.(path);
  }, [onSelect, path]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.target !== event.currentTarget) return;
      const row = event.currentTarget;
      // Right opens (or steps in), left closes (or steps out); mirrored in RTL.
      const rtl = getComputedStyle(row).direction === "rtl";
      const inward = rtl ? "ArrowLeft" : "ArrowRight";
      const outward = rtl ? "ArrowRight" : "ArrowLeft";
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onSelect?.(path);
      } else if (event.key === inward) {
        event.preventDefault();
        if (!isExpanded) togglePath(path);
        else row.querySelector<HTMLElement>('[role="group"] [role="treeitem"]')?.focus();
      } else if (event.key === outward) {
        event.preventDefault();
        if (isExpanded) togglePath(path);
        else parentRow(row)?.focus();
      }
    },
    [isExpanded, onSelect, path, togglePath]
  );

  const folderContextValue = useMemo(
    () => ({ isExpanded, name, path }),
    [isExpanded, name, path]
  );

  return (
    <FileTreeFolderContext.Provider value={folderContextValue}>
      <Collapsible onOpenChange={handleOpenChange} open={isExpanded}>
        <div
          className={cn(treeitemFocus, className)}
          aria-expanded={isExpanded}
          aria-label={name}
          onKeyDown={handleKeyDown}
          role="treeitem"
          // Vendored change: `aria-selected` — the treeitem role requires it (jsx-a11y).
          aria-selected={isSelected}
          tabIndex={0}
          {...props}
        >
          {/* Vendored change: the row selects on click (as a file row does); the trailing chevron alone toggles. */}
          {/* `data-state` on the row lets `disclosure-row` turn the chevron (CSS, no per-row class). */}
          <div
            className={rowClass(isSelected)}
            data-slot="file-tree-row"
            data-state={isExpanded ? "open" : "closed"}
            onClick={handleSelect}
          >
            <FileTreeIcon>
              <Icon
                icon={isExpanded ? FolderOpenIcon : FolderIcon}
                size="sm"
                tone="muted"
              />
            </FileTreeIcon>
            <FileTreeName>{name}</FileTreeName>
            {/* The chevron is drawn at icon size and sits on the icon axis;
                `hit-area` gives back a 42px target inside the 44px row. */}
            <CollapsibleTrigger
              aria-label={`${isExpanded ? "Collapse" : "Expand"} ${name}`}
              className="press hit-area relative inline-flex items-center justify-center rounded-sm text-muted-foreground outline-none [--hit-block:--spacing(3.5)] [--hit-inline:--spacing(3.5)] hover:text-foreground"
              data-optical-icon
              onClick={stopPropagation}
              tabIndex={-1}
              type="button"
            >
              <Icon data-disclosure-chevron="" icon={ChevronDownIcon} size="sm" />
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent>
            <div className="ms-3 ps-3" role="group">
              {children}
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>
    </FileTreeFolderContext.Provider>
  );
};

interface FileTreeFileContextType {
  path: string;
  name: string;
}

const FileTreeFileContext = createContext<FileTreeFileContextType>({
  name: "",
  path: "",
});

export type FileTreeFileProps = HTMLAttributes<HTMLDivElement> & {
  path: string;
  name: string;
  icon?: ReactNode;
};

export const FileTreeFile = ({
  path,
  name,
  icon,
  className,
  children,
  ...props
}: FileTreeFileProps) => {
  const { selectedPath, onSelect } = useContext(FileTreeContext);
  const isSelected = selectedPath === path;

  const handleClick = useCallback(() => {
    onSelect?.(path);
  }, [onSelect, path]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect?.(path);
      } else if (
        e.key === (getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowRight" : "ArrowLeft")
      ) {
        e.preventDefault();
        parentRow(e.currentTarget)?.focus();
      }
    },
    [onSelect, path]
  );

  const fileContextValue = useMemo(() => ({ name, path }), [name, path]);

  return (
    <FileTreeFileContext.Provider value={fileContextValue}>
      <div
        // The row is the treeitem: `disclosure-row` draws its focus ring.
        className={cn(rowClass(isSelected), className)}
        data-slot="file-tree-row"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        role="treeitem"
        // Vendored change: `aria-selected` — the treeitem role requires it (jsx-a11y).
        aria-selected={isSelected}
        tabIndex={0}
        {...props}
      >
        {children ?? (
          <>
            <FileTreeIcon>
              {icon ?? <Icon icon={FileIcon} size="sm" tone="muted" />}
            </FileTreeIcon>
            <FileTreeName>{name}</FileTreeName>
          </>
        )}
      </div>
    </FileTreeFileContext.Provider>
  );
};

export type FileTreeActionsProps = HTMLAttributes<HTMLDivElement>;

export const FileTreeActions = ({
  className,
  children,
  ...props
}: FileTreeActionsProps) => (
  <div
    className={cn("ms-auto flex items-center gap-1", className)}
    onClick={stopPropagation}
    onKeyDown={stopPropagation}
    role="group"
    {...props}
  >
    {children}
  </div>
);
